import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { HUB_URL } from '../utils/apiBase';
import { HubConnectionBuilder, LogLevel } from '@microsoft/signalr';
import { authFetch, getValidAccessToken, getCurrentUserId, getCurrentUserRole } from '../utils/authClient';
import leftarrow from "../assets/left-arrow.svg";
import {Link} from "react-router-dom";


// Admin-side chat. Shows every non-admin user (not just the ones who've
// already started a conversation) so the admin can pick anyone and either
// continue an existing thread or start a brand new one. Sending to a user
// with no prior chat still works - ChatHub lazily creates the Chat row on
// first message.
const AdminChatPage = () => {
    const [users, setUsers] = useState([]);
    const [chatsByUserId, setChatsByUserId] = useState({});
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [messages, setMessages] = useState([]);
    const [connection, setConnection] = useState(null);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [newMessage, setNewMessage] = useState('');
    const [search, setSearch] = useState('');

    const currentUserId = getCurrentUserId();
    const role = getCurrentUserRole();

    const messagesEndRef = useRef(null);
    const selectedUserIdRef = useRef(null);
    useEffect(() => { selectedUserIdRef.current = selectedUserId; }, [selectedUserId]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };
    useEffect(() => { scrollToBottom(); }, [messages]);

    // Pull the full user list plus the chat previews (last message, unread
    // count) and merge them into one map keyed by userId.
    const loadUsersAndChats = useCallback(async () => {
        const [usersRes, chatsRes] = await Promise.all([
            authFetch('/api/Users', { method: 'GET' }),
            authFetch('/api/Chat/admin/all', { method: 'GET' })
        ]);

        if (!usersRes.ok) throw new Error('Failed to load users.');
        if (!chatsRes.ok) throw new Error('Failed to load chat list.');

        const usersData = await usersRes.json();
        const chatsData = await chatsRes.json();

        const map = {};
        chatsData.forEach((c) => { map[c.userId] = c; });

        setUsers(usersData.filter((u) => (u.role || '').toLowerCase() !== 'admin'));
        setChatsByUserId(map);
        return { usersData, map };
    }, []);

    const openUser = useCallback(async (userId) => {
        setSelectedUserId(userId);
        const chat = chatsByUserId[userId];

        if (!chat) {
            // No conversation yet - nothing to load, sending the first
            // message will create it.
            setMessages([]);
            return;
        }

        const response = await authFetch(`/api/chat/${chat.id}/messages`, { method: 'GET' });
        if (!response.ok) {
            setError('Failed to load that conversation.');
            return;
        }
        const data = await response.json();
        setMessages(data.messages || []);
    }, [chatsByUserId]);

    useEffect(() => {
        if (role && role !== 'Admin') {
            setError('This page is for admins only.');
            setIsLoading(false);
            return;
        }

        let newConnection;
        let cancelled = false;

        const setupChat = async () => {
            try {
                await loadUsersAndChats();

                newConnection = new HubConnectionBuilder()
                    .withUrl(HUB_URL, {
                        accessTokenFactory: () => getValidAccessToken()
                    })
                    .configureLogging(LogLevel.Information)
                    .withAutomaticReconnect()
                    .build();

                newConnection.on('ReceiveMessage', (message) => {
                    const relevantUserId = message.senderId === Number(currentUserId)
                        ? message.receiverId
                        : message.senderId;

                    if (relevantUserId === selectedUserIdRef.current) {
                        setMessages((prev) => [...prev, message]);
                    }
                    // Refresh previews/unread counts, and pick up the chatId
                    // for a thread that was just created by this message.
                    loadUsersAndChats().catch(() => {});
                });

                newConnection.on('MessagesRead', () => {
                    loadUsersAndChats().catch(() => {});
                });

                await newConnection.start();
                if (cancelled) {
                    await newConnection.stop();
                    return;
                }
                setConnection(newConnection);
                setIsLoading(false);
            } catch (err) {
                console.error('Admin chat setup failed:', err);
                setError(err.message);
                setIsLoading(false);
            }
        };

        setupChat();

        return () => {
            cancelled = true;
            if (newConnection) newConnection.stop();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const sendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !connection || !selectedUserId) return;

        try {
            // Admins reply to a specific customer via SendToUser.
            // SendToAdmin is for regular users messaging support - calling
            // that here is what throws "Admins should use SendToUser...".
            await connection.invoke('SendToUser', selectedUserId, newMessage);
            setNewMessage('');
        } catch (err) {
            console.error('Failed to send message:', err);
            setError('Failed to send message. Please try again.');
        }
    };

    const filteredUsers = useMemo(() => {
        const q = search.trim().toLowerCase();
        const list = q
            ? users.filter((u) => u.username?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q))
            : users;

        // Users with a conversation (sorted by most recent) first, then everyone else.
        return [...list].sort((a, b) => {
            const chatA = chatsByUserId[a.id];
            const chatB = chatsByUserId[b.id];
            if (chatA && !chatB) return -1;
            if (!chatA && chatB) return 1;
            if (chatA && chatB) return new Date(chatB.lastMessageAt || 0) - new Date(chatA.lastMessageAt || 0);
            return (a.username || '').localeCompare(b.username || '');
        });
    }, [users, chatsByUserId, search]);

    if (isLoading) return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#F2F0F1', fontFamily: 'sans-serif', fontWeight: 'bold' }}>
            Loading admin chat...
        </div>
    );

    if (error) return (
        <div style={{ color: '#D9534F', padding: '40px', textAlign: 'center', background: '#F2F0F1', height: '100vh', fontFamily: 'sans-serif' }}>
            <h3 style={{ fontSize: '24px', marginBottom: '10px' }}>Connection Error</h3>
            <p style={{ fontSize: '16px' }}>{error}</p>
        </div>
    );

    const selectedUser = users.find((u) => u.id === selectedUserId);

    return (
        <div className="animate-page-enter admin-chat-root" style={{ background: '#F2F0F1', height: '100vh', boxSizing: 'border-box', padding: '20px', fontFamily: 'sans-serif', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
            <div className="admin-chat-container" style={{ display: 'flex', width: '100%', maxWidth: '1100px', height: 'calc(100vh - 40px)', maxHeight: '750px', background: '#FFFFFF', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', overflow: 'hidden', border: '1px solid #E0E0E0', boxSizing: 'border-box' }}>

                {/* Sidebar: every user, existing conversations bubbled to the top */}
                <div style={{ width: '340px', minWidth: '340px', borderRight: '1px solid #E0E0E0', display: 'flex', flexDirection: 'column', background: '#FAFAFA', height: '100%', boxSizing: 'border-box', overflow: 'hidden' }}>
                    <div style={{ padding: '20px 20px 10px 20px', borderBottom: '1px solid #E0E0E0', boxSizing: 'border-box' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', flexWrap: 'wrap', gap: '8px' }}>
                            <Link to={`/`}>
                            <img src={leftarrow} alt="" />
                            </Link>
                            <h2 style={{ fontSize: '18px', fontWeight: '900', margin: '0', color: '#000000', letterSpacing: '-0.5px' }}>CUSTOMER CHATS</h2>
                            
                            {/* Chat with AI Button */}
                            <button
                                onClick={() => window.location.href = '/AiChatPage'}
                                style={{
                                    padding: '7px 14px',
                                    borderRadius: '62px',
                                    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                                    color: '#FFFFFF',
                                    border: 'none',
                                    fontSize: '12px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    boxShadow: '0 2px 6px rgba(99, 102, 241, 0.3)',
                                    transition: 'transform 0.1s ease'
                                }}
                            >
                                ⚡ Chat with AI
                            </button>
                        </div>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search users..."
                            style={{ width: '100%', padding: '12px 16px', borderRadius: '62px', border: '1px solid #E0E0E0', background: '#F0F0F0', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                        />
                    </div>
                    <div style={{ overflowY: 'auto', flex: 1, padding: '10px', boxSizing: 'border-box' }}>
                        {filteredUsers.length === 0 ? (
                            <p style={{ padding: '20px', textAlign: 'center', color: '#777', fontSize: '14px' }}>No users found.</p>
                        ) : (
                            filteredUsers.map((u) => {
                                const chat = chatsByUserId[u.id];
                                const isSelected = u.id === selectedUserId;
                                return (
                                    <div
                                        key={u.id}
                                        onClick={() => openUser(u.id)}
                                        style={{
                                            padding: '14px 16px',
                                            cursor: 'pointer',
                                            background: isSelected ? '#000000' : 'transparent',
                                            color: isSelected ? '#FFFFFF' : '#000000',
                                            borderRadius: '12px',
                                            marginBottom: '6px',
                                            transition: 'background 0.2s',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '4px',
                                            boxSizing: 'border-box'
                                        }}
                                    >
                                        <div style={{ fontWeight: 'bold', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '15px' }}>
                                            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{u.username}</span>
                                            {chat?.unreadCount > 0 && (
                                                <span style={{ color: '#FFFFFF', background: '#FF3333', borderRadius: '10px', padding: '2px 8px', fontSize: '11px', fontWeight: 'bold', flexShrink: 0, marginLeft: '8px' }}>
                                                    {chat.unreadCount}
                                                </span>
                                            )}
                                        </div>
                                        <div style={{ fontSize: '13px', color: isSelected ? '#CCCCCC' : '#777777', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            {chat?.lastMessage || 'No messages yet'}
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>

                {/* Conversation panel */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#FFFFFF', height: '100%', boxSizing: 'border-box', overflow: 'hidden' }}>
                    {!selectedUserId ? (
                        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#777', fontSize: '16px', fontWeight: '500', padding: '20px', textAlign: 'center' }}>
                            Select a user from the sidebar to start chatting.
                        </div>
                    ) : (
                        <>
                            <div style={{ padding: '20px 24px', borderBottom: '1px solid #E0E0E0', fontWeight: 'bold', fontSize: '18px', color: '#000000', display: 'flex', alignItems: 'center', background: '#FAFAFA', boxSizing: 'border-box', flexShrink: 0 }}>
                                {selectedUser?.username}
                            </div>
                            <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px', background: '#FFFFFF', boxSizing: 'border-box' }}>
                                {messages.length === 0 ? (
                                    <div style={{ textAlign: 'center', color: '#888', marginTop: '40px', fontSize: '14px' }}>No messages yet. Say hello!</div>
                                ) : (
                                    messages.map((msg) => {
                                        const isMe = String(msg.senderId) === String(currentUserId);
                                        return (
                                            <div key={msg.id} className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: isMe ? 'flex-end' : 'flex-start', marginBottom: '8px', boxSizing: 'border-box' }}>
                                                <div style={{ fontSize: '11px', color: '#888', marginBottom: '4px', padding: '0 4px' }}>
                                                    {isMe ? 'You' : selectedUser?.username}
                                                </div>
                                                <div style={{
                                                    maxWidth: '70%',
                                                    padding: '12px 16px',
                                                    borderRadius: isMe ? '16px 16px 2px 16px' : '16px 16px 16px 2px',
                                                    background: isMe ? '#000000' : '#F0F0F0',
                                                    color: isMe ? '#FFFFFF' : '#000000',
                                                    fontSize: '14px',
                                                    lineHeight: '1.4',
                                                    boxShadow: '0 2px 5px rgba(0,0,0,0.02)',
                                                    wordBreak: 'break-word',
                                                    boxSizing: 'border-box'
                                                }}>
                                                    {msg.content}
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                                <div ref={messagesEndRef} />
                            </div>

                            <form onSubmit={sendMessage} style={{ display: 'flex', padding: '20px 24px', borderTop: '1px solid #E0E0E0', background: '#FAFAFA', gap: '12px', boxSizing: 'border-box', flexShrink: 0 }}>
                                <input
                                    type="text"
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder="Type a reply..."
                                    style={{ flex: 1, padding: '14px 20px', borderRadius: '62px', border: '1px solid #E0E0E0', outline: 'none', fontSize: '14px', background: '#FFFFFF', boxSizing: 'border-box' }}
                                    disabled={connection?.state !== 'Connected'}
                                />
                                <button
                                    type="submit"
                                    style={{ padding: '12px 28px', borderRadius: '62px', background: '#000000', color: '#FFFFFF', border: 'none', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px', transition: 'opacity 0.2s', flexShrink: 0 }}
                                    disabled={connection?.state !== 'Connected'}
                                >
                                    Send
                                </button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminChatPage;
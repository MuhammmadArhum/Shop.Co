import React, { useState, useEffect, useRef } from 'react';
import { HUB_URL } from '../utils/apiBase';
import { HubConnectionBuilder, LogLevel } from '@microsoft/signalr';
import leftarrow from "../assets/left-arrow.svg";
import { Link } from "react-router-dom"

const ChatPage = () => {
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [connection, setConnection] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        let isMounted = true;
        let activeConnection = null;

        const initializeChat = async () => {
            try {
                const token = localStorage.getItem('accessToken');

                if (!token) {
                    throw new Error("No authentication token found. Please log in.");
                }

                // 1. Fetch Chat History from Controller (/api/chat/mine)
                const response = await fetch('/api/chat/mine', {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });

                if (response.status === 401) {
                    throw new Error("Unauthorized access. Your session may have expired.");
                }

                if (!response.ok) {
                    throw new Error(`Failed to load messages (${response.status})`);
                }

                const historyData = await response.json();

                if (!isMounted) return;

                // Controller returns { id, userId, messages: [...] }
                setMessages(historyData.messages || []);

                // 2. Build SignalR Connection
                const hubConnection = new HubConnectionBuilder()
                    .withUrl(HUB_URL, {
                        accessTokenFactory: () => token
                    })
                    .configureLogging(LogLevel.Information)
                    .withAutomaticReconnect()
                    .build();

                // 3. Listen for incoming messages from ChatHub
                hubConnection.on("ReceiveMessage", (messageObj) => {
                    if (isMounted) {
                        setMessages(prev => {
                            // Check to avoid adding duplicate messages if ID already exists
                            if (messageObj.id && prev.some(m => m.id === messageObj.id)) {
                                return prev;
                            }
                            return [...prev, messageObj];
                        });
                    }
                });

                // 4. Start Connection
                await hubConnection.start();

                if (!isMounted) {
                    await hubConnection.stop();
                    return;
                }

                activeConnection = hubConnection;
                setConnection(hubConnection);
                setIsLoading(false);

            } catch (err) {
                if (!isMounted || err.name === 'AbortError' || err.message?.includes('stop() was called')) {
                    return;
                }

                console.error("Chat init error:", err);
                if (isMounted) {
                    setError(err.message);
                    setIsLoading(false);
                }
            }
        };

        initializeChat();

        return () => {
            isMounted = false;
            if (activeConnection) {
                activeConnection.stop();
            }
        };
    }, []);

    const handleSendMessage = async (e) => {
        e.preventDefault();

        if (!newMessage.trim() || !connection) return;

        try {
            // Invokes SendToAdmin(string content) on your ChatHub
            await connection.invoke("SendToAdmin", newMessage);
            setNewMessage('');
        } catch (err) {
            console.error("SignalR Send Error Details:", err);
            alert(`Failed to send message: ${err.message || err}`);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
                <div className="bg-white p-8 rounded-2xl text-center shadow-lg border border-slate-100 max-w-sm w-full">
                    <div className="w-10 h-10 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mx-auto mb-4" />
                    <h3 className="font-bold text-slate-900 text-lg mb-1">Connecting to Support</h3>
                    <p className="text-xs text-slate-500">Setting up your live conversation...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
                <div className="bg-white p-8 rounded-2xl text-center shadow-lg border border-slate-100 max-w-sm w-full">
                    <div className="w-12 h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                            <circle cx="12" cy="12" r="10"/>
                            <line x1="12" y1="8" x2="12" y2="12"/>
                            <line x1="12" y1="16" x2="12.01" y2="16"/>
                        </svg>
                    </div>
                    <h2 className="font-bold text-slate-900 text-lg mb-1">Connection Error</h2>
                    <p className="text-xs text-slate-500 mb-6">{error}</p>
                    <button 
                        onClick={() => window.location.reload()}
                        className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm transition-colors"
                    >
                        Retry Connection
                    </button>
                </div>
            </div>
        );
    }

    const isConnected = connection?.state === 'Connected';

    return (
        <div className="animate-page-enter min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center p-0 sm:p-6 font-sans">
            <div className="w-full max-w-4xl h-screen sm:h-[85vh] bg-white sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200/80">
                
                {/* Header */}
                <div className="px-4 py-3.5 sm:px-6 bg-white border-b border-slate-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-500 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                                    <path d="M12 2a8 8 0 0 0-8 8v12l4-2 4 2 4-2 4 2V10a8 8 0 0 0-8-8z"/>
                                    <circle cx="9" cy="10" r="1"/>
                                    <circle cx="15" cy="10" r="1"/>
                                </svg>
                            </div>
                            <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white ${isConnected ? 'bg-emerald-500' : 'bg-red-500'}`} />
                        </div>
                        <div>
                            <div className='flex ml-1'>
                            <Link to={`/`}>
                            <img src={leftarrow} className='mr-2'/>
                            </Link>
                            <h2 className="font-bold text-slate-900 text-base leading-tight">Customer Support</h2>
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5">We usually reply in a few minutes</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        {/* Chat with AI Button */}
                        <button 
                            onClick={() => window.location.href = '/AiChatPage'}
                            className="flex items-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-md shadow-purple-500/20 transition-all active:scale-95"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            <span className="hidden xs:inline">Chat with AI</span>
                        </button>

                        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-full text-xs font-medium text-slate-600">
                            <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
                            <span className="hidden sm:inline">{isConnected ? 'Connected' : 'Connecting...'}</span>
                        </div>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 p-4 sm:p-6 overflow-y-auto bg-slate-50 flex flex-col gap-3.5">
                    {messages.length === 0 ? (
                        <div className="m-auto text-center max-w-xs p-6">
                            <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                                </svg>
                            </div>
                            <h3 className="font-bold text-slate-800 text-base mb-1">How can we help you today?</h3>
                            <p className="text-xs text-slate-500 leading-relaxed">Send us a message below and our support team will get back to you immediately.</p>
                        </div>
                    ) : (
                        messages.map((item, index) => (
                            <div key={item.id || index} className="flex flex-col items-start animate-fade-in">
                                <div className="max-w-[85%] sm:max-w-[75%] bg-white p-3.5 sm:p-4 rounded-2xl rounded-bl-none shadow-xs border border-slate-200/70">
                                    <div className="flex items-center justify-between gap-4 mb-1">
                                        <span className="font-semibold text-xs text-indigo-600">
                                            Sender #{item.senderId}
                                        </span>
                                        {item.dateTime && (
                                            <span className="text-[10px] text-slate-400">
                                                {new Date(item.dateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        )}
                                    </div>
                                    <div className="text-sm text-slate-800 leading-relaxed break-words">
                                        {item.content}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Form */}
                <form onSubmit={handleSendMessage} className="p-3.5 sm:p-5 bg-white border-t border-slate-100 flex gap-2 sm:gap-3 items-center">
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder={isConnected ? "Type your message to support..." : "Waiting for connection..."}
                        disabled={!isConnected}
                        className="flex-1 px-4 py-3 border border-slate-200 rounded-xl text-sm outline-none bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-100 disabled:cursor-not-allowed transition-all"
                    />
                    <button
                        type="submit"
                        disabled={!isConnected || !newMessage.trim()}
                        className="flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-medium text-sm shadow-md shadow-indigo-500/20 hover:from-indigo-700 hover:to-indigo-600 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:from-indigo-600 disabled:hover:to-indigo-500 transition-all"
                    >
                        <span className="hidden sm:inline">Send</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="22" y1="2" x2="11" y2="13"/>
                            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                        </svg>
                    </button>
                </form>

            </div>
        </div>
    );
};

export default ChatPage;
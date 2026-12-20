import React, { useState, useRef, useEffect } from 'react';

const AiChatPage = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [userRole, setUserRole] = useState(null);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = { sender: 'user', text: input, timestamp: new Date() };
        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const token = localStorage.getItem('accessToken');
            if (!token) {
                throw new Error("No authentication token found. Please log in.");
            }

            const response = await fetch('/api/groqchat/ask', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ message: userMessage.text })
            });

            if (!response.ok) {
                const errData = await response.json();
                throw new Error(errData.error || `Error ${response.status}`);
            }

            const data = await response.json();

            // Set role tag for UI badge
            if (!userRole && data.roleAssigned) {
                setUserRole(data.roleAssigned);
            }

            const aiMessage = {
                sender: 'assistant',
                text: data.reply,
                roleTag: data.roleAssigned,
                timestamp: new Date()
            };

            setMessages((prev) => [...prev, aiMessage]);
        } catch (err) {
            console.error("AI Chat Error:", err);
            setMessages((prev) => [
                ...prev,
                { sender: 'assistant', text: `⚠️ ${err.message || "Something went wrong."}`, isError: true, timestamp: new Date() }
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="animate-page-enter min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center p-0 sm:p-6 font-sans">
            <div className="w-full max-w-4xl h-screen sm:h-[85vh] bg-white sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200/80">
                
                {/* Header */}
                <div className="px-4 py-3.5 sm:px-6 bg-white border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-purple-500/20">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h2 className="font-bold text-slate-900 text-base leading-tight">AI Assistant</h2>
                                {userRole && (
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                        userRole === 'Admin' 
                                            ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                                            : 'bg-indigo-100 text-indigo-700 border border-indigo-200'
                                    }`}>
                                        {userRole} Mode
                                    </span>
                                )}
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5">Powered by Groq Llama 3</p>
                        </div>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 p-4 sm:p-6 overflow-y-auto bg-slate-50 flex flex-col gap-4">
                    {messages.length === 0 ? (
                        <div className="m-auto text-center max-w-sm p-6">
                            <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-slate-800 text-base mb-1">How can I assist you?</h3>
                            <p className="text-xs text-slate-500 leading-relaxed">Ask any question to get an instant answer tailored to your access profile.</p>
                        </div>
                    ) : (
                        messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`animate-fade-in flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                            >
                                <div
                                    className={`max-w-[85%] sm:max-w-[75%] p-3.5 sm:p-4 rounded-2xl shadow-xs text-sm leading-relaxed ${
                                        msg.sender === 'user'
                                            ? 'bg-indigo-600 text-white rounded-br-none'
                                            : msg.isError
                                            ? 'bg-red-50 text-red-600 border border-red-200 rounded-bl-none'
                                            : 'bg-white text-slate-800 border border-slate-200/70 rounded-bl-none'
                                    }`}
                                >
                                    <div className="flex items-center justify-between gap-4 mb-1 border-b border-black/5 pb-1">
                                        <span className={`font-semibold text-xs ${msg.sender === 'user' ? 'text-indigo-200' : 'text-purple-600'}`}>
                                            {msg.sender === 'user' ? 'You' : 'AI Assistant'}
                                        </span>
                                        <span className={`text-[10px] ${msg.sender === 'user' ? 'text-indigo-200' : 'text-slate-400'}`}>
                                            {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                    <div className="whitespace-pre-wrap break-words">{msg.text}</div>
                                </div>
                            </div>
                        ))
                    )}

                    {isLoading && (
                        <div className="flex items-start">
                            <div className="bg-white p-3.5 rounded-2xl rounded-bl-none border border-slate-200/70 shadow-xs flex items-center gap-2">
                                <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Form */}
                <form onSubmit={handleSendMessage} className="p-3.5 sm:p-5 bg-white border-t border-slate-100 flex gap-2 sm:gap-3 items-center">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your question..."
                        disabled={isLoading}
                        className="flex-1 px-4 py-3 border border-slate-200 rounded-xl text-sm outline-none bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 disabled:bg-slate-100 transition-all"
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium text-sm shadow-md shadow-purple-500/20 hover:from-purple-700 hover:to-indigo-700 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        <span>Send</span>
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

export default AiChatPage;
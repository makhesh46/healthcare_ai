import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import DoctorCard from '../components/DoctorCard';
import './AiPage.css';

const API = 'http://localhost:5000';

const suggestions = ['I have a fever', 'My child is sick', 'I have chest pain', 'Severe headache', 'Skin rash appeared', 'Feeling anxious and stressed'];

export default function AiPage() {
    const [messages, setMessages] = useState([
        {
            role: 'ai',
            text: "Hello! 👋 I'm your AI Health Assistant. Describe your symptoms and I'll recommend the right specialist for you. What are you experiencing today?",
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [suggestedDoctor, setSuggestedDoctor] = useState(null);
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, loading]);

    const sendMessage = async (text) => {
        const msg = text || input.trim();
        if (!msg) return;
        setInput('');
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setMessages(prev => [...prev, { role: 'user', text: msg, time }]);
        setLoading(true);
        setSuggestedDoctor(null);
        try {
            const res = await axios.post(`${API}/ai/chat`, { message: msg });
            const aiTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            setMessages(prev => [...prev, { role: 'ai', text: res.data.reply, time: aiTime }]);
            if (res.data.doctor) setSuggestedDoctor(res.data.doctor);
        } catch {
            setMessages(prev => [...prev, { role: 'ai', text: '⚠️ Unable to connect to AI. Please ensure the backend server is running.', time }]);
        } finally {
            setLoading(false);
        }
    };

    const handleKey = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
    };

    return (
        <div className="ai-page page-wrapper">
            <div className="ai-layout">
                {/* Chat Panel */}
                <div className="chat-panel glass-card">
                    <div className="chat-header">
                        <div className="ai-avatar">🤖</div>
                        <div className="ai-info">
                            <h3>AI Health Assistant</h3>
                            <span className="ai-status"><span className="status-dot" />Online</span>
                        </div>
                    </div>

                    <div className="messages-area">
                        {messages.map((m, i) => (
                            <div key={i} className={`message-wrapper ${m.role}`}>
                                {m.role === 'ai' && <div className="msg-avatar">🤖</div>}
                                <div className="bubble-wrap">
                                    <div className={`chat-bubble ${m.role}`}>{m.text}</div>
                                    <span className="msg-time">{m.time}</span>
                                </div>
                                {m.role === 'user' && <div className="msg-avatar user-av">👤</div>}
                            </div>
                        ))}

                        {loading && (
                            <div className="message-wrapper ai">
                                <div className="msg-avatar">🤖</div>
                                <div className="bubble-wrap">
                                    <div className="chat-bubble ai typing">
                                        <span className="dot" /><span className="dot" /><span className="dot" />
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={bottomRef} />
                    </div>

                    {/* Quick Suggestions */}
                    <div className="suggestions-row">
                        {suggestions.map((s, i) => (
                            <button key={i} className="suggestion-chip" onClick={() => sendMessage(s)}>{s}</button>
                        ))}
                    </div>

                    {/* Input */}
                    <div className="chat-input-row">
                        <textarea
                            className="input-field chat-textarea"
                            placeholder="Describe your symptoms… (e.g. I have a fever and headache)"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={handleKey}
                            rows={2}
                            disabled={loading}
                        />
                        <button className="btn btn-primary send-btn" onClick={() => sendMessage()} disabled={loading || !input.trim()}>
                            {loading ? <span className="spinner" /> : '➤'}
                        </button>
                    </div>
                </div>

                {/* Side Panel */}
                <div className="ai-side">
                    {suggestedDoctor ? (
                        <div className="fade-in">
                            <h3 className="side-title">Recommended Doctor</h3>
                            <DoctorCard doctor={suggestedDoctor} highlight />
                        </div>
                    ) : (
                        <div className="side-placeholder glass-card">
                            <div className="placeholder-icon">👨‍⚕️</div>
                            <h4>Doctor Suggestion</h4>
                            <p>After you describe your symptoms, the AI will recommend the most suitable specialist for you.</p>
                        </div>
                    )}

                    <div className="ai-info-box glass-card">
                        <h4>💡 Tips for Best Results</h4>
                        <ul>
                            <li>Be specific about symptoms</li>
                            <li>Mention duration of symptoms</li>
                            <li>Include severity level</li>
                            <li>Note any existing conditions</li>
                        </ul>
                    </div>

                    <a href="tel:108" className="emergency-mini glass-card" style={{ textDecoration: 'none', cursor: 'pointer' }}>
                        <span>🚨</span>
                        <div>
                            <strong>Emergency?</strong>
                            <p>Tap to call <strong>108</strong></p>
                        </div>
                    </a>
                </div>
            </div>
        </div>
    );
}

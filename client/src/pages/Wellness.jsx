import React, { useState, useEffect } from 'react';
import { useSocket } from '../context/SocketContext';
import axios from 'axios';
import { ADD_PULSE, ADD_KUDOS, ADD_QUESTION, GET_KUDOS, GET_QUESTIONS } from '../api/route';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';
import { FaHeart, FaQuestionCircle, FaChartPie, FaPaperPlane } from 'react-icons/fa';

const Wellness = () => {
    const socket = useSocket();
    const { userInfo } = useSelector((state) => state.auth);
    const token = userInfo?.token;

    const [activeTab, setActiveTab] = useState('pulse');
    const [loading, setLoading] = useState(false);

    // Pulse State
    const [pulseValue, setPulseValue] = useState(null);

    // Kudos State
    const [kudosMessage, setKudosMessage] = useState('');
    const [kudosFeed, setKudosFeed] = useState([]);

    // Question State
    const [questionMessage, setQuestionMessage] = useState('');
    const [questionFeed, setQuestionFeed] = useState([]);

    // Real-time Listeners
    useEffect(() => {
        if (!socket) return;

        socket.on("kudos_submitted", (data) => {
            setKudosFeed((prev) => [data, ...prev]);
        });

        socket.on("question_submitted", (data) => {
            setQuestionFeed((prev) => [data, ...prev]);
        });

        return () => {
            socket.off("kudos_submitted");
            socket.off("question_submitted");
        };
    }, [socket]);

    // Initial Fetch (Kudos & Questions)
    useEffect(() => {
        const fetchData = async () => {
            if (!token) return;
            try {
                const config = { headers: { Authorization: `Bearer ${token}` } };
                const kudosRes = await axios.get(GET_KUDOS, config);
                const questionsRes = await axios.get(GET_QUESTIONS, config);
                setKudosFeed(kudosRes.data.data);
                setQuestionFeed(questionsRes.data.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, [token]);


    // Handlers
    const handlePulseSubmit = async (value) => {
        if (!token) return toast.error("Please login first");
        setLoading(true);
        try {
            await axios.post(ADD_PULSE, { value }, { headers: { Authorization: `Bearer ${token}` } });
            setPulseValue(value);
            toast.success(`Pulse checked as ${value}!`);
        } catch (err) {
            toast.error("Failed to submit pulse");
        }
        setLoading(false);
    };

    const handleKudosSubmit = async (e) => {
        e.preventDefault();
        if (!kudosMessage.trim()) return;
        if (!token) return toast.error("Please login first");

        setLoading(true);
        try {
            await axios.post(ADD_KUDOS, { message: kudosMessage }, { headers: { Authorization: `Bearer ${token}` } });
            setKudosMessage('');
            toast.success("Kudos sent!");
        } catch (err) {
            toast.error("Failed to send kudos");
        }
        setLoading(false);
    };

    const handleQuestionSubmit = async (e) => {
        e.preventDefault();
        if (!questionMessage.trim()) return;
        if (!token) return toast.error("Please login first");

        setLoading(true);
        try {
            await axios.post(ADD_QUESTION, { message: questionMessage }, { headers: { Authorization: `Bearer ${token}` } });
            setQuestionMessage('');
            toast.success("Question submitted anonymously!");
        } catch (err) {
            toast.error("Failed to submit question");
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white p-4 pt-24 font-sans flex flex-col items-center">
            <div className="w-full max-w-4xl">
                {/* Header */}
                <div className="mb-10 text-center">
                    <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500 mb-2 drop-shadow-lg">
                        Atmos
                    </h1>
                    <p className="text-gray-400 text-lg">Real-Time Team Wellness Monitor</p>
                </div>

                {/* Tabs */}
                <div className="flex justify-center mb-8 gap-4 flex-wrap">
                    {[
                        { id: 'pulse', label: 'Pulse Check', icon: <FaChartPie /> },
                        { id: 'kudos', label: 'Give Kudos', icon: <FaHeart /> },
                        { id: 'questions', label: 'Ask Nicely', icon: <FaQuestionCircle /> }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-full text-lg font-medium transition-all duration-300 ${activeTab === tab.id
                                ? 'bg-gradient-to-r from-teal-500 to-blue-500 text-white shadow-lg shadow-teal-500/30 scale-105'
                                : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                                }`}
                        >
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 shadow-2xl min-h-[400px]">

                    {/* PULSE CHECK UI */}
                    {activeTab === 'pulse' && (
                        <div className="flex flex-col items-center justify-center h-full gap-8">
                            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">How's the workload today?</h2>
                            <div className="flex gap-6 w-full max-w-2xl justify-center flex-wrap">
                                {[
                                    { value: 'Light', color: 'bg-green-500', hover: 'hover:shadow-green-500/50' },
                                    { value: 'Good', color: 'bg-blue-500', hover: 'hover:shadow-blue-500/50' },
                                    { value: 'Heavy', color: 'bg-red-500', hover: 'hover:shadow-red-500/50' }
                                ].map((option) => (
                                    <button
                                        key={option.value}
                                        disabled={loading}
                                        onClick={() => handlePulseSubmit(option.value)}
                                        className={`w-32 h-32 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all duration-300 transform hover:-translate-y-2 ${option.color} ${option.hover} shadow-lg ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    >
                                        <span className="text-xl font-bold">{option.value}</span>
                                    </button>
                                ))}
                            </div>
                            <p className="text-gray-500 text-sm mt-4">Your submission is anonymous and helps us track team burnout.</p>
                        </div>
                    )}

                    {/* KUDOS UI */}
                    {activeTab === 'kudos' && (
                        <div className="flex flex-col h-full gap-6">
                            <form onSubmit={handleKudosSubmit} className="flex gap-4">
                                <input
                                    type="text"
                                    value={kudosMessage}
                                    onChange={(e) => setKudosMessage(e.target.value)}
                                    placeholder="Shoutout to someone awesome..."
                                    className="flex-1 bg-gray-900/50 border border-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:border-teal-500 transition-colors"
                                />
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="bg-teal-500 hover:bg-teal-600 px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-teal-500/20 flex items-center gap-2"
                                >
                                    <FaPaperPlane /> Send
                                </button>
                            </form>

                            <div className="mt-4 flex-1 overflow-y-auto max-h-[400px] space-y-4 pr-2 custom-scrollbar">
                                {kudosFeed.map((item, idx) => (
                                    <div key={idx} className="bg-gradient-to-r from-gray-700/50 to-gray-700/30 p-4 rounded-xl border-l-4 border-pink-500 animate-fade-in-up">
                                        <p className="text-lg text-white">"{item.message}"</p>
                                        <span className="text-xs text-pink-400 font-mono mt-2 block">
                                            From: Anonymous • {new Date(item.date).toLocaleTimeString()}
                                        </span>
                                    </div>
                                ))}
                                {kudosFeed.length === 0 && <p className="text-center text-gray-500 mt-10">No kudos yet. Be the first!</p>}
                            </div>
                        </div>
                    )}

                    {/* QUESTIONS UI */}
                    {activeTab === 'questions' && (
                        <div className="flex flex-col h-full gap-6">
                            <form onSubmit={handleQuestionSubmit} className="flex gap-4">
                                <input
                                    type="text"
                                    value={questionMessage}
                                    onChange={(e) => setQuestionMessage(e.target.value)}
                                    placeholder="Ask a tough question anonymously..."
                                    className="flex-1 bg-gray-900/50 border border-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                                />
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2"
                                >
                                    <FaPaperPlane /> Ask
                                </button>
                            </form>

                            <div className="mt-4 flex-1 overflow-y-auto max-h-[400px] space-y-4 pr-2 custom-scrollbar">
                                {questionFeed.map((item, idx) => (
                                    <div key={idx} className="bg-gradient-to-r from-gray-700/50 to-gray-700/30 p-4 rounded-xl border-l-4 border-blue-500 animate-fade-in-up">
                                        <p className="text-lg text-white">Q: {item.message}</p>
                                        <span className="text-xs text-blue-300 font-mono mt-2 block">
                                            Anonymous • {new Date(item.date).toLocaleTimeString()}
                                        </span>
                                    </div>
                                ))}
                                {questionFeed.length === 0 && <p className="text-center text-gray-500 mt-10">No questions yet.</p>}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(255, 255, 255, 0.05); 
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.2); 
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(255, 255, 255, 0.4); 
                }
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default Wellness;

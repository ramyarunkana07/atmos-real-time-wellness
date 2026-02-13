import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useSocket } from '../../context/SocketContext';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { GET_PULSE_STATS, GET_KUDOS, GET_QUESTIONS } from '../../api/route';

const Dashboard = () => {
    const socket = useSocket();
    const { userInfo } = useSelector((state) => state.auth);
    const token = userInfo?.token;

    const [pulseStats, setPulseStats] = useState({ Light: 0, Good: 0, Heavy: 0 });
    const [kudosList, setKudosList] = useState([]);
    const [questionList, setQuestionList] = useState([]);

    // Fetch initial data
    useEffect(() => {
        const fetchData = async () => {
            if (!token) return;
            try {
                const config = { headers: { Authorization: `Bearer ${token}` } };

                const pulseRes = await axios.get(GET_PULSE_STATS, config);
                setPulseStats(pulseRes.data.data);

                const kudosRes = await axios.get(GET_KUDOS, config);
                setKudosList(kudosRes.data.data);

                const qRes = await axios.get(GET_QUESTIONS, config);
                setQuestionList(qRes.data.data);

            } catch (err) {
                console.error("Failed to fetch dashboard data", err);
            }
        };

        fetchData();
    }, [token]);

    // Socket Listeners
    useEffect(() => {
        if (!socket) return;

        socket.on("pulse_submitted", (data) => {
            setPulseStats(prev => ({
                ...prev,
                [data.value]: (prev[data.value] || 0) + 1
            }));
        });

        socket.on("kudos_submitted", (data) => {
            setKudosList(prev => [data, ...prev]);
        });

        socket.on("question_submitted", (data) => {
            setQuestionList(prev => [data, ...prev]);
        });

        return () => {
            socket.off("pulse_submitted");
            socket.off("kudos_submitted");
            socket.off("question_submitted");
        };
    }, [socket]);

    const chartOptions = {
        chart: { type: 'donut', background: 'transparent' },
        labels: ['Light', 'Good', 'Heavy'],
        colors: ['#22c55e', '#3b82f6', '#ef4444'],
        theme: { mode: 'dark' },
        plotOptions: { pie: { donut: { size: '70%', labels: { show: true, total: { show: true, label: 'Total', color: '#fff' } } } } },
        dataLabels: { enabled: false },
        stroke: { show: false },
        legend: { position: 'bottom', labels: { colors: '#fff' } }
    };

    const pulseSeries = [pulseStats.Light || 0, pulseStats.Good || 0, pulseStats.Heavy || 0];

    return (
        <main className="min-h-screen bg-gray-900 text-white p-4 pt-24 md:p-8 md:pt-28 font-sans">
            <header className="mb-10 flex flex-col md:flex-row justify-between items-center bg-gray-800/50 p-6 rounded-2xl backdrop-blur-md border border-gray-700">
                <div>
                    <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">
                        Atmos Monitor
                    </h1>
                    <p className="text-gray-400 mt-1">Real-time insights into team wellness</p>
                </div>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <div className="text-center px-4">
                        <span className="block text-2xl font-bold text-pink-500">{kudosList.length}</span>
                        <span className="text-xs text-gray-400 uppercase tracking-wider">Kudos</span>
                    </div>
                    <div className="text-center px-4 border-l border-gray-700">
                        <span className="block text-2xl font-bold text-blue-500">{questionList.length}</span>
                        <span className="text-xs text-gray-400 uppercase tracking-wider">Questions</span>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Pulse Chart Section */}
                <div className="bg-gray-800 rounded-3xl p-6 shadow-xl border border-gray-700 flex flex-col">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <span className="w-2 h-8 bg-green-500 rounded-full"></span>
                        Live Pulse Check
                    </h2>
                    <div className='flex-1 flex items-center justify-center min-h-[300px]'>
                        <ReactApexChart options={chartOptions} series={pulseSeries} type="donut" width="100%" />
                    </div>
                    <div className="flex justify-between mt-6 text-sm text-gray-400 px-4">
                        <span>Light workload is ideal.</span>
                        <span className="text-green-400 font-mono">Live Updating</span>
                    </div>
                </div>

                {/* Kudos Feed Section */}
                <div className="bg-gray-800 rounded-3xl p-6 shadow-xl border border-gray-700 flex flex-col h-[500px]">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <span className="w-2 h-8 bg-pink-500 rounded-full"></span>
                        Kudos Board
                    </h2>
                    <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                        {kudosList.map((kudos, idx) => (
                            <div key={idx} className="bg-gray-700/40 p-4 rounded-xl border-l-2 border-pink-500 hover:bg-gray-700/60 transition-colors animate-fade-in">
                                <p className="text-md text-gray-200">"{kudos.message}"</p>
                                <div className="flex justify-between items-center mt-3">
                                    <span className="text-xs text-pink-400 bg-pink-500/10 px-2 py-1 rounded-full">Kudos</span>
                                    <span className="text-xs text-gray-500">{new Date(kudos.date).toLocaleTimeString()}</span>
                                </div>
                            </div>
                        ))}
                        {kudosList.length === 0 && <p className="text-center text-gray-500 mt-10">No kudos yet.</p>}
                    </div>
                </div>

                {/* Questions Feed Section */}
                <div className="bg-gray-800 rounded-3xl p-6 shadow-xl border border-gray-700 flex flex-col h-[500px]">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
                        Anonymous Q&A
                    </h2>
                    <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                        {questionList.map((q, idx) => (
                            <div key={idx} className="bg-gray-700/40 p-4 rounded-xl border-l-2 border-blue-500 hover:bg-gray-700/60 transition-colors animate-fade-in">
                                <p className="text-md text-gray-200 font-medium">{q.message}</p>
                                <div className="flex justify-between items-center mt-3">
                                    <span className="text-xs text-blue-400 bg-blue-500/10 px-2 py-1 rounded-full">Question</span>
                                    <span className="text-xs text-gray-500">{new Date(q.date).toLocaleTimeString()}</span>
                                </div>
                            </div>
                        ))}
                        {questionList.length === 0 && <p className="text-center text-gray-500 mt-10">No questions yet.</p>}
                    </div>
                </div>
            </div>

            <style>{`
                .custom-scrollbar::-webkit-scrollbar { width: 6px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: #4b5563; border-radius: 10px; }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #6b7280; }
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(5px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in { animation: fade-in 0.3s ease-out; }
            `}</style>
        </main>
    )
}

export default Dashboard
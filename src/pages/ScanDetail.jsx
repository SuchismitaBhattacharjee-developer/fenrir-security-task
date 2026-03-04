import React, { useState, useEffect } from 'react';
import { BiArrowBack } from "react-icons/bi";

const ScanDetail = ({ onBack }) => {
    const [activeInnerTab, setActiveInnerTab] = useState("activity");
    const [progress, setProgress] = useState(0);
    const radius = 42;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;
    useEffect(() => {

        const interval = setInterval(() => {

            setProgress(prev => {

                const next = prev + 5;

                if (next === 10) {
                    setLogs(prev => [...prev,
                        "[09:00:05] Connecting to target: helpdesk.democorp.com"
                    ]);
                }

                if (next === 40) {
                    setLogs(prev => [...prev,
                        "[09:01:00] SUCCESS: Target is online. Port scanning started."
                    ]);
                }

                if (next === 70) {
                    setLogs(prev => [...prev,
                        "[09:02:20] Spidering website structure..."
                    ]);
                }

                if (next >= 100) {

                    setLogs(prev => [...prev,
                        "[09:03:10] Scan completed successfully."
                    ]);

                    setStatus("Completed");
                    clearInterval(interval);
                    return 100;
                }

                return next;

            });

        }, 1000);

        return () => clearInterval(interval);

    }, []);
    const [status, setStatus] = useState("In Progress");
    const [logs, setLogs] = useState([
        "[09:00:00] Initializing core scanner engines..."
    ]);

    return (
        <div className="flex bg-light-bg dark:bg-dark-bg min-h-screen">

            <main >

                <button
                    onClick={onBack}
                    className="cursor-pointer flex items-center gap-2 text-primary font-bold text-sm mb-4 hover:underline"
                >
                    <BiArrowBack /> Back to Scans list
                </button>

                <div className="bg-gradient-to-r from-white to-gray-50 dark:from-dark-card dark:to-[#141414] 
p-8 gap-4 rounded-2xl border border-gray-200 dark:border-gray-800 
flex items-center justify-between shadow-md hover:shadow-lg transition-all">

                    <div className="flex items-center gap-8">
                        <div className="relative w-24 h-24 flex items-center justify-center">

                            <svg className="absolute w-full h-full -rotate-90">

                                <circle
                                    cx="48"
                                    cy="48"
                                    r={radius}
                                    strokeWidth="8"
                                    className="text-gray-200 dark:text-gray-800"
                                    stroke="currentColor"
                                    fill="transparent"
                                />

                                <circle
                                    cx="48"
                                    cy="48"
                                    r={radius}
                                    strokeWidth="8"
                                    stroke="currentColor"
                                    fill="transparent"
                                    strokeDasharray={circumference}
                                    strokeDashoffset={offset}
                                    className="text-primary transition-all duration-500 ease-out"
                                />

                            </svg>

                            <span className="text-xl font-black dark:text-white">
                                {progress}%
                            </span>

                        </div>
                        <div className="space-y-3">

                            <p className="font-black text-3xl dark:text-white tracking-tight">
                                {status}
                            </p>

                            <div className="flex gap-6 text-[11px] font-bold tracking-widest uppercase">

                                <span className="text-primary border-b-2 border-primary pb-1">
                                    Spidering
                                </span>

                                <span className="text-gray-400">Mapping</span>
                                <span className="text-gray-400">Testing</span>
                                <span className="text-gray-400">Validating</span>
                                <span className="text-gray-400">Reporting</span>

                            </div>

                        </div>
                    </div>

                    <div className="grid grid-cols-3 lg:grid-cols-6 gap-6 text-xs border-l border-gray-200 dark:border-gray-800 pl-10">

                        <div>
                            <p className="text-gray-400 font-semibold mb-1">Scan Type</p>
                            <p className="font-bold dark:text-gray-200">Grey Box</p>
                        </div>

                        <div>
                            <p className="text-gray-400 font-semibold mb-1">Targets</p>
                            <p className="font-bold dark:text-gray-200">google.com</p>
                        </div>

                        <div>
                            <p className="text-gray-400 font-semibold mb-1">Started</p>
                            <p className="font-bold dark:text-gray-200">Nov 22, 09:00 AM</p>
                        </div>

                        <div>
                            <p className="text-gray-400 font-semibold mb-1">Credentials</p>
                            <p className="font-bold dark:text-gray-200">Admin Token</p>
                        </div>

                        <div>
                            <p className="text-gray-400 font-semibold mb-1">Files</p>
                            <p className="font-bold text-primary underline cursor-pointer">
                                Report.pdf
                            </p>
                        </div>

                        <div>
                            <p className="text-gray-400 font-semibold mb-1">Checklists</p>
                            <p className="font-bold dark:text-gray-200">OWASP Top 10</p>
                        </div>

                    </div>

                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-5">

                    <div className="lg:col-span-2 bg-[#0A0A0A] text-gray-400 p-6 rounded-2xl flex flex-col terminal-font border border-gray-800 shadow-2xl h-[500px]">

                        <div className="flex gap-6 mb-6 border-b border-gray-800 pb-3 text-xs uppercase font-black tracking-widest">

                            <button
                                onClick={() => setActiveInnerTab("activity")}
                                className={`pb-3 cursor-pointer transition ${activeInnerTab === "activity"
                                    ? "text-primary border-b-2 border-primary"
                                    : "opacity-40 hover:opacity-80"
                                    }`}
                            >
                                Activity Log
                            </button>

                            <button
                                onClick={() => setActiveInnerTab("verification")}
                                className={`pb-3 cursor-pointer transition ${activeInnerTab === "verification"
                                    ? "text-primary border-b-2 border-primary"
                                    : "opacity-40 hover:opacity-80"
                                    }`}
                            >
                                Verification Loops
                            </button>

                        </div>

                        <div className="flex-1 overflow-y-auto space-y-3 text-[13px] leading-relaxed custom-scrollbar pr-4">

                            {activeInnerTab === "activity" && (
                                <>
                                    {logs.map((log, index) => (
                                        <p key={index}>{log}</p>
                                    ))}
                                </>
                            )}

                            {activeInnerTab === "verification" && (
                                <>
                                    <p><span className="text-gray-600">[09:10:00]</span> Running validation checks...</p>
                                    <p><span className="text-gray-600">[09:11:10]</span> Verifying SQL Injection exploit...</p>
                                    <p><span className="text-gray-600">[09:12:30]</span> Confirmed vulnerability reproducible.</p>
                                </>
                            )}

                        </div>
                    </div>

                    <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-y-auto h-[500px] shadow-sm custom-scrollbar">

                        <h3 className="font-black text-lg mb-6 dark:text-white uppercase tracking-tighter">
                            Finding Log
                        </h3>

                        <div className="space-y-4">

                            {[
                                { level: 'Critical', title: 'SQL Injection in Auth', path: '/api/users/profile', color: 'border-red-500', badge: 'bg-red-500' },
                                { level: 'High', title: 'Unauthorized Access', path: '/api/auth/login', color: 'border-orange-500', badge: 'bg-orange-500' },
                                { level: 'Medium', title: 'Broken Rate Limiting', path: '/api/search', color: 'border-yellow-500', badge: 'bg-yellow-500' },
                                { level: 'Low', title: 'Info Disclosure', path: '/info.php', color: 'border-green-500', badge: 'bg-green-500' },
                            ].map((item, idx) => (
                                <div key={idx} className={`p-4 bg-gray-50/50 dark:bg-gray-900/50 rounded-xl space-y-2 border-l-4 ${item.color} transition hover:bg-white dark:hover:bg-gray-800 cursor-help shadow-sm`}>
                                    <div className="flex justify-between items-center">
                                        <span className={`text-[9px] ${item.badge} text-white px-2 py-0.5 rounded font-black uppercase tracking-widest`}>
                                            {item.level}
                                        </span>
                                        <span className="text-[10px] text-gray-500 font-bold">10:45:23</span>
                                    </div>

                                    <p className="font-black text-sm dark:text-gray-200">
                                        {item.title}
                                    </p>

                                    <p className="text-[11px] text-primary font-bold truncate">
                                        {item.path}
                                    </p>
                                </div>
                            ))}

                        </div>
                    </div>
                </div>

                <div className="mt-6 bg-white dark:bg-dark-card p-4 rounded-xl border border-gray-200 dark:border-gray-800 flex justify-between text-xs font-bold">

                    <span>Sub-agents: 4</span>
                    <span>Parallel Executions: 12</span>
                    <span>Operations: 320</span>

                    <div className="flex gap-3">
                        <span className="text-red-500">Critical: 5</span>
                        <span className="text-orange-500">High: 12</span>
                        <span className="text-yellow-500">Medium: 23</span>
                        <span className="text-green-500">Low: 18</span>
                    </div>

                </div>

            </main>
        </div>
    );
};

export default ScanDetail;
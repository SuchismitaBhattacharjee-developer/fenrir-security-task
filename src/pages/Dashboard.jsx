import React, { useState } from 'react';
import Sidebar from '../components/ui/Sidebar';
import ScanDetail from './ScanDetail';
import { BiPlus, BiSearch } from "react-icons/bi";
import { SlidersHorizontal, Columns } from "lucide-react";

const Dashboard = ({ toggleTheme, isDarkMode }) => {

    const [isScanning, setIsScanning] = useState(true);

    const [scanList, setScanList] = useState([
        { name: "Web App Servers 1", type: "Greybox", status: "Completed", lastScan: "4d ago" },
        { name: "Web App Servers 2", type: "Greybox", status: "Completed", lastScan: "3d ago" },
        { name: "Internal API Scan", type: "Blackbox", status: "Completed", lastScan: "2d ago" },
        { name: "Payment Gateway Test", type: "Greybox", status: "Completed", lastScan: "5d ago" },
        { name: "Admin Panel Scan", type: "Whitebox", status: "Completed", lastScan: "1d ago" },
        { name: "Production Scan", type: "Greybox", status: "Completed", lastScan: "7d ago" },
        { name: "New Scan", type: "Greybox", status: "Scheduled", lastScan: "2d ago" },
        { name: "Auth Scan", type: "Blackbox", status: "Failed", lastScan: "1d ago" },
    ]);

    const [activeTab, setActiveTab] = useState("Dashboard");
    const [searchTerm, setSearchTerm] = useState("");
    const [showFilter, setShowFilter] = useState(false);

    const stats = [
        { label: 'Critical Severity', count: 86, change: '+2%', color: 'text-red-500', bg: 'bg-red-500/10' },
        { label: 'High Severity', count: 16, change: '+0.9%', color: 'text-orange-500', bg: 'bg-orange-500/10' },
        { label: 'Medium Severity', count: 26, change: '-0.9%', color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
        { label: 'Low Severity', count: 16, change: '+0.9%', color: 'text-green-500', bg: 'bg-green-500/10' },
    ];

    const handleExport = () => {
        const blob = new Blob(["Scan Report Data"], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "scan-report.txt";
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleStopScan = () => {
        setIsScanning(false);
    };

    const handleNewScan = () => {

        setIsScanning(true);

        setScanList([
            ...scanList,
            {
                name: "New Security Scan",
                type: "Greybox",
                status: "Scheduled",
                lastScan: "Just now"
            }
        ]);

    };

    const filteredScans = scanList.filter(scan =>
        scan?.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex bg-light-bg dark:bg-dark-bg min-h-screen">

            <Sidebar
                current={activeTab}
                setCurrent={setActiveTab}
                toggleTheme={toggleTheme}
                isDarkMode={isDarkMode}
            />

            <main className="ml-64 flex-1 p-8 space-y-8">

                {activeTab === "Dashboard" && (
                    <>

                        {/* Header */}
                        <header className="flex justify-between items-center">

                            <div>
                                <h2 className="text-2xl font-bold dark:text-white">
                                    Scan Overview
                                </h2>

                                <p className="text-gray-500 text-sm">
                                    Welcome back, here's what's happening today.
                                </p>
                            </div>

                            <div className="flex gap-3">

                                <button
                                    onClick={handleExport}
                                    className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-gray-800 hover:shadow-md hover:scale-[1.02] transition-all duration-200 cursor-pointer"
                                >
                                    Export Report
                                </button>

                                <button
                                    onClick={handleStopScan}
                                    disabled={!isScanning}
                                    className={`px-4 py-2 rounded-lg font-bold shadow-lg cursor-pointer transition-all duration-200
                                    ${isScanning
                                            ? "bg-red-600 text-white shadow-red-600/20 hover:bg-red-700 hover:shadow-xl hover:scale-[1.02]"
                                            : "bg-gray-400 text-white cursor-not-allowed"
                                        }`}
                                >
                                    Stop Scan
                                </button>

                            </div>

                        </header>

                        {/* Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

                            {stats.map(s => (

                                <div key={s.label} className="p-6 bg-white dark:bg-dark-card rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">

                                    <p className="text-gray-500 text-sm font-medium mb-3">
                                        {s.label}
                                    </p>

                                    <div className="flex items-end justify-between">

                                        <span className="text-4xl font-black dark:text-white leading-none">
                                            {s.count}
                                        </span>

                                        <span className={`px-2 py-1 rounded-md text-xs font-bold ${s.bg} ${s.color}`}>
                                            {s.change}
                                        </span>

                                    </div>

                                </div>

                            ))}

                        </div>

                        {/* Table */}
                        <div className="bg-white dark:bg-dark-card rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">

                            {/* Toolbar */}
                            <div className="p-5 flex flex-wrap gap-3 justify-between border-b border-gray-100 dark:border-gray-800 items-center bg-gray-50/50 dark:bg-transparent">

                                <div className="relative flex-1 min-w-[250px]">

                                    <input
                                        type="text"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        placeholder="Search scans..."
                                        className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-4 py-2 pl-10 rounded-lg outline-none dark:text-white"
                                    />

                                    <span className="absolute left-3 top-3 opacity-40">
                                        <BiSearch />
                                    </span>

                                </div>

                                <div className="flex items-center gap-3">

                                    {/* Filter */}
                                    <div className="relative">

                                        <button
                                            onClick={() => setShowFilter(!showFilter)}
                                            className="cursor-pointer flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                                        >
                                            <SlidersHorizontal size={16} />
                                            Filter
                                        </button>

                                        {showFilter && (
                                            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-dark-card border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-3 z-50">

                                                <p className="text-xs font-bold mb-2 text-gray-500 uppercase">
                                                    Status Filter
                                                </p>

                                                <button
                                                    onClick={() => setSearchTerm("Web")}
                                                    className="cursor-pointer block w-full text-left px-2 py-1 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                                                >
                                                    Web Scans
                                                </button>

                                                <button
                                                    onClick={() => setSearchTerm("Admin")}
                                                    className="cursor-pointer block w-full text-left px-2 py-1 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                                                >
                                                    Admin Scans
                                                </button>

                                                <button
                                                    onClick={() => setSearchTerm("")}
                                                    className="cursor-pointer w-full mt-2 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
                                                >
                                                    Reset Filter
                                                </button>

                                            </div>
                                        )}

                                    </div>

                                    {/* Column */}
                                    <button
                                        className="cursor-pointer flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                                    >
                                        <Columns size={16} />
                                        Column
                                    </button>

                                    {/* New Scan */}
                                    <button
                                        onClick={handleNewScan}
                                        className="cursor-pointer flex items-center gap-2 bg-primary text-black px-5 py-2 rounded-lg font-bold shadow-md shadow-primary/20 hover:bg-primary hover:shadow-lg hover:shadow-primary/40 hover:scale-[1.03] transition-all duration-200"
                                    >
                                        <BiPlus size={18} />
                                        New scan
                                    </button>

                                </div>

                            </div>

                            {/* Table */}
                            <div className="overflow-x-auto">

                                <table className="w-full text-left text-sm">

                                    <thead className="bg-gray-50 dark:bg-gray-900/50 text-gray-400 font-bold uppercase text-[11px] tracking-wider">
                                        <tr>
                                            <th className="p-5">Scan Name</th>
                                            <th className="p-5">Type</th>
                                            <th className="p-5">Status</th>
                                            <th className="p-5">Progress</th>
                                            <th className="p-5">Vulnerability</th>
                                            <th className="p-5">Last Scan</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">

                                        {filteredScans.map((scan, i) => {

                                            const progressWidth =
                                                scan.status === "Completed"
                                                    ? "100%"
                                                    : scan.status === "Scheduled"
                                                        ? "50%"
                                                        : "0%";

                                            const progressColor =
                                                scan.status === "Completed"
                                                    ? "bg-green-500"
                                                    : scan.status === "Scheduled"
                                                        ? "bg-yellow-500"
                                                        : "bg-red-500";

                                            return (

                                                <tr
                                                    key={i}
                                                    className="hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer transition"
                                                    onClick={() => setActiveTab("Scans")}
                                                >

                                                    <td className="p-5 font-bold dark:text-gray-200">
                                                        {scan.name}
                                                    </td>

                                                    <td className="p-5 text-gray-500">
                                                        {scan.type}
                                                    </td>

                                                    <td className="p-5">
                                                        <span
                                                            className={`px-3 py-1 rounded-full text-[10px] font-black uppercase
                                                            ${scan.status === "Completed" && "bg-green-500/10 text-green-600"}
                                                            ${scan.status === "Scheduled" && "bg-yellow-500/10 text-yellow-600"}
                                                            ${scan.status === "Failed" && "bg-red-500/10 text-red-600"}
                                                            `}
                                                        >
                                                            {scan.status}
                                                        </span>
                                                    </td>

                                                    <td className="p-5">
                                                        <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                                                            <div
                                                                className={`h-2 rounded-full ${progressColor}`}
                                                                style={{ width: progressWidth }}
                                                            ></div>
                                                        </div>
                                                    </td>

                                                    <td className="p-5 flex gap-1.5">
                                                        <span className="w-6 h-6 rounded bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">5</span>
                                                        <span className="w-6 h-6 rounded bg-orange-500 text-white text-[10px] flex items-center justify-center font-bold">12</span>
                                                        <span className="w-6 h-6 rounded bg-yellow-500 text-white text-[10px] flex items-center justify-center font-bold">23</span>
                                                        <span className="w-6 h-6 rounded bg-green-500 text-white text-[10px] flex items-center justify-center font-bold">18</span>
                                                    </td>

                                                    <td className="p-5 text-gray-400 font-medium">
                                                        {scan.lastScan}
                                                    </td>

                                                </tr>

                                            )

                                        })}

                                    </tbody>

                                </table>

                            </div>

                        </div>

                    </>
                )}

                {activeTab === "Scans" && (
                    <ScanDetail onBack={() => setActiveTab("Dashboard")} />
                )}

            </main>

        </div>
    );
};

export default Dashboard;
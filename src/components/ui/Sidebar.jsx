import React from 'react';
import { BiSolidSun, BiSolidMoon } from "react-icons/bi";
import {
    LayoutDashboard,
    Folder,
    ScanSearch,
    Calendar,
    Bell,
    Settings,
    LifeBuoy
} from "lucide-react";

const Sidebar = ({ current, setCurrent, isDarkMode, toggleTheme }) => {
    const menus = [
        { name: 'Dashboard', icon: LayoutDashboard },
        { name: 'Projects', icon: Folder },
        { name: 'Scans', icon: ScanSearch },
        { name: 'Schedule', icon: Calendar },
        { name: 'Notifications', icon: Bell },
        { name: 'Settings', icon: Settings },
        { name: 'Support', icon: LifeBuoy },
    ];

    return (
        <aside className="w-64 h-screen bg-white dark:bg-dark-card border-r border-gray-200 dark:border-gray-800 flex flex-col p-4 fixed left-0 top-0 z-50 transition-colors duration-300">
            <div className="flex items-center gap-2 mb-10 px-2">
                <div className="w-8 h-8 bg-primary rounded-full"></div>
                <span className="font-bold text-xl dark:text-white">aps</span>
            </div>

            <nav className="flex-1 space-y-2">
                {menus.map((menu) => (
                    <div
                        key={menu.name}
                        onClick={() => setCurrent(menu.name)}
                        className={`group flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${current === menu.name
                            ? 'bg-primary/10 text-primary font-semibold'
                            : 'text-gray-500 hover:bg-gray-100'
                            }`}
                    >
                        <menu.icon
                            size={18}
                            strokeWidth={1.8}
                            className={`${current === menu.name
                                ? "text-primary"
                                : "text-gray-400 group-hover:text-gray-600"
                                }`}
                        />
                        <span>{menu.name}</span>
                    </div>
                ))}
            </nav>

            <div className="mt-auto border-t border-gray-200 dark:border-gray-800 pt-4">
                <button
                    onClick={toggleTheme}
                    className="cursor-pointer w-full mb-4 p-2 bg-gray-100 dark:bg-gray-800 rounded flex items-center justify-center gap-2 text-sm font-medium s"
                >
                    {isDarkMode ? <BiSolidSun size={18} /> : <BiSolidMoon size={18} />}
                    {isDarkMode ? "Light Mode" : "Dark Mode"}
                </button>
                <div className="flex items-center gap-3 px-2">
                    <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center font-bold text-black">S</div>
                    <div>
                        <p className="text-sm font-bold dark:text-white">admin@edu.com</p>
                        <p className="text-xs text-gray-500">Security Lead</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
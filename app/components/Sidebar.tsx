import React from 'react';

export default function Sidebar() {
    return (
        <div className="w-64 bg-white shadow-md">
            <div className="p-4">
                <h2 className="text-lg font-semibold">Dashboard</h2>
            </div>
            <nav className="mt-4">
                <ul>
                    <li className="p-4 hover:bg-gray-100">
                        <a href="/dashboard">Home</a>
                    </li>
                    <li className="p-4 hover:bg-gray-100">
                        <a href="/dashboard/home">Home Page</a>
                    </li>
                    <li className="p-4 hover:bg-gray-100">
                        <a href="/dashboard/settings">Settings</a>
                    </li>
                </ul>
            </nav>
        </div>
    );
}
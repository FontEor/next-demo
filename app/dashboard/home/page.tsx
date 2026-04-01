'use client';
import { useState } from 'react';
export default function HomePage() {
    const [isLoading] = useState(false);
    if (isLoading) {
        return <div className="p-8">Loading...</div>;
    }
    return (
        <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
            <div className="p-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                    Welcome to Dashboard
                </h1>
                <p className="text-lg text-gray-600 mb-8">
                    This is your home page.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-lg shadow p-6">
                        <h2 className="text-xl font-semibold text-gray-800 mb-2">
                            Card 1
                        </h2>
                        <p className="text-gray-600">Content goes here</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6">
                        <h2 className="text-xl font-semibold text-gray-800 mb-2">
                            Card 2
                        </h2>
                        <p className="text-gray-600">Content goes here</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6">
                        <h2 className="text-xl font-semibold text-gray-800 mb-2">
                            Card 3
                        </h2>
                        <p className="text-gray-600">Content goes here</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
import { ReactNode } from 'react';

interface PageProps {
    params: Promise<{
        id?: string[];
    }>;
}

export default async function DashboardPage({ params }: PageProps): Promise<ReactNode> {
    const resolvedParams = await params;
    const ids = resolvedParams.id || [];

    console.log('Received route parameters:', ids);

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-4">Dashboard Main</h1>
            {ids.length > 0 ? (
                <div>
                    <p className="text-lg mb-2">Route Parameters:</p>
                    <ul className="list-disc pl-5">
                        {ids.map((id, index) => (
                            <li key={index} className="text-gray-700">
                                {id}
                            </li>
                        ))}
                    </ul>
                </div>
            ) : (
                <p className="text-gray-500">No parameters provided</p>
            )}
        </div>
    );
}
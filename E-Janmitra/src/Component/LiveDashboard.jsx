import React from 'react';
import { ShieldCheck, TrendingUp, Clock, Users, Wrench, AlertTriangle, BarChart3, Clock4 } from 'lucide-react'; 

// harded coded values
const liveStats = {
    totalComplaints: 7850,
    resolvedRate: 85.3, // Percentage
    avgResolutionTimeDays: 4.2,
    activeUsers: 1540,
};

const statusData = [
    { status: 'Resolved', count: 6695, color: 'bg-green-600', icon: ShieldCheck },
    { status: 'Processing', count: 850, color: 'bg-yellow-500', icon: Clock4 }, 
    { status: 'In Progress', count: 250, color: 'bg-blue-600', icon: Wrench },
    { status: 'Pending Verification', count: 55, color: 'bg-gray-400', icon: AlertTriangle },
];

const departmentData = [
    { department: 'Public Works', active: 320, resolved: 1890, total: 2210, color: 'border-blue-500' },
    { department: 'Sanitation', active: 410, resolved: 2550, total: 2960, color: 'border-green-500' },
    { department: 'Water Authority', active: 110, resolved: 1100, total: 1210, color: 'border-red-500' },
    { department: 'Electricity Board', active: 50, resolved: 800, total: 850, color: 'border-yellow-500' },
    { department: 'Traffic & Roads', active: 35, resolved: 585, total: 620, color: 'border-purple-500' },
];

// --- Helper Component: Big Stat Card (No changes) ---
const StatCard = ({ icon: Icon, value, label, color }) => (
    <div className={`p-6 rounded-xl shadow-lg border-b-4 ${color} bg-white hover:shadow-xl transition-shadow`}>
        <div className="flex items-center justify-between">
            <span className={`text-4xl font-extrabold text-gray-900`}>{value}</span>
            <Icon size={36} className="text-gray-500 opacity-70" />
        </div>
        <p className="text-sm text-gray-500 mt-2">{label}</p>
    </div>
);

// --- Helper Component: Status Breakdown Bar (No changes) ---
const StatusBar = ({ status, count, color, icon: Icon, total }) => {
    const percentage = ((count / total) * 100).toFixed(1);

    return (
        <div className="mb-4">
            <div className="flex justify-between items-center mb-1">
                <div className="flex items-center text-sm font-medium text-gray-700">
                    <Icon size={16} className={`mr-2 ${color.replace('bg-', 'text-')}`} />
                    {status}
                </div>
                <span className="text-sm font-medium text-gray-800">{count.toLocaleString()} ({percentage}%)</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                    className={`h-3 rounded-full ${color}`} 
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
};


const LiveDashboard = () => {
    const totalComplaints = liveStats.totalComplaints;

    return (
        <div className="min-h-screen bg-white pt-20 pb-16 relative overflow-hidden">
            
            {/* 🛑 NEW BACKGROUND: City Network Illustration */}
            <div className="absolute inset-0 z-0 bg-dashboard-city opacity-5" />
            {/* NOTE: The class 'bg-dashboard-city' should be defined in your main CSS file (e.g., index.css or global.css) 
                to link to a relevant image, like this:

                .bg-dashboard-city {
                    background-image: url('/images/abstract-city-network.png'); 
                    background-size: cover;
                    background-position: center;
                }
            */}
            {/* End of Background */}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Header (Floating Card Effect) */}
                <header className="text-center mb-12 bg-white p-10 rounded-3xl shadow-2xl border-t-8 border-blue-600 transform -translate-y-4">
                    <BarChart3 size={54} className="text-blue-600 mx-auto mb-3" />
                    <h1 className="text-4xl font-extrabold text-gray-900">
                        E-Janmitra Live Public Dashboard
                    </h1>
                    <p className="text-xl text-gray-600 mt-2">
                        Real-time transparency on complaints, resolution rates, and departmental performance.
                    </p>
                </header>

                {/* --- Section 1: Key Performance Indicators (KPIs) --- */}
                <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">Key Platform Metrics</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    <StatCard 
                        icon={Users} 
                        value={liveStats.activeUsers.toLocaleString()} 
                        label="Active Citizens" 
                        color="border-blue-600"
                    />
                    <StatCard 
                        icon={TrendingUp} 
                        value={`${liveStats.resolvedRate.toFixed(1)}%`} 
                        label="Resolution Rate" 
                        color="border-green-600"
                    />
                    <StatCard 
                        icon={Clock4} 
                        value={`${liveStats.avgResolutionTimeDays.toFixed(1)} Days`} 
                        label="Avg. Resolution Time" 
                        color="border-yellow-600"
                    />
                    <StatCard 
                        icon={ShieldCheck} 
                        value={totalComplaints.toLocaleString()} 
                        label="Total Complaints Filed" 
                        color="border-purple-600"
                    />
                </div>

                {/* --- Section 2: Complaint Breakdown --- */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                    
                    {/* Status Breakdown (Left Column) */}
                    <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-lg border-l-4 border-gray-300">
                        <h3 className="text-xl font-bold text-gray-800 mb-6">Complaints by Status</h3>
                        {statusData.map((data, index) => (
                            <StatusBar
                                key={index}
                                status={data.status}
                                count={data.count}
                                color={data.color}
                                icon={data.icon}
                                total={totalComplaints}
                            />
                        ))}
                    </div>

                    {/* Department Performance (Right Column - Table) */}
                    <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg border-l-4 border-gray-300">
                        <h3 className="text-xl font-bold text-gray-800 mb-6">Departmental Workload</h3>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Department</th>
                                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Active Issues</th>
                                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Resolved Issues</th>
                                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Total Handled</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {departmentData.map((dept) => (
                                        <tr key={dept.department} className={`border-l-4 ${dept.color} hover:bg-gray-50 transition-colors`}>
                                            <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{dept.department}</td>
                                            <td className="px-4 py-4 whitespace-nowrap text-sm text-center font-semibold text-red-600">{dept.active.toLocaleString()}</td>
                                            <td className="px-4 py-4 whitespace-nowrap text-sm text-center font-semibold text-green-600">{dept.resolved.toLocaleString()}</td>
                                            <td className="px-4 py-4 whitespace-nowrap text-sm text-center font-bold text-gray-800">{dept.total.toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Footer Note */}
                <div className="mt-10 text-center text-gray-500 text-sm">
                    <p>*Data is updated every 15 minutes. Figures are based on system-verified complaint closures.</p>
                </div>

            </div>
        </div>
    );
};

export default LiveDashboard;
"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
    BarChart3,
    Package,
    ShoppingBag,
    Settings,
    LogOut,
    Search,
    ChevronRight,
    TrendingUp,
    Clock,
    CheckCircle2,
    RefreshCw,
    Trash2
} from 'lucide-react';
import ProductManager from '@/components/ProductManager';
import axios from 'axios';
import { io } from 'socket.io-client';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('overview');
    const [orders, setOrders] = useState<any[]>([]);
    const [stats, setStats] = useState({ revenue: 0, pending: 0, delivered: 0 });
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem('adminToken');
        if (!token) {
            router.push('/admin/login');
            return;
        }

        fetchOrders();

        // Socket.io Setup
        const socket = io(API_URL);
        socket.emit('join_admin');

        socket.on('new_order', (newOrder: any) => {
            setOrders(prev => [newOrder, ...prev]);
            setStats(prev => ({ ...prev, pending: prev.pending + 1 }));

            // Notification Sound
            const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
            audio.play().catch(e => console.log('Audio disabled by browser'));
        });

        socket.on('order_status_update', (updatedOrder: any) => {
            setOrders(prev => prev.map(o => o._id === updatedOrder._id ? updatedOrder : o));
            fetchOrders(); // Refresh stats properly
        });

        return () => {
            socket.disconnect();
        };
    }, []);

    const fetchOrders = async () => {
        const token = localStorage.getItem('adminToken');
        try {
            const res = await axios.get(`${API_URL}/api/orders`, {
                headers: { 'x-auth-token': token }
            });
            setOrders(res.data);
            calculateStats(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Failed to fetch orders');
            setLoading(false);
        }
    };

    const calculateStats = (orderData: any[]) => {
        if (!Array.isArray(orderData)) return;
        const today = new Date().setHours(0, 0, 0, 0);
        const revenue = orderData.reduce((acc, curr) => acc + (curr.totalAmount || 0), 0);
        const pending = orderData.filter(o => o.status === 'pending').length;
        const deliveredToday = orderData.filter(o =>
            o.status === 'delivered' && new Date(o.updatedAt).getTime() >= today
        ).length;

        setStats({ revenue, pending, delivered: deliveredToday });
    };

    const updateStatus = async (id: string, newStatus: string) => {
        const token = localStorage.getItem('adminToken');
        try {
            await axios.put(`${API_URL}/api/orders/${id}/status`, { status: newStatus }, {
                headers: { 'x-auth-token': token }
            });
            // Socket will handle update
        } catch (err) {
            alert('Failed to update status');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        router.push('/admin/login');
    };

    if (loading) return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
            <RefreshCw className="w-8 h-8 text-primary animate-spin" />
        </div>
    );

    return (
        <div className="flex min-h-screen bg-slate-50 font-sans">
            {/* Sidebar */}
            <aside className="w-72 bg-accent text-white p-8 flex flex-col fixed h-full shadow-2xl z-20">
                <div className="flex items-center gap-3 mb-12">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20">B</div>
                    <h1 className="text-xl font-display font-bold tracking-tight">BUSHRA <span className="text-gray-400">ADMIN</span></h1>
                </div>

                <nav className="flex-1 space-y-2">
                    <button
                        onClick={() => setActiveTab('overview')}
                        className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all ${activeTab === 'overview' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                    >
                        <BarChart3 className="w-5 h-5" /> Overview
                    </button>
                    <button
                        onClick={() => setActiveTab('products')}
                        className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all ${activeTab === 'products' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                    >
                        <Package className="w-5 h-5" /> Products
                    </button>
                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all ${activeTab === 'orders' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                    >
                        <ShoppingBag className="w-5 h-5" /> Orders
                    </button>
                    <button
                        onClick={() => setActiveTab('settings')}
                        className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all ${activeTab === 'settings' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                    >
                        <Settings className="w-5 h-5" /> Settings
                    </button>
                </nav>

                <button onClick={handleLogout} className="flex items-center gap-4 px-4 py-4 text-gray-400 hover:text-red-400 transition-colors mt-auto font-bold">
                    <LogOut className="w-5 h-5" /> Logout
                </button>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-72 p-12">
                <header className="flex justify-between items-center mb-12">
                    <div>
                        <h2 className="text-4xl font-display font-black text-gray-900 capitalize mb-2">{activeTab}</h2>
                        <p className="text-gray-400 font-medium">Bushra Chicken Centre Management Suite</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                            <input type="text" placeholder="Quick search..." className="pl-12 pr-6 py-4 bg-white border border-gray-100 rounded-2xl focus:outline-none shadow-sm w-80 font-medium" />
                        </div>
                    </div>
                </header>

                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                    {activeTab === 'overview' && (
                        <div className="space-y-12">
                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-xl hover:shadow-primary/5 transition-all">
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="w-16 h-16 bg-rose-50 text-primary rounded-2xl flex items-center justify-center">
                                            <TrendingUp className="w-8 h-8" />
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 uppercase text-xs font-black tracking-widest mb-2">Total Revenue</p>
                                        <h3 className="text-5xl font-display font-black text-gray-900">₹{stats.revenue.toLocaleString()}</h3>
                                    </div>
                                </div>

                                <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-primary/5 transition-all">
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="w-16 h-16 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center">
                                            <Clock className="w-8 h-8" />
                                        </div>
                                        <span className="text-orange-500 text-sm font-black bg-orange-50 px-4 py-2 rounded-full">{stats.pending} New</span>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 uppercase text-xs font-black tracking-widest mb-2">Pending Orders</p>
                                        <h3 className="text-5xl font-display font-black text-gray-900">{stats.pending}</h3>
                                    </div>
                                </div>

                                <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-primary/5 transition-all">
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="w-16 h-16 bg-green-50 text-green-500 rounded-2xl flex items-center justify-center">
                                            <CheckCircle2 className="w-8 h-8" />
                                        </div>
                                        <span className="text-green-500 text-sm font-black bg-green-50 px-4 py-2 rounded-full">Today</span>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 uppercase text-xs font-black tracking-widest mb-2">Delivered Today</p>
                                        <h3 className="text-5xl font-display font-black text-gray-900">{stats.delivered}</h3>
                                    </div>
                                </div>
                            </div>

                            {/* Recent Orders List */}
                            <div className="bg-white rounded-[48px] shadow-sm border border-gray-100 overflow-hidden">
                                <div className="p-10 border-b flex justify-between items-center bg-gray-50/50">
                                    <h3 className="text-2xl font-black text-gray-900">Recent Activity</h3>
                                    <button onClick={() => setActiveTab('orders')} className="text-sm font-black text-primary hover:underline flex items-center gap-2">View Full Log <ChevronRight className="w-5 h-5" /></button>
                                </div>
                                <div className="p-10">
                                    <div className="space-y-10">
                                        {Array.isArray(orders) && orders.slice(0, 5).map((order) => (
                                            <div key={order._id} className="flex items-center justify-between group cursor-pointer" onClick={() => setActiveTab('orders')}>
                                                <div className="flex items-center gap-6">
                                                    <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center font-black text-slate-400 text-xl group-hover:bg-primary/10 group-hover:text-primary transition-colors">#{order._id.slice(-4)}</div>
                                                    <div>
                                                        <p className="text-lg font-black text-gray-900 mb-1 group-hover:text-primary transition-colors">Order from {order.customerName}</p>
                                                        <p className="text-sm text-gray-400 font-medium italic">{new Date(order.createdAt).toLocaleTimeString()} • {order.address}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-xl font-black text-gray-900 mb-1">₹{order.totalAmount}</p>
                                                    <span className={`text-[12px] uppercase font-black px-3 py-1 rounded-lg ${order.status === 'pending' ? 'text-orange-500 bg-orange-50' :
                                                        order.status === 'confirmed' ? 'text-blue-500 bg-blue-50' :
                                                            order.status === 'delivered' ? 'text-green-500 bg-green-50' : 'text-red-500 bg-red-50'
                                                        }`}>{order.status}</span>
                                                </div>
                                            </div>
                                        ))}
                                        {(!Array.isArray(orders) || orders.length === 0) && <p className="text-center text-gray-400">No recent activity</p>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'products' && (
                        <ProductManager />
                    )}

                    {activeTab === 'orders' && (
                        <div className="space-y-6">
                            {orders.length > 0 ? (
                                <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden">
                                    <table className="w-full text-left">
                                        <thead className="bg-gray-50 uppercase text-[10px] font-black tracking-widest text-gray-400">
                                            <tr>
                                                <th className="px-8 py-4">Order ID</th>
                                                <th className="px-8 py-4">Customer</th>
                                                <th className="px-8 py-4">Items</th>
                                                <th className="px-8 py-4">Total</th>
                                                <th className="px-8 py-4">Status</th>
                                                <th className="px-8 py-4 text-right">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-50">
                                            {Array.isArray(orders) && orders.map((order) => (
                                                <tr key={order._id} className="group hover:bg-slate-50 transition-colors">
                                                    <td className="px-8 py-6 font-mono text-sm text-gray-400">#{order._id.slice(-8)}</td>
                                                    <td className="px-8 py-6">
                                                        <p className="font-bold text-gray-900">{order.customerName}</p>
                                                        <p className="text-xs text-gray-400">{order.phoneNumber}</p>
                                                    </td>
                                                    <td className="px-8 py-6">
                                                        <div className="flex flex-wrap gap-1">
                                                            {Array.isArray(order.items) && order.items.map((item: any, idx: number) => (
                                                                <span key={idx} className="inline-block px-2 py-1 bg-gray-100 rounded-md text-[10px] font-bold text-gray-600">
                                                                    {item.quantity}x {item.name}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-6 font-bold text-gray-900">₹{order.totalAmount}</td>
                                                    <td className="px-8 py-6">
                                                        <span className={`text-[10px] uppercase font-black px-3 py-1 rounded-full ${order.status === 'pending' ? 'text-orange-500 bg-orange-50' :
                                                            order.status === 'confirmed' ? 'text-blue-500 bg-blue-50' :
                                                                order.status === 'delivered' ? 'text-green-500 bg-green-50' : 'text-red-500 bg-red-50'
                                                            }`}>{order.status}</span>
                                                    </td>
                                                    <td className="px-8 py-6 text-right">
                                                        <div className="flex items-center justify-end gap-3">
                                                            <select
                                                                className="text-xs font-bold bg-transparent border-0 focus:ring-0 cursor-pointer text-primary"
                                                                value={order.status}
                                                                onChange={(e) => updateStatus(order._id, e.target.value)}
                                                            >
                                                                <option value="pending">Set Pending</option>
                                                                <option value="confirmed">Set Confirmed</option>
                                                                <option value="delivered">Set Delivered</option>
                                                                <option value="cancelled">Set Cancelled</option>
                                                            </select>
                                                            <button
                                                                onClick={async () => {
                                                                    if (confirm('Delete this order?')) {
                                                                        const token = localStorage.getItem('adminToken');
                                                                        await axios.delete(`${API_URL}/api/orders/${order._id}`, { headers: { 'x-auth-token': token } });
                                                                        fetchOrders();
                                                                    }
                                                                }}
                                                                className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="bg-white p-20 rounded-[48px] border border-gray-100 shadow-sm text-center">
                                    <div className="w-24 h-24 bg-blue-50 text-blue-500 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner">
                                        <ShoppingBag className="w-12 h-12" />
                                    </div>
                                    <h3 className="text-3xl font-black text-gray-900 mb-4">No Orders Yet</h3>
                                    <p className="text-gray-400 max-w-sm mx-auto font-medium">Orders placed by customers will appear here in real-time. Start promoting your shop!</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'settings' && (
                        <div className="max-w-2xl bg-white p-12 rounded-[48px] border border-gray-100 shadow-sm">
                            <h3 className="text-2xl font-black mb-8">Admin Settings</h3>
                            <div className="space-y-8">
                                <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                                    <p className="text-sm font-bold text-gray-500 mb-2 uppercase tracking-widest">Account Information</p>
                                    <p className="text-lg font-black text-gray-900">Username: admin</p>
                                    <p className="text-xs text-gray-400 mt-1">Contact developer to change root credentials.</p>
                                </div>

                                <div className="p-6 bg-blue-50 rounded-3xl border border-blue-100">
                                    <p className="text-sm font-bold text-blue-500 mb-2 uppercase tracking-widest">System Status</p>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                        <p className="text-lg font-black text-blue-900">API Connection Active</p>
                                    </div>
                                    <p className="text-xs text-blue-400 mt-1">Real-time order tracking enabled.</p>
                                </div>

                                <button
                                    onClick={() => alert('Feature coming soon: Password Change UI')}
                                    className="w-full py-4 bg-white border-2 border-dashed border-gray-200 rounded-3xl text-gray-400 font-bold hover:border-primary hover:text-primary transition-all"
                                >
                                    Change Security Key (Coming Soon)
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

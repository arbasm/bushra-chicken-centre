"use client";
import React, { useState } from 'react';
import { X, ShoppingCart, Trash2, Send } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

interface CartProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function Cart({ isOpen, onClose }: CartProps) {
    const { items, total, removeItem, clearCart } = useCartStore();
    const [customerName, setCustomerName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [address, setAddress] = useState('');
    const [loading, setLoading] = useState(false);
    const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const getGeolocation = () => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                });
            },
            () => {
                // Fallback or alert if denied
                alert("Please enable location to verify delivery radius.");
            }
        );
    };

    const handleCheckout = async () => {
        if (!customerName || !address || !phoneNumber) {
            alert("Please enter name, phone, and address");
            return;
        }

        if (!location) {
            alert("Please allow location access to verify delivery.");
            getGeolocation();
            return;
        }

        setLoading(true);

        try {
            // 1. Save to Database
            const orderPayload = {
                customerName,
                phoneNumber,
                address,
                items,
                totalAmount: total,
                location: location
            };

            const res = await fetch(`${API_URL}/api/orders`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderPayload)
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'Failed to save order');
            }

            const savedOrder = await res.json();

            // 2. Build WhatsApp Message
            const orderText = items.map(item => `- ${item.name} (${item.quantity}${item.unit})`).join('%0A');
            const message = `*NEW ORDER - BUSHRA CHICKEN CENTRE*%0A%0A*Order ID:* ${savedOrder._id.slice(-6)}%0A*Customer:* ${customerName}%0A*Phone:* ${phoneNumber}%0A*Address:* ${address}%0A%0A*Items:*%0A${orderText}%0A%0A*Total:* ₹${total}%0A%0APlease confirm my order!`;

            const whatsappUrl = `https://wa.me/918867929264?text=${message}`;
            window.open(whatsappUrl, '_blank');

            clearCart();
            setLoading(false);
            onClose();
            alert("Order placed successfully! Redirecting to WhatsApp for confirmation.");
        } catch (err: any) {
            alert(err.message || "Something went wrong during checkout.");
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] overflow-hidden">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

            <div className="absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl animate-in slide-in-from-right duration-300">
                <div className="flex flex-col h-full">
                    <div className="p-6 border-b flex items-center justify-between bg-primary text-white">
                        <div className="flex items-center gap-3">
                            <ShoppingCart className="w-6 h-6" />
                            <h2 className="text-xl font-bold">Your Cart</h2>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6">
                        {items.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-gray-500">
                                <ShoppingCart className="w-16 h-16 mb-4 opacity-20" />
                                <p className="text-lg">Your cart is empty</p>
                                <button onClick={onClose} className="mt-4 text-primary font-bold hover:underline">Start Shopping</button>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {items.map((item) => (
                                    <div key={item._id} className="flex gap-4 items-center p-2 rounded-2xl hover:bg-gray-50 transition-colors group">
                                        <img src={item.image} className="w-20 h-20 rounded-xl object-cover" />
                                        <div className="flex-1">
                                            <h3 className="font-bold text-gray-900">{item.name}</h3>
                                            <p className="text-sm text-gray-500">{item.quantity} {item.unit} x ₹{item.price}</p>
                                            <p className="text-primary font-bold">₹{item.price * item.quantity}</p>
                                        </div>
                                        <button onClick={() => removeItem(item._id)} className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {items.length > 0 && (
                        <div className="p-6 border-t bg-gray-50">
                            <div className="mb-6 space-y-4">
                                <div>
                                    <label className="text-xs font-black uppercase text-gray-400 mb-2 block">Delivery Details</label>
                                    <input
                                        type="text"
                                        placeholder="Your Full Name"
                                        value={customerName}
                                        onChange={(e) => setCustomerName(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm mb-2"
                                    />
                                    <input
                                        type="tel"
                                        placeholder="Phone Number"
                                        value={phoneNumber}
                                        onChange={(e) => setPhoneNumber(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm mb-2"
                                    />
                                    <textarea
                                        placeholder="Detailed Address (Must be within 5km)"
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm h-24 mb-2"
                                    />
                                    {!location && (
                                        <button
                                            onClick={getGeolocation}
                                            className="w-full py-2 text-xs font-bold text-primary bg-primary/5 rounded-lg border border-primary/10 border-dashed hover:bg-primary/10 transition-colors"
                                        >
                                            📍 Click to verify delivery location
                                        </button>
                                    )}
                                    {location && (
                                        <p className="text-[10px] text-green-600 font-bold flex items-center gap-1">
                                            ✅ Location verified
                                        </p>
                                    )}
                                </div>
                                <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm">
                                    <span className="text-gray-500 font-medium">Grand Total</span>
                                    <span className="text-2xl font-black text-primary font-display">₹{total}</span>
                                </div>
                            </div>

                            <button
                                onClick={handleCheckout}
                                disabled={loading}
                                className="w-full btn-primary !py-4 text-lg shadow-lg shadow-primary/30"
                            >
                                {loading ? 'Processing...' : (
                                    <>
                                        Confirm & Send to WhatsApp <Send className="w-5 h-5 ml-2" />
                                    </>
                                )}
                            </button>
                            <p className="text-center text-[10px] text-gray-400 mt-4 uppercase font-bold tracking-widest">Secure Checkout via WhatsApp Business</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

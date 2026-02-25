"use client";
import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, Check, X, Package } from 'lucide-react';
import axios from 'axios';

export default function ProductManager() {
    const [products, setProducts] = useState<any[]>([]);
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        unit: 'kg',
        category: 'Fresh Chicken',
        image: '',
        description: ''
    });

    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await axios.get(`${API_URL}/api/products`);
            setProducts(res.data);
        } catch (err) {
            console.error('Failed to fetch products');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem('adminToken');
        try {
            if (editingId) {
                await axios.put(`${API_URL}/api/products/${editingId}`, formData, {
                    headers: { 'x-auth-token': token }
                });
            } else {
                await axios.post(`${API_URL}/api/products`, formData, {
                    headers: { 'x-auth-token': token }
                });
            }
            setIsAdding(false);
            setEditingId(null);
            setFormData({ name: '', price: '', unit: 'kg', category: 'Fresh Chicken', image: '', description: '' });
            fetchProducts();
        } catch (err) {
            alert(editingId ? 'Failed to update product' : 'Failed to add product');
        }
    };

    const handleEditClick = (product: any) => {
        setFormData({
            name: product.name,
            price: product.price.toString(),
            unit: product.unit,
            category: product.category,
            image: product.image,
            description: product.description || ''
        });
        setEditingId(product._id);
        setIsAdding(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return;
        const token = localStorage.getItem('adminToken');
        try {
            await axios.delete(`${API_URL}/api/products/${id}`, {
                headers: { 'x-auth-token': token }
            });
            fetchProducts();
        } catch (err) {
            alert('Failed to delete product');
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    <Package className="w-6 h-6 text-primary" /> Product Inventory
                </h3>
                <button
                    onClick={() => {
                        setIsAdding(!isAdding);
                        if (isAdding) {
                            setEditingId(null);
                            setFormData({ name: '', price: '', unit: 'kg', category: 'Fresh Chicken', image: '', description: '' });
                        }
                    }}
                    className="btn-primary !py-2 !px-4 text-sm"
                >
                    {isAdding ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    {isAdding ? 'Cancel' : 'Add New Product'}
                </button>
            </div>

            {isAdding && (
                <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-xl animate-in fade-in slide-in-from-top-4 duration-300">
                    <h4 className="text-lg font-bold mb-6">{editingId ? 'Edit Product' : 'Add New Product'}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <input
                            placeholder="Product Name"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                        <input
                            placeholder="Price (₹)"
                            type="number"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            required
                        />
                        <select
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                            value={formData.unit}
                            onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                        >
                            <option value="kg">Per Kilogram (kg)</option>
                            <option value="piece">Per Piece</option>
                        </select>
                        <select
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        >
                            <option value="Fresh Chicken">Fresh Chicken</option>
                            <option value="Frozen Chicken">Frozen Chicken</option>
                            <option value="Special Cuts">Special Cuts</option>
                            <option value="Eggs">Eggs</option>
                        </select>
                        <input
                            placeholder="Image URL (Unsplash/etc)"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20 col-span-2"
                            value={formData.image}
                            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                            required
                        />
                        <textarea
                            placeholder="Product Description"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20 col-span-2 h-24"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>
                    <button type="submit" className="btn-primary w-full">{editingId ? 'Update Product' : 'Save Product'}</button>
                </form>
            )}

            <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 uppercase text-[10px] font-black tracking-widest text-gray-400">
                        <tr>
                            <th className="px-8 py-4">Product</th>
                            <th className="px-8 py-4">Category</th>
                            <th className="px-8 py-4">Price</th>
                            <th className="px-8 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {Array.isArray(products) && products.map((product) => (
                            <tr key={product._id} className="group hover:bg-slate-50 transition-colors">
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-4">
                                        <img src={product.image} className="w-12 h-12 rounded-xl object-cover" alt={product.name} />
                                        <span className="font-bold text-gray-900">{product.name}</span>
                                    </div>
                                </td>
                                <td className="px-8 py-6 text-sm text-gray-500 font-medium">{product.category}</td>
                                <td className="px-8 py-6 font-bold text-gray-900 font-display">₹{product.price} / {product.unit}</td>
                                <td className="px-8 py-6 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => handleEditClick(product)}
                                            className="p-2 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-lg"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(product._id)}
                                            className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg"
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
        </div>
    );
}

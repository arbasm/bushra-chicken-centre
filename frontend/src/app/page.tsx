"use client";
import React from 'react';
import Navbar from '@/components/Navbar';
import ProductCard from '@/components/ProductCard';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowRight, Truck, ShieldCheck, Clock, Phone } from 'lucide-react';


export default function Home() {
  const [products, setProducts] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

  React.useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${API_URL}/api/products`);
        if (!res.ok) throw new Error('API failed');
        const data = await res.json();

        // Fallback to mock data if DB is empty for demo/test
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data);
        } else {
          setProducts(MOCK_FALLBACK);
        }
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch products, using fallback:', err);
        setProducts(MOCK_FALLBACK);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const MOCK_FALLBACK = [
    {
      _id: '1',
      name: "Premium Whole Chicken",
      price: 320,
      image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&q=80&w=1000",
      unit: "kg",
      category: "Fresh Chicken"
    },
    {
      _id: '2',
      name: "Chicken Drumsticks",
      price: 380,
      image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&q=80&w=1000",
      unit: "kg",
      category: "Fresh Chicken"
    },
    {
      _id: '3',
      name: "Fresh Farm Eggs (12pk)",
      price: 90,
      image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&q=80&w=1000",
      unit: "piece",
      category: "Eggs"
    }
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 md:px-12 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-primary/5 rounded-bl-[200px]" />

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary font-bold rounded-full text-sm mb-6">
              🚚 Fast Delivery within 5km
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-black text-accent mb-6 leading-[1.1]">
              Fresh <span className="text-primary italic">Halal</span> Chicken Delivered Daily.
            </h1>
            <p className="text-lg text-gray-600 mb-10 max-w-lg">
              Experience the finest quality chicken, cleaned and cut to perfection. From our farm to your kitchen in under 60 minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#menu" className="btn-primary text-lg px-8">
                Order Online Now <ChevronRight className="w-5 h-5" />
              </a>
              <a href="#about" className="flex items-center gap-2 font-bold text-accent hover:text-primary transition-colors px-6">
                Learn More <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            <div className="mt-12 flex gap-8">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">Free Shipping</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">100% Halal</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">60 Min Delivery</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl rotate-3">
              <img
                src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=1000"
                alt="Fresh Fried Chicken"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 z-20 bg-white p-6 rounded-3xl shadow-xl flex items-center gap-4">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white font-bold">4.9</div>
              <div>
                <p className="text-xs text-gray-400 uppercase font-black">Average Rating</p>
                <p className="font-bold">Over 2,000+ Happy Customers</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-display font-black text-gray-900 mb-4 tracking-tight">Our Quality Menu</h2>
            <p className="text-gray-500 max-w-md">Choose from our wide range of fresh chicken and egg products. Selected with care for your health.</p>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-4 md:pb-0">
            {['All', 'Fresh Chicken', 'Frozen Chicken', 'Special Cuts', 'Eggs'].map((cat, i) => (
              <button key={cat} className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-bold transition-all ${i === 0 ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-100'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {loading ? (
            [1, 2, 3, 4].map(i => <div key={i} className="h-64 bg-gray-200 animate-pulse rounded-3xl"></div>)
          ) : Array.isArray(products) ? (
            products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <div className="col-span-full text-center py-10 bg-white rounded-3xl border border-dashed border-gray-200">
              <p className="text-gray-400 font-medium">Failed to load products. Please try again later.</p>
            </div>
          )}
        </div>
      </section>
      {/* About Section */}
      <section id="about" className="py-24 px-6 md:grid-cols-2 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=1000"
              className="rounded-[40px] shadow-2xl relative z-10"
              alt="Fresh Raw Chicken"
            />
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-full -z-10 blur-3xl" />
          </div>
          <div>
            <span className="text-primary font-black uppercase tracking-[0.2em] text-sm mb-4 block">Owner: Mohammed Gouse</span>
            <h2 className="text-4xl md:text-5xl font-display font-black text-gray-900 mb-8 leading-tight">
              Quality You Can Trust, <span className="text-primary">Halal</span> You Can Verify.
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Bushra Chicken Centre, professionally managed by Mohammed Gouse, is dedicated to providing the freshest, highest-quality halal chicken to the Nyanappanahalli community. We source only the best birds, ensuring they are raised ethically and processed according to strict halal standards.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-gray-900 mb-2">24/7 Service</h4>
                <p className="text-sm text-gray-500">Always open to serve your needs.</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-2">100% Halal</h4>
                <p className="text-sm text-gray-500">Strict adherence to traditional standards.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 md:px-12 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary font-black uppercase tracking-[0.2em] text-sm mb-4 block">Get In Touch</span>
            <h2 className="text-4xl md:text-5xl font-display font-black text-gray-900">Visit Our Store</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-[32px] shadow-sm hover:shadow-xl transition-all border border-gray-100">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Location</h3>
              <p className="text-gray-500 text-sm">Nyanappanahalli, Hulimavu, Begur, Bangalore</p>
            </div>
            <div className="bg-white p-8 rounded-[32px] shadow-sm hover:shadow-xl transition-all border border-gray-100">
              <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary mb-6">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Opening Hours</h3>
              <p className="text-gray-500 text-sm">Mon - Sun: 24 Hours Open</p>
              <p className="text-xs text-secondary font-bold mt-2 italic">Open 365 Days</p>
            </div>
            <div className="bg-white p-8 rounded-[32px] shadow-sm hover:shadow-xl transition-all border border-gray-100">
              <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-6">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Contact</h3>
              <p className="text-gray-500 text-sm">Phone: +91 88679 29264</p>
              <p className="text-gray-500 text-sm">Mohammed Gouse</p>
            </div>
          </div>

          {/* Map */}
          <div className="mt-12 w-full h-96 rounded-[40px] overflow-hidden bg-gray-200 relative shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.346857640539!2d77.6163!3d12.8716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae150d75a7fc8d%3A0xe6f0417273397985!2sNyanappa%20Halli%2C%20Hulimavu%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1708780000000!5m2!1sen!2sin"
              className="w-full h-full border-0"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-accent text-white py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <img src="/logo.png" className="h-10 w-auto" alt="Logo" />
            <span className="font-display font-black text-xl tracking-tight">BUSHRA <span className="text-primary">CHICKEN</span></span>
          </div>
          <p className="text-gray-400 text-sm">© 2026 Bushra Chicken Centre. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm font-bold">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm font-bold">Terms of Service</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAdminRegisterMutation } from '../redux/apis/adminApi';
import { ShieldCheck, Mail, Lock, ArrowRight, CheckCircle2, Eye, EyeOff, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const AdminRegister = () => {
    const [formData, setFormData] = useState({ email: '', password: '', confirmPassword: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [register, { isLoading }] = useAdminRegisterMutation();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            return toast.error('Passwords do not match');
        }

        try {
            await register({ email: formData.email, password: formData.password }).unwrap();
            toast.success('Admin account created successfully!');
            navigate('/admin/login');
        } catch (err) {
            toast.error(err.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6 relative overflow-hidden font-sans">
            {/* Animated Background Mesh */}
            <div className="absolute inset-0 z-0">
                <motion.div 
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                    transition={{ duration: 20, repeat: Infinity }}
                    className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px]" 
                />
                <motion.div 
                    animate={{ scale: [1.2, 1, 1.2], rotate: [90, 0, 90] }}
                    transition={{ duration: 15, repeat: Infinity }}
                    className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[120px]" 
                />
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-lg relative z-10"
            >
                <div className="bg-slate-900/60 backdrop-blur-3xl border border-slate-800 p-10 md:p-12 rounded-[3.5rem] shadow-2xl shadow-blue-900/20">
                    <div className="text-center mb-10">
                        <motion.div 
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
                            className="inline-flex p-5 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white mb-8 shadow-xl shadow-blue-500/20"
                        >
                            <ShieldCheck size={36} />
                        </motion.div>
                        
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 mb-4">
                            <Sparkles size={12} className="text-blue-400" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">System Initialization</span>
                        </div>
                        
                        <h1 className="text-4xl font-black text-white tracking-tight mb-2">Initialize Admin.</h1>
                        <p className="text-slate-400 font-medium text-sm">Create a secure administrative gateway</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">Admin Email</label>
                            <div className="relative group">
                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={18} />
                                <input 
                                    type="email" 
                                    required
                                    className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl py-4 pl-14 pr-6 text-white outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-700 font-bold"
                                    placeholder="admin@thejobsearch.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">Access Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={18} />
                                <input 
                                    type={showPassword ? 'text' : 'password'} 
                                    required
                                    className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl py-4 pl-14 pr-14 text-white outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-700 font-bold"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                                <button 
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">Confirm Access</label>
                            <div className="relative group">
                                <CheckCircle2 className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={18} />
                                <input 
                                    type={showPassword ? 'text' : 'password'} 
                                    required
                                    className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl py-4 pl-14 pr-14 text-white outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-700 font-bold"
                                    placeholder="••••••••"
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                />
                            </div>
                        </div>

                        <motion.button 
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit" 
                            disabled={isLoading}
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-blue-900/20 disabled:opacity-50 mt-10"
                        >
                            {isLoading ? 'Configuring System...' : 'Initialize Administrator'}
                            <ArrowRight size={20} />
                        </motion.button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-slate-800/50 text-center">
                        <p className="text-slate-500 font-bold text-sm">
                            Already configured? 
                            <Link to="/admin/login" className="text-blue-400 hover:text-blue-300 font-black ml-2 underline decoration-2 underline-offset-8">
                                Sign In Here
                            </Link>
                        </p>
                    </div>
                </div>

                <div className="mt-10 text-center text-slate-700 text-[10px] font-black uppercase tracking-[0.3em]">
                    TheSearchJob Enterprise Administration Hub
                </div>
            </motion.div>
        </div>
    );
};

export default AdminRegister;

import { Link, useLocation } from 'react-router-dom';
import { Briefcase, Mail, Phone, MapPin, Globe, Send, Instagram, Twitter, Linkedin, Facebook, Sparkles } from 'lucide-react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import logo from '../assets/logo.png';

const Footer = () => {
    const { role } = useSelector(state => state.auth);
    const location = useLocation();

    if (role === 'admin' && location.pathname.startsWith('/admin/dashboard')) return null;

    return (
        <footer className="bg-slate-950 text-slate-400 pt-32 pb-12 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] -z-0" />
            
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
                    
                    {/* Brand & Mission */}
                    <div className="lg:col-span-4 space-y-8">
                        <Link to="/" className="flex items-center gap-3 group">
                            <div className="bg-white w-12 h-12 rounded-2xl shadow-lg shadow-indigo-900/20 flex items-center justify-center p-1.5 border border-slate-900">
                                <img src={logo} alt="TheSearchJob" className="w-full h-full object-contain" />
                            </div>
                            <span className="text-2xl font-black tracking-tighter text-white">
                                TheSearchJob<span className="text-indigo-500">.</span>
                            </span>
                        </Link>
                        <p className="text-lg font-medium leading-relaxed text-slate-400 max-w-sm">
                            The world's most advanced AI-powered career platform. Connecting elite talent with industry leaders.
                        </p>
                        <div className="flex gap-4">
                            {[Twitter, Linkedin, Instagram, Facebook].map((Icon, i) => (
                                <motion.a 
                                    key={i} 
                                    href="#!" 
                                    onClick={(e) => e.preventDefault()}
                                    whileHover={{ y: -5, scale: 1.1 }}
                                    className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 hover:bg-indigo-600 hover:text-white hover:border-indigo-500 transition-all shadow-xl"
                                >
                                    <Icon size={20} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Columns */}
                    <div className="lg:col-span-4 grid grid-cols-2 gap-8">
                        <div>
                            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-8 flex items-center gap-2">
                                <Briefcase size={14} className="text-indigo-500" /> Platform
                            </h4>
                            <ul className="space-y-4 font-bold text-sm">
                                {[
                                    { label: 'Discover Jobs', path: '/' },
                                    { label: 'Company Search', path: '/companies' },
                                    { label: 'Success Stories', path: '/about' },
                                    { label: 'Post a Job', path: '/post-job' },
                                    { label: 'Salary Insights', path: '/' }
                                ].map((item) => (
                                    <li key={item.label}>
                                        <Link to={item.path} className="hover:text-indigo-400 transition-all flex items-center gap-2 group">
                                            <div className="w-1.5 h-1.5 bg-slate-800 rounded-full group-hover:bg-indigo-500 transition-all" />
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-8">Support</h4>
                            <ul className="space-y-4 font-bold text-sm">
                                {[
                                    { label: 'Help Center', path: '/contact' },
                                    { label: 'API Docs', path: '/contact' },
                                    { label: 'Community', path: '/about' },
                                    { label: 'Trust & Safety', path: '/terms' },
                                    { label: 'Contact Hub', path: '/contact' }
                                ].map((item) => (
                                    <li key={item.label}>
                                        <Link to={item.path} className="hover:text-indigo-400 transition-all">{item.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div className="lg:col-span-4 space-y-8">
                        <h4 className="text-white font-black text-sm uppercase tracking-widest">Join our Newsletter</h4>
                        <p className="text-sm font-medium text-slate-500">Get weekly career tips and top job alerts directly in your inbox.</p>
                        <div className="flex p-1.5 bg-slate-900 border border-slate-800 rounded-2xl focus-within:border-indigo-600 transition-all">
                            <input 
                                type="email" 
                                placeholder="Enter your email" 
                                className="bg-transparent border-none outline-none px-4 py-3 flex-grow text-sm font-bold text-white placeholder:text-slate-700"
                            />
                            <button 
                                onClick={() => {
                                    import('react-hot-toast').then(t => t.default.success('Subscribed successfully!', {
                                        style: { borderRadius: '15px', background: '#1e293b', color: '#fff', fontSize: '12px', fontWeight: 'bold' }
                                    }));
                                }}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl transition-all shadow-lg shadow-indigo-900/50"
                            >
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col md:flex-row items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em]">
                        <p><Link to="/admin/login" className="hover:text-slate-700 transition-colors">©</Link> {new Date().getFullYear()} TheSearchJob Lab. All rights reserved.</p>
                        <div className="flex gap-6">
                            <Link to="/terms" className="hover:text-white transition-colors">Privacy Policy</Link>
                            <Link to="/terms" className="hover:text-white transition-colors">Terms of Use</Link>
                            <Link to="/terms" className="hover:text-white transition-colors">Cookie Settings</Link>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-600">
                        <Globe size={14} /> Global / English
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

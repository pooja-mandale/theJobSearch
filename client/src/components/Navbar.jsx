import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import { useGetProfileQuery } from '../redux/apis/userApi';
import { Briefcase, User, LogOut, Menu, X, Sparkles, ChevronDown, Plus, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo.png';

const Navbar = () => {
    const { user: authUser, role } = useSelector(state => state.auth);
    const { data: profile } = useGetProfileQuery(undefined, { skip: !authUser });
    const user = profile || authUser;
    
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
        setIsOpen(false);
    };

    if ((role === 'admin' && location.pathname.startsWith('/admin/dashboard')) || (role === 'employer' && location.pathname.startsWith('/employer/dashboard'))) return null;

    const navLinks = role === 'seeker' 
        ? [
            { name: 'Find Jobs', path: '/' },
            { name: 'My Applications', path: '/profile' },
            { name: 'Companies', path: '/companies' },
            { name: 'About Us', path: '/about' },
            { name: 'Contact Us', path: '/contact' },
        ]
        : role === 'employer'
        ? [
            { name: 'Post a Job', path: '/post-job' },
            { name: 'Dashboard', path: '/employer/dashboard' },
            { name: 'Profile', path: '/profile' },
            { name: 'Contact Us', path: '/contact' },
        ]
        : [
            { name: 'Discover Jobs', path: '/' },
            { name: 'Companies', path: '/companies' },
            { name: 'About Us', path: '/about' },
            { name: 'Contact Hub', path: '/contact' },
        ];

    return (
        <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
            scrolled 
            ? 'bg-white/70 backdrop-blur-2xl border-b border-slate-100/50 py-3 shadow-xl shadow-indigo-500/5' 
            : 'bg-transparent py-6'
        }`}>
            <div className="container mx-auto px-6 max-w-7xl flex justify-between items-center">

                {/* Brand Logo */}
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="w-12 h-12 bg-white rounded-2xl shadow-lg shadow-indigo-100 flex items-center justify-center p-1.5 group-hover:rotate-6 transition-transform duration-300 overflow-hidden border border-slate-50">
                        <img src={logo} alt="TheSearchJob" className="w-full h-full object-contain" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-2xl font-black tracking-tighter text-slate-900 leading-none">
                            TheSearchJob<span className="text-[#7c3aed]">.</span>
                        </span>
                        <span className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-400 mt-0.5">Talent Hub</span>
                    </div>
                </Link>

                {/* Navigation Links */}
                <div className="hidden lg:flex items-center gap-10">
                    <div className="flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`relative text-[13px] font-black uppercase tracking-widest transition-all hover:text-[#7c3aed] ${
                                    location.pathname === link.path ? 'text-[#7c3aed]' : 'text-slate-500'
                                }`}
                            >
                                {link.name}
                                {location.pathname === link.path && (
                                    <motion.div 
                                        layoutId="nav-underline"
                                        className="absolute -bottom-1.5 left-0 w-full h-0.5 bg-gradient-to-r from-[#7c3aed] to-[#ec4899] rounded-full"
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    <div className="w-px h-6 bg-slate-200 mx-2" />

                    {user ? (
                        <div className="flex items-center gap-4">
                            <Link to="/profile" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#7c3aed]/30 transition-all group">
                                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#ec4899] flex items-center justify-center text-white text-[10px] font-black uppercase overflow-hidden">
                                    {user.profileImage ? (
                                        <img src={`${import.meta.env.VITE_API_URL || 'https://thesearchjob.com'}${user.profileImage}`} alt="" className="w-full h-full object-cover" />
                                    ) : (
                                        user.name?.charAt(0)
                                    )}
                                </div>
                                <span className="text-xs font-black text-slate-700">{user.name}</span>
                            </Link>
                            <button 
                                onClick={handleLogout} 
                                className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                            >
                                <LogOut size={18} />
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-6">
                            <Link to="/login" className="text-xs font-black uppercase tracking-widest text-slate-600 hover:text-[#7c3aed] transition-colors">
                                Login
                            </Link>
                            <Link to="/signup" className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white bg-gradient-to-r from-[#7c3aed] to-[#ec4899] px-8 py-3.5 rounded-2xl hover:shadow-2xl transition-all shadow-xl shadow-[#7c3aed]/20 active:scale-95">
                                Join TheSearchJob
                            </Link>
                        </div>
                    )}
                </div>

                {/* Mobile Interaction */}
                <div className="flex items-center gap-4 lg:hidden">
                    <button 
                        className="text-slate-900 p-2 bg-slate-100 rounded-xl transition-all active:scale-90" 
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="absolute top-full left-0 w-full bg-white border-b border-slate-100 overflow-hidden lg:hidden shadow-2xl"
                    >
                        <div className="p-8 flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <Link 
                                    key={link.name} 
                                    to={link.path} 
                                    className="text-lg font-black text-slate-900 flex justify-between items-center group" 
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                    <ChevronDown className="-rotate-90 text-slate-300 group-hover:text-indigo-600 transition-colors" size={18} />
                                </Link>
                            ))}
                            <div className="h-px bg-slate-50 my-2" />
                            {user ? (
                                <div className="flex flex-col gap-4">
                                    <Link to="/profile" className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl" onClick={() => setIsOpen(false)}>
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#ec4899] flex items-center justify-center text-white font-black">
                                            {user.name?.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-sm font-black text-slate-900">{user.name}</p>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">My Account</p>
                                        </div>
                                    </Link>
                                    <button onClick={handleLogout} className="w-full py-4 text-rose-500 font-black text-center bg-rose-50 rounded-2xl">
                                        Sign Out
                                    </button>
                                </div>
                            ) : (
                                <Link to="/signup" className="w-full py-5 bg-gradient-to-r from-[#7c3aed] to-[#ec4899] text-white rounded-[2rem] font-black text-center shadow-xl shadow-[#7c3aed]/20" onClick={() => setIsOpen(false)}>
                                    Join TheSearchJob Now
                                </Link>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
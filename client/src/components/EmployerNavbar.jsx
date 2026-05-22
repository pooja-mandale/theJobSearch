import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import { Plus, User, LogOut, ChevronLeft } from 'lucide-react';
import logo from '../assets/logo.png';

const EmployerNavbar = () => {
    const { user } = useSelector(state => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <header className="bg-white/70 backdrop-blur-xl border-b border-indigo-50/50 sticky top-0 z-[60]">
            <div className="container mx-auto px-6 py-4 max-w-7xl flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <Link to="/employer/dashboard" className="flex items-center gap-3 group">
                        <div className="bg-white w-10 h-10 rounded-xl shadow-lg shadow-indigo-100 flex items-center justify-center p-1 border border-slate-50 group-hover:rotate-6 transition-transform">
                            <img src={logo} alt="TheSearchJob" className="w-full h-full object-contain" />
                        </div>
                        <div className="hidden sm:block">
                            <h1 className="text-xl font-black text-indigo-950 tracking-tight leading-none">TheSearchJob</h1>
                            <p className="text-[8px] uppercase tracking-[0.3em] font-black text-slate-400 mt-1">Control Center</p>
                        </div>
                    </Link>

                    <nav className="hidden lg:flex items-center gap-6 border-l border-slate-100 pl-8">
                        <Link 
                            to="/employer/dashboard" 
                            className={`text-[10px] font-black uppercase tracking-widest transition-colors ${
                                location.pathname === '/employer/dashboard' ? 'text-indigo-600' : 'text-slate-400 hover:text-indigo-600'
                            }`}
                        >
                            Dashboard
                        </Link>
                        <Link 
                            to="/profile" 
                            className={`text-[10px] font-black uppercase tracking-widest transition-colors ${
                                location.pathname === '/profile' ? 'text-indigo-600' : 'text-slate-400 hover:text-indigo-600'
                            }`}
                        >
                            Profile
                        </Link>
                    </nav>
                </div>

                <div className="flex items-center gap-6">
                    {location.pathname !== '/post-job' && (
                        <Link to="/post-job" className="hidden sm:flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all hover:scale-105 active:scale-95">
                            <Plus size={16} /> Post Job
                        </Link>
                    )}
                    
                    <div className="h-8 w-px bg-slate-100" />

                    <div className="flex items-center gap-3">
                        <div className="text-right hidden md:block">
                            <p className="text-xs font-black text-slate-900 leading-none">{user?.name}</p>
                            <p className="text-[9px] font-bold text-indigo-500 uppercase tracking-widest mt-1">Employer</p>
                        </div>
                        <div className="relative group cursor-pointer">
                            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white text-xs font-black">
                                {user?.name?.charAt(0)}
                            </div>
                            <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                                <Link to="/profile" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 rounded-xl transition-colors">
                                    <User size={14} className="text-indigo-600"/>
                                    <span className="text-xs font-black text-slate-700">Account</span>
                                </Link>
                                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-rose-50 rounded-xl transition-colors text-rose-500">
                                    <LogOut size={14}/>
                                    <span className="text-xs font-black">Logout</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default EmployerNavbar;

import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import { 
    Users, Briefcase, BarChart3, ShieldCheck, LogOut, CheckCircle, 
    XCircle, ChevronRight, Bell, Search, Activity, Target, Menu, X, Trash2, Clock,
    Ban, UserCheck, MessageSquare, ExternalLink, Mail, Phone, Calendar
} from 'lucide-react';
import { 
    useGetStatsQuery, useGetUsersQuery, useGetAdminJobsQuery, 
    useToggleBlockMutation, useUpdateJobStatusMutation, useDeleteJobMutation,
    useGetContactsQuery, useDeleteContactMutation
} from '../redux/apis/adminApi';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo.png';

const AdminDashboard = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/admin/login');
    };

    const menuItems = [
        { name: 'Overview', path: '/admin/dashboard', icon: <BarChart3 size={20} /> },
        { name: 'Users Control', path: '/admin/dashboard/users', icon: <Users size={20} /> },
        { name: 'Job Approvals', path: '/admin/dashboard/jobs', icon: <Briefcase size={20} /> },
        { name: 'Messages', path: '/admin/dashboard/messages', icon: <MessageSquare size={20} /> },
    ];

    return (
        <div className="flex h-screen bg-[#f8fafc] text-slate-900 overflow-hidden font-sans">
            {/* Animated Background Mesh */}
            <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-100 blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-50 blur-[120px]" />
            </div>

            {/* Sidebar Desktop */}
            <aside className="w-72 hidden lg:flex flex-col p-6 z-30 bg-white/70 backdrop-blur-xl border-r border-slate-200/50">
                <LogoSection />
                <Navigation menuItems={menuItems} pathname={location.pathname} />
                <LogoutButton onLogout={handleLogout} />
            </aside>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div 
                            key="mobile-overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
                        />
                        <motion.aside 
                            key="mobile-sidebar"
                            initial={{ x: -300 }} 
                            animate={{ x: 0 }} 
                            exit={{ x: -300 }}
                            className="fixed inset-y-0 left-0 w-72 z-50 bg-white p-6 shadow-2xl lg:hidden flex flex-col"
                        >
                            <div className="flex justify-between items-center mb-8">
                                <LogoSection />
                                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-slate-50 rounded-xl"><X /></button>
                            </div>
                            <Navigation menuItems={menuItems} pathname={location.pathname} setIsMobileMenuOpen={setIsMobileMenuOpen} />
                            <LogoutButton onLogout={handleLogout} />
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Main Content Area */}
            <main className="flex-grow overflow-hidden relative z-10 flex flex-col h-full">
                <header className="sticky top-0 bg-white/60 backdrop-blur-md border-b border-slate-200/50 px-4 lg:px-6 py-4 flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-4">
                        <button className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors" onClick={() => setIsMobileMenuOpen(true)}>
                            <Menu size={20} />
                        </button>
                        <div className="relative group hidden sm:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
                            <input 
                                type="text" 
                                placeholder="Search analytics..." 
                                className="pl-10 pr-4 py-2 bg-slate-100/50 border border-transparent focus:border-indigo-200 focus:bg-white rounded-xl outline-none text-sm w-48 lg:w-80 transition-all" 
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-2 lg:gap-4">
                        <div className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full cursor-pointer transition-colors hidden sm:block">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border-2 border-white"></span>
                        </div>
                        <div className="h-8 w-[1px] bg-slate-200 mx-1 lg:mx-2 hidden sm:block" />
                        <div className="flex items-center gap-3">
                            <div className="text-right hidden md:block">
                                <p className="text-sm font-bold">Admin</p>
                                <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Root Access</p>
                            </div>
                            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-200">
                                A
                            </div>
                        </div>
                    </div>
                </header>

                <div className="p-4 lg:p-10 flex-grow overflow-y-auto">
                    <div className="max-w-7xl mx-auto w-full">
                        <Routes>
                            <Route path="/" element={<StatsView />} />
                            <Route path="/users" element={<UsersView />} />
                            <Route path="/jobs" element={<JobsView />} />
                            <Route path="/messages" element={<MessagesView />} />
                        </Routes>
                    </div>
                </div>
            </main>
        </div>
    );
};

/* --- Sub-Components --- */

const LogoSection = () => (
    <div className="flex items-center gap-3 mb-10 px-2">
        <div className="bg-white p-2 rounded-2xl shadow-indigo-100 shadow-lg w-12 h-12 flex items-center justify-center">
            <img src={logo} alt="TheSearchJob" className="w-full h-full object-contain" />
        </div>
        <h2 className="text-xl font-bold tracking-tight">Admin<span className="text-indigo-600">Portal</span></h2>
    </div>
);

const Navigation = ({ menuItems, pathname, setIsMobileMenuOpen }) => (
    <nav className="flex flex-col gap-1.5 flex-grow">
        {menuItems.map((item) => (
            <Link 
                key={item.name} 
                to={item.path} 
                onClick={() => setIsMobileMenuOpen && setIsMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 group ${
                    pathname === item.path 
                    ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' 
                    : 'text-slate-500 hover:bg-white hover:text-indigo-600 hover:shadow-sm'
                }`}
            >
                <span className={pathname === item.path ? 'text-white' : 'text-slate-400 group-hover:text-indigo-600'}>
                    {item.icon}
                </span>
                <span className="font-semibold text-sm">{item.name}</span>
                {pathname === item.path && (
                    <motion.div layoutId="activeNav" className="ml-auto"><ChevronRight size={14} /></motion.div>
                )}
            </Link>
        ))}
    </nav>
);

const LogoutButton = ({ onLogout }) => (
    <div className="pt-6 border-t border-slate-100 mt-auto">
        <button 
            onClick={onLogout}
            className="flex items-center gap-3 px-4 py-4 rounded-2xl text-slate-400 hover:text-red-500 hover:bg-red-50/50 transition-all w-full font-bold text-sm"
        >
            <LogOut size={20} />
            <span>Sign Out</span>
        </button>
    </div>
);

const StatsView = () => {
    const { data: stats, isLoading } = useGetStatsQuery();

    const statItems = [
        { label: 'Total Users', value: stats?.totalUsers || 0, icon: <Users size={24}/>, color: 'from-blue-500 to-blue-600', shadow: 'shadow-blue-100' },
        { label: 'Live Jobs', value: stats?.totalJobs || 0, icon: <Briefcase size={24}/>, color: 'from-indigo-500 to-indigo-600', shadow: 'shadow-indigo-100' },
        { label: 'Pending Approvals', value: stats?.pendingJobs || 0, icon: <Clock size={24}/>, color: 'from-orange-400 to-orange-500', shadow: 'shadow-orange-100' },
        { label: 'Engagement', value: stats?.totalApplications || 0, icon: <Activity size={24}/>, color: 'from-emerald-500 to-emerald-600', shadow: 'shadow-emerald-100' },
    ];

    if (isLoading) return <LoadingSpinner label="Loading Platform Stats" />;

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="mb-10">
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Analytics Overview</h1>
                <p className="text-slate-500 mt-1 italic font-medium">Real-time metrics and platform performance monitoring.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {statItems.map((item, idx) => (
                    <motion.div 
                        whileHover={{ y: -5 }}
                        key={idx} 
                        className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col gap-4 relative overflow-hidden group transition-all hover:shadow-xl hover:shadow-indigo-500/5"
                    >
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-lg ${item.shadow} group-hover:scale-110 transition-transform`}>
                            {item.icon}
                        </div>
                        <div>
                            <p className="text-slate-400 text-xs font-black uppercase tracking-widest">{item.label}</p>
                            <h3 className="text-3xl font-bold text-slate-900 mt-1">{item.value}</h3>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Platform Health Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl"><Target size={20}/></div>
                        <h2 className="text-lg font-bold">Platform Distribution</h2>
                    </div>
                    <div className="space-y-6">
                        <ProgressBar label="Active Fulfillment Rate" value={stats?.totalJobs ? Math.round((stats.activeJobs / stats.totalJobs) * 100) : 0} color="bg-indigo-500" />
                        <ProgressBar label="Processing Queue Load" value={stats?.totalJobs ? Math.round((stats.pendingJobs / stats.totalJobs) * 100) : 0} color="bg-orange-500" />
                    </div>
                </div>

                <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white flex flex-col justify-between shadow-2xl shadow-indigo-200 relative overflow-hidden group">
                    <div className="relative z-10">
                        <Activity size={32} className="text-indigo-400 mb-6 group-hover:scale-110 transition-transform" />
                        <h3 className="text-xl font-bold mb-2">Live Monitor</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">System is currently processing {stats?.totalApplications || 0} user interactions across the network.</p>
                    </div>
                    <div className="mt-8 pt-6 border-t border-white/10 relative z-10">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
                            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">All Systems Functional</span>
                        </div>
                    </div>
                    <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
                </div>
            </div>
        </motion.div>
    );
};

const ProgressBar = ({ label, value, color }) => (
    <div>
        <div className="flex justify-between mb-2 items-center">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</span>
            <span className="text-sm font-black text-slate-900">{value}%</span>
        </div>
        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
            <motion.div 
                initial={{ width: 0 }} 
                animate={{ width: `${value}%` }} 
                transition={{ duration: 1.5, ease: "anticipate" }}
                className={`${color} h-full rounded-full`} 
            />
        </div>
    </div>
);

const UsersView = () => {
    const { data: users, isLoading } = useGetUsersQuery();
    const [toggleBlock] = useToggleBlockMutation();

    const handleToggle = async (id) => {
        try {
            await toggleBlock(id).unwrap();
            toast.success('User status updated successfully');
        } catch (err) {
            toast.error('Failed to update user status');
        }
    };

    if (isLoading) return <LoadingSpinner label="Synchronizing User Database" />;

    return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">User Management</h1>
                <p className="text-slate-500">Control platform access and moderate user accounts.</p>
            </div>
            
            <div className="bg-white/70 backdrop-blur-sm rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[800px]">
                        <thead>
                            <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-black tracking-[0.2em]">
                                <th className="px-8 py-6">User Profile</th>
                                <th className="px-8 py-6">Email Address</th>
                                <th className="px-8 py-6">Role</th>
                                <th className="px-8 py-6 text-center">Status</th>
                                <th className="px-8 py-6 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {users?.map((user, idx) => (
                                <motion.tr 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    key={user._id} 
                                    className="hover:bg-white/50 transition-colors group"
                                >
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-bold shadow-lg shadow-slate-200 group-hover:scale-110 transition-transform">
                                                {user.name?.charAt(0)}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-bold text-slate-900">{user.name}</span>
                                                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{new Date(user.createdAt).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-slate-500 font-medium text-sm">{user.email}</td>
                                    <td className="px-8 py-6">
                                        <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 w-fit ${user.role === 'employer' ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-600'}`}>
                                            {user.role === 'employer' ? <ShieldCheck size={12}/> : <Target size={12}/>}
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <span className={`inline-flex px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${user.isBlocked ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
                                            {user.isBlocked ? 'Blocked' : 'Active'}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <button 
                                            onClick={() => handleToggle(user._id)}
                                            className={`group/btn flex items-center gap-2 mx-auto font-black text-[10px] uppercase tracking-widest px-4 py-2 rounded-xl transition-all shadow-sm ${user.isBlocked ? 'text-emerald-600 bg-emerald-50 hover:bg-emerald-600 hover:text-white' : 'text-red-600 bg-red-50 hover:bg-red-600 hover:text-white'}`}
                                        >
                                            {user.isBlocked ? <UserCheck size={14}/> : <Ban size={14}/>}
                                            {user.isBlocked ? 'Restore' : 'Suspend'}
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </motion.div>
    );
};

const JobsView = () => {
    const { data: jobs, isLoading } = useGetAdminJobsQuery();
    const [updateStatus] = useUpdateJobStatusMutation();
    const [deleteJob] = useDeleteJobMutation();

    const handleUpdate = async (id, status) => {
        try {
            await updateStatus({ id, status }).unwrap();
            toast.success(`Listing ${status === 'active' ? 'Approved' : 'Rejected'}`);
        } catch (err) {
            toast.error('Operation failed');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure? This will permanently remove the job listing.')) return;
        try {
            await deleteJob(id).unwrap();
            toast.success('Listing permanently removed');
        } catch (err) {
            toast.error('Deletion failed');
        }
    };

    if (isLoading) return <LoadingSpinner label="Fetching Approval Queue" />;

    return (
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Content Moderation</h1>
                <p className="text-slate-500">Approve or reject job listings submitted by employers.</p>
            </div>
            
            <div className="bg-white/70 backdrop-blur-sm rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
                {/* Desktop Table View */}
                <div className="overflow-x-auto hidden lg:block">
                    <table className="w-full text-left min-w-[900px]">
                        <thead>
                            <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-black tracking-[0.2em]">
                                <th className="px-8 py-6">Job Listing</th>
                                <th className="px-8 py-6">Employer Info</th>
                                <th className="px-8 py-6 text-center">Current Status</th>
                                <th className="px-8 py-6 text-center">Moderation Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {jobs?.map((job, idx) => (
                                <motion.tr 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    key={job._id} 
                                    className="hover:bg-white/50 transition-colors"
                                >
                                    <td className="px-8 py-6">
                                        <div className="flex flex-col">
                                            <p className="font-bold text-slate-900 text-base">{job.title}</p>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="flex items-center gap-1 text-indigo-600 font-bold text-[10px] uppercase tracking-wider bg-indigo-50 px-2 py-0.5 rounded-md"><Target size={10}/> {job.location}</span>
                                                <span className="flex items-center gap-1 text-emerald-600 font-bold text-[10px] uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded-md"><Activity size={10}/> {job.salary || 'Competitive'}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="text-sm">
                                            <p className="text-slate-900 font-bold">{job.company}</p>
                                            <div className="flex items-center gap-3 text-slate-400 text-xs mt-1">
                                                <span className="flex items-center gap-1"><Users size={12}/> {job.employer?.name}</span>
                                                {job.employer?.mobile && <span className="flex items-center gap-1"><Phone size={12}/> {job.employer?.mobile}</span>}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <span className={`inline-flex px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border transition-all ${
                                            job.status === 'active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100 shadow-sm shadow-emerald-50' : 
                                            job.status === 'rejected' ? 'bg-red-50 text-red-600 border-red-100 shadow-sm shadow-red-50' : 
                                            'bg-orange-50 text-orange-600 border-orange-100 animate-pulse'
                                        }`}>
                                            {job.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex justify-center gap-3">
                                            {job.status !== 'active' && (
                                                <button 
                                                    onClick={() => handleUpdate(job._id, 'active')}
                                                    className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all shadow-sm hover:shadow-emerald-200"
                                                    title="Approve Listing"
                                                >
                                                    <CheckCircle size={18} />
                                                </button>
                                            )}
                                            {job.status !== 'rejected' && (
                                                <button 
                                                    onClick={() => handleUpdate(job._id, 'rejected')}
                                                    className="p-2.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all shadow-sm hover:shadow-red-200"
                                                    title="Reject Listing"
                                                >
                                                    <XCircle size={18} />
                                                </button>
                                            )}
                                            <button 
                                                onClick={() => handleDelete(job._id)}
                                                className="p-2.5 rounded-xl bg-slate-100 text-slate-400 hover:bg-slate-900 hover:text-white transition-all shadow-sm"
                                                title="Delete Permanently"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Mobile Card View */}
                <div className="lg:hidden p-4 sm:p-6 space-y-4">
                    {jobs?.map((job, idx) => (
                        <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            key={job._id}
                            className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col gap-4 relative"
                        >
                            <div className="flex justify-between items-start">
                                <div className="pr-2">
                                    <p className="font-bold text-slate-900 text-lg leading-tight">{job.title}</p>
                                    <p className="text-sm font-bold text-slate-500 mt-1">{job.company}</p>
                                </div>
                                <span className={`shrink-0 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${
                                    job.status === 'active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                                    job.status === 'rejected' ? 'bg-red-50 text-red-600 border-red-100' : 
                                    'bg-orange-50 text-orange-600 border-orange-100 animate-pulse'
                                }`}>
                                    {job.status}
                                </span>
                            </div>
                            
                            <div className="flex flex-wrap gap-2">
                                <span className="flex items-center gap-1 text-indigo-600 font-bold text-[10px] uppercase tracking-wider bg-indigo-50 px-2.5 py-1 rounded-md"><Target size={12}/> {job.location}</span>
                                <span className="flex items-center gap-1 text-emerald-600 font-bold text-[10px] uppercase tracking-wider bg-emerald-50 px-2.5 py-1 rounded-md"><Activity size={12}/> {job.salary || 'Competitive'}</span>
                            </div>
                            
                            <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                                <div className="text-xs text-slate-400 font-medium">
                                    <span className="flex items-center gap-1.5"><Users size={14}/> {job.employer?.name}</span>
                                </div>
                                
                                <div className="flex gap-2">
                                    {job.status !== 'active' && (
                                        <button onClick={() => handleUpdate(job._id, 'active')} className="p-2 rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all shadow-sm">
                                            <CheckCircle size={18} />
                                        </button>
                                    )}
                                    {job.status !== 'rejected' && (
                                        <button onClick={() => handleUpdate(job._id, 'rejected')} className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all shadow-sm">
                                            <XCircle size={18} />
                                        </button>
                                    )}
                                    <button onClick={() => handleDelete(job._id)} className="p-2 rounded-xl bg-slate-100 text-slate-400 hover:bg-slate-900 hover:text-white transition-all shadow-sm">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

const MessagesView = () => {
    const { data: rawContacts, isLoading, error } = useGetContactsQuery();
    const [deleteContact] = useDeleteContactMutation();

    // Normalize: ensure contacts is always an array even if API returns object/undefined
    const contacts = Array.isArray(rawContacts) ? rawContacts : [];

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this message permanently?')) return;
        try {
            await deleteContact(id).unwrap();
            toast.success('Inquiry deleted from database');
        } catch (err) {
            toast.error('Failed to delete message');
        }
    };

    if (isLoading) return <LoadingSpinner label="Syncing Communications" />;

    if (error) return (
        <div className="p-20 text-center flex flex-col items-center justify-center gap-4">
            <div className="w-16 h-16 bg-red-50 rounded-3xl flex items-center justify-center text-red-300">
                <MessageSquare size={32} />
            </div>
            <p className="text-slate-900 font-black text-sm">Failed to load messages</p>
            <p className="text-slate-400 text-xs font-bold">{error?.data?.message || 'Check your server connection'}</p>
        </div>
    );

    return (
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Communication Logs</h1>
                <p className="text-slate-500">Monitor and manage platform inquiries and feedback.</p>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[900px]">
                        <thead>
                            <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-black tracking-[0.2em]">
                                <th className="px-8 py-6">Timestamp</th>
                                <th className="px-8 py-6">Sender Metadata</th>
                                <th className="px-8 py-6">Subject</th>
                                <th className="px-8 py-6">Message Content</th>
                                <th className="px-8 py-6 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {contacts?.map((contact, idx) => (
                                <motion.tr 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    key={contact._id} 
                                    className="hover:bg-white/50 transition-colors group"
                                >
                                    <td className="px-8 py-6">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5"><Calendar size={12} className="text-indigo-400"/> {new Date(contact.createdAt).toLocaleDateString()}</span>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{new Date(contact.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex flex-col">
                                            <p className="font-bold text-slate-900">{contact.name}</p>
                                            <a href={`mailto:${contact.email}`} className="text-indigo-600 font-bold text-[10px] lowercase tracking-wider flex items-center gap-1 hover:underline"><Mail size={10}/> {contact.email}</a>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="text-sm font-bold text-slate-700 bg-slate-50 px-3 py-1 rounded-lg border border-slate-100">{contact.subject}</span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="relative group/msg max-w-xs">
                                            <p className="text-sm text-slate-500 truncate italic">
                                                "{contact.message}"
                                            </p>
                                            <div className="hidden group-hover/msg:block absolute left-0 top-full mt-2 p-4 bg-slate-900 text-white text-xs rounded-2xl shadow-2xl z-50 min-w-[200px] leading-relaxed border border-white/10">
                                                {contact.message}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <div className="flex justify-center gap-2">
                                            <a 
                                                href={`mailto:${contact.email}?subject=Re: ${contact.subject}`}
                                                className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                                                title="Reply via Email"
                                            >
                                                <ExternalLink size={18} />
                                            </a>
                                            <button 
                                                onClick={() => handleDelete(contact._id)}
                                                className="p-2.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all shadow-sm"
                                                title="Delete Message"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                    {!contacts?.length && (
                        <div className="p-20 text-center flex flex-col items-center justify-center gap-4">
                            <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-200">
                                <MessageSquare size={32} />
                            </div>
                            <p className="text-slate-400 font-bold text-sm">No incoming inquiries found.</p>
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

const LoadingSpinner = ({ label }) => (
    <div className="flex flex-col items-center justify-center py-32 gap-6">
        <div className="relative">
            <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
                <ShieldCheck size={24} className="text-indigo-600" />
            </div>
        </div>
        <div className="text-center">
            <p className="text-slate-900 font-black text-xs uppercase tracking-[0.3em]">{label}</p>
            <p className="text-slate-400 text-[10px] mt-1 font-bold animate-pulse">Establishing Secure Connection...</p>
        </div>
    </div>
);

export default AdminDashboard;

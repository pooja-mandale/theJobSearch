import React, { useState } from 'react';
import {
    useGetEmployerJobsQuery,
    useDeleteJobMutation,
    useUpdateJobMutation,
    useUpdateApplicationStatusMutation,
    useGetJobApplicantsQuery
} from '../redux/apis/userApi';
import {
    Users, Clock, CheckCircle2, XCircle, Phone, MessageSquare, Plus, Lock,
    Trash2, Edit3, Briefcase, Calendar, Search, MapPin, DollarSign, Mail, X, Sparkles, TrendingUp, FileText
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import EmployerNavbar from '../components/EmployerNavbar';
import logo from '../assets/logo.png';

const EmployerDashboard = () => {
    const { user } = useSelector(state => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { data: jobs, isLoading, error } = useGetEmployerJobsQuery();
    const [deleteJob] = useDeleteJobMutation();
    const [selectedJob, setSelectedJob] = useState(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingJob, setEditingJob] = useState(null);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    const handleDelete = async (id) => {
        if (window.confirm('Permanent action: Delete this listing?')) {
            try {
                await deleteJob(id).unwrap();
                toast.success('Listing removed', { icon: '🗑️' });
                if (selectedJob === id) setSelectedJob(null);
            } catch (err) {
                toast.error('Deletion failed');
            }
        }
    };

    const stats = [
        { label: 'Total Listings', value: jobs?.length || 0, icon: <Briefcase size={20} />, grad: 'from-blue-500 to-indigo-600' },
        { label: 'Active Recruitment', value: jobs?.filter(j => j.status === 'active').length || 0, icon: <CheckCircle2 size={20} />, grad: 'from-emerald-400 to-teal-600' },
        { label: 'Pending Review', value: jobs?.filter(j => j.status === 'pending').length || 0, icon: <Clock size={20} />, grad: 'from-amber-400 to-orange-500' },
        { label: 'Candidate Reach', value: jobs?.reduce((acc, j) => acc + (j.applicants?.length || 0), 0) || 0, icon: <TrendingUp size={20} />, grad: 'from-violet-500 to-fuchsia-600' }
    ];

    const [searchTerm, setSearchTerm] = useState('');

    const filteredJobsList = jobs?.filter(job => 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#fcfdff] relative overflow-hidden text-slate-700 font-sans">
            {/* Animated Mesh Background */}
            <div className="fixed inset-0 z-0 opacity-40 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-100 blur-[120px] rounded-full" />
            </div>

            <EmployerNavbar />

            <div className="relative z-10">
                <main className="container mx-auto px-6 py-12 max-w-7xl">
                    {/* Welcome Message */}
                    <div className="mb-12">
                        <motion.h2 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-3xl font-black text-indigo-950 tracking-tight"
                        >
                            Welcome back, {user?.name.split(' ')[0]} 👋
                        </motion.h2>
                        <p className="text-slate-400 font-bold text-sm mt-1">Here's what's happening with your recruitment today.</p>
                    </div>

                    {/* Stats Pill Layout */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        {stats.map((stat, i) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                                key={i} className="bg-white p-6 rounded-[2rem] border border-indigo-50 shadow-sm flex items-center gap-5 group hover:shadow-xl hover:shadow-indigo-500/5 transition-all"
                            >
                                <div className={`p-4 rounded-2xl bg-gradient-to-br ${stat.grad} text-white shadow-lg group-hover:rotate-6 transition-transform`}>
                                    {stat.icon}
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{stat.label}</p>
                                    <p className="text-2xl font-black text-indigo-950">{stat.value}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="grid lg:grid-cols-12 gap-10">
                        {/* Listings Column */}
                        <div className="lg:col-span-7 space-y-6">
                            <div className="flex items-center justify-between px-2">
                                <h2 className="text-xl font-black text-indigo-950">Active Listings</h2>
                                <div className="relative group">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={16} />
                                    <input 
                                        type="text" 
                                        placeholder="Search jobs..." 
                                        className="pl-10 pr-4 py-2 bg-white/50 border border-indigo-50 rounded-xl outline-none text-sm w-48 focus:w-64 transition-all focus:bg-white" 
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="space-y-4">
                                {isLoading ? <SkeletonLoader /> : filteredJobsList?.map(job => (
                                    <JobCard
                                        key={job._id} job={job}
                                        isActive={selectedJob === job._id}
                                        onSelect={() => setSelectedJob(job._id)}
                                        onDelete={() => handleDelete(job._id)}
                                        onEdit={() => { setEditingJob(job); setIsEditModalOpen(true); }}
                                    />
                                ))}
                                {filteredJobsList?.length === 0 && !isLoading && (
                                    <div className="p-10 text-center text-slate-400 font-bold border-2 border-dashed border-indigo-50 rounded-[2rem]">
                                        No jobs match your search
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Applicants Column */}
                        <div className="lg:col-span-5">
                            <div className="sticky top-32">
                                <h2 className="text-xl font-black text-indigo-950 mb-6 px-2">Applicant Pipeline</h2>
                                <AnimatePresence mode="wait">
                                    {selectedJob ? (
                                        <motion.div key={selectedJob} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                            <ApplicantsQueue jobId={selectedJob} jobTitle={jobs?.find(j => j._id === selectedJob)?.title} />
                                        </motion.div>
                                    ) : (
                                        <div className="bg-indigo-50/30 border-2 border-dashed border-indigo-100 rounded-[3rem] p-12 text-center">
                                            <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 text-indigo-300 shadow-sm">
                                                <Users size={32} />
                                            </div>
                                            <p className="text-indigo-900/60 font-bold text-sm">Select a listing to view candidates</p>
                                        </div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </main>
            </div>

            {/* Premium Edit Modal Overlay */}
            <AnimatePresence>
                {isEditModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsEditModalOpen(false)} className="absolute inset-0 bg-indigo-950/20 backdrop-blur-md" />
                        <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} className="relative bg-white w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden p-10">
                            <h2 className="text-2xl font-black text-indigo-950 mb-8 flex items-center gap-3">
                                <Edit3 className="text-indigo-500" /> Update Listing
                            </h2>
                            <EditForm job={editingJob} onClose={() => setIsEditModalOpen(false)} />
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

/* --- Sub-Components --- */

const JobCard = ({ job, isActive, onSelect, onDelete, onEdit }) => {
    return (
        <motion.div
            onClick={onSelect}
            className={`cursor-pointer p-6 rounded-[2.5rem] border transition-all relative overflow-hidden group ${isActive ? 'bg-white border-indigo-200 shadow-2xl shadow-indigo-500/10' : 'bg-white/60 border-indigo-50 hover:border-indigo-100 hover:bg-white'
                }`}
        >
            <div className="flex justify-between items-start">
                <div className="flex gap-5">
                <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-50 group-hover:bg-indigo-600 group-hover:text-white group-hover:scale-110 transition-all duration-500">
                    <Briefcase size={28} />
                </div>
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-black text-indigo-950">{job.title}</h3>
                            <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest rounded-full">
                                {job.status}
                            </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-slate-400">
                            <span className="flex items-center gap-1.5"><MapPin size={14} className="text-indigo-300" /> {job.location}</span>
                            <span className="flex items-center gap-1.5"><DollarSign size={14} className="text-indigo-300" /> {job.salary}</span>
                            <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${job.isPaid ? 'bg-rose-50 text-rose-600 border border-rose-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'}`}>
                                <Sparkles size={10} /> {job.isPaid ? 'Paid Job' : 'Free Job'}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col items-end gap-4">
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={(e) => { e.stopPropagation(); onEdit(); }} className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition-colors"><Edit3 size={18} /></button>
                        <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="p-2.5 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-100 transition-colors"><Trash2 size={18} /></button>
                    </div>
                    <div className="text-right">
                        <p className="text-2xl font-black text-indigo-950 leading-none">{job.applicants?.length || 0}</p>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Candidates</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const ApplicantsQueue = ({ jobId, jobTitle }) => {
    const { data: applications, isLoading } = useGetJobApplicantsQuery(jobId);
    const [updateStatus] = useUpdateApplicationStatusMutation();

    const handleAction = async (id, status) => {
        try {
            await updateStatus({ id, status }).unwrap();
            toast.success(`Candidate ${status}`, { icon: status === 'accepted' ? '✅' : '❌' });
        } catch (err) { toast.error('Action failed'); }
    };

    return (
        <div className="bg-white rounded-[3rem] border border-indigo-50 shadow-xl shadow-indigo-500/5 overflow-hidden">
            <div className="p-8 bg-indigo-950 text-white">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60 mb-2">Reviewing for</p>
                <h3 className="text-xl font-bold truncate">{jobTitle}</h3>
            </div>
            <div className="p-4 space-y-4 max-h-[500px] overflow-y-auto">
                {isLoading ? <div className="p-10 text-center font-bold text-slate-300">Syncing database...</div> :
                    applications?.map((app, i) => (
                        <motion.div
                            initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}
                            key={app._id} className="p-5 bg-slate-50 rounded-[2rem] border border-slate-100 group"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white font-black text-sm overflow-hidden">
                                        {app.user?.profileImage ? (
                                            <img src={`${import.meta.env.VITE_API_URL || 'https://thesearchjob.com'}${app.user.profileImage}`} alt="" className="w-full h-full object-cover" />
                                        ) : (
                                            app.user?.name?.charAt(0)
                                        )}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-indigo-950 text-sm">{app.user?.name}</h4>
                                        <p className="text-[10px] text-slate-400 font-bold">{app.experience} Experience</p>
                                    </div>
                                </div>
                                <div className="flex gap-1">
                                    <button onClick={() => handleAction(app._id, 'accepted')} className="p-2 bg-emerald-100 text-emerald-600 rounded-lg hover:bg-emerald-600 hover:text-white transition-all"><CheckCircle2 size={14} /></button>
                                    <button onClick={() => handleAction(app._id, 'rejected')} className="p-2 bg-rose-100 text-rose-600 rounded-lg hover:bg-rose-600 hover:text-white transition-all"><XCircle size={14} /></button>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                <a 
                                    href={app.resume ? `${import.meta.env.VITE_API_URL || 'https://thesearchjob.com'}${app.resume}` : '#'} 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className={`py-2 border rounded-xl text-[9px] font-black uppercase text-center transition-colors flex items-center justify-center gap-1.5 ${app.resume ? 'bg-indigo-50 border-indigo-100 text-indigo-600 hover:bg-indigo-600 hover:text-white' : 'bg-slate-50 border-slate-100 text-slate-300 cursor-not-allowed'}`}
                                >
                                    <FileText size={12} /> Resume
                                </a>
                                <a href={`mailto:${app.user?.email}`} className="py-2 bg-white border border-slate-200 rounded-xl text-[9px] font-black uppercase text-center hover:border-indigo-500 transition-colors flex items-center justify-center gap-1.5 text-slate-600">
                                    <Mail size={12} /> Email
                                </a>
                                {app.user?.showContactNumber ? (
                                    <a href={`tel:${app.user?.mobile}`} className="py-2 bg-white border border-slate-200 rounded-xl text-[9px] font-black uppercase text-center hover:border-indigo-500 transition-colors flex items-center justify-center gap-1.5 text-slate-600">
                                        <Phone size={12} /> Call
                                    </a>
                                ) : (
                                    <div className="py-2 bg-slate-100 border border-transparent rounded-xl text-[9px] font-black uppercase text-center text-slate-400 flex items-center justify-center gap-1.5 cursor-not-allowed">
                                        <Lock size={12} /> Private
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
            </div>
        </div>
    );
};

const SkeletonLoader = () => (
    <div className="space-y-4">
        {[1, 2, 3].map(i => <div key={i} className="h-28 bg-indigo-50/50 rounded-[2.5rem] animate-pulse" />)}
    </div>
);

const EditForm = ({ job, onClose }) => {
    const [updateJob, { isLoading }] = useUpdateJobMutation();
    const [formData, setFormData] = useState({ ...job });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await updateJob({ id: job._id, ...formData }).unwrap();
            toast.success('Listing Updated');
            onClose();
        } catch (err) { toast.error('Update failed'); }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Job Title</label>
                <input type="text" className="w-full px-6 py-4 bg-slate-50 border border-transparent focus:border-indigo-500 rounded-2xl outline-none transition-all font-bold text-indigo-950" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Location</label>
                    <input type="text" className="w-full px-6 py-4 bg-slate-50 border border-transparent focus:border-indigo-500 rounded-2xl outline-none transition-all font-bold text-indigo-950" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Salary</label>
                    <input type="text" className="w-full px-6 py-4 bg-slate-50 border border-transparent focus:border-indigo-500 rounded-2xl outline-none transition-all font-bold text-indigo-950" value={formData.salary} onChange={(e) => setFormData({ ...formData, salary: e.target.value })} />
                </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Job Category</p>
                        <p className="text-xs font-bold text-slate-600">{formData.isPaid ? 'Paid Placement' : 'Free Placement'}</p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setFormData({ ...formData, isPaid: !formData.isPaid, jobCharges: !formData.isPaid ? formData.jobCharges : '' })}
                        className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${formData.isPaid ? 'bg-rose-600 text-white shadow-lg' : 'bg-white text-slate-400 border border-slate-200'}`}
                    >
                        {formData.isPaid ? 'Switch to Free' : 'Switch to Paid'}
                    </button>
                </div>

                {formData.isPaid && (
                    <div className="pt-3 border-t border-slate-200">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Placement Charges *</label>
                        <input 
                            type="text" 
                            className="w-full px-6 py-3 bg-white border border-rose-100 focus:border-rose-500 rounded-xl outline-none transition-all font-bold text-indigo-950 mt-1" 
                            value={formData.jobCharges} 
                            onChange={(e) => setFormData({ ...formData, jobCharges: e.target.value })} 
                            placeholder="e.g. 5000"
                            required={formData.isPaid}
                        />
                    </div>
                )}
            </div>
            <button className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-sm shadow-xl shadow-indigo-100 hover:scale-[1.02] transition-transform">
                {isLoading ? 'Processing...' : 'Confirm Changes'}
            </button>
        </form>
    );
};

export default EmployerDashboard;
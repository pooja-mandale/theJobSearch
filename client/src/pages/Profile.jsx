import { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
    useGetProfileQuery, 
    useUpdateProfileMutation, 
    useGetAppliedJobsQuery, 
    useUpdatePasswordMutation,
    useUploadImageMutation
} from '../redux/apis/userApi';
import { setAuth } from '../redux/slices/authSlice';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import EmployerNavbar from '../components/EmployerNavbar';
import { 
    User, MapPin, Code, Building2, Save, Briefcase, 
    ChevronRight, Clock, Lock, Edit3, Camera, X, Check,
    Mail, Calendar, Github, Linkedin, Globe, Sparkles, Users
} from 'lucide-react';
import logo from '../assets/logo.png';
import uploadPlaceholder from '../assets/upload-placeholder.png';

const Profile = () => {
    const { user } = useSelector(state => state.auth);
    const { data: profile, isLoading: isProfileLoading } = useGetProfileQuery();
    const { data: appliedJobs, isLoading: isJobsLoading } = useGetAppliedJobsQuery(undefined, { skip: user?.role !== 'seeker' });
    const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();
    const [updatePassword, { isLoading: isPasswordUpdating }] = useUpdatePasswordMutation();
    const [uploadImage, { isLoading: isUploadingImage }] = useUploadImageMutation();
    const dispatch = useDispatch();
    const fileInputRef = useRef(null);

    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        skills: '',
        location: '',
        companyName: '',
        profileImage: '',
        showContactNumber: false,
        teamSize: ''
    });

    useEffect(() => {
        if (profile) {
            setFormData({
                name: profile.name || '',
                skills: profile.skills?.join(', ') || '',
                location: profile.location || '',
                companyName: profile.companyName || '',
                profileImage: profile.profileImage || '',
                showContactNumber: profile.showContactNumber || false,
                teamSize: profile.teamSize || ''
            });
        }
    }, [profile]);

    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const skillsArray = formData.skills.split(',').map(s => s.trim()).filter(s => s);
            const res = await updateProfile({ ...formData, skills: skillsArray }).unwrap();
            dispatch(setAuth({ user: res, token: localStorage.getItem('token'), role: res.role }));
            toast.success('Profile updated successfully!', {
                style: { borderRadius: '20px', background: '#1e293b', color: '#fff' }
            });
            setIsEditing(false);
        } catch (err) {
            toast.error('Failed to update profile');
        }
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validation: Max 5MB
        if (file.size > 5 * 1024 * 1024) {
            return toast.error('File too large (Max 5MB)');
        }

        const uploadFormData = new FormData();
        uploadFormData.append('image', file);

        try {
            // 1. Upload image to server
            const res = await uploadImage(uploadFormData).unwrap();
            
            // 2. Prepare data for profile update
            const skillsArray = formData.skills ? formData.skills.split(',').map(s => s.trim()).filter(s => s) : [];
            
            // 3. Update user profile with new image URL
            const updatedUser = await updateProfile({ 
                ...formData, 
                skills: skillsArray,
                profileImage: res.url 
            }).unwrap();

            dispatch(setAuth({ user: updatedUser, token: localStorage.getItem('token'), role: updatedUser.role }));
            setFormData({ ...formData, profileImage: res.url });
            toast.success('Profile picture updated!');
        } catch (err) {
            console.error('Upload Error Details:', JSON.stringify(err, null, 2));
            toast.error(err?.data?.message || err?.error || 'Failed to upload image. Check console for details.');
        }
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            return toast.error('Passwords do not match');
        }
        try {
            await updatePassword({ 
                currentPassword: passwordData.currentPassword, 
                newPassword: passwordData.newPassword 
            }).unwrap();
            toast.success('Password updated successfully!');
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err) {
            toast.error(err.data?.message || 'Failed to update password');
        }
    };

    if (isProfileLoading) return (
        <div className="flex items-center justify-center min-h-screen bg-[#f8fafc]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-indigo-600 border-l-transparent"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#f8fafc] selection:bg-indigo-100 selection:text-indigo-700 font-sans">
            {user?.role === 'employer' && <EmployerNavbar />}
            
            {/* Global dynamic background */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#7c3aed]/5 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-[#ec4899]/5 rounded-full blur-[80px]" />
            </div>

            <div className={`container mx-auto px-6 max-w-6xl relative z-10 ${user?.role === 'employer' ? 'py-12' : 'pt-32 pb-24'}`}>
                
                <div className="grid lg:grid-cols-3 gap-8">
                    
                    {/* --- LEFT COLUMN: PROFILE CARD --- */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-8 rounded-[3rem] shadow-2xl shadow-indigo-500/5 border border-slate-100 relative overflow-hidden sticky top-32">
                            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-[#7c3aed] to-[#ec4899]" />
                            <div className="relative z-10 flex flex-col items-center mt-10">
                                {/* Profile Picture Upload */}
                                <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                                    <div className="w-32 h-32 rounded-[2.5rem] bg-white p-2 shadow-xl shadow-indigo-500/20 rotate-3 group-hover:rotate-0 transition-transform duration-300">
                                        <div className="w-full h-full rounded-[2rem] overflow-hidden bg-slate-100 relative flex items-center justify-center">
                                            {isUploadingImage ? (
                                                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-indigo-600"></div>
                                            ) : user?.profileImage ? (
                                                <img src={`${import.meta.env.VITE_API_URL || 'https://thesearchjob.com'}${user.profileImage}`} alt="" className="w-full h-full object-cover" />
                                            ) : (
                                                <User className="text-slate-400" size={48} />
                                            )}
                                            
                                            {/* Hover overlay */}
                                            <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                                                <Camera className="text-white" size={28} />
                                            </div>
                                        </div>
                                    </div>
                                    <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
                                </div>

                                <h2 className="text-2xl font-black text-slate-900 mt-6 tracking-tight text-center">{user?.name}</h2>
                                <p className="text-[10px] font-black text-[#7c3aed] uppercase tracking-widest mt-1 bg-indigo-50 px-3 py-1 rounded-full">{user?.role}</p>
                                
                                <div className="w-full h-px bg-slate-100 my-8" />
                                
                                <div className="w-full space-y-5">
                                    <div className="flex items-center gap-4 text-slate-600 bg-slate-50 p-3 rounded-2xl">
                                        <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#7c3aed]"><Mail size={16} /></div>
                                        <div className="flex-1 overflow-hidden">
                                            <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Email</p>
                                            <p className="text-xs font-bold truncate text-slate-700">{user?.email}</p>
                                        </div>
                                    </div>
                                    {(user?.location || formData.location) && (
                                    <div className="flex items-center gap-4 text-slate-600 bg-slate-50 p-3 rounded-2xl">
                                        <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#ec4899]"><MapPin size={16} /></div>
                                        <div className="flex-1">
                                            <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Location</p>
                                            <p className="text-xs font-bold text-slate-700">{formData.location || user?.location}</p>
                                        </div>
                                    </div>
                                    )}
                                </div>

                                <button 
                                    onClick={() => setIsEditing(!isEditing)}
                                    className={`w-full mt-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all duration-300 shadow-xl ${
                                        isEditing 
                                        ? 'bg-rose-50 text-rose-500 shadow-rose-100 hover:bg-rose-100' 
                                        : 'bg-slate-900 text-white shadow-slate-200 hover:bg-[#7c3aed] hover:shadow-indigo-200'
                                    }`}
                                >
                                    {isEditing ? 'Cancel Editing' : 'Edit Profile'}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* --- RIGHT COLUMN: FORMS OR APPLICATIONS --- */}
                    <div className="lg:col-span-2">
                        <AnimatePresence mode="wait">
                            {isEditing ? (
                                <motion.div 
                                    key="edit-form"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-indigo-500/5 border border-slate-100"
                                >
                                    <div className="flex items-center gap-3 mb-8">
                                        <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                                            <Edit3 size={24} />
                                        </div>
                                        <h3 className="text-2xl font-black text-slate-900">Edit Details</h3>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-4">Full Name</label>
                                                <div className="relative group">
                                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                                                    <input type="text" className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none font-bold text-sm text-slate-700 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-300 transition-all" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-4">Location</label>
                                                <div className="relative group">
                                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                                                    <input type="text" className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none font-bold text-sm text-slate-700 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-300 transition-all" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} placeholder="e.g. New York, NY" />
                                                </div>
                                            </div>
                                        </div>

                                        {user?.role === 'seeker' && (
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-4">Skills (comma separated)</label>
                                                <div className="relative group">
                                                    <Code className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                                                    <input type="text" className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none font-bold text-sm text-slate-700 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-300 transition-all" value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} placeholder="React, Node.js, UI Design" />
                                                </div>
                                            </div>
                                        )}

                                        {user?.role === 'employer' && (
                                            <div className="grid md:grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-4">Company Name</label>
                                                    <div className="relative group">
                                                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                                                        <input type="text" className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none font-bold text-sm text-slate-700 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-300 transition-all" value={formData.companyName} onChange={e => setFormData({...formData, companyName: e.target.value})} />
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-4">Team Size</label>
                                                    <div className="relative group">
                                                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                                                        <input type="text" className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none font-bold text-sm text-slate-700 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-300 transition-all" value={formData.teamSize} onChange={e => setFormData({...formData, teamSize: e.target.value})} placeholder="e.g. 10-50" />
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        <button type="submit" disabled={isUpdating} className="w-full py-4 mt-4 bg-gradient-to-r from-[#7c3aed] to-[#ec4899] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-500/20 active:scale-95 transition-all flex items-center justify-center gap-2 hover:shadow-indigo-500/40 hover:-translate-y-0.5">
                                            {isUpdating ? <span className="animate-pulse">Saving...</span> : <><Save size={16} /> Save Profile</>}
                                        </button>
                                    </form>

                                    <div className="flex items-center gap-4 my-12">
                                        <div className="h-px bg-slate-100 flex-1" />
                                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-300">Security</span>
                                        <div className="h-px bg-slate-100 flex-1" />
                                    </div>

                                    <div className="flex items-center gap-3 mb-8">
                                        <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center text-[#ec4899]">
                                            <Lock size={24} />
                                        </div>
                                        <h3 className="text-2xl font-black text-slate-900">Change Password</h3>
                                    </div>
                                    
                                    <form onSubmit={handlePasswordSubmit} className="space-y-6">
                                        <div className="space-y-2">
                                            <input type="password" placeholder="Current Password" required className="w-full px-5 py-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none font-bold text-sm text-slate-700 focus:bg-white focus:ring-4 focus:ring-pink-500/10 focus:border-pink-300 transition-all" value={passwordData.currentPassword} onChange={e => setPasswordData({...passwordData, currentPassword: e.target.value})} />
                                        </div>
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <input type="password" placeholder="New Password" required className="w-full px-5 py-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none font-bold text-sm text-slate-700 focus:bg-white focus:ring-4 focus:ring-pink-500/10 focus:border-pink-300 transition-all" value={passwordData.newPassword} onChange={e => setPasswordData({...passwordData, newPassword: e.target.value})} />
                                            </div>
                                            <div className="space-y-2">
                                                <input type="password" placeholder="Confirm New Password" required className="w-full px-5 py-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none font-bold text-sm text-slate-700 focus:bg-white focus:ring-4 focus:ring-pink-500/10 focus:border-pink-300 transition-all" value={passwordData.confirmPassword} onChange={e => setPasswordData({...passwordData, confirmPassword: e.target.value})} />
                                            </div>
                                        </div>
                                        <button type="submit" disabled={isPasswordUpdating} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-[#ec4899] active:scale-95 transition-all">
                                            {isPasswordUpdating ? 'Updating...' : 'Update Password'}
                                        </button>
                                    </form>
                                </motion.div>
                            ) : (
                                <motion.div 
                                    key="applications"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-indigo-500/5 border border-slate-100 min-h-[500px] flex flex-col"
                                >
                                    {user?.role === 'seeker' ? (
                                        <>
                                            <div className="flex items-center justify-between mb-10">
                                                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Recent Applications</h3>
                                                <div className="bg-emerald-50 px-5 py-2 rounded-xl text-emerald-600 font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                                    {appliedJobs?.length || 0} Total
                                                </div>
                                            </div>

                                            <div className="grid gap-4">
                                                {appliedJobs?.length > 0 ? (
                                                    appliedJobs.map((job) => (
                                                        <div 
                                                            key={job._id} 
                                                            className="group flex flex-col md:flex-row md:items-center justify-between p-6 rounded-[2rem] bg-slate-50/50 border border-transparent hover:border-indigo-100 hover:bg-white transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5"
                                                        >
                                                            <div className="flex items-center gap-5">
                                                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7c3aed] to-[#ec4899] shadow-md flex items-center justify-center text-white text-xl font-black">
                                                                    {job.company.charAt(0)}
                                                                </div>
                                                                <div>
                                                                    <h4 className="font-black text-slate-900 text-base">{job.title}</h4>
                                                                    <div className="flex items-center gap-2 mt-1">
                                                                        <p className="text-[10px] text-[#7c3aed] font-black uppercase tracking-widest">{job.company}</p>
                                                                        <span className="w-1 h-1 rounded-full bg-slate-300" />
                                                                        <p className="text-[10px] text-slate-400 font-bold">{job.location}</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="flex items-center justify-between mt-4 md:mt-0 gap-6">
                                                                <div className="flex flex-col items-end">
                                                                    <span className={`px-4 py-1.5 rounded-xl text-[8px] font-black uppercase tracking-widest ${
                                                                        job.status === 'active' 
                                                                        ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                                                                        : job.status === 'pending'
                                                                        ? 'bg-amber-50 text-amber-600 border border-amber-100'
                                                                        : 'bg-slate-100 text-slate-400'
                                                                    }`}>
                                                                        {job.status || 'Applied'}
                                                                    </span>
                                                                    <p className="text-[9px] text-slate-300 font-bold mt-1.5">Applied {new Date(job.createdAt).toLocaleDateString()}</p>
                                                                </div>
                                                                <button onClick={() => window.location.href=`/job/${job._id}`} className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 hover:text-[#7c3aed] hover:border-indigo-100 hover:bg-indigo-50 transition-all shadow-sm">
                                                                    <ChevronRight size={18} />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    ))
                                                ) : (
                                                    <div className="text-center py-20 bg-slate-50/50 rounded-[2rem] border border-dashed border-slate-200 my-auto flex flex-col items-center justify-center">
                                                        <div className="w-20 h-20 bg-white rounded-[1.5rem] shadow-sm flex items-center justify-center mb-6">
                                                            <Briefcase className="text-slate-200" size={40} />
                                                        </div>
                                                        <h4 className="text-lg font-black text-slate-900 mb-2">No applications yet</h4>
                                                        <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-8">Start applying to see your progress here</p>
                                                        <button 
                                                            onClick={() => window.location.href = '/'}
                                                            className="px-8 py-3.5 bg-gradient-to-r from-[#7c3aed] to-[#ec4899] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 hover:shadow-indigo-200 transition-all active:scale-95"
                                                        >
                                                            Browse All Jobs
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </>
                                    ) : (
                                        <div className="p-12 rounded-[3rem] bg-gradient-to-br from-[#1e1b4b] to-[#312e81] text-white relative overflow-hidden shadow-2xl h-full flex flex-col justify-center">
                                            <div className="relative z-10">
                                                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md mb-6 border border-white/10">
                                                    <Building2 size={32} className="text-indigo-300" />
                                                </div>
                                                <h4 className="text-3xl font-black mb-4 tracking-tight">Employer Dashboard</h4>
                                                <p className="text-indigo-200 font-bold text-sm mb-10 max-w-md leading-relaxed">Access your control center to manage active job postings, review applicants, and connect with top talent.</p>
                                                <button 
                                                    onClick={() => window.location.href = '/employer/dashboard'}
                                                    className="px-10 py-4 bg-white text-[#1e1b4b] rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl hover:bg-indigo-50 transition-all active:scale-95 inline-flex items-center gap-3 group"
                                                >
                                                    Go to Control Center <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                                </button>
                                            </div>
                                            <Globe className="absolute -right-20 -bottom-20 text-white/5" size={400} />
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Profile;

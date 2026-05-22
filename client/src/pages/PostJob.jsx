import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePostJobMutation, useGetProfileQuery } from '../redux/apis/userApi';
import toast from 'react-hot-toast';
import { 
    Briefcase, Building2, MapPin, IndianRupee, FileText, Sparkles, 
    Rocket, Mail, Phone, Code, Eye, EyeOff, ShieldCheck, Zap, ArrowRight, AlertTriangle
} from 'lucide-react';
import { motion } from 'framer-motion';

import EmployerNavbar from '../components/EmployerNavbar';

const PostJob = () => {
    const { data: user } = useGetProfileQuery();
    const [formData, setFormData] = useState({
        title: '',
        company: '',
        description: '',
        location: '',
        district: '',
        salary: '',
        type: 'Full-time',
        companyEmail: '',
        companyContact: '',
        showContact: true,
        showSalary: true,
        requiredSkills: '',
        isPaid: false,
        jobCharges: ''
    });

    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                company: user.companyName || user.name || '',
                companyEmail: user.email || '',
                companyContact: user.mobile || ''
            }));
        }
    }, [user]);

    const [postJob, { isLoading }] = usePostJobMutation();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.companyEmail || !formData.district) {
            toast.error('District and Company email are compulsory');
            return;
        }
        try {
            await postJob(formData).unwrap();
            toast.success('Job posted successfully! Waiting for admin approval.', {
                icon: '🚀',
                style: { borderRadius: '15px', background: '#1e293b', color: '#fff' }
            });
            navigate('/employer/dashboard');
        } catch (err) {
            toast.error(err.data?.message || 'Failed to post job');
        }
    };

    const inputClasses = "w-full pl-14 pr-6 py-4 bg-slate-50 border border-transparent focus:border-[#7c3aed] focus:bg-white rounded-2xl outline-none transition-all font-bold text-slate-700 placeholder:text-slate-200";
    const labelClasses = "text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1 flex items-center gap-2";

    return (
        <div className="min-h-screen bg-slate-50 relative overflow-hidden font-sans">
            <EmployerNavbar />
            <div className="pt-20 pb-20">
                {/* Ambient Background */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#7c3aed]/5 rounded-full blur-[120px] -z-10" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#ec4899]/5 rounded-full blur-[100px] -z-10" />

                <div className="container mx-auto px-6 max-w-4xl relative z-10">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-12"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-sm border border-[#7c3aed]/20 mb-6">
                            <Sparkles size={14} className="text-[#a855f7]" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-[#7c3aed]">Launch Your Opportunity</span>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight mb-4">Hire the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7c3aed] to-[#ec4899]">Best.</span></h1>
                        <p className="text-slate-400 text-lg font-medium">Create a detailed job listing and reach top talent globally.</p>
                    </motion.div>

                    <motion.form 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        onSubmit={handleSubmit} 
                        className="bg-white p-8 md:p-12 rounded-[3.5rem] shadow-2xl shadow-indigo-500/5 border border-slate-100 space-y-10"
                    >
                        {/* SECTION: BASIC INFO */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-indigo-50 text-[#7c3aed] rounded-xl"><Briefcase size={20}/></div>
                                <h3 className="text-xl font-black text-slate-800">Basic Information</h3>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className={labelClasses}>Job Title *</label>
                                    <div className="relative group">
                                        <Briefcase className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={20} />
                                        <input 
                                            type="text" 
                                            placeholder="Senior Backend Engineer" 
                                            className={inputClasses}
                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className={labelClasses}>Company Name *</label>
                                    <div className="relative group">
                                        <Building2 className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={20} />
                                        <input 
                                            type="text" 
                                            placeholder="Innovate Tech" 
                                            className={inputClasses}
                                            value={formData.company}
                                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                    <label className={labelClasses}>Location *</label>
                                    <div className="relative group">
                                        <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={20} />
                                        <input 
                                            type="text" 
                                            placeholder="Remote / San Francisco" 
                                            className={inputClasses}
                                            value={formData.location}
                                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className={labelClasses}>District *</label>
                                    <div className="relative group">
                                        <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={20} />
                                        <input 
                                            type="text" 
                                            placeholder="Manhattan / Downtown" 
                                            className={inputClasses}
                                            value={formData.district}
                                            onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className={labelClasses}>Employment Type</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {['Full-time', 'Part-time', 'Contract'].map((type) => (
                                            <button
                                                key={type}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, type })}
                                                className={`py-3 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                                                    formData.type === type 
                                                    ? 'bg-gradient-to-r from-[#7c3aed] to-[#ec4899] text-white shadow-lg' 
                                                    : 'bg-slate-50 text-slate-400'
                                                }`}
                                            >
                                                {type}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* SECTION: CONTACT & PRIVACY */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-indigo-50 text-[#7c3aed] rounded-xl"><ShieldCheck size={20}/></div>
                                <h3 className="text-xl font-black text-slate-800">Contact & Privacy</h3>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className={labelClasses}>Company Email * <span className="text-[8px] text-indigo-400">(Compulsory)</span></label>
                                    <div className="relative group">
                                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={20} />
                                        <input 
                                            type="email" 
                                            placeholder="hr@company.com" 
                                            className={inputClasses}
                                            value={formData.companyEmail}
                                            onChange={(e) => setFormData({ ...formData, companyEmail: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className={labelClasses}>Contact Number</label>
                                    <div className="relative group">
                                        <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={20} />
                                        <input 
                                            type="text" 
                                            placeholder="+1 234 567 890" 
                                            className={inputClasses}
                                            value={formData.companyContact}
                                            onChange={(e) => setFormData({ ...formData, companyContact: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className={`p-3 rounded-2xl ${formData.showContact ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-200 text-slate-500'}`}>
                                        {formData.showContact ? <Eye size={20}/> : <EyeOff size={20}/>}
                                    </div>
                                    <div>
                                        <p className="font-black text-slate-800 text-sm">Public Contact Visibility</p>
                                        <p className="text-[10px] font-bold text-slate-400">If disabled, candidates won't see your phone number.</p>
                                    </div>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" className="sr-only peer" checked={formData.showContact} onChange={(e) => setFormData({...formData, showContact: e.target.checked})} />
                                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#7c3aed]"></div>
                                </label>
                            </div>
                        </div>

                        {/* SECTION: REQUIREMENTS & PAY */}
                            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-3 rounded-2xl ${formData.isPaid ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>
                                            <Sparkles size={20}/>
                                        </div>
                                        <div>
                                            <p className="font-black text-slate-800 text-sm">Job Category</p>
                                            <p className="text-[10px] font-bold text-slate-400">Is this a paid job (charges for placement)?</p>
                                        </div>
                                    </div>
                                    <div className="flex bg-white p-1 rounded-2xl border border-slate-100 shadow-sm">
                                        <button
                                            type="button"
                                            onClick={() => setFormData({ ...formData, isPaid: false, jobCharges: '' })}
                                            className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${!formData.isPaid ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
                                        >
                                            Free Job
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setFormData({ ...formData, isPaid: true })}
                                            className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${formData.isPaid ? 'bg-rose-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
                                        >
                                            Paid Job
                                        </button>
                                    </div>
                                </div>

                                {formData.isPaid && (
                                    <motion.div 
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        className="pt-4 border-t border-slate-100"
                                    >
                                        <label className={labelClasses}>Job Charges / Fees *</label>
                                        <div className="relative group mt-3">
                                            <IndianRupee className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-rose-500 transition-colors" size={20} />
                                            <input 
                                                type="text" 
                                                placeholder="e.g. 5000 (Refundable / Non-refundable)" 
                                                className="w-full pl-14 pr-6 py-4 bg-white border border-slate-100 focus:border-rose-500 rounded-2xl outline-none transition-all font-bold text-slate-700 placeholder:text-slate-200"
                                                value={formData.jobCharges}
                                                onChange={(e) => setFormData({ ...formData, jobCharges: e.target.value })}
                                                required={formData.isPaid}
                                            />
                                        </div>
                                        <div className="mt-4 flex items-start gap-3 p-4 bg-rose-50 rounded-2xl border border-rose-100">
                                            <AlertTriangle className="text-rose-500 shrink-0 mt-0.5" size={16} />
                                            <p className="text-[10px] font-bold text-rose-700 leading-relaxed">
                                                Note: Mentioning charges clearly builds trust. Any fraudulent activity will lead to permanent account suspension.
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </div>

                        {/* DESCRIPTION */}
                        <div className="space-y-3">
                            <label className={labelClasses}>Job Description *</label>
                            <div className="relative group">
                                <FileText className="absolute left-5 top-6 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={20} />
                                <textarea 
                                    placeholder="Detail the role, culture, and benefits..." 
                                    className="w-full pl-14 pr-6 py-5 bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white rounded-3xl outline-none transition-all font-medium text-slate-700 placeholder:text-slate-200 min-h-[180px] resize-none"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <motion.button 
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            disabled={isLoading}
                            className="w-full bg-gradient-to-r from-[#7c3aed] to-[#ec4899] text-white py-6 rounded-3xl font-black text-xl shadow-2xl shadow-[#7c3aed]/30 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                        >
                            {isLoading ? 'Processing...' : 'Launch Opportunity'}
                            <ArrowRight size={24} />
                        </motion.button>
                    </motion.form>
                </div>
            </div>
        </div>
    );
};

export default PostJob;

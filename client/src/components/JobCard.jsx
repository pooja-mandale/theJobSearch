import { useState, Fragment } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { MapPin, IndianRupee, Clock, Phone, MessageSquare, ChevronRight, Bookmark, X, Briefcase, FileText, Mail, Sparkles, Code } from 'lucide-react';
import { useApplyJobMutation } from '../redux/apis/userApi';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';

const JobCard = ({ job, viewMode = 'list' }) => {
    const { user } = useSelector(state => state.auth);
    const [applyJob, { isLoading }] = useApplyJobMutation();
    const [showDetails, setShowDetails] = useState(false);
    const [showApplyForm, setShowApplyForm] = useState(false);
    const navigate = useNavigate();
    const isOwner = user?._id === (job.employer?._id || job.employer);

    const [applicationData, setApplicationData] = useState({
        fullName: user?.name || '',
        email: user?.email || '',
        education: '',
        experience: user?.experience || '',
        isFresher: !user?.experience,
        previousCompany: '',
        skills: user?.skills?.join(', ') || '',
        coverLetter: ''
    });
    const [selectedFile, setSelectedFile] = useState(null);

    const handleApplyClick = () => {
        if (!user) {
            toast.error('Login first then apply for a job', {
                style: { borderRadius: '15px', background: '#1e293b', color: '#fff' },
            });
            navigate('/login');
            return;
        }
        setShowDetails(false);
        setShowApplyForm(true);
    };

    const submitApplication = async (e) => {
        e.preventDefault();
        if (!selectedFile) {
            toast.error('Please upload your resume');
            return;
        }

        try {
            const formData = new FormData();
            formData.append('fullName', applicationData.fullName);
            formData.append('email', applicationData.email);
            formData.append('education', applicationData.education);
            formData.append('experience', applicationData.experience);
            formData.append('previousCompany', applicationData.previousCompany);
            formData.append('skills', applicationData.skills);
            formData.append('coverLetter', applicationData.coverLetter);
            formData.append('resume', selectedFile);

            await applyJob({ id: job._id, body: formData }).unwrap();

            toast.success('Applied successfully!', {
                style: { borderRadius: '15px', background: '#1e293b', color: '#fff' }
            });
            setShowApplyForm(false);
        } catch (err) {
            toast.error(err.data?.message || 'Failed to apply');
        }
    };

    const isApplied = job.applicants?.includes(user?._id);

    return (
        <div className="contents">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className={`group relative bg-white rounded-[2.5rem] p-6 border border-slate-100 hover:border-indigo-200 transition-all duration-500 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 overflow-hidden h-full flex flex-col ${viewMode === 'list' ? 'md:flex-row' : ''}`}
            >
                {/* Background Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-indigo-100/50 transition-colors" />

                <div className={`relative z-10 flex flex-col h-full ${viewMode === 'list' ? 'md:flex-row gap-6' : 'gap-5'}`}>
                    <div className={`${viewMode === 'list' ? 'w-16 h-16 md:w-20 md:h-20' : 'w-14 h-14'} rounded-3xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xl font-black text-white shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform duration-500 shrink-0 overflow-hidden`}>
                        {job.employer?.profileImage ? (
                            <img 
                                src={`${import.meta.env.VITE_API_URL || 'https://thesearchjob.com'}${job.employer.profileImage}`} 
                                alt={job.company} 
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            job.company?.charAt(0)
                        )}
                    </div>

                    <div className="flex-grow flex flex-col">
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <h3 className={`${viewMode === 'list' ? 'text-xl md:text-2xl' : 'text-lg'} font-black text-slate-900 group-hover:text-indigo-600 transition-colors mb-1 tracking-tight truncate max-w-[200px]`}>{job.title}</h3>
                                <div className="flex items-center gap-2">
                                    <span className="text-indigo-600 font-black text-[10px] uppercase tracking-widest truncate max-w-[100px]">{job.company}</span>
                                    <div className="w-1 h-1 bg-slate-300 rounded-full" />
                                    <span className="text-slate-400 font-bold text-[9px]">Recently Posted</span>
                                </div>
                            </div>
                            <motion.button 
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="text-slate-300 hover:text-rose-500 transition-colors p-2 bg-slate-50 rounded-xl"
                            >
                                <Bookmark size={viewMode === 'list' ? 18 : 14} />
                            </motion.button>
                        </div>

                        <div className={`flex flex-wrap gap-2 mb-6 ${viewMode === 'grid' ? 'mt-auto' : ''}`}>
                            <Badge icon={<MapPin size={10} />} text={job.location} color="blue" />
                            <Badge icon={<IndianRupee size={10} />} text={job.showSalary ? (job.salary || 'N/A') : 'Not Disclosed'} color="emerald" />
                            <Badge icon={<Clock size={10} />} text={job.type} color="violet" />
                            {job.isPaid ? (
                                <Badge icon={<Sparkles size={10} />} text="Paid Job" color="rose" />
                            ) : (
                                <Badge icon={<Sparkles size={10} />} text="Free Job" color="emerald" />
                            )}
                        </div>

                        <div className={`flex items-center gap-4 mt-auto ${viewMode === 'list' ? 'justify-between' : 'flex-col sm:flex-row'}`}>
                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                {isOwner ? (
                                    <button 
                                        className="flex-grow bg-slate-900 text-white py-3 px-6 text-[10px] rounded-xl font-black hover:bg-indigo-600 transition-all shadow-md"
                                        onClick={() => navigate('/employer/dashboard')}
                                    >
                                        Manage
                                    </button>
                                ) : (
                                    <button 
                                        className={`flex-grow px-6 py-3 text-[10px] rounded-xl font-black transition-all shadow-lg ${
                                            isApplied 
                                            ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                                            : 'bg-indigo-600 text-white hover:bg-indigo-700'
                                        }`} 
                                        onClick={handleApplyClick}
                                        disabled={isLoading || isApplied}
                                    >
                                        {isApplied ? 'Sent' : 'Apply'}
                                    </button>
                                )}
                                
                                {job.showContact && (job.companyContact || job.employer?.mobile) && (
                                    <div className="flex gap-1.5">
                                        <motion.a 
                                            whileHover={{ y: -2 }}
                                            href={`tel:${job.companyContact || job.employer?.mobile}`} 
                                            className="p-3 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
                                        >
                                            <Phone size={14} />
                                        </motion.a>
                                    </div>
                                )}
                            </div>
                            
                            <button 
                                onClick={() => setShowDetails(true)}
                                className="flex items-center gap-1 text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-all group/btn"
                            >
                                Details <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Application Form Modal */}
            {createPortal(
            <AnimatePresence>
                {showApplyForm && (
                    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowApplyForm(false)}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                        />
                        <motion.div 
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="relative bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
                        >
                            <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/50 shrink-0">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
                                        <FileText size={24} />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-black text-slate-900">Apply Now</h2>
                                        <p className="text-slate-500 font-medium text-sm">For <span className="text-indigo-600 font-bold">{job.title}</span></p>
                                    </div>
                                </div>
                                <button onClick={() => setShowApplyForm(false)} className="p-2 hover:bg-white rounded-xl transition-colors shadow-sm">
                                    <X size={20} className="text-slate-400" />
                                </button>
                            </div>

                            <div className="overflow-y-auto p-8 custom-scrollbar">
                                <form onSubmit={submitApplication} className="space-y-6">
                                    <div className="space-y-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                                            <input 
                                                required
                                                type="text" 
                                                placeholder="Enter your full name"
                                                className="w-full px-5 py-4 bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 rounded-2xl outline-none transition-all font-medium text-slate-700"
                                                value={applicationData.fullName}
                                                onChange={(e) => setApplicationData({ ...applicationData, fullName: e.target.value })}
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                                <input 
                                                    required
                                                    type="email" 
                                                    placeholder="Enter your email"
                                                    className="w-full pl-12 pr-5 py-4 bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 rounded-2xl outline-none transition-all font-medium text-slate-700"
                                                    value={applicationData.email}
                                                    onChange={(e) => setApplicationData({ ...applicationData, email: e.target.value })}
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Highest Education</label>
                                            <input 
                                                required
                                                type="text" 
                                                placeholder="e.g. Bachelor in CS"
                                                className="w-full px-5 py-4 bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 rounded-2xl outline-none transition-all font-medium text-slate-700"
                                                value={applicationData.education}
                                                onChange={(e) => setApplicationData({ ...applicationData, education: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1 block">Experience Status</label>
                                        <div className="flex gap-4">
                                            <button 
                                                type="button"
                                                onClick={() => setApplicationData({ ...applicationData, isFresher: true, experience: 'Fresher', previousCompany: '' })}
                                                className={`flex-1 py-4 rounded-2xl font-bold border transition-all ${applicationData.isFresher ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100' : 'bg-slate-50 text-slate-500 border-transparent'}`}
                                            >
                                                I'm a Fresher
                                            </button>
                                            <button 
                                                type="button"
                                                onClick={() => setApplicationData({ ...applicationData, isFresher: false, experience: '' })}
                                                className={`flex-1 py-4 rounded-2xl font-bold border transition-all ${!applicationData.isFresher ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100' : 'bg-slate-50 text-slate-500 border-transparent'}`}
                                            >
                                                I have Experience
                                            </button>
                                        </div>

                                        {!applicationData.isFresher && (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Years of Experience</label>
                                                    <input 
                                                        required
                                                        type="text" 
                                                        placeholder="e.g. 2 years"
                                                        className="w-full px-5 py-4 bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 rounded-2xl outline-none transition-all font-medium text-slate-700"
                                                        value={applicationData.experience === 'Fresher' ? '' : applicationData.experience}
                                                        onChange={(e) => setApplicationData({ ...applicationData, experience: e.target.value })}
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Previous Company</label>
                                                    <input 
                                                        required
                                                        type="text" 
                                                        placeholder="Company name"
                                                        className="w-full px-5 py-4 bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 rounded-2xl outline-none transition-all font-medium text-slate-700"
                                                        value={applicationData.previousCompany}
                                                        onChange={(e) => setApplicationData({ ...applicationData, previousCompany: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Key Skills</label>
                                        <input 
                                            required
                                            type="text" 
                                            placeholder="React, Node, etc."
                                            className="w-full px-5 py-4 bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 rounded-2xl outline-none transition-all font-medium text-slate-700"
                                            value={applicationData.skills}
                                            onChange={(e) => setApplicationData({ ...applicationData, skills: e.target.value })}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Upload Resume (Images/Excel/PDF)</label>
                                        <div className="relative group">
                                            <input 
                                                type="file" 
                                                accept=".pdf,.doc,.docx,.xls,.xlsx,image/*"
                                                className="hidden" 
                                                id="resume-upload"
                                                onChange={(e) => setSelectedFile(e.target.files[0])}
                                            />
                                            <label 
                                                htmlFor="resume-upload"
                                                className="flex items-center justify-between w-full px-5 py-4 bg-slate-50 border-2 border-dashed border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/30 rounded-2xl cursor-pointer transition-all group-hover:shadow-md"
                                            >
                                                <span className="text-slate-500 font-medium truncate">
                                                    {selectedFile ? selectedFile.name : 'Choose file...'}
                                                </span>
                                                <div className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600">Browse</div>
                                            </label>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Cover Letter (Optional)</label>
                                        <textarea 
                                            rows="4"
                                            placeholder="Why should we hire you? (e.g. projects, achievements)"
                                            className="w-full px-5 py-4 bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 rounded-2xl outline-none transition-all font-medium text-slate-700 resize-none"
                                            value={applicationData.coverLetter}
                                            onChange={(e) => setApplicationData({ ...applicationData, coverLetter: e.target.value })}
                                        />
                                    </div>

                                    <button 
                                        disabled={isLoading}
                                        className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-slate-200 hover:bg-indigo-600 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                                    >
                                        {isLoading ? 'Submitting...' : 'Submit Application'}
                                        <ChevronRight size={20} />
                                    </button>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>, document.body)}

            {/* Job Details Modal */}
            {createPortal(
            <AnimatePresence>
                {showDetails && (
                    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowDetails(false)}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                        />
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative bg-white w-full max-w-3xl rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
                        >
                            <div className="p-8 pb-4 flex justify-between items-start border-b border-slate-50">
                                <div className="flex gap-6 items-center">
                                    <div className="w-16 h-16 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold overflow-hidden shadow-lg shadow-indigo-100">
                                        {job.employer?.profileImage ? (
                                            <img src={`${import.meta.env.VITE_API_URL || 'https://thesearchjob.com'}${job.employer.profileImage}`} alt="" className="w-full h-full object-cover" />
                                        ) : (
                                            job.company?.charAt(0)
                                        )}
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-black text-slate-900">{job.title}</h2>
                                        <p className="text-indigo-600 font-bold">{job.company}</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => setShowDetails(false)}
                                    className="p-2 bg-slate-50 rounded-xl text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="p-8 overflow-y-auto flex-grow custom-scrollbar">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                        <MapPin className="text-indigo-500" size={20} />
                                        <div>
                                            <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Location</p>
                                            <p className="text-slate-900 font-bold">{job.location}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                        <IndianRupee className="text-indigo-500" size={20} />
                                        <div>
                                            <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Salary</p>
                                            <p className="text-slate-900 font-bold">{job.showSalary ? (job.salary || 'N/A') : 'Not Disclosed'}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                        <Clock className="text-indigo-500" size={20} />
                                        <div>
                                            <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Job Type</p>
                                            <p className="text-slate-900 font-bold">{job.type}</p>
                                        </div>
                                    </div>
                                    {job.isPaid && (
                                        <div className="flex items-center gap-3 p-4 bg-rose-50 rounded-2xl border border-rose-100">
                                            <Sparkles className="text-rose-500" size={20} />
                                            <div>
                                                <p className="text-[10px] uppercase font-black text-rose-400 tracking-widest">Placement Charges</p>
                                                <p className="text-rose-900 font-bold">₹{job.jobCharges}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-8">
                                    <div>
                                        <div className="flex items-center gap-2 mb-4">
                                            <FileText className="text-indigo-600" size={20} />
                                            <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Job Description</h3>
                                        </div>
                                        <p className="text-slate-600 leading-relaxed font-medium whitespace-pre-wrap">
                                            {job.description || "No description provided for this position."}
                                        </p>
                                    </div>

                                    {job.requiredSkills && (
                                        <div>
                                            <div className="flex items-center gap-2 mb-4">
                                                <Code className="text-indigo-600" size={20} />
                                                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Required Skills</h3>
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {job.requiredSkills.split(',').map((skill, idx) => (
                                                    <span key={idx} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold border border-slate-200">
                                                        {skill.trim()}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    <div className="p-6 bg-indigo-50 rounded-3xl border border-indigo-100">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Briefcase className="text-indigo-600" size={18} />
                                            <h4 className="font-bold text-indigo-900">About the Role</h4>
                                        </div>
                                        <p className="text-sm text-indigo-700/80 leading-relaxed font-medium">
                                            This is a {job.type} position located in {job.location}. {job.company} is looking for a talented {job.title} to join their team.
                                            {job.isPaid && <span className="block mt-2 text-rose-600 font-bold">Note: This is a paid placement. Charges apply: ₹{job.jobCharges}</span>}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 pt-4 border-t border-slate-50 flex gap-4 items-center">
                                {isOwner ? (
                                    <button 
                                        className="flex-grow bg-slate-900 text-white py-4 text-lg rounded-2xl font-bold hover:bg-indigo-600 transition-all"
                                        onClick={() => { setShowDetails(false); navigate('/employer/dashboard'); }}
                                    >
                                        Manage Applications
                                    </button>
                                ) : (
                                    <button 
                                        className={`flex-grow btn-primary py-4 text-lg rounded-2xl ${isApplied ? 'bg-slate-100 !text-slate-400 cursor-not-allowed shadow-none border-none' : ''}`} 
                                        onClick={() => { setShowDetails(false); handleApplyClick(); }}
                                        disabled={isLoading || isApplied}
                                    >
                                        {isApplied ? 'Application Submitted' : 'Apply for this Position'}
                                    </button>
                                )}
                                {job.showContact && (job.companyContact || job.employer?.mobile) && (
                                    <div className="flex gap-3">
                                        <a href={`tel:${job.companyContact || job.employer?.mobile}`} className="p-4 rounded-2xl bg-green-50 text-green-600 hover:bg-green-600 hover:text-white transition-all">
                                            <Phone size={24} />
                                        </a>
                                        <a href={`https://wa.me/${(job.companyContact || job.employer?.mobile).replace(/\s+/g, '').replace('+', '')}`} target="_blank" className="p-4 rounded-2xl bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                                            <MessageSquare size={24} />
                                        </a>
                                    </div>
                                )}
                                <div className="flex items-center gap-2 ml-auto">
                                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><Mail size={16}/></div>
                                    <span className="text-sm font-bold text-slate-600">{job.companyEmail}</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>, document.body)}
        </div>
    );
};

const Badge = ({ icon, text, color }) => {
    const colors = {
        blue: 'bg-blue-50 text-blue-600 border-blue-100',
        emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
        violet: 'bg-violet-50 text-violet-600 border-violet-100',
        orange: 'bg-orange-50 text-orange-600 border-orange-100',
        rose: 'bg-rose-50 text-rose-600 border-rose-100',
    };

    return (
        <div className={`flex items-center gap-1 px-2 py-1 rounded-lg border text-[9px] font-black uppercase tracking-tight ${colors[color] || colors.blue}`}>
            {icon} <span className="truncate max-w-[60px]">{text}</span>
        </div>
    );
};

export default JobCard;

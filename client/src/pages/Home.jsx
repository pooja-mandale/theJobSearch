import { useState, useRef } from 'react';
import { useGetJobsQuery } from '../redux/apis/userApi';
import JobCard from '../components/JobCard';
import { 
    Search, MapPin, Briefcase, Users, Sparkles, ArrowRight, Zap, 
    Filter, Star, Globe, ShieldCheck, Trophy, Rocket, TrendingUp,
    Heart, ChevronRight, Layout, LayoutGrid, List
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const [location, setLocation] = useState('');
    const [district, setDistrict] = useState('');
    const [keyword, setKeyword] = useState('');
    const [selectedTypes, setSelectedTypes] = useState([]);
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
    const { data: jobs, isLoading } = useGetJobsQuery({ location, district, keyword });
    const navigate = useNavigate();
    const jobSectionRef = useRef(null);

    const toggleType = (type) => {
        setSelectedTypes(prev =>
            prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
        );
    };

    const handleSearch = () => {
        jobSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const filteredJobs = jobs?.filter(job =>
        selectedTypes.length === 0 || selectedTypes.includes(job.type)
    );

    return (
        <div className="min-h-screen bg-[#f1f5ff] selection:bg-indigo-100 selection:text-indigo-700 font-sans overflow-x-hidden relative">
            
            {/* --- GLOBAL DYNAMIC BACKGROUND --- */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                <motion.div 
                    animate={{ 
                        scale: [1, 1.1, 1],
                        rotate: [0, 90, 0],
                        x: [0, 40, 0],
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#7c3aed]/10 rounded-full blur-[100px]" 
                />
                <motion.div 
                    animate={{ 
                        scale: [1.1, 1, 1.1],
                        rotate: [90, 0, 90],
                        x: [0, -40, 0],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#ec4899]/10 rounded-full blur-[80px]" 
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#1e1b4b]/5 via-transparent to-[#4c1d95]/5 opacity-60" />
            </div>

            {/* --- HERO SECTION --- */}
            <section className="relative pt-20 pb-16 lg:pt-32 lg:pb-24 z-10">
                <div className="container mx-auto px-6 relative">
                    <div className="grid lg:grid-cols-12 gap-10 items-center">
                        <div className="lg:col-span-7 space-y-6">
                            <motion.div 
                                initial={{ opacity: 0, x: -15 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-indigo-100/50"
                            >
                                <div className="flex h-2 w-2 relative">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                                </div>
                                <span className="text-[8px] font-black uppercase tracking-[0.2em] text-indigo-600">Premium Talent Hub</span>
                            </motion.div>

                            <motion.h1 
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight"
                            >
                                Your next career <br />
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#7c3aed] via-[#a855f7] to-[#ec4899]">
                                    starts here.
                                </span>
                            </motion.h1>

                            <motion.p 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="text-base text-slate-500 max-w-md leading-relaxed font-semibold"
                            >
                                Connect with top companies and find the perfect match for your skills. AI-driven discovery, simplified.
                            </motion.p>

                            {/* Compact Search Box */}
                            <motion.div 
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="p-2 bg-white shadow-xl shadow-indigo-100/40 rounded-[2rem] border border-indigo-50 flex flex-col md:flex-row gap-2 max-w-2xl"
                            >
                                <div className="flex-[1.2] flex items-center px-5 py-3.5">
                                    <Search className="text-indigo-500 mr-2.5" size={18} />
                                    <input 
                                        type="text" 
                                        placeholder="Job title or skills" 
                                        className="w-full outline-none text-sm font-bold text-slate-800 placeholder:text-slate-300 bg-transparent"
                                        value={keyword}
                                        onChange={(e) => setKeyword(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                    />
                                </div>
                                <div className="hidden md:block w-px h-6 bg-slate-100 self-center" />
                                <div className="flex-1 flex items-center px-5 py-3.5">
                                    <MapPin className="text-slate-400 mr-2.5" size={18} />
                                    <input 
                                        type="text" 
                                        placeholder="Location" 
                                        className="w-full outline-none text-sm font-bold text-slate-800 placeholder:text-slate-300 bg-transparent"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                    />
                                </div>
                                <div className="hidden md:block w-px h-6 bg-slate-100 self-center" />
                                <div className="flex-1 flex items-center px-5 py-3.5">
                                    <MapPin className="text-slate-400 mr-2.5" size={18} />
                                    <input 
                                        type="text" 
                                        placeholder="District" 
                                        className="w-full outline-none text-sm font-bold text-slate-800 placeholder:text-slate-300 bg-transparent"
                                        value={district}
                                        onChange={(e) => setDistrict(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                    />
                                </div>
                                <button 
                                    onClick={handleSearch}
                                    className="bg-gradient-to-r from-[#7c3aed] to-[#ec4899] text-white px-8 py-3.5 rounded-2xl font-black text-sm transition-all shadow-xl shadow-[#7c3aed]/20 active:scale-95 flex items-center justify-center gap-2 group"
                                >
                                    Find <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </motion.div>

                            <div className="flex flex-wrap items-center gap-10 pt-8">
                                <div className="flex flex-col">
                                    <span className="text-2xl font-black text-slate-900 leading-none">12k+</span>
                                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-indigo-500 mt-2">Active Jobs</span>
                                </div>
                                <div className="w-px h-8 bg-slate-200 hidden sm:block" />
                                <div className="flex flex-col">
                                    <span className="text-2xl font-black text-slate-900 leading-none">850+</span>
                                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-indigo-500 mt-2">Companies</span>
                                </div>
                                <div className="w-px h-8 bg-slate-200 hidden sm:block" />
                                <div className="flex flex-col">
                                    <span className="text-2xl font-black text-slate-900 leading-none">100%</span>
                                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-indigo-500 mt-2">Verified</span>
                                </div>
                            </div>
                        </div>

                        {/* Visual Column */}
                        <div className="lg:col-span-5 hidden lg:block">
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="relative w-full aspect-square rounded-[4rem] bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#4c1d95] shadow-[0_40px_80px_-15px_rgba(30,27,75,0.4)] overflow-hidden p-12 flex flex-col justify-between"
                            >
                                <div className="absolute top-0 right-0 w-64 h-64 bg-[#7c3aed]/20 rounded-full blur-[60px] -mr-32 -mt-32" />
                                <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#ec4899]/20 rounded-full blur-[50px] -ml-24 -mb-24" />
                                
                                <div className="relative z-10 flex justify-between items-start">
                                    <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/10">
                                        <Zap className="text-[#a855f7]" size={32} />
                                    </div>
                                    <div className="flex -space-x-4">
                                        {[
                                            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
                                            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
                                            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
                                            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
                                        ].map((imgUrl, i) => (
                                            <img key={i} src={imgUrl} alt={`User ${i}`} className="w-10 h-10 rounded-full border-2 border-[#1e1b4b] bg-slate-800 object-cover" />
                                        ))}
                                    </div>
                                </div>

                                <div className="relative z-10 space-y-4">
                                    <h3 className="text-3xl font-black text-white leading-tight">Elite Jobs <br /> Awaiting You</h3>
                                    <p className="text-white/60 font-bold text-sm">Join the 1% and elevate your professional journey.</p>
                                </div>

                                {/* Success Card Overlay */}
                                <motion.div 
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute -right-6 top-1/2 -translate-y-1/2 z-20 bg-white/95 backdrop-blur-md p-5 rounded-3xl shadow-2xl border border-indigo-50 flex items-center gap-4"
                                >
                                    <div className="p-3 bg-emerald-100 rounded-2xl text-emerald-600 shadow-inner"><TrendingUp size={20} /></div>
                                    <div>
                                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Growth</p>
                                        <p className="text-xl font-black text-slate-900">+145%</p>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- FEATURES --- */}
            <section className="py-20 relative">
                <div className="absolute inset-0 bg-white/40 backdrop-blur-2xl -z-10" />
                <div className="container mx-auto px-6 relative z-10">
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { title: 'AI Match', desc: 'Smarter job discovery.', icon: <Zap size={24} />, color: 'bg-blue-50 text-blue-600', border: 'border-blue-100' },
                            { title: 'Elite Network', desc: 'Top-tier global companies.', icon: <Globe size={24} />, color: 'bg-emerald-50 text-emerald-600', border: 'border-emerald-100' },
                            { title: 'Verified Only', desc: 'Secure recruitment portal.', icon: <ShieldCheck size={24} />, color: 'bg-violet-50 text-violet-600', border: 'border-violet-100' },
                        ].map((feat, i) => (
                            <motion.div 
                                key={i}
                                whileHover={{ y: -5 }}
                                className={`p-6 rounded-[2.5rem] bg-white border ${feat.border} hover:shadow-lg transition-all group shadow-sm flex items-center gap-5`}
                            >
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:rotate-6 ${feat.color}`}>
                                    {feat.icon}
                                </div>
                                <div>
                                    <h4 className="text-base font-black text-slate-900 mb-0.5">{feat.title}</h4>
                                    <p className="text-[11px] text-slate-500 font-bold leading-tight">{feat.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- JOBS FEED --- */}
            <section ref={jobSectionRef} className="py-20 bg-gradient-to-b from-transparent to-indigo-50/20 relative">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row gap-12">
                        
                        {/* Compact Sidebar */}
                        <aside className="lg:w-1/4">
                            <div className="sticky top-28 space-y-6">
                                <div className="p-6 bg-white/95 backdrop-blur-xl rounded-[2rem] border border-indigo-100 shadow-md">
                                    <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
                                        Filters <Filter size={16} className="text-indigo-600" />
                                    </h3>

                                    <div className="space-y-2">
                                        {['Full-time', 'Part-time', 'Remote', 'Contract'].map(type => (
                                            <button
                                                key={type}
                                                onClick={() => toggleType(type)}
                                                className={`w-full flex items-center justify-between p-3.5 rounded-xl text-[10px] font-black transition-all border ${
                                                    selectedTypes.includes(type)
                                                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                                                    : 'bg-slate-50 border-transparent text-slate-400 hover:border-indigo-100 hover:bg-white'
                                                }`}
                                            >
                                                {type}
                                                {selectedTypes.includes(type) && <Star size={10} fill="white" />}
                                            </button>
                                        ))}
                                    </div>

                                    <button 
                                        onClick={() => { setLocation(''); setDistrict(''); setKeyword(''); setSelectedTypes([]); }}
                                        className="mt-6 w-full text-[9px] font-black uppercase tracking-widest text-indigo-500 hover:text-indigo-700 transition-colors py-2"
                                    >
                                        Clear All
                                    </button>
                                </div>

                                <div className="p-8 bg-slate-900 rounded-[2rem] text-white relative overflow-hidden group shadow-xl h-[300px] flex flex-col justify-end">
                                    {/* Background Image */}
                                    <div className="absolute inset-0 z-0">
                                        <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80" alt="Corporate meeting" className="w-full h-full object-cover opacity-30 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent" />
                                    </div>
                                    <div className="relative z-10 mt-auto">
                                        <h4 className="text-2xl font-black mb-2 tracking-tight">For Employers</h4>
                                        <p className="text-slate-300 text-xs mb-6 font-bold leading-relaxed max-w-[200px]">Reach global talent and scale your team effortlessly.</p>
                                        <button 
                                            onClick={() => navigate('/post-job')}
                                            className="w-full bg-white text-slate-900 py-3.5 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-50 transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2"
                                        >
                                            Post Job Now <ChevronRight size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </aside>

                        {/* Main Feed */}
                        <div className="lg:w-3/4">
                            <div className="flex items-center justify-between mb-10">
                                <div className="space-y-0.5">
                                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">Recommended</h2>
                                    <p className="text-slate-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1.5">
                                        <Star size={12} className="text-indigo-400" /> New openings daily
                                    </p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="hidden sm:flex items-center gap-1 bg-white p-1 rounded-xl border border-indigo-50 shadow-sm">
                                        <button 
                                            onClick={() => setViewMode('grid')}
                                            className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-300 hover:text-indigo-600'}`}
                                        >
                                            <LayoutGrid size={16} />
                                        </button>
                                        <button 
                                            onClick={() => setViewMode('list')}
                                            className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-300 hover:text-indigo-600'}`}
                                        >
                                            <List size={16} />
                                        </button>
                                    </div>
                                    <div className="hidden sm:flex items-center gap-2 bg-indigo-50 px-4 py-2.5 rounded-xl border border-indigo-100 font-black text-[10px] text-indigo-600">
                                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                        {filteredJobs?.length || 0} JOBS
                                    </div>
                                </div>
                            </div>

                            <div className={`pb-20 ${viewMode === 'grid' ? 'grid md:grid-cols-2 gap-6' : 'space-y-4'}`}>
                                <AnimatePresence mode="popLayout">
                                    {isLoading ? (
                                        <motion.div key="skeletons" className={`col-span-full ${viewMode === 'grid' ? 'grid md:grid-cols-2 gap-6' : 'space-y-4'}`}>
                                            {[1, 2, 3, 4].map(i => (
                                                <div 
                                                    key={`skeleton-${i}`}
                                                    className="h-40 bg-white rounded-[2.5rem] animate-pulse border border-slate-50 shadow-sm"
                                                />
                                            ))}
                                        </motion.div>
                                    ) : filteredJobs?.length > 0 ? (
                                        filteredJobs.map((job) => (
                                            <motion.div
                                                key={job._id}
                                                layout
                                                initial={{ opacity: 0, scale: 0.98 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.98 }}
                                                className="group h-full"
                                            >
                                                <JobCard job={job} viewMode={viewMode} />
                                            </motion.div>
                                        ))
                                    ) : (
                                        <motion.div 
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className={`text-center py-20 bg-white rounded-[2.5rem] border-2 border-dashed border-slate-50 ${viewMode === 'grid' ? 'col-span-2' : ''}`}
                                        >
                                            <Search size={32} className="text-slate-200 mx-auto mb-4" />
                                            <p className="text-slate-400 font-bold text-sm">No results found.</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
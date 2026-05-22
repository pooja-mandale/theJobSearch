import { useState } from 'react';
import { useGetJobsQuery } from '../redux/apis/userApi';
import JobCard from '../components/JobCard';
import { Search, MapPin, Briefcase, Users, Sparkles, Filter, Star, Globe, ShieldCheck, Trophy, Rocket, TrendingUp, ArrowRight, Zap, Building2, LayoutGrid, List } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Companies = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const { data: jobs, isLoading } = useGetJobsQuery();
    
    // Extract unique companies from jobs
    const companies = jobs ? [...new Map(jobs.map(job => [job.company, {
        name: job.company,
        location: job.location,
        openings: jobs.filter(j => j.company === job.company).length,
        industry: 'Technology', // Default if not available
        rating: 4.8,
        logo: job.company.charAt(0)
    }])).values()] : [];

    const filteredCompanies = companies.filter(c => 
        c.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-50 selection:bg-indigo-100 selection:text-indigo-700 font-sans overflow-x-hidden">
            {/* --- HERO SECTION --- */}
            <section className="relative pt-24 pb-12 lg:pt-32 lg:pb-20 overflow-hidden">
                {/* Background Decor */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div 
                        animate={{ scale: [1, 1.1, 1], rotate: [0, 45, 0] }}
                        transition={{ duration: 15, repeat: Infinity }}
                        className="absolute -top-[10%] -left-[5%] w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[100px]" 
                    />
                </div>

                <div className="container mx-auto px-6 relative z-10 text-center">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white shadow-xl shadow-indigo-500/5 border border-indigo-50 mb-6"
                    >
                        <Building2 size={14} className="text-indigo-600" />
                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-indigo-600">Top Workplaces</span>
                    </motion.div>
 
                    <motion.h1 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-[950] text-slate-900 leading-[1.1] tracking-tighter mb-6"
                    >
                        Find your next <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">dream company.</span>
                    </motion.h1>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="max-w-xl mx-auto p-1.5 bg-white rounded-3xl shadow-2xl shadow-indigo-500/5 border border-slate-100 flex items-center gap-2"
                    >
                        <div className="flex-grow flex items-center px-5">
                            <Search className="text-slate-400 mr-3" size={18} />
                            <input 
                                type="text" 
                                placeholder="Search companies..." 
                                className="w-full py-3.5 outline-none text-base font-bold text-slate-800 placeholder:text-slate-300 bg-transparent"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button className="bg-indigo-600 text-white px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 shrink-0">
                            Search
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* --- COMPANIES GRID --- */}
            <section className="pb-32 px-6">
                <div className="container mx-auto">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                        <div>
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Featured Companies</h2>
                            <p className="text-slate-400 font-bold text-[11px] mt-1 flex items-center gap-2">
                                <Sparkles size={12} className="text-indigo-400" /> Discover industry leaders hiring now
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <button className="p-2.5 bg-white rounded-xl border border-slate-100 text-slate-400 hover:text-indigo-600 transition-all shadow-sm">
                                <LayoutGrid size={18} />
                            </button>
                            <button className="p-2.5 bg-white rounded-xl border border-slate-100 text-slate-400 hover:text-indigo-600 transition-all shadow-sm">
                                <List size={18} />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <AnimatePresence mode="popLayout">
                                {isLoading ? (
                                    <motion.div key="skeletons" className="col-span-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                        {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                                            <div 
                                                key={`skeleton-${i}`}
                                                className="h-72 bg-white rounded-[2.5rem] animate-pulse border border-slate-100" 
                                            />
                                        ))}
                                    </motion.div>
                                ) : filteredCompanies.length > 0 ? (
                                filteredCompanies.map((company, i) => (
                                    <motion.div
                                        key={company.name}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        whileHover={{ y: -8 }}
                                        transition={{ delay: i * 0.03 }}
                                        className="group bg-white rounded-[2.5rem] p-6 border border-slate-100 hover:border-indigo-200 transition-all shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 flex flex-col justify-between"
                                    >
                                        <div>
                                            <div className="flex justify-between items-start mb-6">
                                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xl font-black text-white shadow-lg shadow-indigo-100 group-hover:rotate-6 transition-transform">
                                                    {company.logo}
                                                </div>
                                                <div className="flex items-center gap-1 px-2.5 py-1 bg-amber-50 rounded-full border border-amber-100">
                                                    <Star size={10} className="text-amber-500 fill-amber-500" />
                                                    <span className="text-[10px] font-black text-amber-700">{company.rating}</span>
                                                </div>
                                            </div>

                                            <h3 className="text-xl font-[900] text-slate-900 mb-1.5 truncate group-hover:text-indigo-600 transition-colors">{company.name}</h3>
                                            <div className="flex flex-col gap-1.5 text-slate-400 font-bold text-[11px]">
                                                <span className="flex items-center gap-1.5"><MapPin size={12} className="text-slate-300" /> {company.location}</span>
                                                <span className="flex items-center gap-1.5"><Rocket size={12} className="text-slate-300" /> {company.industry}</span>
                                            </div>
                                        </div>

                                        <div className="mt-8 pt-5 border-t border-slate-50 flex items-center justify-between">
                                            <div>
                                                <span className="text-xl font-black text-slate-900 leading-none">{company.openings}</span>
                                                <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mt-0.5">Openings</p>
                                            </div>
                                            <button className="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all group/btn shadow-sm">
                                                <ArrowRight size={18} className="group-hover/btn:translate-x-0.5 transition-transform" />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))
                            ) : (
                                <div className="col-span-full py-20 text-center">
                                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <Building2 size={24} className="text-slate-300" />
                                    </div>
                                    <h3 className="text-xl font-black text-slate-900 mb-1">No companies found</h3>
                                    <p className="text-slate-400 text-xs font-bold">Try adjusting your search criteria</p>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </section>

            {/* --- NEWSLETTER / CTA --- */}
            <section className="py-24 px-6">
                <div className="container mx-auto">
                    <div className="relative bg-indigo-950 rounded-[4rem] p-12 lg:p-24 overflow-hidden">
                        <div className="relative z-10 grid lg:grid-cols-2 items-center gap-16">
                            <div className="space-y-8">
                                <h2 className="text-4xl md:text-6xl font-[950] text-white leading-tight tracking-tighter">
                                    Get hired by the <br /> <span className="text-indigo-400 italic">best in the world.</span>
                                </h2>
                                <p className="text-indigo-200/70 text-lg font-medium max-w-md">
                                    Create your profile today and let top companies reach out to you directly.
                                </p>
                                <button className="bg-white text-indigo-950 px-10 py-5 rounded-2xl font-black text-lg hover:scale-105 transition-transform shadow-xl">
                                    Register Now
                                </button>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { label: 'Verified Companies', val: '850+', icon: <ShieldCheck className="text-indigo-400" /> },
                                    { label: 'Weekly Placements', val: '1.2k', icon: <Trophy className="text-indigo-400" /> },
                                    { label: 'Global Offices', val: '45+', icon: <Globe className="text-indigo-400" /> },
                                    { label: 'Growth Rating', val: '98%', icon: <TrendingUp className="text-indigo-400" /> },
                                ].map((stat, i) => (
                                    <div key={i} className="p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl">
                                        <div className="mb-4">{stat.icon}</div>
                                        <p className="text-2xl font-black text-white">{stat.val}</p>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-indigo-300/50 mt-1">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* Abstract Decor */}
                        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px]" />
                        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-violet-500/10 rounded-full blur-[100px]" />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Companies;

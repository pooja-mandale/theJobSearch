import { motion } from 'framer-motion';
import { Target, Users, ShieldCheck, ArrowRight, TrendingUp, Globe, Zap, Heart, Rocket } from 'lucide-react';
import { useRef } from 'react';
import { useGetStatsQuery } from '../redux/apis/adminApi';
import { useNavigate } from 'react-router-dom';

const About = () => {
    const containerRef = useRef(null);
    const { data: stats } = useGetStatsQuery();
    const navigate = useNavigate();
    
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } }
    };

    const displayStats = [
        { label: 'Talent Pool', value: stats?.usersCount ? `${(stats.usersCount / 1000).toFixed(1)}k+` : '120k+', color: 'bg-indigo-600' },
        { label: 'Partners', value: '850+', color: 'bg-fuchsia-600' },
        { label: 'Live Jobs', value: stats?.jobsCount || '12k+', color: 'bg-blue-600' },
        { label: 'Retention', value: '98%', color: 'bg-emerald-500' },
    ];

    return (
        <div ref={containerRef} className="bg-[#f1f5ff] min-h-screen font-sans antialiased text-slate-900 overflow-x-hidden selection:bg-indigo-100 selection:text-indigo-700 relative">
            
            {/* --- GLOBAL DYNAMIC BACKGROUND --- */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <motion.div 
                    animate={{ 
                        scale: [1, 1.15, 1],
                        rotate: [0, 45, 0],
                        x: [0, 50, 0] 
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[-15%] left-[-15%] w-[700px] h-[700px] bg-indigo-400/20 rounded-full blur-[120px]" 
                />
                <motion.div 
                    animate={{ 
                        scale: [1.1, 1, 1.1],
                        y: [0, -60, 0] 
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-violet-400/20 rounded-full blur-[100px]" 
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-indigo-50/50" />
            </div>

            {/* --- HERO SECTION --- */}
            <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-20 z-10">
                <div className="container mx-auto px-6 max-w-5xl">
                    <motion.div 
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={containerVariants}
                        className="text-center space-y-6"
                    >
                        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 shadow-sm border border-indigo-100/50 backdrop-blur-md">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                            </span>
                            <span className="text-[8px] font-black tracking-[0.3em] text-indigo-600 uppercase">
                                Our Global Mission
                            </span>
                        </motion.div>

                        <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-slate-900">
                            The future of work <br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-blue-600">
                                is human-centric.
                            </span>
                        </motion.h1>

                        <motion.p variants={itemVariants} className="text-slate-500 text-base md:text-lg max-w-xl mx-auto leading-relaxed font-semibold opacity-90">
                            We’re on a mission to organize the world’s talent and make it universally accessible. No bias, just pure potential.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* --- GLASSMORPHIC STATS --- */}
            <section className="py-10 z-10 relative">
                <div className="container mx-auto px-6 max-w-5xl">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-white/40 backdrop-blur-xl rounded-[2.5rem] border border-white/60 shadow-xl shadow-indigo-100/20"
                    >
                        {displayStats.map((stat, i) => (
                            <div key={i} className="bg-white/90 p-6 rounded-[2rem] hover:bg-white transition-all duration-300 border border-transparent hover:border-indigo-100 group">
                                <p className="text-slate-400 font-black text-[9px] uppercase tracking-[0.2em] mb-1.5">{stat.label}</p>
                                <h3 className={`text-3xl font-black tracking-tighter text-slate-900 group-hover:scale-105 transition-transform origin-left`}>
                                    {stat.value}
                                </h3>
                                <div className={`h-1 w-6 mt-3 rounded-full ${stat.color} opacity-20 group-hover:w-12 group-hover:opacity-100 transition-all`}></div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* --- VALUES SECTION --- */}
            <section className="py-20 container mx-auto px-6 max-w-5xl z-10 relative">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">Our Core Values</h2>
                    <p className="text-slate-400 mt-2 font-bold text-sm">Principles that drive our mission forward.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { 
                            title: 'Accessibility', 
                            desc: 'Engineering a platform accessible on any device, anywhere.', 
                            icon: <Globe className="text-white" />,
                            theme: 'bg-indigo-600 text-white' 
                        },
                        { 
                            title: 'People First', 
                            desc: 'Reducing stress and increasing joy in every search.', 
                            icon: <Heart className="text-rose-500" fill="currentColor" opacity={0.2} />,
                            theme: 'bg-white text-slate-900 border border-slate-100' 
                        },
                        { 
                            title: 'Verified Only', 
                            desc: 'Manual vetting for every listing on our portal.', 
                            icon: <ShieldCheck className="text-indigo-400" />,
                            theme: 'bg-slate-900 text-white shadow-2xl shadow-indigo-900/20' 
                        }
                    ].map((val, i) => (
                        <motion.div 
                            key={i}
                            whileHover={{ y: -5 }}
                            className={`p-8 rounded-[2.5rem] ${val.theme} group transition-all shadow-sm`}
                        >
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 backdrop-blur-md ${val.theme.includes('indigo-600') ? 'bg-white/20' : 'bg-slate-50'}`}>
                                {val.icon}
                            </div>
                            <h3 className="text-xl font-black mb-2">{val.title}</h3>
                            <p className={`text-sm leading-relaxed font-bold ${val.theme.includes('white') ? 'text-slate-400' : 'opacity-70'}`}>
                                {val.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* --- MODERN INTERACTIVE CTA --- */}
            <section className="container mx-auto px-6 max-w-5xl pb-24 z-10 relative">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="relative bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 rounded-[3.5rem] p-12 md:p-20 overflow-hidden text-center shadow-[0_30px_60px_-15px_rgba(79,70,229,0.3)]"
                >
                    {/* Animated Glows */}
                    <motion.div 
                        animate={{ 
                            x: [0, 100, 0],
                            opacity: [0.3, 0.6, 0.3]
                        }}
                        transition={{ duration: 10, repeat: Infinity }}
                        className="absolute top-[-20%] left-[-20%] w-[300px] h-[300px] bg-white/20 rounded-full blur-[100px] pointer-events-none" 
                    />
                    
                    <div className="relative z-10 space-y-10">
                        <motion.h2 
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight"
                        >
                            Ready to join the <br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-200 to-white italic">talent revolution?</span>
                        </motion.h2>
                        
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <motion.button 
                                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(255,255,255,0.3)" }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => navigate('/login')}
                                className="w-full sm:w-auto bg-white text-indigo-600 font-black py-5 px-14 rounded-2xl transition-all flex items-center justify-center gap-2 group shadow-xl"
                            >
                                Get Started <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </motion.button>
                            <motion.button 
                                whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                                onClick={() => navigate('/contact')}
                                className="w-full sm:w-auto px-12 py-5 rounded-2xl font-black text-white border border-white/20 backdrop-blur-md transition-all"
                            >
                                Contact Us
                            </motion.button>
                        </div>
                    </div>
                    
                    {/* Decorative Elements */}
                    <div className="absolute top-10 right-10 opacity-10 rotate-12">
                        <Rocket size={120} className="text-white" />
                    </div>
                </motion.div>
            </section>
        </div>
    );
};

export default About;
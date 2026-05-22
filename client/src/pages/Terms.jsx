import { motion } from 'framer-motion';
import { ShieldCheck, Mail, ArrowRight, ChevronRight, CheckCircle, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Terms = () => {
    const navigate = useNavigate();

    const sections = [
        {
            title: "Acceptance of Terms",
            content: "By accessing or using this platform, you agree to be bound by these Terms and Conditions."
        },
        {
            title: "Platform Overview",
            content: "This platform is an online job portal that connects job seekers with employers. We act only as an intermediary and do not guarantee job placements."
        },
        {
            title: "Eligibility",
            content: "Users must be at least 18 years old and provide accurate and complete information during the registration process."
        },
        {
            title: "User Accounts",
            content: "Users are responsible for maintaining account confidentiality. Any activity under your account is your sole responsibility."
        },
        {
            title: "Employer Responsibilities",
            content: "Employers must ensure that job postings are genuine and accurate. No fake or misleading information should be shared, and no fees or money should ever be requested from job seekers. All hiring activities must comply with applicable laws."
        },
        {
            title: "Job Seeker Responsibilities",
            content: "Job seekers agree to verify job details before applying. You should never share sensitive financial information without proper verification and agree to use the platform only for lawful purposes."
        },
        {
            title: "Prohibited Activities",
            content: "Users must not post fake or fraudulent jobs, impersonate any person or company, engage in scams or financial fraud, or misuse platform data or content."
        },
        {
            title: "No Guarantee",
            content: "We do not guarantee job offers to job seekers, suitable candidates to employers, or the absolute accuracy of every job listing."
        },
        {
            title: "Disclaimer of Liability",
            content: "The platform is not responsible for fake job postings, employer misconduct, or financial loss caused by third parties. All interactions are at the user’s own risk."
        },
        {
            title: "Fraud Warning",
            content: "Never pay money for a job. Report suspicious activities immediately. While we take action to prevent fraud, we cannot guarantee the prevention of all malicious activities."
        },
        {
            title: "Account Suspension",
            content: "We reserve the right to review and remove any content and suspend or terminate accounts if terms are violated or fraudulent activity is detected."
        },
        {
            title: "Intellectual Property",
            content: "All platform content, including logos, design, and text, is owned by us and cannot be copied without permission."
        }
    ];

    return (
        <div className="bg-[#f1f5ff] min-h-screen font-sans antialiased text-slate-900 overflow-x-hidden selection:bg-indigo-100 selection:text-indigo-700 relative">
            
            {/* Background Decor */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-400/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-violet-400/10 rounded-full blur-[100px]" />
            </div>

            <section className="relative pt-32 pb-24 z-10">
                <div className="container mx-auto px-6 max-w-4xl">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16 space-y-6"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100">
                            <ShieldCheck size={14} />
                            <span className="text-[10px] font-black uppercase tracking-widest">Legal Portal</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-slate-900">
                            Terms & <span className="text-indigo-600">Conditions.</span>
                        </h1>
                        <p className="text-slate-500 font-bold text-sm max-w-xl mx-auto">
                            Please read these terms carefully before using the TheSearchJob platform.
                        </p>
                    </motion.div>

                    <div className="space-y-6">
                        {sections.map((section, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="p-8 bg-white/80 backdrop-blur-md rounded-[2.5rem] border border-indigo-50 shadow-sm hover:shadow-md transition-all group"
                            >
                                <div className="flex items-start gap-5">
                                    <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                        <CheckCircle size={20} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-black text-slate-900 mb-2">{section.title}</h3>
                                        <p className="text-slate-500 text-sm leading-relaxed font-semibold opacity-90">{section.content}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Fraud Warning Box */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="mt-12 p-8 bg-rose-50 rounded-[2.5rem] border border-rose-100 flex flex-col md:flex-row items-center gap-6"
                    >
                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-rose-500 shadow-sm shrink-0">
                            <AlertTriangle size={32} />
                        </div>
                        <div>
                            <h4 className="text-lg font-black text-rose-900">Fraud Prevention Warning</h4>
                            <p className="text-rose-700/70 text-sm font-bold leading-relaxed">
                                Never pay money for a job interview or placement. We will never ask for your financial credentials.
                            </p>
                        </div>
                    </motion.div>

                    {/* Contact & Action */}
                    <div className="mt-16 text-center space-y-10">
                        <div className="p-10 bg-slate-900 rounded-[3rem] text-white relative overflow-hidden">
                            <div className="relative z-10 space-y-6">
                                <Mail className="mx-auto text-indigo-400" size={32} />
                                <h3 className="text-2xl font-black">Need Clarification?</h3>
                                <p className="text-slate-400 font-bold">Our legal team is here to help you.</p>
                                <a 
                                    href="mailto:infothesearchjob@example.com"
                                    className="inline-block text-xl font-black text-indigo-300 hover:text-white transition-colors"
                                >
                                    infothesearchjob@example.com
                                </a>
                            </div>
                            <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px]" />
                        </div>

                        <button 
                            onClick={() => navigate('/login')}
                            className="bg-indigo-600 text-white px-12 py-5 rounded-2xl font-black text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center gap-3 mx-auto"
                        >
                            Return to Login <ArrowRight size={22} />
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Terms;

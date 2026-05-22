import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, HelpCircle, Sparkles, Heart } from 'lucide-react';
import toast from 'react-hot-toast';
import { useSubmitContactMutation } from '../redux/apis/userApi';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [submitContact, { isLoading }] = useSubmitContactMutation();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await submitContact(formData).unwrap();
            toast.success('We have received your message!', {
                style: {
                    borderRadius: '20px',
                    background: '#ffffff',
                    color: '#4f46e5',
                    border: '1px solid #e0e7ff',
                    fontWeight: '600'
                },
            });
            // Clear the form after submission
            setFormData({
                name: '',
                email: '',
                subject: '',
                message: ''
            });
        } catch (error) {
            toast.error(error?.data?.message || 'Failed to send message');
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
    };

    return (
        <div className="min-h-screen bg-[#f1f5ff] relative overflow-hidden text-slate-600">
            {/* Ambient Pastel Decor */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-100/40 rounded-full blur-[120px] -z-10 animate-pulse" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-100/30 rounded-full blur-[100px] -z-10" />

            <div className="container mx-auto px-6 py-20 lg:py-32 relative z-10">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                    className="max-w-6xl mx-auto"
                >
                    {/* Header Section */}
                    <div className="text-center mb-16">
                        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-sm border border-indigo-50 mb-6">
                            <Sparkles size={14} className="text-indigo-400" />
                            <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-500">Always here to help</span>
                        </motion.div>

                        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight mb-6 leading-tight">
                            Let's grow <br />
                            <span className="text-indigo-600">Together</span>
                        </motion.h1>
                        <motion.p variants={itemVariants} className="text-slate-400 text-lg max-w-xl mx-auto font-bold opacity-80">
                            Reach out for collaborations, support, or just a friendly chat. Our team is waiting for you.
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                        {/* Soft Sidebar Info */}
                        <div className="lg:col-span-4 space-y-4">
                            <motion.div
                                variants={itemVariants}
                                whileHover={{ scale: 1.02 }}
                                className="flex items-center gap-5 p-6 rounded-[2rem] bg-white border border-indigo-50 shadow-sm transition-all"
                            >
                                <div className="p-4 rounded-2xl bg-blue-50 text-blue-500">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Email Address</p>
                                    <a href="mailto:info@thesearchjob.com" className="text-indigo-900 font-bold hover:text-indigo-600 transition-colors">info@thesearchjob.com</a>
                                </div>
                            </motion.div>

                            {/* Friendly Support Card */}
                            <motion.div variants={itemVariants} className="p-8 rounded-[2.5rem] bg-slate-900 text-white relative overflow-hidden group shadow-2xl">
                                <div className="relative z-10">
                                    <h4 className="text-xl font-bold mb-2 flex items-center gap-2">
                                        Help Center <HelpCircle size={18} />
                                    </h4>
                                    <p className="text-indigo-100/60 text-sm mb-6 font-bold leading-relaxed">Prefer reading? Our docs cover everything you need.</p>
                                    <button className="w-full py-3 bg-white text-indigo-600 rounded-xl font-black text-sm hover:bg-indigo-50 transition-all shadow-xl">
                                        Explore Knowledge Base
                                    </button>
                                </div>
                                <Heart size={120} className="absolute -bottom-10 -right-10 text-white/5 group-hover:scale-110 transition-transform" />
                            </motion.div>
                        </div>

                        {/* Light & Clean Form */}
                        <motion.div variants={itemVariants} className="lg:col-span-8">
                            <form
                                onSubmit={handleSubmit}
                                className="bg-white/80 backdrop-blur-md p-8 md:p-12 rounded-[3rem] shadow-2xl shadow-indigo-100/50 border border-white flex flex-col gap-8"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="flex flex-col gap-3">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="Jane Smith"
                                            className="w-full px-6 py-4 bg-slate-50 border border-transparent focus:border-indigo-200 focus:bg-white rounded-2xl outline-none transition-all font-bold text-slate-700"
                                            value={formData.name}
                                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                                            required
                                        />
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Subject</label>
                                        <input
                                            type="text"
                                            placeholder="Inquiry"
                                            className="w-full px-6 py-4 bg-slate-50 border border-transparent focus:border-indigo-200 focus:bg-white rounded-2xl outline-none transition-all font-bold text-slate-700"
                                            value={formData.subject}
                                            onChange={(e) => setFormData({...formData, subject: e.target.value})}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-3">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Email</label>
                                    <input
                                        type="email"
                                        placeholder="jane@example.com"
                                        className="w-full px-6 py-4 bg-slate-50 border border-transparent focus:border-indigo-200 focus:bg-white rounded-2xl outline-none transition-all font-bold text-slate-700"
                                        value={formData.email}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                        required
                                    />
                                </div>

                                <div className="flex flex-col gap-3">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Tell us more</label>
                                    <textarea
                                        placeholder="How can we help you today?"
                                        className="w-full px-6 py-4 bg-slate-50 border border-transparent focus:border-indigo-200 focus:bg-white rounded-[2rem] outline-none transition-all font-bold text-slate-700 h-40 resize-none"
                                        value={formData.message}
                                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                                        required
                                    ></textarea>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    disabled={isLoading}
                                    className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-slate-200 flex items-center justify-center gap-3 hover:bg-indigo-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? 'Sending...' : 'Send Message'} <Send size={20} />
                                </motion.button>

                                <p className="text-center text-[10px] text-slate-300 font-black uppercase tracking-widest">
                                    We respect your privacy. No spam, ever.
                                </p>
                            </form>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
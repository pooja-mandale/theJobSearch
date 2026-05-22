import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useLoginMutation, useRegisterMutation, useSendOTPMutation, useVerifyOTPMutation } from '../redux/apis/userApi';
import { setAuth } from '../redux/slices/authSlice';
import toast from 'react-hot-toast';
import { Mail, User as UserIcon, Briefcase, ChevronRight, Lock, Eye, EyeOff, Sparkles, ShieldCheck, CheckCircle, X, AlertTriangle, Building2, Users, Phone, Key } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo.png';

const Login = () => {
    const location = useLocation();
    const isRegister = location.pathname === '/signup';
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({ 
        email: '', 
        password: '', 
        name: '', 
        role: 'seeker',
        mobile: '',
        companyName: '',
        teamSize: ''
    });
    const [otp, setOtp] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const [isMobileVerified, setIsMobileVerified] = useState(false);
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const [showTermsModal, setShowTermsModal] = useState(false);

    useEffect(() => {
        const savedEmail = localStorage.getItem('lastLoginEmail');
        if (savedEmail) {
            setFormData(prev => ({ ...prev, email: savedEmail }));
        }
    }, []);

    // Scroll Lock for Modal
    useEffect(() => {
        if (showTermsModal) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [showTermsModal]);
    
    const [login, { isLoading: isLoginLoading }] = useLoginMutation();
    const [register, { isLoading: isRegisterLoading }] = useRegisterMutation();
    const [sendOTP, { isLoading: isSendingOTP }] = useSendOTPMutation();
    const [verifyOTP, { isLoading: isVerifyingOTP }] = useVerifyOTPMutation();
    
    const isLoading = isLoginLoading || isRegisterLoading || isSendingOTP || isVerifyingOTP;
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleSendOTP = async () => {
        if (!formData.mobile || formData.mobile.length < 10) {
            toast.error('Please enter a valid mobile number');
            return;
        }
        try {
            await sendOTP({ mobile: formData.mobile }).unwrap();
            setOtpSent(true);
            toast.success('OTP sent to your mobile');
        } catch (err) {
            toast.error(err.data?.message || 'Failed to send OTP');
        }
    };

    const handleVerifyOTP = async () => {
        if (!otp || otp.length < 4) {
            toast.error('Please enter a valid OTP');
            return;
        }
        try {
            await verifyOTP({ mobile: formData.mobile, otp }).unwrap();
            setIsMobileVerified(true);
            toast.success('Mobile verified successfully!');
        } catch (err) {
            toast.error(err.data?.message || 'Invalid OTP');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!agreedToTerms) {
            toast.error('Please agree to the Terms and Conditions to continue', {
                style: { borderRadius: '15px', background: '#1e293b', color: '#fff' }
            });
            return;
        }

        if (isRegister && !isMobileVerified) {
            toast.error('Please verify your mobile number first');
            return;
        }

        try {
            if (isRegister) {
                const res = await register(formData).unwrap();
                toast.success(res.message || 'Registration successful! Please login.', {
                    icon: '🎉',
                    style: { borderRadius: '15px', background: '#1e293b', color: '#fff' }
                });
                navigate('/login');
                setFormData({ ...formData, password: '' });
                setIsMobileVerified(false);
                setOtpSent(false);
                setOtp('');
            } else {
                const res = await login({ email: formData.email, password: formData.password }).unwrap();
                dispatch(setAuth({ user: res, token: res.token, role: res.role }));
                toast.success(`Welcome back, ${res.name}!`, {
                    icon: '👋',
                    style: { borderRadius: '15px', background: '#1e293b', color: '#fff' }
                });
                
                localStorage.setItem('lastLoginEmail', formData.email);

                // Profile Completion Check
                const isProfileIncomplete = 
                    (res.role === 'seeker' && (!res.skills?.length || !res.location)) ||
                    (res.role === 'employer' && (!res.companyName || !res.location));

                if (isProfileIncomplete) {
                    toast('Please complete your profile to unlock full features!', {
                        icon: '✍️',
                        duration: 6000,
                        style: { borderRadius: '15px', background: '#4c1d95', color: '#fff' }
                    });
                }
                
                if (res.role === 'employer') {
                    navigate('/employer/dashboard');
                } else {
                    navigate('/');
                }
            }
        } catch (err) {
            toast.error(err.data?.message || (isRegister ? 'Registration failed' : 'Login failed'));
        }
    };

    const handleCheckboxChange = () => {
        if (!agreedToTerms) {
            setShowTermsModal(true);
        } else {
            setAgreedToTerms(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f1f5ff] flex items-center justify-center p-6 relative overflow-hidden font-sans selection:bg-indigo-100">
            {/* Mesh Background */}
            <div className="absolute inset-0 z-0 opacity-40">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-100 blur-[120px] rounded-full" />
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-5xl bg-white/70 backdrop-blur-3xl rounded-[3rem] shadow-2xl border border-white/20 overflow-hidden grid lg:grid-cols-2 relative z-10"
            >
                {/* Visual Section */}
                <div className="hidden lg:flex bg-gradient-to-br from-indigo-900 to-slate-900 p-16 flex-col justify-between text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-12">
                            <div className="bg-white p-2 rounded-2xl shadow-lg shadow-indigo-500/20 w-12 h-12 flex items-center justify-center">
                                <img src={logo} alt="TheSearchJob" className="w-full h-full object-contain" />
                            </div>
                            <span className="text-2xl font-black tracking-tighter text-white">TheSearchJob<span className="text-indigo-400">.</span></span>
                        </div>
                        
                        <h2 className="text-5xl font-black leading-[1.1] tracking-tight mb-8">
                            Unlocking <br />
                            Professional <br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-violet-300 italic">Excellence.</span>
                        </h2>
                        <p className="text-indigo-200/70 text-lg font-medium max-w-sm leading-relaxed">
                            Join the global community of developers, designers, and innovators building the future.
                        </p>
                    </div>

                    <div className="relative z-10 p-8 bg-white/5 backdrop-blur-xl rounded-[2.5rem] border border-white/10">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="flex -space-x-3">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 overflow-hidden bg-indigo-500">
                                        <img src={`https://i.pravatar.cc/100?u=${i + 10}`} alt="User" />
                                    </div>
                                ))}
                            </div>
                            <span className="text-xs font-bold text-indigo-200">+10k Joined this week</span>
                        </div>
                        <p className="text-sm font-bold italic text-white/90 leading-relaxed">
                            "TheSearchJob didn't just find me a job; they found me a team where I truly belong."
                        </p>
                    </div>

                    <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px]" />
                    <div className="absolute bottom-[-10%] left-[-20%] w-80 h-80 bg-violet-400/10 rounded-full blur-[80px]" />
                </div>

                {/* Form Section */}
                <div className="p-10 md:p-16 flex flex-col justify-center">
                    <div className="mb-10">
                        <motion.div 
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 mb-6"
                        >
                            <Sparkles size={12} className="text-indigo-500" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Premium Talent Network</span>
                        </motion.div>
                        <h3 className="text-3xl font-black text-slate-900 tracking-tight">
                            {isRegister ? 'Start your journey.' : 'Welcome back.'}
                        </h3>
                        <p className="text-slate-400 font-bold text-sm mt-1">
                            {isRegister ? 'Create your TheSearchJob account today.' : 'Sign in to continue to your dashboard.'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <AnimatePresence mode="wait">
                            {isRegister && (
                                <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="space-y-6 overflow-hidden pb-4"
                                >
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">I am an...</label>
                                        <div className="grid grid-cols-2 gap-4">
                                            <button 
                                                type="button"
                                                onClick={() => setFormData({ ...formData, role: 'seeker' })}
                                                className={`py-4 rounded-2xl font-black text-xs transition-all border ${formData.role === 'seeker' ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-100' : 'bg-slate-50 text-slate-400 border-transparent hover:bg-slate-100'}`}
                                            >
                                                Applicant
                                            </button>
                                            <button 
                                                type="button"
                                                onClick={() => setFormData({ ...formData, role: 'employer' })}
                                                className={`py-4 rounded-2xl font-black text-xs transition-all border ${formData.role === 'employer' ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-100' : 'bg-slate-50 text-slate-400 border-transparent hover:bg-slate-100'}`}
                                            >
                                                Employer
                                            </button>
                                        </div>
                                    </div>

                                    {formData.role === 'employer' && (
                                        <motion.div 
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="grid grid-cols-1 md:grid-cols-2 gap-4"
                                        >
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Company Name</label>
                                                <div className="relative group">
                                                    <Building2 className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={18} />
                                                    <input 
                                                        type="text" 
                                                        placeholder="Acme Corp" 
                                                        className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-transparent focus:border-indigo-500 rounded-2xl outline-none transition-all font-bold text-slate-800 placeholder:text-slate-200"
                                                        value={formData.companyName}
                                                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                                        required={formData.role === 'employer'}
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Team Size</label>
                                                <div className="relative group">
                                                    <Users className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={18} />
                                                    <input 
                                                        type="text" 
                                                        placeholder="10-50 members" 
                                                        className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-transparent focus:border-indigo-500 rounded-2xl outline-none transition-all font-bold text-slate-800 placeholder:text-slate-200"
                                                        value={formData.teamSize}
                                                        onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Full Name</label>
                                        <div className="relative group">
                                            <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={18} />
                                            <input 
                                                type="text" 
                                                placeholder="Alex Johnson" 
                                                className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-transparent focus:border-indigo-500 rounded-2xl outline-none transition-all font-bold text-slate-800 placeholder:text-slate-200"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                required={isRegister}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Mobile Number</label>
                                            <div className="flex gap-2">
                                                <div className="relative group flex-grow">
                                                    <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={18} />
                                                    <input 
                                                        type="tel" 
                                                        placeholder="9876543210" 
                                                        disabled={isMobileVerified}
                                                        className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-transparent focus:border-indigo-500 rounded-2xl outline-none transition-all font-bold text-slate-800 placeholder:text-slate-200 disabled:opacity-50"
                                                        value={formData.mobile}
                                                        onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                                                        required={isRegister}
                                                    />
                                                    {isMobileVerified && <CheckCircle size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-emerald-500" />}
                                                </div>
                                                {!isMobileVerified && (
                                                    <button 
                                                        type="button"
                                                        onClick={handleSendOTP}
                                                        disabled={isSendingOTP || otpSent}
                                                        className="px-6 rounded-2xl bg-slate-900 text-white font-black text-[10px] uppercase tracking-widest hover:bg-indigo-600 transition-all disabled:opacity-50 shadow-xl shadow-slate-100"
                                                    >
                                                        {otpSent ? 'Sent' : 'Send'}
                                                    </button>
                                                )}
                                            </div>
                                        </div>

                                        {otpSent && !isMobileVerified && (
                                            <motion.div 
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="space-y-2"
                                            >
                                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Verification Code</label>
                                                <div className="flex gap-2">
                                                    <div className="relative group flex-grow">
                                                        <Key className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={18} />
                                                        <input 
                                                            type="text" 
                                                            placeholder="Enter 6-digit OTP" 
                                                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-transparent focus:border-indigo-500 rounded-2xl outline-none transition-all font-bold text-slate-800 placeholder:text-slate-200"
                                                            value={otp}
                                                            onChange={(e) => setOtp(e.target.value)}
                                                        />
                                                    </div>
                                                    <button 
                                                        type="button"
                                                        onClick={handleVerifyOTP}
                                                        disabled={isVerifyingOTP}
                                                        className="px-6 rounded-2xl bg-indigo-600 text-white font-black text-[10px] uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
                                                    >
                                                        Verify
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={18} />
                                <input 
                                    type="email" 
                                    placeholder="alex@example.com" 
                                    className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-transparent focus:border-indigo-500 rounded-2xl outline-none transition-all font-bold text-slate-800 placeholder:text-slate-200"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={18} />
                                <input 
                                    type={showPassword ? 'text' : 'password'} 
                                    placeholder="••••••••" 
                                    className="w-full pl-14 pr-14 py-4 bg-slate-50 border border-transparent focus:border-indigo-500 rounded-2xl outline-none transition-all font-bold text-slate-800 placeholder:text-slate-200"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    required
                                />
                                <button 
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-indigo-600 transition-colors"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <div className="space-y-4 pt-2">
                            <div className="flex items-start gap-3 cursor-pointer group">
                                <div className="relative flex items-center h-5">
                                    <input 
                                        id="terms"
                                        type="checkbox" 
                                        className="hidden" 
                                        checked={agreedToTerms}
                                        onChange={handleCheckboxChange}
                                    />
                                    <div 
                                        onClick={handleCheckboxChange}
                                        className={`w-5 h-5 rounded-lg border-2 transition-all flex items-center justify-center ${agreedToTerms ? 'bg-indigo-600 border-indigo-600 shadow-lg shadow-indigo-100' : 'border-slate-200 bg-slate-50 group-hover:border-indigo-300'}`}
                                    >
                                        {agreedToTerms && <CheckCircle size={14} className="text-white" />}
                                    </div>
                                </div>
                                <label htmlFor="terms" className="text-[11px] font-bold text-slate-500 leading-tight">
                                    I agree to all the <button type="button" onClick={() => setShowTermsModal(true)} className="text-indigo-600 hover:underline">Terms and Conditions</button> before continuing.
                                </label>
                            </div>
                        </div>

                        <motion.button 
                            whileHover={{ scale: (agreedToTerms && (!isRegister || isMobileVerified)) ? 1.02 : 1 }}
                            whileTap={{ scale: (agreedToTerms && (!isRegister || isMobileVerified)) ? 0.98 : 1 }}
                            className={`w-full py-5 rounded-[1.8rem] font-black text-lg shadow-2xl transition-all flex items-center justify-center gap-3 mt-6 ${(agreedToTerms && (!isRegister || isMobileVerified)) ? 'bg-slate-900 text-white shadow-slate-200 hover:bg-indigo-600 cursor-pointer' : 'bg-slate-100 text-slate-400 shadow-none cursor-not-allowed'}`} 
                            disabled={isLoading || !agreedToTerms || (isRegister && !isMobileVerified)}
                        >
                            {isLoading ? 'Processing...' : (
                                <>
                                    {isRegister ? (isMobileVerified ? 'Create Account' : 'Verify Mobile First') : 'Sign In'}
                                    {!isLoading && <ChevronRight size={20} />}
                                </>
                            )}
                        </motion.button>
                    </form>

                    <div className="mt-10 text-center flex flex-col gap-4">
                        <p className="text-slate-400 font-bold text-sm">
                            {isRegister ? 'Already a member?' : "Don't have an account yet?"}{' '}
                            <button 
                                onClick={() => navigate(isRegister ? '/login' : '/signup')}
                                className="text-indigo-600 font-black hover:text-indigo-800 transition-colors ml-1 underline decoration-2 underline-offset-4"
                            >
                                {isRegister ? 'Log in here' : 'Sign up for free'}
                            </button>
                        </p>
                        {!isRegister && (
                             <button type="button" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors">Forgot Password?</button>
                        )}
                    </div>

                    <div className="mt-10 pt-8 border-t border-slate-50 flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-300">
                        <ShieldCheck size={14} /> Encrypted and Secure
                    </div>
                </div>
            </motion.div>

            {/* Terms Modal - Rendered within component tree to avoid stuck portals */}
            <AnimatePresence>
                {showTermsModal && (
                    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
                        {/* Backdrop */}
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowTermsModal(false)}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                        />

                        {/* Modal Content */}
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
                        >
                            <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
                                        <ShieldCheck size={24} />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Terms & Conditions</h2>
                                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">TheSearchJob Legal Agreement</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => setShowTermsModal(false)}
                                    className="p-3 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-rose-500 hover:border-rose-100 transition-all shadow-sm"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="flex-grow overflow-y-auto p-8 custom-scrollbar space-y-6 text-slate-500 text-[13px] font-bold leading-relaxed">
                                <div className="p-6 bg-rose-50 rounded-2xl border border-rose-100 flex items-start gap-4">
                                    <AlertTriangle className="text-rose-500 shrink-0 mt-1" size={20} />
                                    <div>
                                        <h4 className="text-rose-900 font-black text-sm mb-1">Important Fraud Warning</h4>
                                        <p className="text-rose-700/70 text-[11px] font-bold leading-relaxed">
                                            Never pay money for a job. Report suspicious activities immediately. We will never ask for your financial credentials.
                                        </p>
                                    </div>
                                </div>

                                {[
                                    { t: "Acceptance of Terms", c: "By using this platform, you agree to be bound by these Terms and Conditions." },
                                    { t: "Platform Overview", c: "TheSearchJob is an intermediary connecting job seekers and employers. We do not guarantee job placements." },
                                    { t: "Eligibility", c: "Users must be 18+ and provide accurate information." },
                                    { t: "Employer Responsibilities", c: "Job postings must be genuine. No fees should ever be requested from seekers." },
                                    { t: "Job Seeker Responsibilities", c: "Users must verify job details and use the platform for lawful purposes only." },
                                    { t: "Prohibited Activities", c: "Scams, fraud, or impersonation will lead to immediate account termination." },
                                    { t: "Liability", c: "TheSearchJob is not responsible for financial loss or employer misconduct. Use at your own risk." }
                                ].map((s, i) => (
                                    <div key={i} className="space-y-2">
                                        <h5 className="text-indigo-600 font-black text-xs uppercase tracking-widest">{s.t}</h5>
                                        <p>{s.c}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="p-8 border-t border-slate-50 bg-slate-50/50 flex flex-col sm:flex-row gap-4 shrink-0">
                                <button 
                                    onClick={() => setShowTermsModal(false)}
                                    className="flex-grow py-4 bg-slate-100 text-slate-500 rounded-2xl font-black text-sm hover:bg-slate-200 transition-all"
                                >
                                    Later
                                </button>
                                <button 
                                    onClick={() => { setAgreedToTerms(true); setShowTermsModal(false); }}
                                    className="flex-grow-[2] py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-2"
                                >
                                    I Understand and Agree <CheckCircle size={18} />
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Login;

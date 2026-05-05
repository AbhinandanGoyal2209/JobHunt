import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { RadioGroup } from '../ui/radio-group'
import { Button } from '../ui/button'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading } from '@/redux/authSlice'
import { Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'

const Signup = () => {

    const [input, setInput] = useState({
        fullname: "",
        email: "",
        phoneNumber: "",
        password: "",
        role: "",
        file: ""
    });
    const [step, setStep] = useState(1);
    const [otp, setOtp] = useState("");
    
    const {loading,user} = useSelector(store=>store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }
    const changeFileHandler = (e) => {
        setInput({ ...input, file: e.target.files?.[0] });
    }
    
    const sendOtpHandler = async (e) => {
        e.preventDefault();
        if(!input.fullname || !input.email || !input.phoneNumber || !input.password || !input.role) {
            toast.error("Please fill all required fields first");
            return;
        }
        try {
            dispatch(setLoading(true));
            const res = await axios.post(`${USER_API_END_POINT}/send-otp`, { email: input.email });
            if (res.data.success) {
                toast.success(res.data.message);
                setStep(2);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Failed to send OTP");
        } finally {
            dispatch(setLoading(false));
        }
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        if(!otp || otp.length !== 6) {
            toast.error("Please enter a valid 6-digit OTP");
            return;
        }

        const formData = new FormData();
        formData.append("fullname", input.fullname);
        formData.append("email", input.email);
        formData.append("phoneNumber", input.phoneNumber);
        formData.append("password", input.password);
        formData.append("role", input.role);
        formData.append("otp", otp);
        if (input.file) {
            formData.append("file", input.file);
        }

        try {
            dispatch(setLoading(true));
            const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
                headers: { 'Content-Type': "multipart/form-data" },
                withCredentials: true,
            });
            if (res.data.success) {
                navigate("/login");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Registration failed");
        } finally{
            dispatch(setLoading(false));
        }
    }

    useEffect(()=>{
        if(user){
            navigate("/");
        }
    },[])
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            
            <Navbar />
            
            <div className='flex items-center justify-center max-w-7xl mx-auto py-12 px-4 relative z-10'>
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className='w-full max-w-lg glass dark:glass-dark rounded-2xl p-8 shadow-2xl'
                >
                    {step === 1 ? (
                        <form onSubmit={sendOtpHandler} className='flex flex-col gap-4'>
                            <div className="text-center mb-6">
                                <h1 className='font-extrabold text-3xl text-gray-900 dark:text-white'>Create Account</h1>
                                <p className="text-gray-500 mt-2">Join the ultimate JobHunt platform today.</p>
                            </div>

                            <div className='grid gap-4'>
                                <div>
                                    <Label className="text-gray-700 dark:text-gray-300">Full Name</Label>
                                    <Input
                                        type="text"
                                        value={input.fullname}
                                        name="fullname"
                                        onChange={changeEventHandler}
                                        placeholder="John Doe"
                                        className="mt-1 bg-white/50 dark:bg-black/50"
                                    />
                                </div>
                                <div>
                                    <Label className="text-gray-700 dark:text-gray-300">Email</Label>
                                    <Input
                                        type="email"
                                        value={input.email}
                                        name="email"
                                        onChange={changeEventHandler}
                                        placeholder="john@example.com"
                                        className="mt-1 bg-white/50 dark:bg-black/50"
                                    />
                                </div>
                                <div>
                                    <Label className="text-gray-700 dark:text-gray-300">Phone Number</Label>
                                    <Input
                                        type="text"
                                        value={input.phoneNumber}
                                        name="phoneNumber"
                                        onChange={changeEventHandler}
                                        placeholder="1234567890"
                                        className="mt-1 bg-white/50 dark:bg-black/50"
                                    />
                                </div>
                                <div>
                                    <Label className="text-gray-700 dark:text-gray-300">Password</Label>
                                    <Input
                                        type="password"
                                        value={input.password}
                                        name="password"
                                        onChange={changeEventHandler}
                                        placeholder="••••••••"
                                        className="mt-1 bg-white/50 dark:bg-black/50"
                                    />
                                </div>
                            </div>

                            <div className='flex flex-col sm:flex-row items-center justify-between gap-4 mt-4'>
                                <RadioGroup className="flex items-center gap-4">
                                    <div className="flex items-center space-x-2">
                                        <Input
                                            type="radio"
                                            name="role"
                                            value="student"
                                            checked={input.role === 'student'}
                                            onChange={changeEventHandler}
                                            className="cursor-pointer"
                                        />
                                        <Label className="text-gray-700 dark:text-gray-300">Applicant</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Input
                                            type="radio"
                                            name="role"
                                            value="recruiter"
                                            checked={input.role === 'recruiter'}
                                            onChange={changeEventHandler}
                                            className="cursor-pointer"
                                        />
                                        <Label className="text-gray-700 dark:text-gray-300">Recruiter</Label>
                                    </div>
                                </RadioGroup>
                                <div className='flex flex-col gap-1 w-full sm:w-auto'>
                                    <Label className="text-gray-700 dark:text-gray-300">Profile Photo (Optional)</Label>
                                    <Input
                                        accept="image/*"
                                        type="file"
                                        onChange={changeFileHandler}
                                        className="cursor-pointer bg-white/50 dark:bg-black/50 text-sm"
                                    />
                                </div>
                            </div>

                            {loading ? (
                                <Button disabled className="w-full mt-6 bg-[#6d28d9] hover:bg-[#5b21b6]"> 
                                    <Loader2 className='mr-2 h-4 w-4 animate-spin' /> Sending OTP... 
                                </Button>
                            ) : (
                                <Button type="submit" className="w-full mt-6 bg-[#6d28d9] hover:bg-[#5b21b6] text-white shadow-lg shadow-purple-500/30">
                                    Send Verification OTP
                                </Button>
                            )}
                            <p className='text-sm text-center mt-4 text-gray-600 dark:text-gray-400'>
                                Already have an account? <Link to="/login" className='text-[#6d28d9] font-semibold hover:underline'>Login here</Link>
                            </p>
                        </form>
                    ) : (
                        <form onSubmit={submitHandler} className='flex flex-col gap-6 text-center'>
                            <div className="mb-4">
                                <h1 className='font-extrabold text-3xl text-gray-900 dark:text-white'>Verify Email</h1>
                                <p className="text-gray-500 mt-2">We sent a 6-digit code to <strong>{input.email}</strong></p>
                            </div>
                            
                            <div className='flex flex-col gap-2'>
                                <Input
                                    type="text"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    placeholder="Enter 6-digit OTP"
                                    maxLength={6}
                                    className="text-center text-2xl tracking-widest h-14 bg-white/50 dark:bg-black/50"
                                />
                            </div>

                            {loading ? (
                                <Button disabled className="w-full bg-[#6d28d9]"> 
                                    <Loader2 className='mr-2 h-4 w-4 animate-spin' /> Verifying & Registering... 
                                </Button>
                            ) : (
                                <Button type="submit" className="w-full bg-[#6d28d9] hover:bg-[#5b21b6] text-white shadow-lg shadow-purple-500/30">
                                    Verify & Create Account
                                </Button>
                            )}
                            
                            <button 
                                type="button" 
                                onClick={() => setStep(1)}
                                className='text-sm text-gray-500 hover:text-gray-800 dark:hover:text-white mt-2'
                            >
                                ← Back to edit details
                            </button>
                        </form>
                    )}
                </motion.div>
            </div>
        </div>
    )
}

export default Signup
import { useState } from 'react';
import { Button } from './ui/button';
import { Search } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = () => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <div className='text-center relative py-24 bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950/20'>
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className='relative z-10 flex flex-col gap-6 items-center px-4 max-w-4xl mx-auto'
            >
                <motion.span 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className='px-5 py-2 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 font-semibold tracking-wide text-sm border border-purple-200 dark:border-purple-800/50'
                >
                    No. 1 Job Hunt Platform
                </motion.span>
                
                <h1 className='text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] text-gray-900 dark:text-white'>
                    Discover, Apply & <br /> Secure Your <span className='text-gradient'>Dream Job</span>
                </h1>
                
                <p className='text-gray-600 dark:text-gray-400 text-lg md:text-xl max-w-2xl mt-2'>
                    Connect with top employers and find opportunities that match your passion. Elevate your career with our premium job portal.
                </p>
                
                <motion.div 
                    whileHover={{ scale: 1.01 }}
                    className='flex w-full md:w-[70%] bg-white dark:bg-gray-900/80 pl-5 rounded-full items-center gap-4 mx-auto mt-8 shadow-xl shadow-purple-500/10 dark:shadow-none border border-gray-200 dark:border-gray-800 transition-all'
                >
                    <input
                        type="text"
                        placeholder='Search for jobs, roles, or companies...'
                        onChange={(e) => setQuery(e.target.value)}
                        className='outline-none border-none w-full bg-transparent text-gray-800 dark:text-gray-200 placeholder-gray-400 font-medium h-14'
                    />
                    <Button onClick={searchJobHandler} className="rounded-r-full bg-[#6d28d9] hover:bg-[#5b21b6] text-white h-14 px-8 transition-all m-[2px]">
                        <Search className='h-5 w-5' />
                    </Button>
                </motion.div>
            </motion.div>
        </div>
    )
}

export default HeroSection;
import React, { useEffect, useState } from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar'
import { LogOut, User2, Moon, Sun, Bookmark } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const Navbar = () => {
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
            if (res.data.success) {
                dispatch(setUser(null));
                navigate("/");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        }
    }
    return (
        <div className='sticky top-0 z-50 glass border-b border-gray-200/50 dark:border-gray-800/50 transition-all duration-300'>
            <div className='flex items-center justify-between mx-auto max-w-7xl h-20 px-4 md:px-8'>
                <div>
                    <h1 className='text-3xl font-extrabold tracking-tighter cursor-pointer'>
                        Job<span className='text-gradient'>Hunt</span>
                    </h1>
                </div>
                <div className='flex items-center gap-10'>
                    <ul className='hidden md:flex font-semibold items-center gap-8 text-gray-600 dark:text-gray-300'>
                        {
                            user && user.role === 'recruiter' ? (
                                <>
                                    <li className='hover:text-[#6d28d9] transition-colors'><Link to="/admin/companies">Companies</Link></li>
                                    <li className='hover:text-[#6d28d9] transition-colors'><Link to="/admin/jobs">Jobs</Link></li>
                                </>
                            ) : (
                                <>
                                    <li className='hover:text-[#6d28d9] transition-colors'><Link to="/">Home</Link></li>
                                    <li className='hover:text-[#6d28d9] transition-colors'><Link to="/jobs">Jobs</Link></li>
                                    <li className='hover:text-[#6d28d9] transition-colors'><Link to="/browse">Browse</Link></li>
                                </>
                            )
                        }
                    </ul>
                    <div className='flex items-center gap-4'>
                        <button 
                            onClick={toggleTheme} 
                            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300"
                            aria-label="Toggle Dark Mode"
                        >
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                    {
                        !user ? (
                            <div className='flex items-center gap-4'>
                                <Link to="/login"><Button variant="outline" className="font-semibold border-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 dark:text-white">Login</Button></Link>
                                <Link to="/signup"><Button className="bg-[#6d28d9] hover:bg-[#5b21b6] text-white font-semibold shadow-md transition-all">Signup</Button></Link>
                            </div>
                        ) : (
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Avatar className="cursor-pointer">
                                        <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" />
                                        <AvatarFallback className="bg-[#6d28d9] text-white">{user?.fullname?.[0] || "U"}</AvatarFallback>
                                    </Avatar>
                                </PopoverTrigger>
                                <PopoverContent className="w-80">
                                    <div className=''>
                                        <div className='flex gap-2 space-y-2'>
                                            <Avatar className="cursor-pointer">
                                                <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" />
                                                <AvatarFallback className="bg-[#6d28d9] text-white">{user?.fullname?.[0] || "U"}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <h4 className='font-medium'>{user?.fullname}</h4>
                                                <p className='text-sm text-muted-foreground'>{user?.profile?.bio}</p>
                                            </div>
                                        </div>
                                        <div className='flex flex-col my-2 text-gray-600'>
                                            {
                                                user && user.role === 'student' && (
                                                    <>
                                                        <div className='flex w-fit items-center gap-2 cursor-pointer'>
                                                            <User2 />
                                                            <Button variant="link"> <Link to="/profile">View Profile</Link></Button>
                                                        </div>
                                                        <div className='flex w-fit items-center gap-2 cursor-pointer'>
                                                            <Bookmark />
                                                            <Button variant="link"> <Link to="/profile">Applied Jobs</Link></Button>
                                                        </div>
                                                    </>
                                                )
                                            }

                                            <div className='flex w-fit items-center gap-2 cursor-pointer'>
                                                <LogOut />
                                                <Button onClick={logoutHandler} variant="link">Logout</Button>
                                            </div>
                                        </div>
                                    </div>
                                </PopoverContent>
                            </Popover>
                        )
                    }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar
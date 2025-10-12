"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { NextResponse } from "next/server";
import toast from "react-hot-toast";

export default function login() {

    const router = useRouter();
    const [buttonDisabled,setbuttonDisabled]= useState(false);
    const [Loading, setLoading]=useState(false);
    const [user, setUser] = useState({
        email: "",
        password: "",
    });

    useEffect(()=>{
        if(user.email.length > 0 && user.password.length > 0){
            setbuttonDisabled(false);
        }else{
            setbuttonDisabled(true);
        }
    },[user])

    const onLogin = async () => {
       try {
        setLoading(true);
        const response = await axios.post('/api/users/login',user);
        if(user){
            console.log("Logged in Successfully✅",response.data);
        }
        toast.success("Login Success✅");
        router.push('/profile');
       } catch (error: any) {
        console.log("Login Failed, Try again",error.message);
        toast.error(error.message);
       }
       finally{
        setLoading(false);
       }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
                <h1 className="text-2xl font-semibold text-center text-gray-800 mb-6">{Loading ? "Processing...": "Log In"}</h1>

                <label htmlFor="email" className="block text-gray-600 mb-1 text-sm font-medium">
                    Email
                </label>
                <input
                    type="email"
                    id="email"
                    value={user.email}
                    onChange={(e) => setUser({ ...user, email: e.target.value })}
                    placeholder="Enter email"
                    className="w-full mb-4 rounded-xl border border-gray-300 bg-gray-50 px-4 py-2 text-gray-800 placeholder-gray-400 shadow-sm outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-400"
                />

                <label htmlFor="password" className="block text-gray-600 mb-1 text-sm font-medium">
                    Password
                </label>
                <input
                    id="password"
                    type="password"
                    value={user.password}
                    onChange={(e) => setUser({ ...user, password: e.target.value })}
                    placeholder="Enter password"
                    className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-2 text-gray-800 placeholder-gray-400 shadow-sm outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-400"
                />

                <button
                    onClick={onLogin}
                    className="w-full mt-6 bg-blue-600 text-white font-medium py-2.5 rounded-xl shadow-md transition-all duration-200 hover:bg-blue-700 hover:shadow-lg active:scale-95"
                >
                    {buttonDisabled ? "Type Email & password":"Log In"}
                </button>
                <p className="text-center text-gray-600 mt-6 text-sm">
                    Create an account?{" "}
                    <Link
                        href="/signup"
                        className="text-blue-600 font-medium hover:underline hover:text-blue-800 transition-colors duration-200"
                    >
                        Create Account
                    </Link>
                </p>
            </div>
        </div>
    );
}
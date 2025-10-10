"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

export default function Signup() {

    const router = useRouter();

    const [buttonDisabled, setbuttonDisabled] = useState(false);
    const [loading, setloading] = useState(false);

    const [user, setUser] = useState({
        email: "",
        password: "",
        username: "",
    });

    useEffect(() => {
        if (user.email.length > 0 && user.username.length > 0 && user.password.length > 0) {
            setbuttonDisabled(false);
        }
        else {
            setbuttonDisabled(true);
        }
    }, [user])

    const onSignUp = async () => {
        try {
            setloading(true);
            const response = await axios.post("/api/users/signup", user);
            console.log("SignUp Successfully!", response.data);
            router.push('/login');
        } catch (error: any) {
            console.log("SignUp Failed ", error.message);
            toast.error(error.message);
        } finally {
            setloading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
                <h1 className="text-2xl font-semibold text-center text-gray-800 mb-6">{loading ? "Processing..." : "Create an Account"}</h1>

                <label htmlFor="username" className="block text-gray-600 mb-1 text-sm font-medium">
                    Username
                </label>
                <input
                    type="text"
                    id="username"
                    value={user.username}
                    onChange={(e) => setUser({ ...user, username: e.target.value })}
                    placeholder="Enter username"
                    className="w-full mb-4 rounded-xl border border-gray-300 bg-gray-50 px-4 py-2 text-gray-800 placeholder-gray-400 shadow-sm outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-400"
                />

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
                    onClick={onSignUp}
                    className="w-full mt-6 bg-red-600 text-white font-medium py-2.5 rounded-xl shadow-md transition-all duration-200 hover:bg-blue-700 hover:shadow-lg active:scale-95"
                >
                    {buttonDisabled ? "Fill all fields*" : "SignUp"}
                </button>
                <p className="text-center text-gray-600 mt-6 text-sm">
                    Already have an account?{" "}
                    <Link
                        href="/login"
                        className="text-blue-600 font-medium hover:underline hover:text-blue-800 transition-colors duration-200"
                    >
                        Login here
                    </Link>
                </p>
            </div>
        </div>
    );
}
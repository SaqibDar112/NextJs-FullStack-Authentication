"use client";
import Link from "next/link";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useState } from "react";
export default function profilePage() {

    const router = useRouter();
    const [data, setData] = useState("nothing");
    const logout = async () => {
        try {
            await axios.get("api/users/logout");
            console.log("User Logged out successfully✅")
            toast.success("User Logged out successfully✅");
            router.push('/login');
        } catch (error: any) {
            console.log(error.message)
            toast.error(error.message)
        }
    }
    const getData = async () => {
        const res = await axios.get('/api/users/me');
        console.log("response me:", res);
        setData(res.data.data._id);
    }
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>Profile</h1>
            <hr />
            <p>Welcome to Profile Page</p>
            <hr />
            <h2 className="bg-orange-400 text-4xl ">
                {data === "nothing" ? "Nothing" : <Link href={`profile/${data}`}>User id : {data}</Link>}
            </h2>
            <button
                onClick={getData}
                className="mt-6 w-20 bg-blue-600 text-white font-medium py-2.5 rounded-xl shadow-md transition-all duration-200 hover:bg-blue-700 hover:shadow-lg active:scale-95">
                See user details
            </button>
            <button
                onClick={logout}
                className="mt-6 w-20 bg-blue-600 text-white font-medium py-2.5 rounded-xl shadow-md transition-all duration-200 hover:bg-blue-700 hover:shadow-lg active:scale-95"
            >
                Logout
            </button>
        </div>
    );
}
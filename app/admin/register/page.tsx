"use client"

import { BASE_API_URL } from "@/global";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";

const RegisterPage = () => {
    const [name,setName] = useState<string>("");
    const [phone,setPhone] = useState<string>("");
    const [username,setUsername] = useState<string>("");
    const [password,setPassword] = useState<string>("");
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) =>{
        e.preventDefault();
        const url = `${BASE_API_URL}/admins`
        const payload = JSON.stringify ({name, phone, username, password})
        try {
            const response = await axios.post (url, payload, {
                headers: {
                    "conten-Type": "application/json",
                    'app-key': '215748070d6cb9f7334901d38ea5afa5e63623e2'
                },
            })

            const data = response.data
            if (data.success) {
                toast (data.message, {hideProgressBar: true, containerId: `toastRegister`, type: "success", autoClose: 200})
                setTimeout (() => router.replace ('admin/register'), 1000)
            } else {
                toast (data.message, {hideProgressBar: true, containerId: `toastRegister`, type: "warning"})
            }

        } catch (error) {
            toast(`Something wrong`, { hideProgressBar: true, containerId: `toastRegister`, type: "error" })
        }
    }

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#FFF8E8]">
        <ToastContainer containerId={`toastRegister`} />
        <div className="w-3/7 p-8  bg-[#F9F8F6] rounded-2xl shadow-md">
            <h1 className="text-2xl  text-black font-mono mb-4">Admin Register</h1>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block font-mono text-gray-700 mb-2" htmlFor="name">Name</label>
                    <input className="text-black w-full p-2 rounded-2xl border border-gray-300 " type="text" id="name" name="name" onChange= {e =>setName(e.target.value)}/>
                </div>
                <div className="mb-6">
                    <label className="block font-mono text-gray-700 mb-2" htmlFor="email">Email</label>
                    <input className="text-black w-full p-2 border border-gray-300 rounded-2xl" type="email" id="email" name="email" onChange= {e =>setPassword(e.target.value)}/>
                </div>
                 <div className="mb-6">
                    <label className="block font-mono text-gray-700 mb-2" htmlFor="role">Role</label>
                    <input className="text-black w-full p-2 border border-gray-300 rounded-2xl" type="text" id="role" name="role" onChange= {e =>setName(e.target.value)}/>
                </div>
                 <div className="mb-6">
                    <label className="block font-mono text-gray-700 mb-2" htmlFor="password">Password</label>
                    <input className="text-black w-full p-2 border border-gray-300 rounded-2xl" type="password" id="password" name="password" onChange= {e =>setPassword(e.target.value)}/>
                </div>
                <button className="w-full font-mono bg-[#543310] text-white p-2 rounded-2xl hover:bg[#543310]" type="submit">Register</button>
            </form>
            <div>
                <p className="mt-4 text-center text-gray-600">Alredy have an account? <Link href="admin/register" className="text-blue-400 hover:underline">Register here</Link></p>
            </div>
        </div>
    </div>
  )
};
export default RegisterPage;
function userRouter() {
    throw new Error('Function not implemented')
}

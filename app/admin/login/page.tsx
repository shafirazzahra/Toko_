"use client";
import Link from "next/link";
import { BASE_API_URL } from "@/global";
import { storeCookie } from "@/lib/client-cookies";
import axios from "axios";
import  { useRouter } from "next/navigation";
import { FormEvent, useState } from "react"
import { ToastContainer, toast } from "react-toastify";

export interface responseLogin {
  status: boolean
  token: string
  message: string
  user: User
}

export interface User {
  id: number
  nama_user: string
  email: string
  role: string
}

const LoginPage = () => {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const router = useRouter()

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
       try {
           const url = `${BASE_API_URL}/auth/login`
           const payload = { email, password };
           const response = await axios.post(url, payload, {
               headers: { "Content-Type":'application/json',
                        "app-key":"12345678" },
           })
           const data: responseLogin = response.data
           console.log("LOGIN RESPONSE:", data)
           console.log("ROLE:", data.user.role)

           if (data.status == true) {
            const role = data.user.role
              storeCookie("token", data.token || "")
                storeCookie("role", role || "")
              
              if (role == "admin"){
                toast(data.message, { hideProgressBar: true, containerId: `toastLogin`, type: "success", autoClose: 1000 })
                 router.replace("/admin/dashboard");
              } else if (role == "user"){
                toast(data.message, { hideProgressBar: true, containerId: `toastLogin`, type: "success", autoClose: 1000 })
                 router.replace("/user/dashboard");
              }else {
                 toast(`Role tidak dikenali`, { hideProgressBar: true, containerId: `toastLogin`, type: "error" })
              }
               

               
           }
           else toast(data.message, { hideProgressBar: true, containerId: `toastLogin`, type: "warning" })
       } catch (error: any) {
           console.log(error);
           toast(`Anda bukan admin`, { hideProgressBar: true, containerId: `toastLogin`, type: "error" })
       }
   }

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#FFF8E8]">
        <ToastContainer containerId={`toastLogin`} />
        <div className="w-3/7 p-8  bg-[#F9F8F6] rounded-2xl shadow-md">
            <h1 className="text-2xl  text-black font-mono mb-4">Admin Login</h1>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block font-mono text-gray-700 mb-2" htmlFor="email">Email</label>
                    <input className="text-black w-full p-2 rounded-2xl border border-gray-300 " type="email" id="email" name="email" onChange={e =>setEmail(e.target.value)} />
                </div>
                <div className="mb-6">
                    <label className="block font-mono text-gray-700 mb-2" htmlFor="password">Password</label>
                    <input className="text-black w-full p-2 border border-gray-300 rounded-2xl" type="password" id="password" name="password" onChange= {e =>setPassword(e.target.value)} />
                </div>
                <button className="w-full font-mono bg-[#543310] text-white p-2 rounded-2xl hover:bg[#543310]" type="submit">Login</button>
            </form>
             <div>
                <p className="mt-4 text-center text-gray-600">Alredy have an account? <Link href="admin/login" className="text-blue-400 hover:underline">Login here</Link></p>
            </div>
        </div>
    </div>
  )
};
export default LoginPage;
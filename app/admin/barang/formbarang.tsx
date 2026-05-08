'use client'
import Modal from "@/components/modal";
import { TambahBarang } from "@/services/barang";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";

export const FormBarang = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [nama_barang, setNamaBarang] = useState("");
    const [deskripsi, setDeskripsi] = useState("");
    const [harga, setHarga] = useState(0);
    const [stok, setStok] = useState(0);
    const [image, setImage] = useState<File | null>(null);
    const router = useRouter();
    const handleSubmit = async (e: React.FormEvent) => {
         e.preventDefault();
            if (!image) {
                toast("Please select an image", { hideProgressBar: true, containerId: `UploadID`, type: "error", autoClose: 3000 })
                return;
            }
            
            const formData = new FormData();
            formData.append("nama_barang", nama_barang);
            formData.append("deskripsi", deskripsi);
            formData.append("harga", harga.toString());
            formData.append("stok", stok.toString());
            formData.append("image", image)
            const response =await TambahBarang(formData);
            if(response.status){
                toast(response.message, { hideProgressBar: true, containerId: `UploadID`, type: "success", autoClose: 2000 })
                setIsOpen(false);
                router.refresh()
            } else {
                toast(response.message, { hideProgressBar: true, containerId: `UploadID`, type: "error", autoClose: 3000 })
            }
        }
    return (
        <div className="p-4">
           <button  onClick={() => setIsOpen(true)} className={"bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mb-4"}>
                tambah barang
            </button>
            <ToastContainer containerId={`UploadID`} />
            <h1>Form Barang</h1>
            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Tambah Customer">
            <h1 className="text-2xl font-bold mb-4 text-black">Tambah Barang</h1>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="nama_barang">
                        Nama Barang
                    </label>
                    <input  value={nama_barang} onChange={(e) => setNamaBarang(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="nama_barang" type="text" placeholder="Nama Barang"/>
                </div>
                <div className="mb-4 border ">
                    <label className="block text-black text-sm font-bold mb-2 " htmlFor="deskripsi">
                        Deskripsi
                    </label>
                    <textarea  value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} className="border border-gray-500 text-black" name="deskripsi" id="deskripsi" rows={5}></textarea>
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="harga">
                        Harga
                    </label>
                    <input  value={harga} onChange={(e) => setHarga(Number(e.target.value))}         className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="harga" type="number" placeholder="Harga"/>
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="stok">
                        Stok
                    </label>
                    <input  value={stok} onChange={(e) => setStok(Number(e.target.value))} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="stok" type="number" placeholder="Stok"/>
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="image">
                        Image
                    </label>
                    <input  type="file" id="image" name="image" onChange={(e) => setImage(e.target.files?.[0] || null)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" placeholder="Image"/>
                </div>
                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="submit">
                    Simpan
                </button>
            </form>
            </Modal>
        </div>
    )
}
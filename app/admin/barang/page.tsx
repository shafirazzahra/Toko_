import { URL_IMAGE } from "@/global";
import { GetBarang } from "@/services/barang";
import { FormBarang } from "./formbarang";
import './style.css'

 const BarangPage = async () => {
  const { data } = await GetBarang();
      console.log(data);

  return (
     <div className="p-4">
       <h1 className="text-2xl font-bold mb-4">Kelola Barang</h1>
       <FormBarang />
       <p>Welcome to the barang management page! Here you can manage your products.</p>
       <table className="w-full">
        <thead>
          <tr>
            <th>Nama Barang</th>
            <th>Harga</th>
            <th>Stok</th>
            <th>Image</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
        {data ? data?.map((item) =>(
          <tr key={item.id}>
            <td>{item.nama_barang}</td>
            <td>{item.harga}</td>
            <td>{item.stok}</td>
            <td><img src={`${URL_IMAGE}/${item.image}`} alt={item.image} width={100}/></td>
            <td>
              <button>Edit</button>
              <button>Delete</button>
            </td>
          </tr>
        )): <tr><td colSpan={5}>No data</td></tr>}
        </tbody>
       </table>
     </div>
   )
 }
 export default BarangPage 
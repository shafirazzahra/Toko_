import AdminSidebar from "@/components/AdminSidebar"
export const metadata = {
   title: 'Dashboard | toko online',
   description: 'Praktikum SMK Telkom Malang',
}


type PropsLayout = {
   children: React.ReactNode
}


const RootLayout = ({ children }: PropsLayout) => {
   return (
      <div>
        
             {children}
        
      </div>
   )
}
     


export default RootLayout

import Sidebar from "@/components/sidebar/sidebar";

export default function Layoutaccount({
  children,
}: Readonly<{
  children: React.ReactNode;
}>){
    return(
        <div className="w-full min-h-screen">
          <Sidebar/>
            {children}
        </div>
    )
}
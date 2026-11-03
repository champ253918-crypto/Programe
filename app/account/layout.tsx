import Accountnavbar from "@/components/sidebar/accountnavbar"
export default function Layoutaccount({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Accountnavbar/>
      {children}
    </>

  );
}
import Classlessoncomponent from "@/components/sidebar/classnavbar";

export default function Layoutaclass({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Classlessoncomponent />
            {children}
        </>

    );
}
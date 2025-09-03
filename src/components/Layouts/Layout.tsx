import { useState } from "react";

import SideNav from "../SideNav/SideNav";
import TopNav from "../TopNav/TopNav";
import styles from "./Layout.module.css";

type LayoutProps = {
  children: React.ReactNode;
};

export default function Layout({ children }: LayoutProps) {
    const [open, setOpen] = useState(true);

    const handleToggle = () => {
        setOpen((prev) => !prev);
    }

    return (
        <>
            <TopNav open={open} onToggle={handleToggle} />
            <SideNav open={open} onToggle={handleToggle} />
            <main className={`${styles["main-container"]} ${open ? styles["main-container--open"] : styles["main-container--closed"]}`}>
                {children}
            </main>
        </>
    )
}
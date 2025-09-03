import styles from "./TopNav.module.css";
import { useRef } from "react";

type SideNavProps = {
    open: boolean,
    onToggle: () => void
}


export default function TopNav({ open, onToggle }: SideNavProps) {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFocus = () => {
        inputRef.current?.focus();
    };

    return (
        <>
            <nav className={`${styles["top-nav"]} ${open ? styles["top-nav--open"] : styles["top-nav--closed"]}`}>
                {!open && (
                    <button className={styles["menu-btn"]} onClick={onToggle}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                            <path d="M12.1667 1.5H2.83333C2.09695 1.5 1.5 2.09695 1.5 2.83333V12.1667C1.5 12.903 2.09695 13.5 2.83333 13.5H12.1667C12.903 13.5 13.5 12.903 13.5 12.1667V2.83333C13.5 2.09695 12.903 1.5 12.1667 1.5Z" stroke="#404040" stroke-width="2" stroke-miterlimit="10" />
                            <path d="M5.5 13.5V1.5" stroke="#404040" stroke-width="2" stroke-miterlimit="10" />
                        </svg>
                    </button>
                )}
                <div className={styles["search-bar"]} onClick={handleFocus}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M8.59583 8.57844L11 11M9.88889 5.44444C9.88889 7.89906 7.89906 9.88889 5.44444 9.88889C2.98984 9.88889 1 7.89906 1 5.44444C1 2.98984 2.98984 1 5.44444 1C7.89906 1 9.88889 2.98984 9.88889 5.44444Z" stroke="#0A0A0A" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                    <input ref={inputRef} type="text" aria-label="search bar" placeholder="Search for component or project"/>
                </div>
            </nav>
        </>
    )
}
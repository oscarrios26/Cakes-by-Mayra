"use client";
import styles from "./nav.module.css";
import { useState } from "react";
import Link from "next/link";

const LINKS = [
    { href: "/", label: "HOME" },
    { href: "/cake-gallery", label: "CAKE GALLERY" },
    { href: "/cookie-gallery", label: "COOKIE GALLERY" },
    { href: "/cake-inquiry", label: "CAKE ORDER INQUIRY" },
    { href: "/cookie-inquiry", label: "COOKIE ORDER INQUIRY" },
];

export default function Nav() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className={styles.nav}>
            <Link href="/" className={styles.name}>
                Cakes By Mayra
            </Link>

            <div className={`${styles.myLinks} ${isOpen ? styles.open : ""}`}>
                {LINKS.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={styles.homeLink}
                        onClick={() => setIsOpen(false)}
                    >
                        {link.label}
                    </Link>
                ))}
            </div>

            <button
                className={styles.icon}
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label="Toggle Menu"
            >
                <svg
                    xmlns="http://w3.org"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    stroke="currentColor"
                    style={{ width: "30px", height: "30px" }}
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                    />
                </svg>
            </button>
        </nav>
    );
}

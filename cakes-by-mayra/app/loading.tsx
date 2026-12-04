import styles from './page.module.css';
import Image from "next/image";

export default function Loading() {
    const placeholders = Array.from({ length: 9 });

    return (
        <div className={styles["home-container"]}>
            {process.env.NEXT_PUBLIC_LOGO && (
                <div className={styles["logo-wrapper"]}>
                    <Image
                        src={process.env.NEXT_PUBLIC_LOGO}
                        className={styles["logo"]}
                        alt="Cakes by Mayra Logo"
                        width={50}
                        height={50}
                        priority
                    />
                </div>
            )}
            <span className={styles["greetings-span"]}>
                Thanks for visiting Cakes by Mayra, home bakery located in Arlington, TX where you can order custom cookies and cakes.
            </span>
            <hr className={styles["hr-line"]} />
            <div className={styles["home-pics-div"]}>
                {placeholders.map((_, index) => (
                    <div key={index} className={styles["img-wrapper"]}>
                        <div className={styles["skeleton-card"]} />
                    </div>
                ))}
            </div>
        </div>
    );
}

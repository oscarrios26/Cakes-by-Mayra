import styles from './cookie.module.css';

export default function Loading() {
    const placeholders = Array.from({ length: 9 });

    return (
        <div className={styles["img-container"]}>
            <span className={styles["gallery-span"]}>Cookie Gallery</span>
            <div className={styles["img-flex-container"]}>
                {placeholders.map((_, index) => (
                    <div key={index} className={styles["skeleton-card"]} />
                ))}
            </div>
        </div>
    );
}

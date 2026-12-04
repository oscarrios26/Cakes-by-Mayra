import styles from './cakes.module.css';

export default function GallerySkeleton() {
    return (
        <div className={styles["img-container"]}>
            <span className={styles["gallery-span"]}>Cake Gallery</span>
            <div className={styles["img-flex-container"]}>
                {Array.from({ length: 9 }).map((_, index) => (
                    <div key={index} className={styles["skeleton-card"]} />
                ))}
            </div>
        </div>
    );
}

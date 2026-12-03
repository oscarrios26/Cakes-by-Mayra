import styles from './cakes.module.css';

export default function Loading() {
    return (
        <div className={styles["img-container"]}>
            <span className={styles["gallery-span"]}>Cake Gallery</span>
            <p className={styles["loading-text"]}>Loading custom cakes...</p>
        </div>
    );
}

import styles from './cookie.module.css';

export default function Loading() {
    return (
        <div className={styles["img-container"]}>
            <span className={styles["gallery-span"]}>Cookie Gallery</span>
            <p className={styles["p-loading"]}>Loading sweet treats...</p>
        </div>
    );
}

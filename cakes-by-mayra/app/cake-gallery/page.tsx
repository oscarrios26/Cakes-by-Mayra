import styles from './cakes.module.css';
import Image from "next/image";
import { fetchCakePictures } from "@/app/actions";

export default async function CakeGallery() {
  const cakePics = await fetchCakePictures();

  return (
    <div className={styles["img-container"]}>
      <span className={styles["gallery-span"]}>Cake Gallery</span>
      <div className={styles["img-flex-container"]}>
        {cakePics.map((pic, index) => (
          <div key={pic.Key} className={styles["img-wrapper"]}>
            <Image
              src={`${process.env.NEXT_PUBLIC_WS_PREFIX}/${pic.Key}`}
              alt="Custom baking design gallery"
              className={styles["img-pics"]}
              width={300}
              height={300}
              loading={index < 4 ? "eager" : "lazy"}
              decoding="async"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

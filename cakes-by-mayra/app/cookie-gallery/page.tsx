import styles from './cookie.module.css';
import Image from "next/image";
import { fetchCookiePictures } from "@/app/actions";

export default async function CookieGallery() {
  const cookiePics = await fetchCookiePictures();

  return (
    <div className={styles["img-container"]}>
      <span className={styles["gallery-span"]}>Cookie Gallery</span>

      <div className={styles["img-flex-container"]}>
        {cookiePics?.map((pic, index) => (
          <div key={pic.Key} className={styles["img-wrapper"]}>
            <Image
              src={`${process.env.NEXT_PUBLIC_WS_PREFIX}/${pic.Key}`}
              alt="Custom baking cookie gallery design"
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

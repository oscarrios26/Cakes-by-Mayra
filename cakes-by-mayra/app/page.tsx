import styles from './page.module.css';
import Image from "next/image";
import { fetchHomePictures } from "@/app/actions";

export default async function Home() {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  const pictures = await fetchHomePictures();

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
      <hr />
      <div className={styles["home-pics-div"]}>
        {pictures?.map((pic, index) => (
          <div key={pic.Key} className={styles["img-wrapper"]}>
            <Image
              src={`${process.env.NEXT_PUBLIC_WS_PREFIX}/${pic.Key}`}
              alt="Custom baking design gallery"
              className={styles["img-pics"]}
              width={300}
              height={300}
              loading="eager"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

import styles from "./page.module.css";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/products/fakeStoreApi";
export const instant = false;
import Image from "next/image";

const ProductPage = async ({ params }) => {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  const product = await getProduct(id);
  if (!product) notFound();

  const { title, description, price, image } = product;

  return (
    <main className={styles.mainCont}>
      <div className={styles.productCont}>
        <div className={styles.imgCont}>
          <Image
            src={image || "/image-placeholder.png"}
            alt={title}
            width={400}
            height={300}
            className={styles.productImage}
            loading="eager"
          />
        </div>
        <div className={styles.productInfoCont}>
          <h2>{title}</h2>
          <p>{description}</p>
          <span>{price + "₾"}</span>
        </div>
      </div>
    </main>
  );
};

export default ProductPage;

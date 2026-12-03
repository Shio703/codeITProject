import styles from "./page.module.css";
import ProductCard from "@/components/ProductCard/ProductCard";
import { getProducts } from "@/lib/products/fakeStoreApi";

export const instant = false;
const ProductPage = async ({ searchParams }) => {
  const { category } = await searchParams;
  const products = await getProducts(
    typeof category === "string" ? category : undefined,
  );

  return (
    <main className={styles.mainCont}>
      <h1>Product List:</h1>
      <div className={styles.productListCont}>
        {products.map((product) => {
          return (
            <ProductCard
              key={product.id}
              title={product.title}
              id={product.id}
              imageUrl={product.image}
              price={product.price}
            />
          );
        })}
      </div>
    </main>
  );
};

export default ProductPage;

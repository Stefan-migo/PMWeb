import type { Metadata } from "next";
import Image from "next/image";
import styles from "../arte.module.css";
import { getArteTienda } from "@/app/_lib/arte/arte-pages";

export const metadata: Metadata = {
  title: "Tienda",
  description:
    "Adquiere impresiones de alta calidad de mis obras. Prints, lienzos y productos. Envíos a todo Chile.",
  openGraph: {
    title: "Tienda | PajaroMaca",
    description: "Prints y obras de arte disponibles.",
  },
};

const fallbackProducts = [1, 2, 3, 4, 5, 6].map((product) => ({
  label: `Producto ${product}`,
  name: `Título de Obra ${product}`,
  detail: "Print sobre lienzo",
  price: "$XX.XXX",
  image: null,
}));

const fallbackShipping = [
  "Realizamos envíos a todo Chile. Los tiempos de producción son de 3-5 días hábiles. Para envíos internacionales, contáctame directamente.",
  "Métodos de pago: Mercado Pago, Transferencia bancaria",
];

export default async function TiendaPage() {
  // Copy and products edited in Sanity (arteTienda); the approved placeholders
  // below stay as the fallback when nothing is published.
  const copy = await getArteTienda().catch(() => null);
  const products = copy?.products.length ? copy.products : fallbackProducts;
  const shipping = copy?.shippingParagraphs.length
    ? copy.shippingParagraphs
    : fallbackShipping;

  return (
    <div className={`${styles.page} ${styles.wrap}`}>
      <div className={styles.pageHead}>
        <span className={styles.eyebrow}>{copy?.eyebrow || "Obra impresa"}</span>
        <h1 className={styles.pageTitle}>{copy?.pageTitle || "Tienda"}</h1>
        <p className={styles.pageLead}>
          {copy?.pageLead ||
            "Adquiere impresiones de alta calidad de mis obras. Cada print es producido con materiales de primera calidad."}
        </p>
      </div>

      <div className={styles.productGrid}>
        {products.map((product, index) => (
          <article className={styles.productCard} key={`${product.name}-${index}`}>
            <div className={styles.productFrame} aria-label="Producto">
              {product.image ? (
                <Image
                  src={product.image.src}
                  alt={product.image.alt || product.name}
                  width={600}
                  height={600}
                  sizes="(max-width: 700px) 90vw, 30vw"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <span>{product.label || product.name}</span>
              )}
            </div>
            <div className={styles.productBody}>
              <h2 className={styles.productTitle}>{product.name}</h2>
              <p className={styles.productMeta}>{product.detail}</p>
              <p className={styles.productPrice}>{product.price}</p>
            </div>
          </article>
        ))}
      </div>

      <section className={styles.notice} aria-labelledby="informacion-de-envios">
        <h2 className={styles.groupTitle} id="informacion-de-envios">
          {copy?.shippingHeading || "Información de Envíos"}
        </h2>
        {shipping.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </section>
    </div>
  );
}

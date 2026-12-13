import Image from "next/image";
import Link from "next/link";
import { AddToEnquiryButton } from "@/components/add-to-enquiry-button";
import { ProductGallery } from "@/components/product-gallery";
import { getCategoryLabel, type Product } from "@/lib/products";

type ProductDetailProps = {
  product: Product;
  relatedProducts: Product[];
};

export function ProductDetail({
  product,
  relatedProducts,
}: ProductDetailProps) {
  const whatsappMessage = encodeURIComponent(
    `Hello Shviraya Exports, I would like to ask about ${product.name}.`,
  );

  return (
    <div className="product-detail-page">
      <nav aria-label="Breadcrumb" className="product-breadcrumbs">
        <Link href="/products">Products</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/products?direction=${product.direction}`}>
          {product.direction === "import" ? "Imports from China" : "Indian exports"}
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <section aria-labelledby="product-title" className="product-detail">
        <ProductGallery images={product.images} productName={product.name} />
        <div className="product-detail__information">
          <div className="product-detail__markers">
            <span className="origin-mark">{product.originMark}</span>
            <span>{product.origin}</span>
            <span>{getCategoryLabel(product.category)}</span>
          </div>
          <h1 id="product-title">{product.name}</h1>
          <p className="product-detail__summary">{product.summary}</p>
          <p className="product-detail__description">{product.description}</p>

          <dl className="product-specification">
            <div>
              <dt>MOQ</dt>
              <dd>{product.moq}</dd>
            </div>
            <div>
              <dt>Packaging</dt>
              <dd>{product.packaging}</dd>
            </div>
            <div>
              <dt>Shipping terms</dt>
              <dd>To be agreed for the destination</dd>
            </div>
            <div>
              <dt>Certifications</dt>
              <dd>To confirm for the product and market</dd>
            </div>
          </dl>

          <div className="product-detail__actions">
            <Link className="button button--primary" href="/quote">
              Request a quote
            </Link>
            <AddToEnquiryButton compact product={product} />
            <a
              className="button button--outline"
              href={`https://wa.me/919999934141?text=${whatsappMessage}`}
              rel="noreferrer"
              target="_blank"
            >
              Ask on WhatsApp
            </a>
          </div>
          <p className="product-detail__note">
            Add this product to your enquiry list to include it in your quote
            request. Confirm availability, final specifications, MOQ and
            packaging with our team.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="specifications-title"
        className="product-detail-specifications"
      >
        <div>
          <p className="eyebrow">Product sheet</p>
          <h2 id="specifications-title">Specifications</h2>
        </div>
        <table className="product-detail-spec-table">
          <caption className="sr-only">
            Specifications for {product.name}
          </caption>
          <thead>
            <tr>
              <th scope="col">Specification</th>
              <th scope="col">Details</th>
            </tr>
          </thead>
          <tbody>
            {product.specs.map((spec) => (
              <tr key={spec.label}>
                <th scope="row">{spec.label}</th>
                <td>{spec.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {relatedProducts.length > 0 ? (
        <section
          aria-labelledby="related-products-title"
          className="related-products"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">More from the range</p>
              <h2 id="related-products-title">Related products</h2>
            </div>
            <Link className="section-heading__link" href="/products">
              Browse all products
            </Link>
          </div>
          <div className="related-products__grid">
            {relatedProducts.map((relatedProduct) => (
              <Link
                className="related-product"
                href={`/products/${relatedProduct.slug}`}
                key={relatedProduct.slug}
              >
                <span className="related-product__image">
                  <Image
                    alt={relatedProduct.images[0].alt}
                    fill
                    sizes="(max-width: 620px) 50vw, 25vw"
                    src={relatedProduct.images[0].src}
                  />
                </span>
                <span className="related-product__category">
                  {getCategoryLabel(relatedProduct.category)}
                </span>
                <span className="related-product__name">
                  {relatedProduct.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

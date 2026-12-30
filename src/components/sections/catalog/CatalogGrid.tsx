import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MessageCircle, X } from "lucide-react";
import EraTitle from "@/components/kit/EraTitle";
import Media from "@/components/kit/Media";
import {
  buildWhatsAppOrderUrl,
  CATEGORIES,
  PRODUCTS,
  type FurnitureProduct,
  type ProductCategory,
} from "@/data/products";

type FilterValue = "الكل" | ProductCategory;

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

export default function CatalogGrid() {
  const reduce = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<FilterValue>("الكل");
  const [selectedProduct, setSelectedProduct] = useState<FurnitureProduct | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>("");

  const filterTabs: FilterValue[] = ["الكل", ...CATEGORIES];
  const visibleProducts =
    activeCategory === "الكل"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  const openModal = (product: FurnitureProduct) => {
    setSelectedProduct(product);
    setSelectedColor(product.colors[0]?.name ?? "");
  };

  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProduct(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProduct]);

  const countFor = (tab: FilterValue) =>
    tab === "الكل"
      ? PRODUCTS.length
      : PRODUCTS.filter((product) => product.category === tab).length;

  return (
    <section
      aria-label="تشكيلة الأثاث"
      className="relative z-10 bg-background py-[var(--section-space)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-start gap-6 text-right lg:flex-row lg:items-end lg:justify-between">
          <EraTitle
            text="تشكيلة المعرض"
            script="نماذج مختارة"
            align="right"
            className="max-w-[14em]"
          />
          <p className="max-w-[26rem] text-[length:var(--text-small)] leading-[1.7] text-muted-foreground">
            قطع مختارة عبر خمسة أقسام رئيسية. جميع الأسعار والمواصفات المعروضة نماذج إرشادية ويمكن طلب كل قطعة مباشرة عبر واتساب.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="أقسام الأثاث"
          className="mt-[clamp(2rem,4vw,3.5rem)] flex flex-wrap items-center gap-2.5 border-b border-border pb-6"
        >
          {filterTabs.map((tab) => {
            const isActive = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-[length:var(--text-label)] font-semibold transition-colors duration-300 ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-transparent text-foreground hover:border-foreground"
                }`}
              >
                <span>{tab}</span>
                <span
                  dir="ltr"
                  className={`text-[0.75rem] tabular-nums [unicode-bidi:isolate] ${
                    isActive ? "opacity-80" : "text-muted-foreground"
                  }`}
                >
                  ({countFor(tab)})
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="mt-[clamp(2rem,4vw,3rem)] grid grid-cols-1 gap-[clamp(1.5rem,2.5vw,2.25rem)] sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((product, index) => (
              <motion.article
                key={product.id}
                layout
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                transition={{
                  duration: 0.5,
                  ease: EASE,
                  delay: reduce ? 0 : Math.min(index * 0.04, 0.24),
                }}
                className="group flex flex-col border border-border bg-card text-right text-card-foreground transition-colors duration-300 hover:border-foreground/40"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                  <button
                    type="button"
                    onClick={() => openModal(product)}
                    aria-label={`عرض تفاصيل ${product.name}`}
                    className="block size-full cursor-pointer text-right"
                  >
                    <Media
                      src={product.imageSrc}
                      alt={product.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </button>
                  <span className="pointer-events-none absolute right-3 top-3 rounded-full border border-foreground/15 bg-background/90 px-3 py-1 text-[0.7rem] font-semibold text-foreground backdrop-blur-sm">
                    نموذج
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[length:var(--text-label)] font-semibold text-muted-foreground">
                      {product.category}
                    </span>
                    <div className="flex flex-col items-end text-left">
                      <span className="font-[family-name:var(--font-heading)] text-[1.125rem] font-semibold leading-none text-foreground">
                        {product.price}
                      </span>
                      <span className="mt-1 text-[0.6875rem] text-muted-foreground">
                        سعر نموذج
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[length:var(--text-h3)] leading-[1.3]">
                      <button
                        type="button"
                        onClick={() => openModal(product)}
                        className="cursor-pointer text-right transition-opacity duration-300 hover:opacity-75"
                      >
                        {product.name}
                      </button>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[length:var(--text-small)] leading-[1.65] text-muted-foreground">
                      {product.description}
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 gap-2 border-t border-border/80 pt-4 text-[length:var(--text-small)]">
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="shrink-0 font-semibold text-foreground/80">
                        الأبعاد
                      </dt>
                      <dd
                        dir="ltr"
                        className="text-left text-muted-foreground tabular-nums [unicode-bidi:isolate]"
                      >
                        {product.dimensions}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="shrink-0 font-semibold text-foreground/80">
                        الخامة
                      </dt>
                      <dd className="text-muted-foreground">
                        {product.material}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-[length:var(--text-small)] font-semibold text-foreground/80">
                      الألوان:
                    </span>
                    <ul className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      {product.colors.map((color) => (
                        <li
                          key={color.name}
                          className="inline-flex items-center gap-1.5 text-[0.8125rem] text-muted-foreground"
                        >
                          <span
                            aria-hidden="true"
                            className="size-3 shrink-0 rounded-full border border-foreground/25"
                            style={{ backgroundColor: color.hex }}
                          />
                          <span>{color.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-3">
                    <a
                      href={buildWhatsAppOrderUrl(product.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex-1 gap-2"
                    >
                      <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
                      <span>اطلب عبر واتساب</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => openModal(product)}
                      className="btn-link shrink-0 cursor-pointer"
                    >
                      التفاصيل
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            key="product-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProduct.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-foreground/60 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              key="product-modal-panel"
              initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90svh] w-full max-w-[56rem] overflow-y-auto border border-border bg-background text-right text-foreground"
            >
              <button
                type="button"
                aria-label="إغلاق النافذة"
                onClick={() => setSelectedProduct(null)}
                className="absolute left-4 top-4 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full border border-border bg-background/90 text-foreground transition-colors duration-300 hover:border-foreground"
              >
                <X className="size-4" aria-hidden="true" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted md:aspect-auto md:min-h-[26rem]">
                  <Media
                    src={selectedProduct.imageSrc}
                    alt={selectedProduct.imageAlt}
                    className="size-full object-cover object-center"
                  />
                  <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-foreground/15 bg-background/90 px-3 py-1 text-[0.75rem] font-semibold text-foreground backdrop-blur-sm">
                    نموذج
                  </span>
                </div>

                <div className="flex flex-col gap-5 p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4 pt-2 md:pt-10">
                    <span className="text-[length:var(--text-label)] font-semibold text-muted-foreground">
                      {selectedProduct.category}
                    </span>
                    <span className="font-[family-name:var(--font-heading)] text-[1.25rem] font-semibold text-foreground">
                      {selectedProduct.price}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-[length:var(--text-h2)] leading-[1.2]">
                      {selectedProduct.name}
                    </h3>
                    <p className="mt-3 text-[length:var(--text-body)] leading-[1.7] text-muted-foreground">
                      {selectedProduct.description}
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 gap-3 border-y border-border py-4 text-[length:var(--text-small)]">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="font-semibold text-foreground/80">الأبعاد</dt>
                      <dd
                        dir="ltr"
                        className="text-muted-foreground tabular-nums [unicode-bidi:isolate]"
                      >
                        {selectedProduct.dimensions}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="font-semibold text-foreground/80">الخامة</dt>
                      <dd className="text-muted-foreground">
                        {selectedProduct.material}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="font-semibold text-foreground/80">الحالة</dt>
                      <dd className="text-muted-foreground">قطعة نموذجية للعرض</dd>
                    </div>
                  </dl>

                  <div>
                    <p className="mb-2.5 text-[length:var(--text-small)] font-semibold text-foreground/80">
                      الألوان المتوفرة:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.colors.map((color) => {
                        const chosen = selectedColor === color.name;
                        return (
                          <button
                            key={color.name}
                            type="button"
                            onClick={() => setSelectedColor(color.name)}
                            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.8125rem] transition-colors duration-200 ${
                              chosen
                                ? "border-primary bg-secondary text-secondary-foreground font-semibold"
                                : "border-border bg-transparent text-muted-foreground hover:border-foreground/50"
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className="size-3.5 shrink-0 rounded-full border border-foreground/25"
                              style={{ backgroundColor: color.hex }}
                            />
                            <span>{color.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-auto pt-2">
                    <a
                      href={buildWhatsAppOrderUrl(selectedProduct.name, selectedColor)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary w-full gap-2"
                    >
                      <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
                      <span>اطلب عبر واتساب</span>
                    </a>
                    <p className="mt-3 text-center text-[0.75rem] text-muted-foreground">
                      الأسعار والبيانات أعلاه نماذج تجريبية قابلة للتعديل حسب الطلب.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

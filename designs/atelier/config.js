// Per-store settings for the "atelier" design. Edit freely.
window.KIT_CONFIG = {
  brand: "ATELIER 98",
  logoUrl: "",                 // optional image URL; leave empty to use the text brand
  announcement: "توصيل مجاني ابتداء من 399 درهم  ·  الدفع عند الاستلام",
  whatsapp: "212608999458",
  menu: [
    { label: "الرئيسية", href: "/" },
    { label: "الجديد", href: "/collections/new" },
    { label: "القمصان", href: "/collections/shirts" },
    { label: "السراويل", href: "/collections/pants" },
    { label: "تواصل معنا", href: "/pages/contact" }
  ],
  // Containers holding the product page images (turned into our slider). Adjust to the theme.
  gallerySelectors: [".atl-gallery", ".product-gallery", ".product-media", "[class*='product-images']"],
  // Selectors of the theme's own header, hidden once ours is mounted.
  hideSelectors: ["header", ".header", "#header", ".site-header"]
};

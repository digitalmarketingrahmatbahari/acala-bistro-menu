export const formatPrice = (price: string | number): string => {
  if (typeof price === "string") {
    if (price === "Market Price / 100g") return price;

    if (price.endsWith("k")) {
      const numericPrice = parseInt(price) * 1000;
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(numericPrice);
    }

    return price;
  }

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

// SLIDER
let slides = document.querySelectorAll(".slide");
let index = 0;

setInterval(() => {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}, 3000);

// FILTER PRODUK
function filterProduct(brand) {
  let products = document.querySelectorAll(".product-card");

  products.forEach(product => {
    if (brand === "all") {
      product.style.display = "block";
    } else {
      product.style.display = product.classList.contains(brand)
        ? "block"
        : "none";
    }
  });
}

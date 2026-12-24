
const productImages = [
    "images/product-1.jpg",
    "images/product-2.jpg",
    "images/product-3.jpg",
    "images/product-4.jpg",
    "images/product-5.jpg",
    "images/product-6.jpg"
];

let currentProduct = 0;

function moveProducts(direction) {
    currentProduct += direction;

    if (currentProduct >= productImages.length) {
        currentProduct = 0;
    }

    if (currentProduct < 0) {
        currentProduct = productImages.length - 1;
    }

    const image = document.getElementById("productImage");

    image.style.opacity = 0;

    setTimeout(() => {
        image.src = productImages[currentProduct];
        image.style.opacity = 1;
    }, 200);
}

setInterval(() => {
    moveProducts(1);
}, 1500);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
});

document.querySelectorAll(".scroll-reveal").forEach((section) => {
    observer.observe(section);
});


const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
    });
});

let images = ["hdi2.jpeg", "flora.jpeg", "redone.jpeg"];
let index = 0;

const products = [
  { name: "Lipstick", price: 870, img: "télécharger (5).jpg" },
  { name: "Foundation", price: 870, img: "télécharger (5).jpg" },
  { name: "Eyeshadow", price: 870, img: "télécharger (5).jpg" },
  { name: "Mascara", price: 870, img: "télécharger (5).jpg" },
  { name: "Blush", price: 870, img: "télécharger (5).jpg" },
  { name: "Powder", price: 870, img: "télécharger (5).jpg" }
];

function autoSlide() {
  let hero = document.getElementById("hero-img");

  if (!hero) return;

  index++;

  if (index >= images.length) {
    index = 0;
  }

  hero.src = images[index];
}

setInterval(autoSlide, 1500);

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(product) {
  const cart = getCart();
  const found = cart.find((item) => item.name === product.name);

  if (found) {
    found.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
  alert(product.name + " added to cart");
}

function setupProductCards() {
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", function() {
      const priceText = card.querySelector(".new-price")?.textContent || card.dataset.price || "0";
      const price = Number(priceText.replace(/[^0-9]/g, ""));
      const name = card.dataset.name || card.querySelector("h3")?.textContent || "Product";
      const img = card.dataset.img || card.querySelector("img")?.getAttribute("src") || "télécharger (5).jpg";
      const desc = card.dataset.desc || getProductDescription(name);

      window.location.href = `product11.html?name=${encodeURIComponent(name)}&price=${Number(card.dataset.price) || price}&img=${encodeURIComponent(img)}&desc=${encodeURIComponent(desc)}`;
    });
  });

  document.querySelectorAll(".card button, .add-to-cart").forEach((button) => {
    button.addEventListener("click", function(event) {
      event.preventDefault();
      event.stopPropagation();

      const card = button.closest(".card");
      if (!card) return;

      const priceText = card.querySelector(".new-price")?.textContent || card.dataset.price || "0";
      const price = Number(priceText.replace(/[^0-9]/g, ""));

      addToCart({
        name: card.dataset.name || card.querySelector("h3")?.textContent || "Product",
        price: Number(card.dataset.price) || price,
        img: card.dataset.img || card.querySelector("img")?.getAttribute("src") || "télécharger (5).jpg"
      });
    });
  });
}

function getProductDescription(name) {
  const descriptions = {
    Lipstick: "A soft, long-lasting lipstick with rich color for a fresh beauty look.",
    Foundation: "Smooth foundation that helps even the skin tone and gives a natural finish.",
    Eyeshadow: "Blendable eyeshadow with beautiful pigment for everyday or glam looks.",
    Mascara: "Mascara that adds volume and definition to your lashes.",
    Blush: "A soft blush that gives your cheeks a fresh and healthy color.",
    Powder: "Lightweight powder that sets makeup and keeps the skin looking smooth.",
    "Lip Gloss": "Glossy lip product that adds shine and keeps lips looking fresh.",
    "Lip Liner": "Precise lip liner to define the lips and help lipstick last longer.",
    Eyeliner: "Easy eyeliner for clean lines and defined eyes."
  };

  return descriptions[name] || "A beautiful flora glow product with quality, style, and a smooth finish.";
}

function setupProductPage() {
  const params = new URLSearchParams(window.location.search);
  const name = document.getElementById("p-name");
  const price = document.getElementById("p-price");
  const img = document.getElementById("p-img");
  const desc = document.getElementById("p-desc");
  const addButton = document.getElementById("detail-add-cart");

  if (!name || !price || !img) return;

  const productName = params.get("name") || "Lipstick";
  const productPrice = Number(params.get("price")) || 870;
  const productImg = params.get("img") || "télécharger (5).jpg";

  const productDesc = params.get("desc") || getProductDescription(productName);

  name.textContent = productName;
  price.textContent = productPrice + " DH";
  img.src = productImg;
  if (desc) desc.textContent = productDesc;

  if (addButton) {
    addButton.addEventListener("click", function() {
      addToCart({ name: productName, price: productPrice, img: productImg });
    });
  }
}

function setupSearch() {
  const form = document.querySelector(".search-form");
  const input = document.getElementById("search-input");
  const results = document.getElementById("search-results");

  if (!form || !input || !results) return;

  function render(list) {
    if (list.length === 0) {
      results.innerHTML = "<p>No product found</p>";
      return;
    }

    results.innerHTML = list.map((product) => `
      <a class="search-item" href="product11.html?name=${encodeURIComponent(product.name)}&price=${product.price}&img=${encodeURIComponent(product.img)}">
        <img src="${product.img}" alt="${product.name}">
        <div>
          <h3>${product.name}</h3>
          <p>${product.price} DH</p>
        </div>
      </a>
    `).join("");
  }

  render(products);

  form.addEventListener("submit", function(event) {
    event.preventDefault();
    const value = input.value.toLowerCase().trim();
    const filtered = products.filter((product) => product.name.toLowerCase().includes(value));
    render(filtered);
  });
}

function setupCartPage() {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  const clearButton = document.getElementById("clear-cart");

  if (!cartItems || !cartTotal) return;

  function renderCart() {
    const cart = getCart();
    let total = 0;

    if (cart.length === 0) {
      cartItems.innerHTML = "<p>Your cart is empty</p>";
      cartTotal.textContent = "0 DH";
      return;
    }

    cartItems.innerHTML = cart.map((item) => {
      total += item.price * item.quantity;

      return `
        <div class="cart-item">
          <img src="${item.img}" alt="${item.name}">
          <div>
            <h3>${item.name}</h3>
            <p>${item.price} DH x ${item.quantity}</p>
          </div>
        </div>
      `;
    }).join("");

    cartTotal.textContent = total + " DH";
  }

  if (clearButton) {
    clearButton.addEventListener("click", function() {
      localStorage.removeItem("cart");
      renderCart();
    });
  }

  renderCart();
}

document.addEventListener("DOMContentLoaded", function() {
  setupProductCards();
  setupProductPage();
  setupSearch();
  setupCartPage();
});

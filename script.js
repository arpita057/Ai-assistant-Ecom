const products = [
  {
    name: "Wireless Headphones",
    price: "$59.99",
    category: "Electronics",
    description:
      "Noise-cancelling over-ear headphones with 40 hours of playtime.",
    image: "asset/headphone.jpg",
  },
  {
    name: "Running Shoes",
    price: "$89.99",
    category: "Footwear",
    description: "Lightweight running shoes with excellent grip and comfort.",
    image: "asset/running shoes.jpg",
  },
  {
    name: "Smart Watch",
    price: "$129.99",
    category: "Accessories",
    description: "Track your health and stay connected on the go.",
    image: "asset/watch.jpg",
  },
  {
    name: "Backpack",
    price: "$39.99",
    category: "Bags",
    description: "Durable and spacious backpack for everyday use.",
    image: "asset/back pack.jpg",
  },
];

const productGrid = document.getElementById("productGrid");

products.forEach((product) => {
  const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <div class="product-info">
      <h3>${product.name}</h3>
      <p><strong>Price:</strong> ${product.price}</p>
      <p><strong>Category:</strong> ${product.category}</p>
      <p>${product.description}</p>
    </div>
  `;
  productGrid.appendChild(card);
});

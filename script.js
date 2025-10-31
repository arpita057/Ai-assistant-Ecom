window.onload = () => {
  // ---------------- Product Catalog ----------------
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
    {
      name: "Laptop Sleeve",
      price: "$25.99",
      category: "Accessories",
      description:
        "Protective and stylish laptop sleeve for 13-15 inch laptops.",
      image: "asset/laptopsleev.jpg",
    },
    {
      name: "Gaming Mouse",
      price: "$45.99",
      category: "Electronics",
      description: "High precision gaming mouse with customizable buttons.",
      image: "asset/gaming mouse.jpg",
    },
    {
      name: "Bluetooth Speaker",
      price: "$69.99",
      category: "Electronics",
      description: "Portable speaker with deep bass and long battery life.",
      image: "asset/bluetooth speaker.jpg",
    },
    {
      name: "Water Bottle",
      price: "$15.99",
      category: "Accessories",
      description: "Insulated stainless steel water bottle.",
      image: "asset/water bottle.jpg",
    },
    {
      name: "Yoga Mat",
      price: "$29.99",
      category: "Fitness",
      description: "Non-slip yoga mat with cushioned support.",
      image: "asset/yoga mart.jpg",
    },
    {
      name: "Sunglasses",
      price: "$19.99",
      category: "Accessories",
      description: "UV-protection stylish sunglasses.",
      image: "asset/sunglasses.jpg",
    },
  ];

  // ---------------- Wishlist & Cart ----------------
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const wishlistIcon = document.getElementById("wishlist-count");
  const cartIcon = document.getElementById("cart-count");

  function updateCounters() {
    if (wishlistIcon) wishlistIcon.textContent = wishlist.length;
    if (cartIcon) cartIcon.textContent = cart.length;
  }

  updateCounters();

  function addToWishlist(productName) {
    const product = products.find(
      (p) => p.name.toLowerCase() === productName.toLowerCase()
    );
    if (product) {
      if (!wishlist.some((p) => p.name === product.name)) {
        wishlist.push(product);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        updateCounters();
        appendMessage(
          "bot",
          `${product.name} has been added to your wishlist ❤️`
        );
        speakMessage(`${product.name} has been added to your wishlist`);
      } else {
        appendMessage("bot", `${product.name} is already in your wishlist.`);
        speakMessage(`${product.name} is already in your wishlist.`);
      }
    } else {
      appendMessage("bot", `Sorry, I couldn't find ${productName}.`);
      speakMessage(`Sorry, I couldn't find ${productName}.`);
    }
  }

  function addToCart(productName) {
    const product = products.find(
      (p) => p.name.toLowerCase() === productName.toLowerCase()
    );
    if (product) {
      if (!cart.some((p) => p.name === product.name)) {
        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCounters();
        appendMessage("bot", `${product.name} has been added to your cart 🛒`);
        speakMessage(`${product.name} has been added to your cart`);
      } else {
        appendMessage("bot", `${product.name} is already in your cart.`);
        speakMessage(`${product.name} is already in your cart.`);
      }
    } else {
      appendMessage("bot", `Sorry, I couldn't find ${productName}.`);
      speakMessage(`Sorry, I couldn't find ${productName}.`);
    }
  }

  // ---------------- Render Products ----------------
  const productGrid = document.getElementById("productGrid");
  if (productGrid) {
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
          <div class="product-buttons">
            <button class="wishlist-btn">❤️ Wishlist</button>
            <button class="buy-btn">🛒 Buy Now</button>
          </div>
        </div>
      `;
      productGrid.appendChild(card);

      card.querySelector(".wishlist-btn").onclick = () =>
        addToWishlist(product.name);
      card.querySelector(".buy-btn").onclick = () => addToCart(product.name);
    });
  }

  // ---------------- Chatbot ----------------
  const chatBody = document.getElementById("chat-body");
  const msgInput = document.getElementById("userMessage");
  const sendBtn = document.getElementById("sendBtn");
  const voiceBtn = document.getElementById("voiceBtn");

  function appendMessage(role, text) {
    if (!chatBody) return;
    const div = document.createElement("div");
    div.className = role;
    div.textContent = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function speakMessage(text) {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      window.speechSynthesis.speak(utterance);
    }
  }

  // ---------------- Voice Commands ----------------
  function handleVoiceCommand(message) {
    const lower = message.toLowerCase();

    // Navigation
    if (lower.includes("home")) {
      speakMessage("Redirecting to home page.");
      window.location.href = "index.html";
      return;
    } else if (lower.includes("about")) {
      speakMessage("Opening About Us page.");
      window.location.href = "about.html";
      return;
    } else if (lower.includes("contact")) {
      speakMessage("Opening Contact page.");
      window.location.href = "contact.html";
      return;
    } else if (lower.includes("wishlist")) {
      if (lower.includes("add")) {
        const found = products.find((p) =>
          lower.includes(p.name.toLowerCase())
        );
        if (found) {
          addToWishlist(found.name);
          return;
        }
      } else if (lower.includes("open") || lower.includes("show")) {
        speakMessage("Opening your wishlist.");
        window.location.href = "wishlist.html";
        return;
      }
    } else if (lower.includes("cart")) {
      if (lower.includes("buy") || lower.includes("add")) {
        const found = products.find((p) =>
          lower.includes(p.name.toLowerCase())
        );
        if (found) {
          addToCart(found.name);
          return;
        }
      } else if (lower.includes("open") || lower.includes("show")) {
        speakMessage("Opening your cart.");
        window.location.href = "cart.html";
        return;
      }
    } else if (lower.includes("buy")) {
      const found = products.find((p) => lower.includes(p.name.toLowerCase()));
      if (found) {
        addToCart(found.name);
        return;
      }
    }

    appendMessage(
      "bot",
      "Sorry, I couldn’t find that item or understand your command."
    );
    speakMessage(
      "Sorry, I couldn’t find that item or understand your command."
    );
  }

  // ---------------- Send Button ----------------
  if (sendBtn && msgInput) {
    sendBtn.onclick = () => {
      const userMsg = msgInput.value.trim();
      if (!userMsg) return;
      appendMessage("user", userMsg);
      msgInput.value = "";
      handleVoiceCommand(userMsg);
    };

    msgInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") sendBtn.click();
    });
  }

  // ---------------- Voice Input ----------------
  if (voiceBtn) {
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      voiceBtn.onclick = () => recognition.start();

      recognition.onstart = () =>
        appendMessage("bot", "🎤 Listening... Please speak your command.");
      recognition.onresult = (event) => {
        const speech = event.results[0][0].transcript;
        appendMessage("user", speech);
        handleVoiceCommand(speech);
      };

      recognition.onerror = () =>
        appendMessage("bot", "❌ Voice recognition failed. Try again.");
    } else {
      voiceBtn.disabled = true;
      voiceBtn.textContent = "🎤 Not supported";
    }
  }

  // Wishlist & Cart Icon Navigation
  document.getElementById("wishlist-icon")?.addEventListener("click", () => {
    window.location.href = "wishlist.html";
  });

  document.getElementById("cart-icon")?.addEventListener("click", () => {
    window.location.href = "cart.html";
  });

  function addToWishlist(productName) {
    const product = products.find(
      (p) => p.name.toLowerCase() === productName.toLowerCase()
    );
    if (product && !wishlist.includes(product)) {
      wishlist.push(product);
      localStorage.setItem("wishlist", JSON.stringify(wishlist)); // 🧠 Save to localStorage
      updateCounters();
      appendMessage(
        "bot",
        `${product.name} has been added to your wishlist ❤️`
      );
      speakMessage(`${product.name} has been added to your wishlist`);
    } else if (!product) {
      appendMessage("bot", `Sorry, I couldn't find ${productName}.`);
      speakMessage(`Sorry, I couldn't find ${productName}.`);
    } else {
      appendMessage("bot", `${product.name} is already in your wishlist.`);
      speakMessage(`${product.name} is already in your wishlist.`);
    }
  }

  function addToCart(productName) {
    const product = products.find(
      (p) => p.name.toLowerCase() === productName.toLowerCase()
    );
    if (product && !cart.includes(product)) {
      cart.push(product);
      localStorage.setItem("cart", JSON.stringify(cart)); // 🧠 Save to localStorage
      updateCounters();
      appendMessage("bot", `${product.name} has been added to your cart 🛒`);
      speakMessage(`${product.name} has been added to your cart`);
    } else if (!product) {
      appendMessage("bot", `Sorry, I couldn't find ${productName}.`);
      speakMessage(`Sorry, I couldn't find ${productName}.`);
    } else {
      appendMessage("bot", `${product.name} is already in your cart.`);
      speakMessage(`${product.name} is already in your cart.`);
    }
  }

  // ---------------- LOGIN POPUP FUNCTIONALITY ----------------
  const loginModal = document.getElementById("loginModal");
  const loginBtn = document.getElementById("loginBtn");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const loginError = document.getElementById("loginError");

  // Check login status on page load
  const loggedInUser = localStorage.getItem("loggedInUser");

  if (!loggedInUser) {
    // Not logged in → show login popup
    loginModal.style.display = "flex";
  } else {
    // Already logged in → hide popup
    loginModal.style.display = "none";
    appendMessage("bot", `👋 Welcome back, ${loggedInUser}!`);
    speakMessage(`Welcome back, ${loggedInUser}!`);
  }

  // Handle login button click
  if (loginBtn) {
    loginBtn.onclick = () => {
      const username = usernameInput.value.trim();
      const password = passwordInput.value.trim();

      if (username === "" || password === "") {
        loginError.textContent = "Please enter both username and password.";
        return;
      }

      // Example credentials
      if (username === "user" && password === "1234") {
        localStorage.setItem("loggedInUser", username);
        loginModal.style.display = "none";
        appendMessage("bot", `Welcome ${username}! You are now logged in.`);
        speakMessage(`Welcome ${username}!`);
      } else {
        loginError.textContent = "Invalid username or password.";
      }
    };
  }

  // Optional: Add Logout functionality
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.onclick = () => {
      localStorage.removeItem("loggedInUser");
      location.reload();
    };
  }
};

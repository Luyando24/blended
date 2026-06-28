// Mock API for The Blend'd Products and Orders

const PRODUCTS = [
  {
    id: 1,
    name: "Classic Banana",
    slug: "classic-banana",
    short_description: "Pure, creamy goodness. Just fresh farm bananas, cold milk, and ice.",
    full_description: "Our signature blend that started it all. Hand-harvested bananas from our orchard in Chongwe, Zambia, blended perfectly with chilled fresh milk and pure ice. Clean, refreshing, and naturally sweet with zero artificial additives.",
    price: 35.00,
    image_url: "/images/single.png",
    ingredients: ["Fresh Bananas", "Fresh Whole Milk", "Ice"],
    dietary_tags: ["no-added-sugar", "clean-label", "gluten-free"],
    in_stock: true,
    nutritional_info: {
      calories: "210 kcal",
      protein: "5g",
      carbs: "38g",
      fat: "4g"
    }
  },
  {
    id: 2,
    name: "Banana + Peanut Butter",
    slug: "banana-peanut-butter",
    short_description: "Rich, nutty, and loaded with protein. Ideal for post-workout recovery.",
    full_description: "We take our classic banana blend and fold in a generous spoonful of local Zambian roasted peanut butter. It is thick, satisfying, packed with healthy fats, and makes the perfect fuel for gym enthusiasts.",
    price: 45.00,
    image_url: "/images/single-landscpae.png",
    ingredients: ["Fresh Bananas", "Roasted Peanut Butter", "Fresh Whole Milk", "Ice"],
    dietary_tags: ["high-protein", "clean-label", "energy-boost"],
    in_stock: true,
    nutritional_info: {
      calories: "340 kcal",
      protein: "12g",
      carbs: "42g",
      fat: "14g"
    }
  },
  {
    id: 3,
    name: "Banana + Honey & Cinnamon",
    slug: "banana-honey-cinnamon",
    short_description: "A spiced delight sweetened with raw, organic Zambian honey.",
    full_description: "A warm, comforting blend featuring a hint of aromatic ground cinnamon and a drizzle of premium raw honey sourced from local forest beekeepers. Naturally sweet, delicious, and immune-supporting.",
    price: 40.00,
    image_url: "/images/single.png",
    ingredients: ["Fresh Bananas", "Raw Organic Honey", "Ground Cinnamon", "Fresh Whole Milk", "Ice"],
    dietary_tags: ["clean-label", "low-sodium", "gluten-free"],
    in_stock: true,
    nutritional_info: {
      calories: "245 kcal",
      protein: "5g",
      carbs: "47g",
      fat: "4g"
    }
  },
  {
    id: 4,
    name: "Banana + Oats",
    slug: "banana-oats",
    short_description: "A breakfast in a cup. High fiber to keep you full and energized.",
    full_description: "The ultimate breakfast smoothie. Organic rolled oats blended directly into our classic banana shake. A slow-release energy source that is high in fiber and keeps you full and focused all morning.",
    price: 40.00,
    image_url: "/images/single-landscpae.png",
    ingredients: ["Fresh Bananas", "Organic Rolled Oats", "Fresh Whole Milk", "Ice"],
    dietary_tags: ["high-fiber", "clean-label", "energy-boost"],
    in_stock: true,
    nutritional_info: {
      calories: "290 kcal",
      protein: "8g",
      carbs: "52g",
      fat: "5g"
    }
  },
  {
    id: 5,
    name: "Banana + Cocoa",
    slug: "banana-cocoa",
    short_description: "Decadent and chocolatey, without any of the guilt.",
    full_description: "Satisfy your sweet tooth with this guilt-free chocolate banana shake. We blend pure, unsweetened cocoa powder with our naturally sweet farm-grown bananas and cold milk for a rich, antioxidant-filled treat.",
    price: 45.00,
    image_url: "/images/single.png",
    ingredients: ["Fresh Bananas", "Unsweetened Cocoa Powder", "Fresh Whole Milk", "Ice"],
    dietary_tags: ["clean-label", "antioxidant-rich", "gluten-free"],
    in_stock: true,
    nutritional_info: {
      calories: "235 kcal",
      protein: "6g",
      carbs: "44g",
      fat: "4.5g"
    }
  },
  {
    id: 6,
    name: "Banana + Avocado",
    slug: "banana-avocado",
    short_description: "Super creamy, packed with healthy fats and essential nutrients.",
    full_description: "An incredibly smooth and velvety shake that pairs our farm bananas with fresh, ripe avocados. Rich in healthy monounsaturated fats, potassium, and vitamins. Naturally filling and delicious.",
    price: 50.00,
    image_url: "/images/single-landscpae.png",
    ingredients: ["Fresh Bananas", "Fresh Avocado", "Fresh Whole Milk", "Ice"],
    dietary_tags: ["no-added-sugar", "healthy-fats", "clean-label", "gluten-free"],
    in_stock: true,
    nutritional_info: {
      calories: "285 kcal",
      protein: "5.5g",
      carbs: "40g",
      fat: "11g"
    }
  },
  {
    id: 7,
    name: "Banana + Coffee",
    slug: "banana-coffee",
    short_description: "Your morning brew and breakfast smoothie merged into one.",
    full_description: "Get the best of both worlds. A shot of organic Zambian coffee espresso blended with our signature sweet banana shake. Provides a clean caffeine boost alongside natural potassium and carbohydrates.",
    price: 45.00,
    image_url: "/images/single.png",
    ingredients: ["Fresh Bananas", "Espresso Coffee Shot", "Fresh Whole Milk", "Ice"],
    dietary_tags: ["clean-label", "energy-boost", "gluten-free"],
    in_stock: false, // Out of stock to test out-of-stock UI states!
    nutritional_info: {
      calories: "215 kcal",
      protein: "5g",
      carbs: "39g",
      fat: "4g"
    }
  }
];

export const mockApi = {
  // Get all products
  getProducts: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(PRODUCTS);
      }, 400);
    });
  },

  // Get single product by ID or Slug
  getProduct: (idOrSlug) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const product = PRODUCTS.find(
          (p) => p.id === Number(idOrSlug) || p.slug === idOrSlug
        );
        if (product) {
          resolve(product);
        } else {
          reject(new Error("Product not found"));
        }
      }, 300);
    });
  },

  // Submit order
  createOrder: (orderData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const confirmationNumber = "BLND-" + Math.floor(100000 + Math.random() * 900000);
        const order = {
          ...orderData,
          id: confirmationNumber,
          date: new Date().toISOString(),
          status: "Pending Delivery/Pickup",
        };
        // Persist order in local memory or storage for retrieve
        const orders = JSON.parse(localStorage.getItem("blendd_orders") || "{}");
        orders[confirmationNumber] = order;
        localStorage.setItem("blendd_orders", JSON.stringify(orders));

        resolve(order);
      }, 600);
    });
  },

  // Get order details
  getOrder: (orderId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const orders = JSON.parse(localStorage.getItem("blendd_orders") || "{}");
        const order = orders[orderId];
        if (order) {
          resolve(order);
        } else {
          reject(new Error("Order not found"));
        }
      }, 300);
    });
  },

  // Submit contact message
  submitContact: (contactData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: "Thank you! Your message has been received." });
      }, 500);
    });
  },

  // Submit newsletter signup
  submitNewsletter: (email) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: "Successfully subscribed to the newsletter!" });
      }, 400);
    });
  }
};

const productSection = document.querySelector("#shopProducts");
const cardGrid = document.querySelector("#cardGrid");
const cartSidebar = document.querySelector(".cart-sidebar");
const cartContent = document.querySelector(".cart-content");
const cartIcon = document.querySelector("nav .fa-cart-shopping");
const mobileMenu = document.querySelector(".mobile-menu");
const navLinks = document.querySelector(".nav-links");
const favouriteSidebar = document.querySelector(".favourites-sidebar");
const favoriteNav = document.querySelector(".favourite-navlink");
const closeCart = document.querySelector(".closeCart");
const closeFavourites = document.querySelector(".closeFavourites");
const filterButtons = document.querySelectorAll(".filter-category");
const categoryCard = document.querySelectorAll(".category-card");
const favouritesBox = document.querySelector(".favourites-content");
const cartTotalPrice = document.querySelector(".cart-total-price");
const cartItemsCount = document.querySelector(".cart-items-count");
const products = [
  {
    id: 1,
    name: "Beige Fabric Sofa",
    image: "assets/furniture-images/beige-fabric-sofa.webp",
    price: 85000,
    category: "Sofas",
    description:
      "A relaxed beige sofa that brings a soft, welcoming look to your living room. Its understated color works easily with a range of decor, while the simple silhouette keeps the space feeling calm and inviting.",
  },
  {
    id: 2,
    name: "Black Cane Armchair",
    image: "assets/furniture-images/black-cane-armchair.webp",
    price: 37500,
    category: "Chairs & Armchairs",
    description:
      "A black cane armchair with a distinctive look, made for a quiet reading corner or extra seating. Its dark finish gives the piece a bold presence, while the cane detail adds visual texture and character.",
  },
  {
    id: 3,
    name: "Black Canopy Bed",
    image: "assets/furniture-images/black-canopy-bed.webp",
    price: 155000,
    category: "Beds",
    description:
      "A striking canopy bed that gives the bedroom a bold, considered centerpiece. Its tall, open frame draws the eye upward and helps create a restful space with a touch of drama.",
  },
  {
    id: 4,
    name: "Oak Dining Table",
    image: "assets/furniture-images/oak-trestle-dining-table.webp",
    price: 60000,
    category: "Tables & Desks",
    description:
      "A warm-toned dining table that creates a natural gathering place for everyday meals. The trestle-inspired design adds a grounded, classic feel that suits both relaxed dinners and special occasions.",
  },
  {
    id: 5,
    name: "Globe Chandelier",
    image: "assets/furniture-images/black-brass-globe-chandelier.webp",
    price: 28500,
    category: "Lighting",
    description:
      "A globe chandelier that adds a sculptural focal point and a polished finish to a room. Its mix of rounded forms and dark, warm-toned details can bring definition to a dining area or living space.",
  },
  {
    id: 6,
    name: "Oak Bookshelf",
    image: "assets/furniture-images/black-frame-oak-bookshelf.webp",
    price: 48000,
    category: "Storage & Cabinets",
    description:
      "An open bookshelf that pairs a clean, dark frame with a warm oak look for displaying books and treasured objects. Its open design keeps the room feeling airy while making favorite pieces part of the decor.",
  },
  {
    id: 7,
    name: "Green Velvet Sofa",
    image: "assets/furniture-images/green-velvet-curved-sofa.webp",
    price: 98500,
    category: "Sofas",
    description:
      "A curved green sofa that brings a rich pop of color and a softer silhouette to your living space. Its rounded shape creates a natural focal point and gives a seating area a more relaxed, expressive feel.",
  },
  {
    id: 8,
    name: "Boucle Dining Chair",
    image: "assets/furniture-images/boucle-dining-chair.webp",
    price: 24500,
    category: "Chairs & Armchairs",
    description:
      "A boucle dining chair with a cozy, textured look that brings softness to the dining area. Its light, inviting appearance pairs easily with a range of table styles, from simple to more decorative.",
  },
  {
    id: 9,
    name: "Velvet Wingback Bed",
    image: "assets/furniture-images/tufted-velvet-wingback-bed.webp",
    price: 145000,
    category: "Beds",
    description:
      "A velvet wingback bed with a classic, upholstered silhouette for a bedroom that feels inviting. The tall, shaped headboard gives the bed a graceful presence and makes it an easy centerpiece for the room.",
  },
  {
    id: 10,
    name: "Marble Coffee Table",
    image: "assets/furniture-images/marble-round-coffee-table.webp",
    price: 45000,
    category: "Tables & Desks",
    description:
      "A round marble coffee table that adds a refined centerpiece to your living room. Its circular shape softens the lines of a seating area and creates a polished place to bring the room together.",
  },
  {
    id: 11,
    name: "Brass Arc Floor Lamp",
    image: "assets/furniture-images/brass-arc-floor-lamp.webp",
    price: 32000,
    category: "Lighting",
    description:
      "An arc floor lamp with a graceful shape that brings focused light to a reading nook or seating area. Its sweeping profile adds height and visual interest without making the corner feel crowded.",
  },
  {
    id: 12,
    name: "Oak Sideboard",
    image: "assets/furniture-images/oak-sliding-door-sideboard.webp",
    price: 82000,
    category: "Storage & Cabinets",
    description:
      "A streamlined sideboard that offers a tidy place to keep everyday essentials out of sight. Its clean front and warm-toned appearance make it a practical-looking accent for a dining or living space.",
  },
  {
    id: 13,
    name: "Grey Sectional Sofa",
    image: "assets/furniture-images/grey-sectional-sofa.webp",
    price: 110500,
    category: "Sofas",
    description:
      "A grey sectional sofa with a generous, relaxed look that makes room for lounging and gathering. Its neutral color is easy to coordinate, while the sectional shape gives the living area a comfortable, anchored feel.",
  },
  {
    id: 14,
    name: "Grey Office Chair",
    image: "assets/furniture-images/grey-office-chair.webp",
    price: 31500,
    category: "Chairs & Armchairs",
    description:
      "A grey office chair with a simple, understated look for a comfortable-feeling workspace. Its quiet color keeps the room feeling composed and pairs naturally with a variety of desk styles.",
  },
  {
    id: 15,
    name: "Upholstered Wingback Bed",
    image: "assets/furniture-images/upholstered-wingback-bed.webp",
    price: 135000,
    category: "Beds",
    description:
      "An upholstered wingback bed that brings a soft, tailored focal point to the bedroom. Its gently framed headboard gives the space a classic, settled look without relying on extra decoration.",
  },
  {
    id: 16,
    name: "Travertine Side Table",
    image: "assets/furniture-images/glass-travertine-side-table.webp",
    price: 28000,
    category: "Tables & Desks",
    description:
      "A compact side table with a distinctive stone-inspired look, ideal beside a sofa or favorite chair. Its sculptural appearance adds a little contrast to a seating area while keeping the overall look considered.",
  },
  {
    id: 17,
    name: "Ceramic Table Lamp",
    image: "assets/furniture-images/ceramic-linen-table-lamp.webp",
    price: 16500,
    category: "Lighting",
    description:
      "A ceramic table lamp that adds a warm, decorative touch to a bedside table or living room surface. Its softly styled base and shade create an easy accent for a quiet corner or evening wind-down.",
  },
  {
    id: 18,
    name: "Walnut Dresser",
    image: "assets/furniture-images/walnut-six-drawer-dresser.webp",
    price: 85000,
    category: "Storage & Cabinets",
    description:
      "A walnut dresser with a timeless look, offering a neat home for bedroom essentials. Its warm appearance brings a grounded note to the room and pairs well with both classic and simple decor.",
  },
  {
    id: 19,
    name: "Tan Leather Sofa",
    image: "assets/furniture-images/tan-leather-tufted-sofa.webp",
    price: 120000,
    category: "Sofas",
    description:
      "A tan tufted sofa that brings a warm, classic feel to your living room. The buttoned detailing adds visual character, while the rich color helps create a welcoming place to relax.",
  },
  {
    id: 20,
    name: "Walnut Armchair",
    image: "assets/furniture-images/leather-walnut-armchair.webp",
    price: 65500,
    category: "Chairs & Armchairs",
    description:
      "A walnut armchair with a warm, refined look for adding a welcoming seat to your space. Its mix of rich tones and clean lines makes it an easy fit beside a sofa, in a reading corner, or on its own.",
  },
  {
    id: 21,
    name: "Walnut Spindle Bed",
    image: "assets/furniture-images/walnut-spindle-bed.webp",
    price: 125000,
    category: "Beds",
    description:
      "A spindle bed with a clean, timeless silhouette that suits a calm and welcoming bedroom. Its open, evenly spaced details give the frame a light visual feel and a familiar, classic character.",
  },
  {
    id: 22,
    name: "Walnut Desk",
    image: "assets/furniture-images/walnut-desk.webp",
    price: 75000,
    category: "Tables & Desks",
    description:
      "A walnut desk that gives your workspace a warm, focused feel without visual fuss. Its straightforward look helps create a purposeful work corner that still feels at home with the rest of your decor.",
  },
  {
    id: 23,
    name: "Rattan Pendant Lamp",
    image: "assets/furniture-images/rattan-dome-pendant-lamp.webp",
    price: 21000,
    category: "Lighting",
    description:
      "A rattan pendant lamp that brings a natural, relaxed accent overhead. Its woven-looking form adds texture and a laid-back touch to a dining area, bedroom, or cozy corner.",
  },
  {
    id: 24,
    name: "Walnut Cane Wardrobe",
    image: "assets/furniture-images/walnut-cane-wardrobe.webp",
    price: 115000,
    category: "Storage & Cabinets",
    description:
      "A cane wardrobe with a distinctive, natural-looking finish that makes bedroom storage feel considered. The textured detail gives the piece a relaxed character, helping it feel like part of the room rather than just a place to put things.",
  },
];
let selectedCategory = "All";
let Favourites = JSON.parse(localStorage.getItem("favourites")) || [];
let Cart = JSON.parse(localStorage.getItem("cart")) || [];
Cart.forEach((product) => {
  product.quantity = Math.min(product.quantity || 1, 50);
});
const normalizePrices = (items) => {
  items.forEach((item) => {
    if (typeof item.price === "string") {
      item.price = Number(item.price.replace(/[^\d]/g, ""));
    }
  });
};
normalizePrices(Favourites);
normalizePrices(Cart);
function showDetails(product) {
  const backdrop = document.createElement("div");
  backdrop.classList.add("details-backdrop");

  const container = document.createElement("section");
  container.classList.add("product-details");

  const image = document.createElement("img");
  image.src = product.image;

  const closeButton = document.createElement("button");
  closeButton.classList.add("details-close");
  closeButton.textContent = "×";
  closeButton.addEventListener("click", () => {
    backdrop.remove();
  });

  const content = document.createElement("div");
  content.classList.add("product-details-content");

  const category = document.createElement("p");
  category.classList.add("product-details-category");
  category.textContent = product.category;

  const name = document.createElement("h2");
  name.textContent = product.name;

  const price = document.createElement("p");
  price.classList.add("product-details-price");
  price.textContent = `PKR ${product.price.toLocaleString("en-US")}`;

  const description = document.createElement("p");
  description.classList.add("product-details-description");
  description.textContent = product.description;

  const addToCartButton = document.createElement("button");
  addToCartButton.classList.add("product-details-cart");
  addToCartButton.textContent = "Add to Cart";

  const isSaved = Cart.some((item) => {
    return item.name === product.name;
  });
  if (isSaved) {
    addToCartButton.textContent = "Added to Cart";
  } else {
    addToCartButton.textContent = "Add to Cart";
  }

  addToCartButton.addEventListener("click", () => {
    const isSaved = Cart.some((item) => {
      return item.name === product.name;
    });
    if (isSaved) {
      alert("Item is already added to cart");
    } else {
      addtoCart(product);
      addToCartButton.textContent = "Added to Cart";
    }
  });

  content.append(category, name, price, description, addToCartButton);
  container.append(image, closeButton, content);
  backdrop.append(container);
  document.body.append(backdrop);
}

function displayProducts(products) {
  cardGrid.textContent = "";
  products.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    const imageBox = document.createElement("div");
    imageBox.classList.add("product-image");

    const imageOverlay = document.createElement("div");
    imageOverlay.classList.add("image-overlay");

    const viewBtn = document.createElement("a");
    viewBtn.classList.add("button-link");
    viewBtn.href = "#shopProducts";
    viewBtn.textContent = "View Details";
    viewBtn.addEventListener("click", (event) => {
      event.preventDefault();
      showDetails(product);
    });

    const furnitureImage = document.createElement("img");
    furnitureImage.src = product.image;
    furnitureImage.alt = product.name;
    furnitureImage.addEventListener("click", () => {
      if (window.matchMedia("(max-width: 850px)").matches) {
        showDetails(product);
      }
    });

    const brand = document.createElement("div");
    brand.classList.add("brand");

    const furnitureName = document.createElement("h2");
    furnitureName.textContent = product.name;

    const furnitureCategory = document.createElement("p");
    furnitureCategory.textContent = product.category;

    const details = document.createElement("div");
    details.classList.add("details");

    const furniturePrice = document.createElement("p");
    furniturePrice.classList.add("price");
    furniturePrice.textContent = `PKR ${product.price.toLocaleString("en-US")}`;

    const favourite = document.createElement("p");
    favourite.classList.add("favourite");
    const favouriteIcon = document.createElement("i");
    favouriteIcon.classList.add("fa-regular", "fa-heart");
    const isSaved = Favourites.some((item) => {
      return item.name === product.name;
    });
    if (isSaved) {
      favouriteIcon.classList.add("fa-solid");
      favouriteIcon.classList.remove("fa-regular");
    } else {
      favouriteIcon.classList.add("fa-regular");
      favouriteIcon.classList.remove("fa-solid");
    }
    favouriteIcon.addEventListener("click", () => {
      const isSaved = Favourites.some((item) => {
        return item.name === product.name;
      });
      if (isSaved) {
        removeFavourites(product);
        favouriteIcon.classList.remove("fa-solid");
        favouriteIcon.classList.add("fa-regular");
      } else {
        addFavourites(product);
        favouriteIcon.classList.remove("fa-regular");
        favouriteIcon.classList.add("fa-solid");
      }
    });
    favourite.append(favouriteIcon);

    imageOverlay.append(viewBtn);
    imageBox.append(imageOverlay, furnitureImage);
    brand.append(furnitureName, furnitureCategory);
    details.append(furniturePrice, favourite);
    card.append(imageBox, brand, details);
    cardGrid.append(card);
  });
}
if (cardGrid) {
  displayProducts(products);
}
function sideBars() {
  if (cartIcon && cartSidebar) {
    cartIcon.addEventListener("click", () => {
      cartSidebar.classList.toggle("active");
    });
  }

  if (closeCart && cartSidebar) {
    closeCart.addEventListener("click", () => {
      cartSidebar.classList.remove("active");
    });
  }

  if (favoriteNav && favouriteSidebar) {
    favoriteNav.addEventListener("click", (event) => {
      event.preventDefault();
      favouriteSidebar.classList.add("active");
    });
  }

  if (closeFavourites && favouriteSidebar) {
    closeFavourites.addEventListener("click", () => {
      favouriteSidebar.classList.remove("active");
    });
  }
}
sideBars();

function setupMobileMenu() {
  if (!mobileMenu || !navLinks) {
    return;
  }

  mobileMenu.addEventListener("click", () => {
    mobileMenu.classList.toggle("fa-bars");
    mobileMenu.classList.toggle("fa-x");
    navLinks.classList.toggle("active");
  });

  navLinks.addEventListener("click", () => {
    navLinks.classList.remove("active");
    mobileMenu.classList.add("fa-bars");
    mobileMenu.classList.remove("fa-x");
  });
}
setupMobileMenu();

function filterCategory() {
  if (selectedCategory === "All") {
    displayProducts(products);
  } else {
    const filteredProducts = products.filter((product) => {
      return selectedCategory === product.category;
    });
    displayProducts(filteredProducts);
  }
}
filterButtons.forEach((filterBtn) => {
  filterBtn.addEventListener("click", (event) => {
    selectedCategory = event.currentTarget.textContent;
    filterButtons.forEach((button) => {
      button.classList.remove("active");
    });
    event.currentTarget.classList.add("active");
    filterCategory();
  });
});

function shopbyCategory() {
  const params = new URLSearchParams(window.location.search);
  selectedCategory = params.get("category") || "All";
  filterButtons.forEach((button) => {
    if (button.textContent === selectedCategory) {
      button.classList.add("active");
    } else {
      button.classList.remove("active");
    }
  });
  filterCategory();
}
shopbyCategory();

function addFavourites(product) {
  const isSaved = Favourites.some((item) => {
    return item.name === product.name;
  });
  if (isSaved) {
    return;
  } else {
    Favourites.push(product);
    localStorage.setItem("favourites", JSON.stringify(Favourites));
    showFavourites();
  }
}
function showFavourites() {
  favouritesBox.innerHTML = "";

  if (Favourites.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.classList.add("favourites-empty");
    emptyMessage.textContent = "Choose your favourites";
    favouritesBox.append(emptyMessage);
    return;
  }

  Favourites.forEach((favourite) => {
    const item = document.createElement("article");
    item.classList.add("favourite-item");

    const image = document.createElement("img");
    image.classList.add("favourite-image");
    image.src = favourite.image;
    image.alt = favourite.name;

    const details = document.createElement("div");
    details.classList.add("favourite-details");

    const name = document.createElement("h2");
    name.textContent = favourite.name;

    const price = document.createElement("p");
    price.textContent = `PKR ${favourite.price.toLocaleString("en-US")}`;

    details.append(name, price);
    item.append(image, details);
    favouritesBox.append(item);
  });
}
function removeFavourites(product) {
  let favouriteproduct = Favourites.findIndex((item) => {
    return item.name === product.name;
  });
  if (favouriteproduct !== -1) {
    Favourites.splice(favouriteproduct, 1);
  }
  localStorage.setItem("favourites", JSON.stringify(Favourites));
  showFavourites();
}
showFavourites();

function addtoCart(product) {
  const isSaved = Cart.some((item) => {
    return item.name === product.name;
  });
  if (isSaved) {
    return;
  } else {
    Cart.push({ ...product, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(Cart));
    showCart();
  }
}

function showCart() {
  cartContent.innerHTML = "";
  updatePrice();
  updateItems();
  if (Cart.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.classList.add("cart-empty");
    emptyMessage.textContent = "Your cart is empty";
    cartContent.append(emptyMessage);
    return;
  }

  Cart.forEach((cartProduct) => {
    const item = document.createElement("div");
    item.classList.add("cart-item");

    const image = document.createElement("img");
    image.classList.add("cart-item-image");
    image.src = cartProduct.image;
    image.alt = cartProduct.name;

    const details = document.createElement("div");
    details.classList.add("cart-item-details");

    const name = document.createElement("h2");
    name.classList.add("cart-item-name");
    name.textContent = cartProduct.name;

    const price = document.createElement("p");
    price.classList.add("cart-item-price");
    price.textContent = `PKR ${cartProduct.price.toLocaleString("en-US")}`;

    const controls = document.createElement("div");
    controls.classList.add("cart-item-controls");
    
    const decreaseButton = document.createElement("button");
    decreaseButton.classList.add("cart-quantity-decrease");
    decreaseButton.textContent = "-";
    decreaseButton.addEventListener("click", () => {
      if (cartProduct.quantity > 1) {
        cartProduct.quantity--;
        quantity.textContent = cartProduct.quantity;
        localStorage.setItem("cart", JSON.stringify(Cart));
        updatePrice();
        updateItems();
      }
      decreaseButton.disabled = cartProduct.quantity <= 1;
    });

    const quantity = document.createElement("span");
    quantity.classList.add("cart-quantity-value");
    quantity.textContent = cartProduct.quantity;

    const increaseButton = document.createElement("button");
    increaseButton.classList.add("cart-quantity-increase");
    increaseButton.textContent = "+";
    increaseButton.addEventListener("click", () => {
      if (cartProduct.quantity < 50) {
        cartProduct.quantity++;
        quantity.textContent = cartProduct.quantity;
        localStorage.setItem("cart", JSON.stringify(Cart));
        updatePrice();
        updateItems();
      }
      increaseButton.disabled = cartProduct.quantity >= 50;
    });



    controls.append(decreaseButton, quantity, increaseButton);
    details.append(name, price, controls);

    const removeButton = document.createElement("button");
    removeButton.classList.add("cart-remove");
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click",()=>{
      removeCart(cartProduct);
    })

    item.append(image, details, removeButton);
    cartContent.append(item);
  });
}
function removeCart(product) {
  let cartProduct = Cart.findIndex((item)=>{
    return item.name === product.name
  })
  if(cartProduct !== -1) {
  Cart.splice(cartProduct,1)
  }
    localStorage.setItem("cart", JSON.stringify(Cart));
    showCart();
}
showCart();
function updatePrice() {
  let totalPrice = 0;
  Cart.forEach((product) => {
    totalPrice += product.price * product.quantity;
  });
  cartTotalPrice.textContent = `PKR ${totalPrice.toLocaleString("en-US")}`;
}
function updateItems() {
  let totalItems = 0;
  Cart.forEach((product) => {
    totalItems += product.quantity;
  });
  cartItemsCount.textContent = totalItems;
}
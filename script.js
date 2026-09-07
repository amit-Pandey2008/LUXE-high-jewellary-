// LUXE JEWELLERY - LUXURY INTERACTION & STORE ENGINE

// Sample Product Database for Quick View & Filtering
const PRODUCTS_DATA = [
    {
        id: 1,
        name: "Aura Royale Gold Necklace",
        category: "necklaces",
        price: 49999,
        originalPrice: 58999,
        rating: 4.9,
        reviewsCount: 128,
        tag: "BESTSELLER",
        purity: "22K BIS Hallmarked",
        weight: "18.4 grams",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
        description: "An epitome of royal craftsmanship. Handcrafted in 22K yellow gold featuring intricate filigree work and brilliant uncut gemstone accents. Perfect for gala nights and bridal celebrations."
    },
    {
        id: 2,
        name: "Celeste Solitaire Diamond Ring",
        category: "rings",
        price: 34999,
        originalPrice: 42000,
        rating: 5.0,
        reviewsCount: 94,
        tag: "CERTIFIED",
        purity: "18K White Gold / VVS1",
        weight: "4.2 grams",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
        description: "A breathtaking lab-grown solitaire diamond with IF clarity set in an ethereal four-prong 18K white gold cathedral band. Designed to shine for eternity."
    },
    {
        id: 3,
        name: "Lumière Diamond Drop Earrings",
        category: "earrings",
        price: 28499,
        originalPrice: 32999,
        rating: 4.8,
        reviewsCount: 76,
        tag: "TRENDING",
        purity: "18K Rose Gold",
        weight: "6.8 grams",
        image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80",
        description: "Graceful cascade chandelier earrings bathed in 18K rose gold with shimmering conflict-free brilliant cut diamonds that dance with every gentle movement."
    },
    {
        id: 4,
        name: "Imperial Heritage Gold Bangle",
        category: "bracelets",
        price: 64999,
        originalPrice: 72000,
        rating: 4.9,
        reviewsCount: 112,
        tag: "HANDCRAFTED",
        purity: "22K Yellow Gold",
        weight: "24.5 grams",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
        description: "Master artisan carved rigid cuff bangle reflecting ancient royal temple motifs with fine enamel detailing and security screw clasp."
    },
    {
        id: 5,
        name: "Nocturne Emerald Cocktail Ring",
        category: "rings",
        price: 45999,
        originalPrice: 51000,
        rating: 5.0,
        reviewsCount: 65,
        tag: "LIMITED",
        purity: "18K Gold & Natural Emerald",
        weight: "7.1 grams",
        image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80",
        description: "A vivid Columbian green emerald haloed by sparkling pavé diamonds set on a mirror-polished 18K yellow gold setting."
    },
    {
        id: 6,
        name: "Regal Kundan Bridal Choker",
        category: "necklaces",
        price: 89999,
        originalPrice: 99999,
        rating: 5.0,
        reviewsCount: 89,
        tag: "EXCLUSIVE",
        purity: "22K Gold Foil & Natural Pearls",
        weight: "42.0 grams",
        image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=80",
        description: "Museum-worthy bridal heirloom choker adorned with hand-cut polki kundan, natural freshwater pearl tassels, and meenakari reverse enameling."
    },
    {
        id: 7,
        name: "Seraphina Rose Gold Studs",
        category: "earrings",
        price: 19999,
        originalPrice: 24500,
        rating: 4.7,
        reviewsCount: 52,
        tag: "NEW",
        purity: "14K Rose Gold",
        weight: "3.2 grams",
        image: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=800&q=80",
        description: "Everyday minimalist luxury. Hexagonal halo diamond clusters set in warm blushing 14K rose gold with secure screw backs."
    },
    {
        id: 8,
        name: "Sovereign Link Tennis Bracelet",
        category: "bracelets",
        price: 54999,
        originalPrice: 62000,
        rating: 4.9,
        reviewsCount: 83,
        tag: "HOT",
        purity: "18K White Gold / 3.5ctw",
        weight: "12.0 grams",
        image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80",
        description: "The classic tennis bracelet elevated to modern perfection. Features 50 round brilliant lab diamonds in continuous 4-prong claw settings."
    }
];

// STATE MANAGEMENT
let cart = JSON.parse(localStorage.getItem("luxe_cart")) || [
    {
        id: 1,
        name: "Aura Royale Gold Necklace",
        price: 49999,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
        purity: "22K Gold",
        quantity: 1
    }
];

let wishlist = JSON.parse(localStorage.getItem("luxe_wishlist")) || [2];
const FREE_SHIPPING_THRESHOLD = 50000;

// DOM READY INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initScrollHeader();
    renderProducts("all");
    initFilterTabs();
    initCartDrawer();
    initQuickViewModal();
    initWishlist();
    initStatsCounter();
    initScrollAnimations();
    initNewsletter();
    initBackToTop();
    updateCartUI();
    updateWishlistUI();
});

// NAVIGATION & MOBILE MENU
function initNavigation() {
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            const icon = mobileMenuBtn.querySelector("i");
            if (icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-xmark");
            }
        });

        // Close menu when clicking nav link
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                const icon = mobileMenuBtn.querySelector("i");
                if (icon) {
                    icon.classList.add("fa-bars");
                    icon.classList.remove("fa-xmark");
                }
            });
        });
    }
}

// HEADER SCROLL EFFECT
function initScrollHeader() {
    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}

// RENDER PRODUCTS GRID
function renderProducts(category = "all") {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;

    const filtered = category === "all" 
        ? PRODUCTS_DATA 
        : PRODUCTS_DATA.filter(item => item.category === category);

    grid.innerHTML = "";

    filtered.forEach((product, index) => {
        const isWishlisted = wishlist.includes(product.id);
        const card = document.createElement("div");
        card.className = "product-card reveal-on-scroll";
        card.style.animationDelay = `${index * 0.08}s`;

        // Format currency INR
        const formattedPrice = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(product.price);
        const formattedOriginal = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(product.originalPrice);

        card.innerHTML = `
            <div class="product-media">
                <span class="product-tag">${product.tag}</span>
                <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}" aria-label="Add to Wishlist">
                    <i class="${isWishlisted ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}"></i>
                </button>
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-overlay-actions">
                    <button class="quick-view-btn" data-id="${product.id}">
                        <i class="fa-regular fa-eye"></i> Quick View
                    </button>
                </div>
            </div>
            <div class="product-details">
                <div class="product-rating">
                    <div class="stars">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                    </div>
                    <span>(${product.reviewsCount})</span>
                </div>
                <span class="product-purity-label">${product.purity}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-pricing">
                    <span class="current-price">${formattedPrice}</span>
                    <span class="original-price">${formattedOriginal}</span>
                </div>
                <button class="add-to-cart-btn" data-id="${product.id}">
                    <i class="fa-solid fa-bag-shopping"></i> Add To Bag
                </button>
            </div>
        `;
        grid.appendChild(card);
    });

    // Reattach product events
    attachProductCardEvents();
}

// ATTACH CARD EVENTS (Add to cart, quick view, wishlist)
function attachProductCardEvents() {
    // Add to Cart Buttons
    document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const id = parseInt(e.currentTarget.getAttribute("data-id"));
            addToCart(id);
        });
    });

    // Quick View Buttons
    document.querySelectorAll(".quick-view-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const id = parseInt(e.currentTarget.getAttribute("data-id"));
            openQuickView(id);
        });
    });

    // Wishlist Buttons
    document.querySelectorAll(".wishlist-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const id = parseInt(e.currentTarget.getAttribute("data-id"));
            toggleWishlist(id, e.currentTarget);
        });
    });
}

// CATEGORY FILTER TABS
function initFilterTabs() {
    const tabs = document.querySelectorAll(".filter-tab");
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            const cat = tab.getAttribute("data-category");
            renderProducts(cat);
        });
    });
}

// CART ENGINE
function addToCart(productId, quantity = 1, customPurity = null) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = cart.findIndex(item => item.id === productId && (!customPurity || item.purity === customPurity));

    if (existingIndex > -1) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            purity: customPurity || product.purity,
            quantity: quantity
        });
    }

    saveCart();
    updateCartUI();
    openCartDrawer();
    showToast(`"${product.name}" added to your bag`, "success");
}

function updateCartQuantity(index, delta) {
    if (!cart[index]) return;
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
        showToast("Item removed from bag", "info");
    }
    saveCart();
    updateCartUI();
}

function removeFromCart(index) {
    if (!cart[index]) return;
    const removedName = cart[index].name;
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
    showToast(`Removed "${removedName}"`, "info");
}

function saveCart() {
    localStorage.setItem("luxe_cart", JSON.stringify(cart));
}

function updateCartUI() {
    const cartCountBadges = document.querySelectorAll(".cart-count-badge");
    const cartItemsContainer = document.getElementById("cartItemsList");
    const cartSubtotalEl = document.getElementById("cartSubtotal");
    const cartTotalEl = document.getElementById("cartTotal");
    const freeShippingProgress = document.getElementById("freeShippingProgress");
    const freeShippingText = document.getElementById("freeShippingText");
    const emptyCartNotice = document.getElementById("emptyCartNotice");
    const cartCheckoutArea = document.getElementById("cartCheckoutArea");

    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountBadges.forEach(b => {
        b.textContent = totalCount;
        if (totalCount > 0) {
            b.classList.add("visible");
        } else {
            b.classList.remove("visible");
        }
    });

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const formattedSubtotal = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(subtotal);

    if (cartSubtotalEl) cartSubtotalEl.textContent = formattedSubtotal;
    if (cartTotalEl) cartTotalEl.textContent = formattedSubtotal;

    // Free shipping calculation
    if (freeShippingProgress && freeShippingText) {
        if (subtotal >= FREE_SHIPPING_THRESHOLD) {
            freeShippingProgress.style.width = "100%";
            freeShippingText.innerHTML = `<span><i class="fa-solid fa-circle-check"></i> You've unlocked <strong>Complimentary Insured Shipping!</strong></span>`;
        } else {
            const diff = FREE_SHIPPING_THRESHOLD - subtotal;
            const percentage = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
            freeShippingProgress.style.width = `${percentage}%`;
            const formattedDiff = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(diff);
            freeShippingText.innerHTML = `Add <strong>${formattedDiff}</strong> more for <strong>Free Insured Express Delivery</strong>`;
        }
    }

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        if (emptyCartNotice) emptyCartNotice.style.display = "block";
        if (cartCheckoutArea) cartCheckoutArea.style.display = "none";
        cartItemsContainer.innerHTML = "";
    } else {
        if (emptyCartNotice) emptyCartNotice.style.display = "none";
        if (cartCheckoutArea) cartCheckoutArea.style.display = "block";

        cartItemsContainer.innerHTML = cart.map((item, idx) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-header">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <button class="cart-item-remove" onclick="removeFromCart(${idx})" aria-label="Remove item">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                    <p class="cart-item-meta">${item.purity}</p>
                    <div class="cart-item-footer">
                        <div class="cart-qty-control">
                            <button onclick="updateCartQuantity(${idx}, -1)" aria-label="Decrease quantity">
                                <i class="fa-solid fa-minus"></i>
                            </button>
                            <span>${item.quantity}</span>
                            <button onclick="updateCartQuantity(${idx}, 1)" aria-label="Increase quantity">
                                <i class="fa-solid fa-plus"></i>
                            </button>
                        </div>
                        <span class="cart-item-price">${new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(item.price * item.quantity)}</span>
                    </div>
                </div>
            </div>
        `).join("");
    }
}

// CART DRAWER TOGGLE
function initCartDrawer() {
    const cartTriggers = document.querySelectorAll(".open-cart-btn");
    const closeBtn = document.getElementById("closeCartBtn");
    const overlay = document.getElementById("cartOverlay");
    const drawer = document.getElementById("cartDrawer");
    const continueShoppingBtn = document.getElementById("continueShoppingBtn");

    cartTriggers.forEach(btn => {
        btn.addEventListener("click", openCartDrawer);
    });

    if (closeBtn) closeBtn.addEventListener("click", closeCartDrawer);
    if (overlay) overlay.addEventListener("click", closeCartDrawer);
    if (continueShoppingBtn) continueShoppingBtn.addEventListener("click", closeCartDrawer);

    // Checkout button
    const checkoutBtn = document.getElementById("checkoutBtn");
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            if (cart.length === 0) return;
            showToast("Redirecting to 256-Bit SSL Encrypted Checkout...", "success");
            setTimeout(() => {
                alert("Thank you for choosing LUXE! In production, this proceeds to the Razorpay/Stripe luxury gateway.");
            }, 1000);
        });
    }
}

function openCartDrawer() {
    const drawer = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");
    if (drawer && overlay) {
        drawer.classList.add("active");
        overlay.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closeCartDrawer() {
    const drawer = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");
    if (drawer && overlay) {
        drawer.classList.remove("active");
        overlay.classList.remove("active");
        document.body.style.overflow = "";
    }
}

// QUICK VIEW MODAL
let currentQuickViewProduct = null;

function initQuickViewModal() {
    const modal = document.getElementById("quickViewModal");
    const closeBtn = document.getElementById("closeQuickViewBtn");
    const backdrop = document.getElementById("quickViewBackdrop");

    if (closeBtn) closeBtn.addEventListener("click", closeQuickView);
    if (backdrop) backdrop.addEventListener("click", closeQuickView);

    // Modal Add To Bag
    const modalAddBtn = document.getElementById("modalAddToCartBtn");
    if (modalAddBtn) {
        modalAddBtn.addEventListener("click", () => {
            if (!currentQuickViewProduct) return;
            const selectedPurity = document.querySelector(".purity-option.active")?.dataset.purity || currentQuickViewProduct.purity;
            const qty = parseInt(document.getElementById("modalQuantityInput")?.value || "1");
            addToCart(currentQuickViewProduct.id, qty, selectedPurity);
            closeQuickView();
        });
    }

    // Modal Qty buttons
    const minusBtn = document.getElementById("modalQtyMinus");
    const plusBtn = document.getElementById("modalQtyPlus");
    const qtyInput = document.getElementById("modalQuantityInput");

    if (minusBtn && plusBtn && qtyInput) {
        minusBtn.addEventListener("click", () => {
            let val = parseInt(qtyInput.value) || 1;
            if (val > 1) qtyInput.value = val - 1;
        });
        plusBtn.addEventListener("click", () => {
            let val = parseInt(qtyInput.value) || 1;
            qtyInput.value = val + 1;
        });
    }
}

function openQuickView(productId) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product) return;

    currentQuickViewProduct = product;
    const modal = document.getElementById("quickViewModal");
    if (!modal) return;

    // Fill Details
    document.getElementById("modalProductImg").src = product.image;
    document.getElementById("modalProductTag").textContent = product.tag;
    document.getElementById("modalProductTitle").textContent = product.name;
    document.getElementById("modalProductDesc").textContent = product.description;
    document.getElementById("modalProductPrice").textContent = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(product.price);
    document.getElementById("modalOriginalPrice").textContent = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(product.originalPrice);
    document.getElementById("modalPurityBadge").textContent = product.purity;
    document.getElementById("modalWeight").textContent = product.weight;
    document.getElementById("modalQuantityInput").value = 1;

    // Metal Options selection
    const purityOptions = document.querySelectorAll(".purity-option");
    purityOptions.forEach(opt => {
        opt.classList.remove("active");
        opt.onclick = () => {
            purityOptions.forEach(o => o.classList.remove("active"));
            opt.classList.add("active");
        };
    });
    if (purityOptions.length > 0) purityOptions[0].classList.add("active");

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeQuickView() {
    const modal = document.getElementById("quickViewModal");
    if (modal) {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    }
}

// WISHLIST LOGIC
function initWishlist() {
    const wishlistTriggers = document.querySelectorAll(".open-wishlist-btn");
    wishlistTriggers.forEach(btn => {
        btn.addEventListener("click", () => {
            if (wishlist.length === 0) {
                showToast("Your royal wishlist is currently empty.", "info");
            } else {
                showToast(`You have ${wishlist.length} heirloom pieces saved in your Wishlist.`, "info");
            }
        });
    });
}

function toggleWishlist(productId, btnElement) {
    const index = wishlist.indexOf(productId);
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    const name = product ? product.name : "Item";

    if (index > -1) {
        wishlist.splice(index, 1);
        showToast(`Removed "${name}" from Wishlist`, "info");
        if (btnElement) {
            btnElement.classList.remove("active");
            btnElement.innerHTML = `<i class="fa-regular fa-heart"></i>`;
        }
    } else {
        wishlist.push(productId);
        showToast(`Saved "${name}" to Royal Wishlist`, "success");
        if (btnElement) {
            btnElement.classList.add("active");
            btnElement.innerHTML = `<i class="fa-solid fa-heart"></i>`;
        }
    }

    localStorage.setItem("luxe_wishlist", JSON.stringify(wishlist));
    updateWishlistUI();
}

function updateWishlistUI() {
    const wishlistBadges = document.querySelectorAll(".wishlist-count-badge");
    wishlistBadges.forEach(b => {
        b.textContent = wishlist.length;
        if (wishlist.length > 0) {
            b.classList.add("visible");
        } else {
            b.classList.remove("visible");
        }
    });
}

// STATS COUNTER ANIMATION
function initStatsCounter() {
    const statElements = document.querySelectorAll(".stat-number");
    if (statElements.length === 0) return;

    let hasAnimated = false;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                statElements.forEach(el => {
                    const target = parseInt(el.getAttribute("data-target"));
                    const suffix = el.getAttribute("data-suffix") || "";
                    let count = 0;
                    const speed = 1200 / target;

                    const timer = setInterval(() => {
                        count += Math.ceil(target / 45);
                        if (count >= target) {
                            el.textContent = target.toLocaleString() + suffix;
                            clearInterval(timer);
                        } else {
                            el.textContent = count.toLocaleString() + suffix;
                        }
                    }, 25);
                });
            }
        });
    }, { threshold: 0.3 });

    const statsSection = document.querySelector(".craftsmanship-stats");
    if (statsSection) observer.observe(statsSection);
}

// SCROLL REVEAL OBSERVER
function initScrollAnimations() {
    const reveals = document.querySelectorAll(".reveal-on-scroll");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    reveals.forEach(el => observer.observe(el));
}

// NEWSLETTER WITH PROMO CODE
function initNewsletter() {
    const form = document.getElementById("newsletterForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = form.querySelector("input[type='email']");
        if (emailInput && emailInput.value.trim()) {
            const email = emailInput.value.trim();
            emailInput.value = "";
            showToast("Welcome to LUXE Privilege! Code: ROYAL15 applied for 15% OFF.", "success");
            
            const successMsg = document.getElementById("newsletterSuccess");
            if (successMsg) {
                successMsg.style.display = "block";
                successMsg.innerHTML = `
                    <div class="coupon-box">
                        <p><i class="fa-solid fa-gift"></i> VIP Privilege Unlocked for <strong>${email}</strong>!</p>
                        <span>Use code: <strong>ROYAL15</strong> at checkout for 15% instant discount.</span>
                    </div>
                `;
            }
        }
    });
}

// BACK TO TOP
function initBackToTop() {
    const btn = document.getElementById("backToTopBtn");
    if (!btn) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 500) {
            btn.classList.add("visible");
        } else {
            btn.classList.remove("visible");
        }
    });

    btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// TOAST NOTIFICATIONS
function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `luxe-toast ${type}`;

    let iconHtml = '<i class="fa-solid fa-gem"></i>';
    if (type === "success") iconHtml = '<i class="fa-solid fa-circle-check"></i>';
    if (type === "info") iconHtml = '<i class="fa-solid fa-circle-info"></i>';

    toast.innerHTML = `
        <div class="toast-icon">${iconHtml}</div>
        <div class="toast-msg">${message}</div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("show");
    }, 10);

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 400);
    }, 3800);
}

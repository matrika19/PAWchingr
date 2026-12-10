(() => {
  "use strict";

  const STORE_KEY = "pawching_store_v1";
  const PETS = ["Dogs", "Cats", "Birds", "Fish", "Rabbits", "Hamsters", "Guinea Pigs", "Turtles", "Other small pets"];
  const PET_FILTERS = [...PETS, "Small Pets"];
  const SMALL_PETS = new Set(["Hamsters", "Guinea Pigs", "Turtles", "Other small pets"]);
  const CATEGORY_GROUPS = {
    Food: ["Dry food", "Wet food", "Treats", "Bird seed", "Bird pellets", "Fish food", "Hay", "Rabbit pellets", "Turtle food", "Small-pet food", "Small-pet treats"],
    Toys: ["Toys", "Chew toys", "Interactive toys", "Bird swings", "Bird toys", "Enrichment toys"],
    "Walking accessories": ["Smart collars", "Address tags", "Collars", "Leashes", "Harnesses"],
    "Pet supplies": ["Beds", "Bedsheets", "Clothes", "Feeding bowls", "Water bottles", "Water dispensers", "Water fountains", "Carriers", "Litter", "Litter boxes", "Scratching posts", "Cat trees", "Bird cages", "Perches", "Bird baths", "Aquarium tanks", "Aquarium filters", "Air pumps", "Aquarium lights", "Aquarium decorations", "Gravel and substrates", "Fish nets", "Water testing kits", "Rabbit cages", "Bedding", "Exercise wheels", "Hideouts", "Cages", "Water dispensers", "Aquatic turtle tanks", "Basking platforms", "Water filters", "Habitat accessories"],
    "Spa & coat care": ["Coat care", "Bath & trim", "Paw & nail care", "Face & ear care", "Hygiene", "Dental care", "First-aid supplies", "Ear care", "Water conditioners"],
    "Healthcare & grooming": ["Dental care", "First-aid supplies", "Ear care", "Water conditioners"]
  };
  const PET_ICONS = { Dogs: "🐕", Cats: "🐈", Birds: "🐦", Fish: "🐠", Rabbits: "🐇", Hamsters: "🐹", "Guinea Pigs": "🐹", Turtles: "🐢", "Other small pets": "🐾" };
  const photo = (id, w = 700) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=82`;
  const petFallbacks = new Map();
  (window.PAWMART_PRODUCT_CATALOG || []).forEach(product => {
    product.pets.forEach(pet => {
      if (!petFallbacks.has(pet)) petFallbacks.set(pet, product.fallbackImage);
    });
  });
  const seed = {
    settings: {
      deliveryFee: 0,
      contactEmail: "hello@pawmart.example",
      serviceablePins: "",
      shippingPolicy: "Shipping timelines and serviceability are confirmed at checkout. Add your approved shipping and returns details here before launch.",
      privacyPolicy: "Add your approved privacy policy here before launch.",
      termsPolicy: "Add your approved store terms here before launch."
    },
    products: [
      { id: "p1", name: "Everyday Walk Set", description: "A comfy, adjustable harness and leash for their everyday adventures.", details: "Made for everyday walks, with an adjustable fit and a sturdy, comfortable feel. Check the fit regularly and supervise pets while using walking accessories.", price: 1299, stock: 18, pets: ["Dogs"], category: "Walking accessories", subcategory: "Leashes", tags: ["Collars", "Leashes"], image: photo("photo-1551717743-49959800b1f6"), gallery: [photo("photo-1551717743-49959800b1f6"), photo("photo-1548199973-03cce0bbc87b")], options: ["Small / Sage", "Medium / Sage", "Large / Sage"] },
      { id: "p2", name: "Little Name Tag", description: "A lightweight, engraved-style tag to help their collar feel like theirs.", details: "A playful everyday tag with a smooth edge and a simple loop. Personalization is not available in this sample storefront; update this listing to match your actual product.", price: 399, stock: 32, pets: ["Dogs", "Cats"], category: "Walking accessories", subcategory: "Address tags", tags: ["Address tags"], image: photo("photo-1583337130417-3346a1be7dee"), gallery: [photo("photo-1583337130417-3346a1be7dee"), photo("photo-1548199973-03cce0bbc87b")], options: ["Blue", "Coral", "Lime"] },
      { id: "p3", name: "Feather & Seed Blend", description: "A sample dry-food blend for small companion birds.", details: "Sample listing only. Review ingredients, feeding guidance, pack size, and suitability with your supplier before publishing.", price: 549, stock: 14, pets: ["Birds"], category: "Food", subcategory: "Dry food", tags: [], image: photo("photo-1552728089-57bdde30beb3"), gallery: [photo("photo-1552728089-57bdde30beb3"), photo("photo-1444464666168-49d633b86797")], options: ["500 g", "1 kg"] },
      { id: "p4", name: "Wiggle Wand", description: "A feather-fun teaser toy for curious cats and their people.", details: "An interactive teaser for supervised play. Put away after playtime and check toys regularly for wear.", price: 449, stock: 21, pets: ["Cats"], category: "Toys", subcategory: "Toys", tags: [], image: photo("photo-1514888286974-6c03e2ca1dba"), gallery: [photo("photo-1514888286974-6c03e2ca1dba"), photo("photo-1573865526739-10659fec78a5")], options: ["One size"] },
      { id: "p5", name: "Cloud Nap Bed", description: "A soft, cozy spot for long naps and dramatic sighs.", details: "A plush sample pet bed with a removable-looking outer cover. Confirm actual dimensions, care instructions, and materials before publishing.", price: 2199, stock: 7, pets: ["Dogs", "Cats", "Small pets"], category: "Pet supplies", subcategory: "Beds", tags: [], image: photo("photo-1541599540903-216a46ca1dc0"), gallery: [photo("photo-1541599540903-216a46ca1dc0"), photo("photo-1581888227599-779811939961")], options: ["Small · 50 cm", "Medium · 70 cm", "Large · 90 cm"] },
      { id: "p6", name: "Gentle Coat Brush", description: "A simple grooming essential for a little one-on-one time.", details: "A sample coat-care accessory. Use gently and select grooming tools appropriate for your pet's coat and comfort.", price: 699, stock: 2, pets: ["Dogs", "Cats", "Small pets"], category: "Spa & coat care", subcategory: "Coat care", tags: [], image: photo("photo-1601758228041-f3b2795255f1"), gallery: [photo("photo-1601758228041-f3b2795255f1"), photo("photo-1548199973-03cce0bbc87b")], options: ["One size"] },
      { id: "p7", name: "Ocean Morsels", description: "A sample wet-food recipe for cats who like a little variety.", details: "Sample listing only. Confirm ingredients, nutritional adequacy, pack size, and feeding instructions with your supplier before publishing.", price: 189, stock: 24, pets: ["Cats"], category: "Food", subcategory: "Wet food", tags: [], image: photo("photo-1573865526739-10659fec78a5"), gallery: [photo("photo-1573865526739-10659fec78a5"), photo("photo-1514888286974-6c03e2ca1dba")], options: ["Tuna · 85 g", "Chicken · 85 g"] },
      { id: "p8", name: "Trail Smart Collar", description: "A bright, everyday collar with a spot for their ID tag.", details: "Sample smart-collar listing. Add actual device, connectivity, battery, privacy, and compatibility details before publishing.", price: 1799, stock: 0, pets: ["Dogs", "Cats"], category: "Walking accessories", subcategory: "Smart collars", tags: ["Smart collars", "Collars"], image: photo("photo-1548199973-03cce0bbc87b"), gallery: [photo("photo-1548199973-03cce0bbc87b"), photo("photo-1551717743-49959800b1f6")], options: ["Small / Blue", "Medium / Blue", "Large / Blue"] },
      ...(window.PAWMART_PRODUCT_CATALOG || [])
    ],
    promotions: [
      { id: "promo-tags", name: "10% off address tags", discountPercent: 10, productIds: ["p2"], startsAt: "2026-01-01", endsAt: "2027-12-31", active: true, announce: true },
      { id: "promo-birdfood", name: "20% off dry food for birds", discountPercent: 20, productIds: ["p3"], startsAt: "2026-01-01", endsAt: "2027-12-31", active: true, announce: true },
      { id: "promo-brush", name: "15% off coat care", discountPercent: 15, productIds: ["p6"], startsAt: "2026-01-01", endsAt: "2027-12-31", active: true, announce: true }
    ],
    cart: [],
    customers: [],
    currentCustomer: null,
    orders: [],
    newsletter: [],
    wishlist: [],
    comparison: [],
    recentlyViewed: [],
    petProfiles: [],
    reviews: [],
    contacts: [],
    appliedCoupon: null,
    deletedProductIds: []
  };
  seed.products = [...(window.PAWMART_PRODUCT_CATALOG || []), ...seed.products.filter(product => !product.id.startsWith("pm-"))];
  let state = loadState();
  let filters = { pet: "", category: "", brand: "", minPrice: "", maxPrice: "", inStock: false, sort: "featured", search: "", care: false, limit: 12 };
  let modalReturnFocus = null;
  let toastTimer;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY));
      if (saved && Array.isArray(saved.products) && saved.settings) {
        const savedProducts = saved.products.map(product => ({
          ...product,
          pets: (product.pets || []).map(pet => pet === "Small pets" ? "Other small pets" : pet === "Reptiles" ? "Turtles" : pet)
        }));
        const savedById = new Map(savedProducts.map(product => [product.id, product]));
        const deletedProductIds = Array.isArray(saved.deletedProductIds) ? saved.deletedProductIds : [];
        const deletedIds = new Set(deletedProductIds);
        const seededProducts = seed.products.filter(product => !deletedIds.has(product.id)).map(product => normalizeProduct({ ...product, ...savedById.get(product.id) }));
        const seedIds = new Set(seed.products.map(product => product.id));
        const extraProducts = savedProducts.filter(product => !seedIds.has(product.id) && !deletedIds.has(product.id)).map(normalizeProduct);
        return {
          ...structuredClone(seed),
          ...saved,
          settings: { ...seed.settings, ...saved.settings },
          products: [...seededProducts, ...extraProducts],
          wishlist: Array.isArray(saved.wishlist) ? saved.wishlist : [],
          comparison: Array.isArray(saved.comparison) ? saved.comparison : [],
          recentlyViewed: Array.isArray(saved.recentlyViewed) ? saved.recentlyViewed : [],
          petProfiles: Array.isArray(saved.petProfiles) ? saved.petProfiles : [],
          reviews: Array.isArray(saved.reviews) ? saved.reviews : [],
          contacts: Array.isArray(saved.contacts) ? saved.contacts : [],
          appliedCoupon: saved.appliedCoupon || null,
          deletedProductIds
        };
      }
    } catch (error) {
      console.warn("Could not read saved PawMart demo data.", error);
    }
    const initial = structuredClone(seed);
    initial.products = initial.products.map(normalizeProduct);
    return initial;
  }
  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Could not save PawMart demo data.", error);
      toast("Changes could not be saved in this browser.");
    }
  }
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const money = amount => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(amount) || 0);
  const todayISO = () => new Date().toISOString().slice(0, 10);
  const isPromotionActive = promo => promo.active && promo.startsAt <= todayISO() && promo.endsAt >= todayISO();
  const getPromotionsFor = product => state.promotions.filter(promo => isPromotionActive(promo) && promo.productIds.includes(product.id));
  const getDiscount = product => Math.max(Number(product.discountPercent) || 0, getPromotionsFor(product).reduce((max, promo) => Math.max(max, Number(promo.discountPercent) || 0), 0));
  const currentPrice = product => Math.round(Number(product.price) * (1 - getDiscount(product) / 100));
  const stockLabel = product => product.stock <= 0 ? "Out of stock" : product.stock <= 3 ? `Only ${product.stock} left` : "In stock";
  function normalizeProduct(product) {
    const pets = Array.isArray(product.pets) ? product.pets.map(pet => pet === "Small pets" ? "Other small pets" : pet === "Reptiles" ? "Turtles" : pet) : [];
    return {
      ...product,
      brand: product.brand || "PawMart Select",
      discountPercent: Number(product.discountPercent) || 0,
      rating: Number(product.rating) || 4.5,
      reviewCount: Number(product.reviewCount) || 0,
      popularity: Number(product.popularity) || 1,
      specifications: product.specifications && typeof product.specifications === "object" ? product.specifications : { Details: product.details || product.description || "Sample product" },
      fallbackImage: product.fallbackImage || pets.map(pet => petFallbacks.get(pet)).find(Boolean) || product.image,
      options: Array.isArray(product.options) && product.options.length ? product.options : ["Standard"],
      pets,
      tags: Array.isArray(product.tags) ? product.tags : []
    };
  }
  function toast(message) {
    const node = document.getElementById("toast");
    node.textContent = message;
    node.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove("show"), 2600);
  }
  function renderAnnouncements() {
    const promos = state.promotions.filter(promo => isPromotionActive(promo) && promo.announce);
    const messages = promos.map(promo => promo.name);
    if (!messages.length) messages.push("A little something for every kind of pet");
    const repeated = [...messages, ...messages].map(text => `<span><i>✳</i> ${escapeHTML(text)}</span>`).join("");
    document.getElementById("announcementTrack").innerHTML = repeated;
  }
  function productCard(product) {
    const discount = getDiscount(product);
    const price = currentPrice(product);
    const soldOut = Number(product.stock) <= 0;
    const saved = state.wishlist.includes(product.id);
    const compared = state.comparison.includes(product.id);
    return `<article class="product-card">
      <div class="product-image-wrap" data-product="${escapeHTML(product.id)}">
        <img class="product-image" loading="lazy" src="${escapeHTML(product.image)}" data-fallback="${escapeHTML(product.fallbackImage || product.image)}" alt="${escapeHTML(product.imageAlt || product.name)}">
        ${discount ? `<span class="product-badge">${discount}% off</span>` : ""}
        <span class="stock-badge ${soldOut ? "out" : ""}">${escapeHTML(stockLabel(product))}</span>
        <button class="save-product ${saved ? "selected" : ""}" data-wishlist="${escapeHTML(product.id)}" aria-label="${saved ? "Remove from" : "Add to"} wishlist: ${escapeHTML(product.name)}" aria-pressed="${saved}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.7c0 5.5-8.8 11-8.8 11s-8.8-5.5-8.8-11A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.8 2.3Z"/></svg></button>
        <button class="compare-product ${compared ? "selected" : ""}" data-compare="${escapeHTML(product.id)}" aria-label="${compared ? "Remove from" : "Add to"} comparison: ${escapeHTML(product.name)}" aria-pressed="${compared}">⇄</button>
        <button class="quick-add" data-add="${escapeHTML(product.id)}" aria-label="Add ${escapeHTML(product.name)} to cart" ${soldOut ? "disabled" : ""}><span>${soldOut ? "Sold out" : "Add to cart"}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>
      </div>
      <div class="product-info">
        <p class="product-category">${escapeHTML(product.subcategory || product.category)}</p>
        <button class="product-name product-open" data-product="${escapeHTML(product.id)}">${escapeHTML(product.name)}</button>
        <div class="product-meta"><span>${escapeHTML(product.brand || "PawMart Select")}</span><span aria-label="Sample rating: ${Number(product.rating).toFixed(1)} out of 5 stars">★ ${Number(product.rating).toFixed(1)} <small>(${Number(product.reviewCount) || 0} sample)</small></span></div>
        <p class="product-description">${escapeHTML(product.description)}</p>
        <div class="product-prices"><span>${money(price)}</span>${discount ? `<span class="price-old">${money(product.price)}</span><span class="savings">Save ${money(product.price - price)}</span>` : ""}</div>
      </div>
    </article>`;
  }
  function productsForPet(pet) {
    return state.products.filter(product => product.pets.includes(pet));
  }
  function renderCollection(id, products, limit = 4) {
    const container = document.getElementById(id);
    if (container) container.innerHTML = products.slice(0, limit).map(productCard).join("") || '<p class="empty-state">More good finds are on the way.</p>';
  }
  function renderPetProfiles() {
    const container = document.getElementById("petProfiles");
    const recommendationContainer = document.getElementById("petRecommendations");
    const recentContainer = document.getElementById("recentlyViewedProducts");
    if (!container || !recommendationContainer || !recentContainer) return;
    container.innerHTML = state.petProfiles.map(profile => {
      const sample = productsForPet(profile.type)[0];
      return `<article class="saved-profile">
      ${profile.image ? `<img src="${escapeHTML(profile.image)}" data-fallback="${escapeHTML(sample?.image || "")}" alt="">` : `<span class="profile-avatar">${PET_ICONS[profile.type] || "🐾"}</span>`}
      <div><strong>${escapeHTML(profile.name)}</strong><small>${escapeHTML(profile.type)}${profile.breed ? ` · ${escapeHTML(profile.breed)}` : ""}${profile.age ? ` · ${escapeHTML(profile.age)}` : ""}</small>${profile.preferences ? `<small>${escapeHTML(profile.preferences)}</small>` : ""}</div>
      <button class="text-button" data-remove-profile="${escapeHTML(profile.id)}" aria-label="Remove ${escapeHTML(profile.name)} profile">Remove</button>
    </article>`;
    }).join("") || '<p class="modal-note">No pet profiles yet. Add one to personalize this demo.</p>';
    const profile = state.petProfiles[state.petProfiles.length - 1];
    const preferenceTokens = profile ? profile.preferences.toLowerCase().split(/[,\s]+/).filter(token => token.length > 2) : [];
    const recommended = profile ? productsForPet(profile.type).sort((a, b) => {
      const score = product => preferenceTokens.filter(token => `${product.name} ${product.description} ${(product.tags || []).join(" ")}`.toLowerCase().includes(token)).length;
      return score(b) - score(a) || b.popularity - a.popularity;
    }) : state.products.slice().sort((a, b) => b.popularity - a.popularity);
    renderCollection("petRecommendations", recommended, 4);
    const recent = state.recentlyViewed.map(id => state.products.find(product => product.id === id)).filter(Boolean);
    renderCollection("recentlyViewedProducts", recent, 4);
  }
  function renderBrands() {
    const brands = [...new Set(state.products.map(product => product.brand || "PawMart Select"))].sort();
    const select = document.getElementById("brandFilter");
    if (select) {
      const current = filters.brand;
      select.innerHTML = `<option value="">All brands</option>${brands.map(brand => `<option value="${escapeHTML(brand)}">${escapeHTML(brand)}</option>`).join("")}`;
      select.value = brands.includes(current) ? current : "";
    }
    const brandList = document.getElementById("brandList");
    if (brandList) brandList.innerHTML = brands.map(brand => `<button class="brand-pill" data-brand-link="${escapeHTML(brand)}">${escapeHTML(brand)}</button>`).join("");
    const petType = document.getElementById("profilePetType");
    if (petType) petType.innerHTML = PETS.map(pet => `<option>${escapeHTML(pet)}</option>`).join("");
  }
  function renderReviewHighlights() {
    const container = document.getElementById("reviewHighlights");
    const highlights = state.reviews.slice(-3).reverse();
    if (container && highlights.length) {
      container.innerHTML = highlights.map(review => {
        const product = state.products.find(item => item.id === review.productId);
        const rating = Math.min(5, Math.max(0, Number(review.rating) || 0));
        return `<article class="review-card"><div class="review-stars" aria-label="${rating} out of 5 stars">${"★".repeat(rating)}${"☆".repeat(5 - rating)}</div><blockquote>${escapeHTML(review.text)}</blockquote><p class="review-author"><strong>${escapeHTML(review.name)}</strong>${product ? `<span> · ${escapeHTML(product.name)}</span>` : ""}</p></article>`;
      }).join("");
    }
  }
  const matchesPetFilter = (product, pet) => pet === "Small Pets" ? product.pets.some(type => SMALL_PETS.has(type)) : product.pets.includes(pet);
  function renderProducts() {
    const activeDeals = state.products.filter(product => getDiscount(product) > 0 && product.stock > 0).sort((a, b) => getDiscount(b) - getDiscount(a));
    renderCollection("dealProducts", activeDeals);
    renderCollection("trendingProducts", state.products.slice().sort((a, b) => b.popularity - a.popularity));
    renderCollection("bestSellerProducts", state.products.slice().sort((a, b) => b.reviewCount - a.reviewCount));
    renderCollection("newArrivals", state.products.slice().reverse());
    renderCollection("healthcareProducts", state.products.filter(product => product.category === "Healthcare & grooming" || product.category === "Spa & coat care").sort((a, b) => b.popularity - a.popularity));
    let products = state.products.filter(product => {
      if (filters.pet && !matchesPetFilter(product, filters.pet)) return false;
      if (filters.category && product.subcategory !== filters.category && product.category !== filters.category) return false;
      if (filters.brand && product.brand !== filters.brand) return false;
      if (filters.minPrice && currentPrice(product) < Number(filters.minPrice)) return false;
      if (filters.maxPrice && currentPrice(product) > Number(filters.maxPrice)) return false;
      if (filters.care && product.category !== "Healthcare & grooming" && product.category !== "Spa & coat care") return false;
      if (filters.inStock && product.stock <= 0) return false;
      if (filters.search && !`${product.name} ${product.description} ${product.brand} ${product.category} ${product.subcategory} ${product.pets.join(" ")} ${(product.tags || []).join(" ")}`.toLowerCase().includes(filters.search.toLowerCase())) return false;
      return true;
    });
    if (filters.sort === "price-low") products.sort((a, b) => currentPrice(a) - currentPrice(b));
    else if (filters.sort === "price-high") products.sort((a, b) => currentPrice(b) - currentPrice(a));
    else if (filters.sort === "popularity") products.sort((a, b) => b.popularity - a.popularity);
    else if (filters.sort === "rating") products.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    else if (filters.sort === "name") products.sort((a, b) => a.name.localeCompare(b.name));
    document.getElementById("catalogCount").textContent = `${products.length} ${products.length === 1 ? "product" : "products"}`;
    document.getElementById("catalogProducts").innerHTML = products.slice(0, filters.limit).map(productCard).join("");
    const loadMore = document.getElementById("loadMoreProducts");
    loadMore.hidden = products.length <= filters.limit;
    document.getElementById("emptyProducts").hidden = products.length > 0;
    renderFilterState();
    renderPetProfiles();
    document.getElementById("savedCount").textContent = state.wishlist.length + state.comparison.length;
  }
  function renderCategories() {
    const petCategories = [
      { name: "Dogs", pet: "Dogs", imagePet: "Dogs" },
      { name: "Cats", pet: "Cats", imagePet: "Cats" },
      { name: "Birds", pet: "Birds", imagePet: "Birds" },
      { name: "Fish", pet: "Fish", imagePet: "Fish" },
      { name: "Rabbits", pet: "Rabbits", imagePet: "Rabbits" },
      { name: "Small Pets", pet: "Small Pets", imagePet: "Hamsters" }
    ];
    document.getElementById("petGrid").innerHTML = petCategories.map((category, index) => {
      const sample = productsForPet(category.imagePet)[0];
      return `<a class="pet-card" href="#shop" data-pet-link="${escapeHTML(category.pet)}" aria-label="Explore ${escapeHTML(category.name)} products">${sample ? `<img class="pet-card-photo" loading="lazy" src="${escapeHTML(sample.image)}" data-fallback="${escapeHTML(sample.fallbackImage || sample.image)}" alt="">` : ""}<span class="pet-card-copy"><small class="pet-card-index">0${index + 1} / PAWMART</small><strong>${escapeHTML(category.name)}</strong><span class="pet-card-link">Explore <span aria-hidden="true">↗</span></span></span></a>`;
    }).join("");
    document.getElementById("petFilters").innerHTML = PET_FILTERS.map(pet => `<button class="filter-chip ${filters.pet === pet ? "selected" : ""}" data-filter-pet="${escapeHTML(pet)}">${escapeHTML(pet)}</button>`).join("");
    const categories = [...new Set([...Object.keys(CATEGORY_GROUPS), ...Object.values(CATEGORY_GROUPS).flat()])];
    document.getElementById("categoryFilters").innerHTML = categories.map(category => `<button class="filter-chip ${filters.category === category ? "selected" : ""}" data-filter-category="${escapeHTML(category)}">${escapeHTML(category)}</button>`).join("");
  }
  function renderFilterState() {
    document.querySelectorAll("[data-filter-pet]").forEach(button => button.classList.toggle("selected", button.dataset.filterPet === filters.pet));
    document.querySelectorAll("[data-filter-category]").forEach(button => button.classList.toggle("selected", button.dataset.filterCategory === filters.category));
    document.getElementById("inStockFilter").checked = filters.inStock;
    document.getElementById("sortProducts").value = filters.sort;
    document.getElementById("minPrice").value = filters.minPrice;
    document.getElementById("maxPrice").value = filters.maxPrice;
    document.getElementById("brandFilter").value = filters.brand;
    const active = [];
    if (filters.pet) active.push(["pet", filters.pet]);
    if (filters.category) active.push(["category", filters.category]);
    if (filters.brand) active.push(["brand", filters.brand]);
    if (filters.minPrice) active.push(["minPrice", `From ${money(filters.minPrice)}`]);
    if (filters.maxPrice) active.push(["maxPrice", `Up to ${money(filters.maxPrice)}`]);
    if (filters.search) active.push(["search", `Search: ${filters.search}`]);
    if (filters.care) active.push(["care", "Health & grooming"]);
    document.getElementById("activeFilters").innerHTML = active.map(([type, value]) => `<span class="active-filter">${escapeHTML(value)} <button aria-label="Remove ${escapeHTML(value)} filter" data-remove-filter="${type}">×</button></span>`).join("");
  }
  function renderAll() {
    renderAnnouncements();
    renderBrands();
    renderCategories();
    renderProducts();
    renderCart();
    renderReviewHighlights();
    document.getElementById("contactLink").href = `mailto:${encodeURIComponent(state.settings.contactEmail || "hello@pawmart.example")}`;
    document.getElementById("year").textContent = new Date().getFullYear();
  }
  function addToCart(productId, option, quantity = 1) {
    const product = state.products.find(item => item.id === productId);
    if (!product || product.stock <= 0) return toast("That item is currently unavailable.");
    const selectedOption = option || (product.options || ["Standard"]).at(0);
    const existing = state.cart.find(item => item.productId === productId && item.option === selectedOption);
    const requestedQuantity = Math.max(1, Math.floor(Number(quantity) || 1));
    const requested = existing ? existing.quantity + requestedQuantity : requestedQuantity;
    const sameProductQty = state.cart.filter(item => item.productId === productId).reduce((total, item) => total + item.quantity, 0);
    if (sameProductQty + requestedQuantity > product.stock) return toast("There aren't enough in stock for that quantity.");
    if (existing) existing.quantity = requested;
    else state.cart.push({ productId, option: selectedOption, quantity: requestedQuantity });
    saveState();
    renderCart();
    toast(`${product.name} added to your bag.`);
  }
  function cartLines() {
    return state.cart.map(item => {
      const product = state.products.find(product => product.id === item.productId);
      if (!product) return null;
      return { ...item, product, unitPrice: currentPrice(product), linePrice: currentPrice(product) * item.quantity };
    }).filter(Boolean);
  }
  function totals() {
    const subtotal = cartLines().reduce((sum, line) => sum + line.linePrice, 0);
    const listTotal = cartLines().reduce((sum, line) => sum + Number(line.product.price) * line.quantity, 0);
    const delivery = Number(state.settings.deliveryFee) || 0;
    const couponDiscount = state.appliedCoupon ? Math.round(subtotal * Number(state.appliedCoupon.discountPercent) / 100) : 0;
    return { subtotal, listTotal, discount: listTotal - subtotal + couponDiscount, couponDiscount, delivery, total: Math.max(0, subtotal - couponDiscount + delivery) };
  }
  function renderCart() {
    const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cartCount").textContent = count;
    document.getElementById("drawerCount").textContent = count ? `(${count})` : "";
    const lines = cartLines();
    const items = document.getElementById("cartItems");
    const footer = document.getElementById("cartFooter");
    if (!lines.length) {
      items.innerHTML = '<div class="cart-empty">Your bag is waiting for its first good find. 🐾</div>';
      footer.innerHTML = '<a class="button button-lime" href="#shop" data-close-cart>Browse the shop <span>↗</span></a>';
      return;
    }
    items.innerHTML = lines.map(line => `<div class="cart-line">
      <img src="${escapeHTML(line.product.image)}" data-fallback="${escapeHTML(line.product.fallbackImage || line.product.image)}" alt="${escapeHTML(line.product.name)}">
      <div><h3>${escapeHTML(line.product.name)}</h3><p>${escapeHTML(line.option)}</p><div class="quantity-control"><button data-quantity="${escapeHTML(line.productId)}" data-option="${escapeHTML(line.option)}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${line.quantity}</span><button data-quantity="${escapeHTML(line.productId)}" data-option="${escapeHTML(line.option)}" data-delta="1" aria-label="Increase quantity">+</button></div></div>
      <span class="cart-line-price">${money(line.linePrice)}</span>
    </div>`).join("");
    const amount = totals();
    footer.innerHTML = `<form class="coupon-form" id="couponForm"><label for="couponCode">Coupon code</label><div><input id="couponCode" name="code" value="${escapeHTML(state.appliedCoupon?.code || "")}" placeholder="Try PAWMART10"><button type="submit">${state.appliedCoupon ? "Remove" : "Apply"}</button></div><small>Demo codes: PAWMART10 · WELCOME5</small></form><div class="cart-total-line"><span>Items</span><span>${money(amount.listTotal)}</span></div>${amount.discount ? `<div class="cart-total-line"><span>Discounts</span><span>−${money(amount.discount)}</span></div>` : ""}<div class="cart-total-line"><span>Delivery</span><span>${money(amount.delivery)} <small>(demo rate)</small></span></div><div class="cart-total-line total"><span>Estimated total</span><span>${money(amount.total)}</span></div><button class="button button-lime" id="checkoutButton">Continue to checkout <span>→</span></button><p class="modal-note">Payment and delivery are demo-configured. Final details appear before order placement.</p>`;
  }
  function changeQuantity(productId, option, delta) {
    const item = state.cart.find(line => line.productId === productId && line.option === option);
    const product = state.products.find(line => line.id === productId);
    if (!item || !product) return;
    if (delta > 0 && state.cart.filter(line => line.productId === productId).reduce((sum, line) => sum + line.quantity, 0) >= product.stock) return toast("Stock limit reached.");
    item.quantity += delta;
    if (item.quantity <= 0) state.cart = state.cart.filter(line => line !== item);
    saveState();
    renderCart();
    renderProducts();
  }
  function openCart() {
    document.getElementById("cartDrawer").classList.add("open");
    document.getElementById("drawerScrim").classList.add("open");
    document.getElementById("cartDrawer").setAttribute("aria-hidden", "false");
    document.getElementById("closeCart").focus();
  }
  function closeCart() {
    document.getElementById("cartDrawer").classList.remove("open");
    document.getElementById("drawerScrim").classList.remove("open");
    document.getElementById("cartDrawer").setAttribute("aria-hidden", "true");
  }
  function openModal(html, focusSelector) {
    modalReturnFocus = document.activeElement;
    document.getElementById("modalContent").innerHTML = html;
    const backdrop = document.getElementById("modalBackdrop");
    backdrop.hidden = false;
    document.body.classList.add("modal-open");
    const target = focusSelector ? document.querySelector(focusSelector) : document.getElementById("modalClose");
    target?.focus();
  }
  function closeModal() {
    document.getElementById("modalBackdrop").hidden = true;
    document.getElementById("modalContent").innerHTML = "";
    document.body.classList.remove("modal-open");
    modalReturnFocus?.focus?.();
  }
  function openProduct(productId) {
    const product = state.products.find(item => item.id === productId);
    if (!product) return;
    state.recentlyViewed = [productId, ...state.recentlyViewed.filter(id => id !== productId)].slice(0, 8);
    saveState();
    renderPetProfiles();
    const discount = getDiscount(product);
    const options = product.options?.length ? product.options : ["Standard"];
    const images = product.gallery?.length ? product.gallery : [product.image];
    const userReviews = state.reviews.filter(review => review.productId === productId);
    const rating = userReviews.length ? userReviews.reduce((sum, review) => sum + review.rating, 0) / userReviews.length : product.rating;
    const related = state.products.filter(item => item.id !== productId && item.pets.some(pet => product.pets.includes(pet)) && item.category === product.category).slice(0, 3);
    const specifications = Object.entries(product.specifications || {});
    openModal(`<div class="product-modal-layout">
      <div><img class="product-modal-photo" src="${escapeHTML(images[0])}" data-fallback="${escapeHTML(product.fallbackImage || product.image)}" alt="${escapeHTML(product.imageAlt || product.name)}"><div class="modal-actions">${images.slice(0, 3).map((src, index) => `<button class="tab-button ${index === 0 ? "active" : ""}" data-gallery="${escapeHTML(src)}" aria-label="View product image ${index + 1}">Photo ${index + 1}</button>`).join("")}</div></div>
      <div class="product-modal-info"><p class="product-category">${escapeHTML(product.brand)} · ${escapeHTML(product.subcategory || product.category)}</p><h2 class="product-name" id="modalTitle">${escapeHTML(product.name)}</h2><p class="rating-detail">★ ${rating.toFixed(1)} / 5 · ${Number(product.reviewCount)} sample ratings${userReviews.length ? ` · ${userReviews.length} customer review${userReviews.length === 1 ? "" : "s"}` : ""}</p><p class="product-description">${escapeHTML(product.details || product.description)}</p><div class="product-prices"><span>${money(currentPrice(product))}</span>${discount ? `<span class="price-old">${money(product.price)}</span><span class="savings">${discount}% off</span>` : ""}</div><p class="modal-note">${escapeHTML(stockLabel(product))} · ${escapeHTML(product.pets.join(", "))} · Demo catalog listing</p>
      <label class="product-option">Choose an option<select id="productOption">${options.map(option => `<option>${escapeHTML(option)}</option>`).join("")}</select></label>
      <label class="product-option">Quantity<select id="productQuantity">${Array.from({ length: Math.min(10, Math.max(1, product.stock)) }, (_, index) => `<option value="${index + 1}">${index + 1}</option>`).join("")}</select></label>
      <div class="specification-list"><h3>Specifications</h3>${specifications.map(([key, value]) => `<div><span>${escapeHTML(key)}</span><strong>${escapeHTML(value)}</strong></div>`).join("")}</div>
      <p class="modal-note">Demo product information: verify ingredients, materials, dimensions, and suitability with the supplier before purchase.</p>
      <button class="button button-lime" data-modal-add="${escapeHTML(product.id)}" ${product.stock <= 0 ? "disabled" : ""}>${product.stock <= 0 ? "Out of stock" : "Add to bag"} <span>+</span></button></div>
    </div>
    ${related.length ? `<section class="related-products"><h3>Related recommendations</h3><div class="related-list">${related.map(item => `<button class="related-product" data-product="${escapeHTML(item.id)}"><img src="${escapeHTML(item.image)}" data-fallback="${escapeHTML(item.fallbackImage || item.image)}" alt=""><span>${escapeHTML(item.name)}<small>${money(currentPrice(item))}</small></span></button>`).join("")}</div></section>` : ""}
    <section class="review-section"><h3>Reviews</h3>${userReviews.length ? userReviews.slice(-4).reverse().map(review => `<article class="customer-review"><strong>${escapeHTML(review.name)} · ★ ${review.rating}</strong><p>${escapeHTML(review.text)}</p></article>`).join("") : '<p class="modal-note">No customer-submitted reviews yet. Product ratings above are demo catalog values.</p>'}
      <form class="review-form" id="reviewForm" data-product="${escapeHTML(product.id)}"><label>Your name<input name="name" required maxlength="50"></label><label>Rating<select name="rating"><option value="5">5 stars</option><option value="4">4 stars</option><option value="3">3 stars</option><option value="2">2 stars</option><option value="1">1 star</option></select></label><label>Your review<textarea name="text" required maxlength="600"></textarea></label><button class="button button-outline" type="submit">Submit review</button></form></section>`);
  }
  function openSavedItems() {
    const wishlist = state.wishlist.map(id => state.products.find(product => product.id === id)).filter(Boolean);
    const compared = state.comparison.map(id => state.products.find(product => product.id === id)).filter(Boolean);
    const specKeys = [...new Set(compared.flatMap(product => Object.keys(product.specifications || {})))];
    openModal(`<h2 id="modalTitle">Saved for later.</h2><p class="modal-lead">Your wishlist and product comparison are saved in this browser.</p>
      <section><h3>Wishlist (${wishlist.length})</h3>${wishlist.length ? `<div class="saved-list">${wishlist.map(product => `<div class="saved-row"><img src="${escapeHTML(product.image)}" data-fallback="${escapeHTML(product.fallbackImage || product.image)}" alt=""><button class="product-open" data-product="${escapeHTML(product.id)}">${escapeHTML(product.name)}</button><strong>${money(currentPrice(product))}</strong><button class="text-button" data-wishlist="${escapeHTML(product.id)}">Remove</button></div>`).join("")}</div>` : '<p class="modal-note">No saved products yet.</p>'}</section>
      <section class="comparison-section"><h3>Compare (${compared.length}/3)</h3>${compared.length ? `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Detail</th>${compared.map(product => `<th>${escapeHTML(product.name)}</th>`).join("")}</tr></thead><tbody>${[["Brand", product => product.brand], ["Price", product => money(currentPrice(product))], ["Rating", product => `${product.rating} / 5`], ["Pet type", product => product.pets.join(", ")], ...specKeys.map(key => [key, product => product.specifications?.[key] || "—"])].map(([label, value]) => `<tr><th>${escapeHTML(label)}</th>${compared.map(product => `<td>${escapeHTML(value(product))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : '<p class="modal-note">Choose up to three products with the ⇄ button to compare them.</p>'}</section>`);
  }
  function openAccount() {
    if (state.currentCustomer) return renderAccount();
    openAuth("register");
  }
  function openAuth(mode) {
    const register = mode === "register";
    openModal(`<h2 id="modalTitle">${register ? "Make it official." : "Welcome back."}</h2><p class="modal-lead">${register ? "Create a local demo profile to save your details and view sample order history." : "Sign in to your local demo account."}</p>
      <div class="auth-tabs"><button class="tab-button ${register ? "active" : ""}" data-auth-mode="register">Create account</button><button class="tab-button ${!register ? "active" : ""}" data-auth-mode="login">Sign in</button></div>
      <form class="modal-form" id="authForm" data-mode="${register ? "register" : "login"}">${register ? `<label>Your name<input name="name" autocomplete="name" required></label>` : ""}<label>Email address<input name="email" type="email" autocomplete="email" required></label><button class="button button-lime" type="submit">${register ? "Create demo account" : "Sign in"} <span>→</span></button></form>
      <p class="modal-note">Demo account only: this storefront stores profile and order data in this browser. It does not provide production authentication or secure password handling.</p>`, "#modalContent input");
  }
  function renderAccount() {
    const customer = state.currentCustomer;
    if (!customer) return openAuth("login");
    const orders = state.orders.filter(order => order.customerEmail === customer.email);
    openModal(`<h2 id="modalTitle">Hello, ${escapeHTML(customer.name || "friend")}.</h2><p class="modal-lead">Your demo account and saved order details.</p>
      <form class="modal-form" id="profileForm"><div class="form-row"><label>Name<input name="name" value="${escapeHTML(customer.name)}" required></label><label>Email<input name="email" type="email" value="${escapeHTML(customer.email)}" required></label></div><label>Phone<input name="phone" type="tel" value="${escapeHTML(customer.phone || "")}" placeholder="Add a contact number"></label><label>Delivery address<input name="address" value="${escapeHTML(customer.address || "")}" placeholder="House / street / area"></label><div class="form-row"><label>City<input name="city" value="${escapeHTML(customer.city || "")}" placeholder="City"></label><label>State<input name="state" value="${escapeHTML(customer.state || "")}" placeholder="State"></label></div><label>PIN code<input name="pin" inputmode="numeric" maxlength="6" value="${escapeHTML(customer.pin || "")}" placeholder="6-digit PIN"></label><button class="button button-lime" type="submit">Save profile <span>✓</span></button></form>
      <div class="account-orders"><h3>Order history</h3>${orders.length ? orders.map(order => `<div class="account-order"><strong>${escapeHTML(order.reference)} · ${money(order.total)}</strong><span>${escapeHTML(order.fulfillmentStatus)} · ${escapeHTML(order.createdAt)}</span></div>`).join("") : '<p class="modal-note">Your placed demo orders will appear here.</p>'}</div>
      <div class="modal-actions"><button class="tab-button" id="accountLogout">Sign out</button></div>`);
  }
  function checkout() {
    if (!state.cart.length) return toast("Your bag is empty.");
    closeCart();
    if (!state.currentCustomer) return openAuth("register");
    renderCheckout();
  }
  function renderCheckout(error = "") {
    const amount = totals();
    const customer = state.currentCustomer;
    openModal(`<h2 id="modalTitle">A good thing is on its way.</h2><p class="modal-lead">Confirm your delivery details and review every rupee before placing this demo order.</p>
      ${error ? `<div class="admin-alert">${escapeHTML(error)}</div>` : ""}
      <form id="checkoutForm" class="modal-form">
        <div class="form-row"><label>Name<input name="name" value="${escapeHTML(customer.name || "")}" required></label><label>Email<input name="email" type="email" value="${escapeHTML(customer.email || "")}" required></label></div>
        <label>Phone<input name="phone" type="tel" value="${escapeHTML(customer.phone || "")}" required></label>
        <label>Delivery address<input name="address" value="${escapeHTML(customer.address || "")}" required></label>
        <div class="form-row"><label>City<input name="city" value="${escapeHTML(customer.city || "")}" required></label><label>State<input name="state" value="${escapeHTML(customer.state || "")}" required></label></div>
        <label>PIN code<input name="pin" inputmode="numeric" maxlength="6" value="${escapeHTML(customer.pin || "")}" required></label>
        <div class="checkout-summary"><div class="cart-total-line"><span>Items</span><span>${money(amount.listTotal)}</span></div><div class="cart-total-line"><span>Discounts${state.appliedCoupon ? ` · ${escapeHTML(state.appliedCoupon.code)}` : ""}</span><span>−${money(amount.discount)}</span></div><div class="cart-total-line"><span>Delivery (demo rate)</span><span>${money(amount.delivery)}</span></div><div class="cart-total-line total"><span>Final amount</span><span>${money(amount.total)}</span></div></div>
        <div><p class="filter-title">Payment method</p><div class="payment-options">${["UPI", "Cards", "Net banking", "Digital wallet", "Cash on delivery"].map((method, index) => `<label class="payment-option"><input type="radio" name="payment" value="${method}" ${index === 0 ? "checked" : ""}><span>${method}</span></label>`).join("")}</div></div>
        <p class="modal-note">Payment options are displayed for demo purposes only—no payment provider is connected and no payment will be collected. PIN validation is a format check; real serviceability and delivery estimates require a shipping integration.</p>
        <button class="button button-lime" type="submit">Place demo order · ${money(amount.total)} <span>→</span></button>
      </form>`);
  }
  function placeOrder(form) {
    const data = Object.fromEntries(new FormData(form).entries());
    const pin = String(data.pin || "");
    if (!/^\d{6}$/.test(pin)) return renderCheckout("Enter a valid 6-digit PIN code.");
    const allowed = String(state.settings.serviceablePins || "").split(/[\s,]+/).filter(Boolean);
    if (allowed.length && !allowed.includes(pin)) return renderCheckout("This PIN code is not in the store's configured service area.");
    for (const line of cartLines()) {
      if (!line.product || line.product.stock < line.quantity) return renderCheckout(`${line.product?.name || "An item"} no longer has enough stock. Please update your bag.`);
    }
    const amount = totals();
    const reference = `PAW-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const order = {
      reference, customerEmail: String(data.email).toLowerCase(), customerName: data.name,
      items: cartLines().map(line => ({ productId: line.productId, name: line.product.name, option: line.option, quantity: line.quantity, unitPrice: line.unitPrice })),
      subtotal: amount.listTotal, discount: amount.discount, couponCode: state.appliedCoupon?.code || "", delivery: amount.delivery, total: amount.total,
      paymentMethod: data.payment, paymentStatus: data.payment === "Cash on delivery" ? "COD selected (demo)" : "Unpaid (demo)",
      fulfillmentStatus: "Order received", address: `${data.address}, ${data.city}, ${data.state} ${pin}`, createdAt: new Date().toLocaleDateString("en-IN")
    };
    order.items.forEach(item => {
      const product = state.products.find(product => product.id === item.productId);
      product.stock -= item.quantity;
    });
    const customer = state.currentCustomer;
    Object.assign(customer, { name: data.name, email: String(data.email).toLowerCase(), phone: data.phone, address: data.address, city: data.city, state: data.state, pin });
    state.customers = state.customers.filter(item => item.email !== customer.email);
    state.customers.push(customer);
    state.orders.unshift(order);
    state.cart = [];
    state.appliedCoupon = null;
    saveState();
    renderAll();
    openModal(`<div class="order-confirmation"><p class="eyebrow">ORDER RECEIVED · DEMO ONLY</p><h2 id="modalTitle">That's a good choice.</h2><p class="modal-lead">Your reference is <strong>${escapeHTML(reference)}</strong>. No payment was taken and this demo does not dispatch real orders.</p><div class="checkout-summary"><div class="cart-total-line"><span>Order total</span><strong>${money(order.total)}</strong></div><div class="cart-total-line"><span>Payment</span><span>${escapeHTML(order.paymentStatus)}</span></div><div class="cart-total-line"><span>Status</span><span>${escapeHTML(order.fulfillmentStatus)}</span></div></div><button class="button button-lime" id="confirmationDone">Back to the good stuff <span>↗</span></button></div>`);
  }
  function policyModal(policy) {
    const policies = {
      shipping: ["Shipping & returns", state.settings.shippingPolicy],
      privacy: ["Privacy", state.settings.privacyPolicy],
      terms: ["Terms", state.settings.termsPolicy],
      contact: ["Get in touch", `For store enquiries, contact ${state.settings.contactEmail || "the store team"}. Update this placeholder email in Store Admin before launch.`]
    };
    const [title, body] = policies[policy] || policies.contact;
    openModal(`<p class="eyebrow">PAWMART STORE INFORMATION</p><h2 id="modalTitle">${escapeHTML(title)}</h2><p class="modal-lead">${escapeHTML(body)}</p><p class="modal-note">This content is editable in Store Admin. Replace sample information with your approved store policies and contact details.</p>`);
  }

  function adminOpen() {
    renderAdmin("products");
  }
  function renderAdmin(tab = "products", message = "") {
    const tabs = ["products", "promotions", "orders", "settings"];
    openModal(`<p class="eyebrow">PAWMART STORE TOOLS</p><h2 id="modalTitle">Store admin</h2><div class="admin-alert"><strong>Local demo controls—not a secure admin system.</strong> Data is stored in this browser only. Production staff access, payment processing, customer data, and inventory need a trusted server and authenticated integrations.</div>
      <div class="admin-tabs">${tabs.map(name => `<button class="tab-button ${tab === name ? "active" : ""}" data-admin-tab="${name}">${name[0].toUpperCase()}${name.slice(1)}</button>`).join("")}</div><div id="adminPane">${adminPane(tab, message)}</div>`);
  }
  function adminPane(tab, message) {
    if (tab === "products") return adminProducts(message);
    if (tab === "promotions") return adminPromotions(message);
    if (tab === "orders") return adminOrders(message);
    return adminSettings(message);
  }
  function adminProducts(message = "") {
    const low = state.products.filter(product => product.stock <= 3);
    return `${message ? `<div class="admin-alert">${escapeHTML(message)}</div>` : ""}<div class="admin-title-row"><h3>Catalog & inventory</h3><button class="button button-lime" id="newProduct">Add product +</button></div>${low.length ? `<div class="admin-alert">Low/out of stock: ${low.map(product => `${escapeHTML(product.name)} (${product.stock})`).join(", ")}</div>` : ""}
      <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Product</th><th>Categories</th><th>Price</th><th>Stock</th><th>Edit</th></tr></thead><tbody>${state.products.map(product => `<tr><td>${escapeHTML(product.name)}</td><td>${escapeHTML(product.category)}<br>${escapeHTML(product.subcategory)}</td><td>${money(product.price)}</td><td><span class="${product.stock <= 3 ? "savings" : ""}">${product.stock}</span></td><td><button data-edit-product="${escapeHTML(product.id)}">Edit</button></td></tr>`).join("")}</tbody></table></div>`;
  }
  function adminPromotions(message = "") {
    const now = todayISO();
    return `${message ? `<div class="admin-alert">${escapeHTML(message)}</div>` : ""}<div class="admin-title-row"><h3>Discounts & announcements</h3><button class="button button-lime" id="newPromotion">Add promotion +</button></div><div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Promotion</th><th>Discount</th><th>Dates</th><th>Products</th><th>Status</th><th>Action</th></tr></thead><tbody>${state.promotions.map(promo => {
      const status = !promo.active ? "Ended" : promo.startsAt > now ? "Scheduled" : promo.endsAt < now ? "Expired" : "Active";
      return `<tr><td>${escapeHTML(promo.name)}</td><td>${Number(promo.discountPercent)}%</td><td>${escapeHTML(promo.startsAt)}<br>to ${escapeHTML(promo.endsAt)}</td><td>${promo.productIds.length}</td><td>${status}${promo.announce ? " · banner" : ""}</td><td><button data-promotion-toggle="${escapeHTML(promo.id)}">${promo.active ? "End" : "Activate"}</button></td></tr>`;
    }).join("")}</tbody></table></div><p class="modal-note">Only active, in-date promotions appear in deals and the scrolling announcement bar. Discounted items also remain in their normal categories.</p>`;
  }
  function adminOrders(message = "") {
    return `${message ? `<div class="admin-alert">${escapeHTML(message)}</div>` : ""}<div class="admin-title-row"><h3>Orders & fulfillment</h3><span>${state.orders.length} orders</span></div>${state.orders.length ? `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Reference / customer</th><th>Total</th><th>Payment</th><th>Fulfillment</th></tr></thead><tbody>${state.orders.map(order => `<tr><td><strong>${escapeHTML(order.reference)}</strong><br>${escapeHTML(order.customerName)}<br>${escapeHTML(order.customerEmail)}</td><td>${money(order.total)}</td><td><select class="inline-control" data-order-payment="${escapeHTML(order.reference)}">${["Unpaid (demo)", "COD selected (demo)", "Paid", "Refunded"].map(status => `<option ${status === order.paymentStatus ? "selected" : ""}>${status}</option>`).join("")}</select></td><td><select class="inline-control" data-order-fulfillment="${escapeHTML(order.reference)}">${["Order received", "Processing", "Packed", "Shipped", "Delivered", "Cancelled"].map(status => `<option ${status === order.fulfillmentStatus ? "selected" : ""}>${status}</option>`).join("")}</select></td></tr>`).join("")}</tbody></table></div>` : '<p class="modal-note">No orders yet. Demo orders placed during checkout appear here.</p>'}<p class="modal-note">Demo status updates only. No payment or carrier is connected.</p>`;
  }
  function adminSettings(message = "") {
    const s = state.settings;
    return `${message ? `<div class="admin-alert">${escapeHTML(message)}</div>` : ""}<div class="admin-title-row"><h3>Store information & policies</h3></div><form class="modal-form" id="settingsForm"><div class="form-row"><label>Delivery charge (INR)<input name="deliveryFee" type="number" min="0" step="1" value="${Number(s.deliveryFee) || 0}" required></label><label>Contact email<input name="contactEmail" type="email" value="${escapeHTML(s.contactEmail)}" required></label></div><label>Serviceable PIN codes (comma/space separated; leave blank to allow six-digit demo PINs)<input name="serviceablePins" value="${escapeHTML(s.serviceablePins)}" placeholder="560001, 110001"></label><label>Shipping & returns policy<textarea name="shippingPolicy">${escapeHTML(s.shippingPolicy)}</textarea></label><label>Privacy policy<textarea name="privacyPolicy">${escapeHTML(s.privacyPolicy)}</textarea></label><label>Terms<textarea name="termsPolicy">${escapeHTML(s.termsPolicy)}</textarea></label><button class="button button-lime" type="submit">Save store settings <span>✓</span></button></form><p class="modal-note">Contact and policies are sample/editable content. The demo checkout does not validate PIN serviceability against a carrier.</p>`;
  }
  function productEditor(product = null) {
    const editing = Boolean(product);
    const p = product || { name: "", description: "", details: "", price: "", stock: 0, image: "", brand: "PawMart Select", discountPercent: 0, rating: 4.5, reviewCount: 0, specifications: {}, category: "Food", subcategory: "Dry food", pets: ["Dogs"], tags: [], options: ["Standard"], gallery: [] };
    const subcategories = Object.values(CATEGORY_GROUPS).flat();
    openModal(`<h2 id="modalTitle">${editing ? "Edit product" : "Add a product"}</h2><p class="modal-lead">Sample catalog changes are saved in this browser only.</p><form class="modal-form" id="productForm" data-id="${escapeHTML(p.id || "")}">
      <label>Product name<input name="name" value="${escapeHTML(p.name)}" required></label>
      <label>Short description<input name="description" value="${escapeHTML(p.description)}" required></label>
      <label>Full description<textarea name="details">${escapeHTML(p.details || "")}</textarea></label>
      <div class="form-row"><label>Price (INR)<input name="price" type="number" min="0" step="1" value="${escapeHTML(p.price)}" required></label><label>Stock quantity<input name="stock" type="number" min="0" step="1" value="${escapeHTML(p.stock)}" required></label></div>
      <div class="form-row"><label>Brand<input name="brand" value="${escapeHTML(p.brand || "PawMart Select")}" required></label><label>Discount (%)<input name="discountPercent" type="number" min="0" max="90" value="${Number(p.discountPercent) || 0}" required></label></div>
      <div class="form-row"><label>Rating (0–5)<input name="rating" type="number" min="0" max="5" step="0.1" value="${Number(p.rating) || 4.5}" required></label><label>Review count<input name="reviewCount" type="number" min="0" step="1" value="${Number(p.reviewCount) || 0}" required></label></div>
      <label>Category<select name="category">${Object.keys(CATEGORY_GROUPS).map(category => `<option ${p.category === category ? "selected" : ""}>${escapeHTML(category)}</option>`).join("")}</select></label>
      <label>Subcategory<select name="subcategory">${subcategories.map(category => `<option ${p.subcategory === category ? "selected" : ""}>${escapeHTML(category)}</option>`).join("")}</select></label>
      <label>Pet types (comma-separated)<input name="pets" value="${escapeHTML(p.pets.join(", "))}" placeholder="Dogs, Cats" required></label>
      <label>Tags / filter chips (comma-separated)<input name="tags" value="${escapeHTML((p.tags || []).join(", "))}" placeholder="Smart collars, Leashes"></label>
      <label>Options / variants (comma-separated)<input name="options" value="${escapeHTML((p.options || []).join(", "))}" placeholder="Small, Medium, Large"></label>
      <label>Specifications (one key: value per line)<textarea name="specifications">${escapeHTML(Object.entries(p.specifications || {}).map(([key, value]) => `${key}: ${value}`).join("\n"))}</textarea></label>
      <label>Image URL<input name="image" type="url" value="${escapeHTML(p.image)}" required></label>
      <label>Additional image URLs (comma-separated)<input name="gallery" value="${escapeHTML((p.gallery || []).join(", "))}"></label>
      <button class="button button-lime" type="submit">${editing ? "Save product" : "Create product"} <span>✓</span></button>${editing ? '<button class="tab-button" type="button" id="deleteProduct">Remove product</button>' : ""}
    </form>`);
  }
  function promotionEditor() {
    openModal(`<h2 id="modalTitle">Add a promotion</h2><p class="modal-lead">Choose eligible products and dates. Only live promotions affect prices and the banner.</p><form class="modal-form" id="promotionForm">
      <label>Promotion name<input name="name" required placeholder="10% off address tags"></label>
      <div class="form-row"><label>Discount (%)<input name="discountPercent" type="number" min="1" max="90" value="10" required></label><label>Announcement banner<select name="announce"><option value="yes">Show while active</option><option value="no">Don't show</option></select></label></div>
      <div class="form-row"><label>Starts<input name="startsAt" type="date" value="${todayISO()}" required></label><label>Ends<input name="endsAt" type="date" value="${new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10)}" required></label></div>
      <fieldset class="filter-group"><legend class="filter-title">Eligible products</legend>${state.products.map(product => `<label class="check-line"><input type="checkbox" name="productIds" value="${escapeHTML(product.id)}"> ${escapeHTML(product.name)}</label>`).join("")}</fieldset>
      <button class="button button-lime" type="submit">Schedule promotion <span>✓</span></button>
    </form>`);
  }
  function resetFilters() {
    filters = { pet: "", category: "", brand: "", minPrice: "", maxPrice: "", inStock: false, sort: "featured", search: "", care: false, limit: 12 };
    document.getElementById("searchInput").value = "";
    document.getElementById("searchResults").innerHTML = "";
    renderCategories();
    renderProducts();
  }

  document.addEventListener("error", event => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.dataset.fallback || image.dataset.fallbackUsed) return;
    image.dataset.fallbackUsed = "true";
    image.src = image.dataset.fallback;
  }, true);

  document.addEventListener("click", event => {
    const target = event.target.closest("button, a, [data-product], #drawerScrim, #modalBackdrop");
    if (!target) return;
    if (target.id === "mobileMenuToggle") {
      const nav = document.getElementById("mainNav");
      const isOpen = nav.classList.toggle("open");
      target.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) document.getElementById("searchPanel").hidden = true;
    } else if (target.id === "searchTrigger") {
      document.getElementById("searchPanel").hidden = false;
      document.getElementById("searchInput").focus();
    } else if (target.id === "closeSearch") {
      document.getElementById("searchPanel").hidden = true;
    } else if (target.id === "cartTrigger") openCart();
    else if (target.id === "savedTrigger") openSavedItems();
    else if (target.id === "closeCart" || target.id === "drawerScrim" || target.hasAttribute("data-close-cart")) closeCart();
    else if (target.id === "accountTrigger" || target.id === "accountFooter") openAccount();
    else if (target.id === "adminTrigger") adminOpen();
    else if (target.id === "modalClose") closeModal();
    else if (target.id === "modalBackdrop" && event.target === target) closeModal();
    else if (target.id === "clearFilters") resetFilters();
    else if (target.dataset.petLink) { filters.pet = target.dataset.petLink; filters.limit = 12; renderCategories(); renderProducts(); }
    else if (target.dataset.filterPet) { filters.pet = filters.pet === target.dataset.filterPet ? "" : target.dataset.filterPet; filters.limit = 12; renderCategories(); renderProducts(); }
    else if (target.dataset.filterCategory) { filters.category = filters.category === target.dataset.filterCategory ? "" : target.dataset.filterCategory; filters.limit = 12; renderCategories(); renderProducts(); }
    else if (target.dataset.brandLink) { filters.brand = filters.brand === target.dataset.brandLink ? "" : target.dataset.brandLink; filters.limit = 12; renderProducts(); document.getElementById("shop").scrollIntoView(); }
    else if (target.dataset.removeFilter) {
      if (target.dataset.removeFilter === "minPrice") filters.minPrice = "";
      else if (target.dataset.removeFilter === "maxPrice") filters.maxPrice = "";
      else if (target.dataset.removeFilter === "care") filters.care = false;
      else filters[target.dataset.removeFilter] = "";
      filters.limit = 12;
      renderCategories(); renderProducts();
    }
    else if (target.dataset.add) addToCart(target.dataset.add);
    else if (target.dataset.wishlist) {
      state.wishlist = state.wishlist.includes(target.dataset.wishlist) ? state.wishlist.filter(id => id !== target.dataset.wishlist) : [...state.wishlist, target.dataset.wishlist];
      saveState(); renderProducts(); toast(state.wishlist.includes(target.dataset.wishlist) ? "Saved to your wishlist." : "Removed from your wishlist.");
      if (!document.getElementById("modalBackdrop").hidden) openSavedItems();
    } else if (target.dataset.compare) {
      if (state.comparison.includes(target.dataset.compare)) state.comparison = state.comparison.filter(id => id !== target.dataset.compare);
      else if (state.comparison.length >= 3) return toast("Compare up to three products at a time.");
      else state.comparison.push(target.dataset.compare);
      saveState(); renderProducts(); toast("Product comparison updated.");
      if (!document.getElementById("modalBackdrop").hidden) openSavedItems();
    } else if (target.dataset.removeProfile) {
      state.petProfiles = state.petProfiles.filter(profile => profile.id !== target.dataset.removeProfile);
      saveState(); renderAll(); toast("Pet profile removed.");
    } else if (target.id === "loadMoreProducts") {
      filters.limit += 12; renderProducts();
    }
    else if (target.dataset.product) openProduct(target.dataset.product);
    else if (target.dataset.modalAdd) { const option = document.getElementById("productOption")?.value; const quantity = Number(document.getElementById("productQuantity")?.value) || 1; addToCart(target.dataset.modalAdd, option, quantity); closeModal(); }
    else if (target.dataset.quantity) changeQuantity(target.dataset.quantity, target.dataset.option, Number(target.dataset.delta));
    else if (target.id === "checkoutButton") checkout();
    else if (target.dataset.authMode) openAuth(target.dataset.authMode);
    else if (target.id === "accountLogout") { state.currentCustomer = null; saveState(); closeModal(); toast("Signed out of this demo account."); }
    else if (target.dataset.gallery) {
      const photoNode = document.querySelector(".product-modal-photo");
      if (photoNode) photoNode.src = target.dataset.gallery;
      document.querySelectorAll("[data-gallery]").forEach(node => node.classList.toggle("active", node === target));
    } else if (target.dataset.policy) { event.preventDefault(); policyModal(target.dataset.policy); }
    else if (target.dataset.adminTab) renderAdmin(target.dataset.adminTab);
    else if (target.id === "newProduct") productEditor();
    else if (target.dataset.editProduct) productEditor(state.products.find(product => product.id === target.dataset.editProduct));
    else if (target.id === "deleteProduct") {
      const id = document.getElementById("productForm").dataset.id;
      if (state.cart.some(item => item.productId === id)) return toast("Remove this product from the bag before deleting it.");
      state.products = state.products.filter(product => product.id !== id);
      state.deletedProductIds = [...new Set([...(state.deletedProductIds || []), id])];
      state.wishlist = state.wishlist.filter(productId => productId !== id);
      state.comparison = state.comparison.filter(productId => productId !== id);
      state.recentlyViewed = state.recentlyViewed.filter(productId => productId !== id);
      state.promotions.forEach(promo => promo.productIds = promo.productIds.filter(productId => productId !== id));
      saveState(); renderAll(); renderAdmin("products", "Product removed.");
    } else if (target.id === "newPromotion") promotionEditor();
    else if (target.dataset.promotionToggle) {
      const promo = state.promotions.find(item => item.id === target.dataset.promotionToggle);
      if (promo) promo.active = !promo.active;
      saveState(); renderAll(); renderAdmin("promotions", "Promotion status updated.");
    } else if (target.dataset.collection === "deals") { filters.category = ""; filters.care = false; filters.limit = 12; renderProducts(); }
    else if (target.hasAttribute("data-care-collection")) { filters.care = true; filters.category = ""; filters.limit = 12; renderProducts(); document.getElementById("shop").scrollIntoView(); }
    else if (target.id === "confirmationDone") closeModal();
    if (target.matches("#mainNav a")) {
      document.getElementById("mainNav").classList.remove("open");
      document.getElementById("mobileMenuToggle").setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("change", event => {
    if (event.target.id === "sortProducts") { filters.sort = event.target.value; renderProducts(); }
    else if (event.target.id === "inStockFilter") { filters.inStock = event.target.checked; renderProducts(); }
    else if (event.target.id === "brandFilter") { filters.brand = event.target.value; filters.limit = 12; renderProducts(); }
    else if (event.target.matches("[data-order-payment]")) {
      const order = state.orders.find(item => item.reference === event.target.dataset.orderPayment);
      if (order) order.paymentStatus = event.target.value;
      saveState();
    } else if (event.target.matches("[data-order-fulfillment]")) {
      const order = state.orders.find(item => item.reference === event.target.dataset.orderFulfillment);
      if (order) order.fulfillmentStatus = event.target.value;
      saveState();
    } else if (event.target.name === "category" && event.target.closest("#productForm")) {
      const category = event.target.value;
      const first = CATEGORY_GROUPS[category][0];
      const sub = document.querySelector('#productForm [name="subcategory"]');
      sub.innerHTML = CATEGORY_GROUPS[category].map(item => `<option>${escapeHTML(item)}</option>`).join("");
      sub.value = first;
    }
  });
  document.addEventListener("input", event => {
    if (event.target.id === "searchInput") {
      const value = event.target.value.trim();
      filters.search = value;
      filters.limit = 12;
      renderProducts();
      const matches = value ? state.products.filter(product => `${product.name} ${product.brand} ${product.category} ${product.subcategory} ${product.pets.join(" ")} ${(product.tags || []).join(" ")}`.toLowerCase().includes(value.toLowerCase())).slice(0, 5) : [];
      document.getElementById("searchResults").innerHTML = matches.map(product => `<button class="search-result" data-product="${escapeHTML(product.id)}">${escapeHTML(product.name)} · ${money(currentPrice(product))}</button>`).join("");
    }
  });
  document.addEventListener("change", event => {
    if (event.target.id === "minPrice" || event.target.id === "maxPrice") {
      filters[event.target.id === "minPrice" ? "minPrice" : "maxPrice"] = event.target.value;
      filters.limit = 12;
      renderProducts();
    }
  });
  document.addEventListener("submit", event => {
    const form = event.target;
    if (form.id === "newsletterForm") {
      event.preventDefault();
      const field = document.getElementById("newsletterEmail");
      const value = field.value.trim().toLowerCase();
      if (!state.newsletter.includes(value)) state.newsletter.push(value);
      saveState();
      document.getElementById("newsletterMessage").textContent = "You're on the demo list. Thank you!";
      form.reset();
    } else if (form.id === "couponForm") {
      event.preventDefault();
      if (state.appliedCoupon) {
        state.appliedCoupon = null;
        saveState(); renderCart(); toast("Coupon removed.");
        return;
      }
      const code = String(new FormData(form).get("code") || "").trim().toUpperCase();
      const coupons = { PAWMART10: 10, WELCOME5: 5 };
      if (!coupons[code]) return toast("That coupon code isn't valid. Try PAWMART10 or WELCOME5.");
      state.appliedCoupon = { code, discountPercent: coupons[code] };
      saveState(); renderCart(); toast(`${code} applied to your demo bag.`);
    } else if (form.id === "petProfileForm") {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      state.petProfiles.push({
        id: `pet-${Date.now().toString(36)}`,
        name: data.name.trim(),
        type: PETS.includes(data.type) ? data.type : PETS[0],
        breed: data.breed.trim(),
        age: data.age.trim(),
        image: data.image.trim(),
        preferences: data.preferences.trim()
      });
      saveState(); renderAll(); form.reset(); toast("Pet profile saved in this browser.");
    } else if (form.id === "reviewForm") {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const product = state.products.find(item => item.id === form.dataset.product);
      if (!product) return toast("This product is no longer available.");
      const review = {
        id: `review-${Date.now().toString(36)}`,
        productId: product.id,
        name: data.name.trim(),
        rating: Math.min(5, Math.max(1, Number(data.rating) || 5)),
        text: data.text.trim(),
        createdAt: new Date().toISOString()
      };
      product.rating = Number(((product.rating * product.reviewCount + review.rating) / (product.reviewCount + 1)).toFixed(1));
      product.reviewCount += 1;
      state.reviews.push(review);
      saveState(); renderAll(); openProduct(product.id); toast("Thank you — your review was saved in this browser.");
    } else if (form.id === "trackingForm") {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const order = state.orders.find(item => item.reference.toLowerCase() === String(data.reference).trim().toLowerCase() && item.customerEmail === String(data.email).trim().toLowerCase());
      document.getElementById("trackingResult").innerHTML = order
        ? `<strong>${escapeHTML(order.reference)}</strong><span>${escapeHTML(order.fulfillmentStatus)} · ${escapeHTML(order.createdAt)}</span><small>${escapeHTML(order.items.map(item => `${item.quantity} × ${item.name}`).join(", "))}</small>`
        : '<span>We could not find a demo order matching that reference and email.</span>';
    } else if (form.id === "contactForm") {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      state.contacts.push({ name: data.name.trim(), email: data.email.trim().toLowerCase(), message: data.message.trim(), createdAt: new Date().toISOString() });
      saveState(); form.reset(); toast("Your message was saved in this browser demo; it was not emailed.");
    } else if (form.id === "authForm") {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const email = String(data.email).trim().toLowerCase();
      let customer = state.customers.find(item => item.email === email);
      if (form.dataset.mode === "register") {
        if (customer) { openAuth("login"); return toast("An account with that email exists. Sign in instead."); }
        customer = { name: data.name.trim(), email, phone: "", address: "", city: "", state: "", pin: "" };
        state.customers.push(customer);
      } else if (!customer) {
        return openAuth("register"), toast("No demo account found for that email. Create one first.");
      }
      state.currentCustomer = { ...customer };
      saveState();
      if (state.cart.length) renderCheckout(); else renderAccount();
    } else if (form.id === "profileForm") {
      event.preventDefault();
      Object.assign(state.currentCustomer, Object.fromEntries(new FormData(form).entries()));
      state.currentCustomer.email = state.currentCustomer.email.toLowerCase();
      const existing = state.customers.findIndex(customer => customer.email === state.currentCustomer.email);
      if (existing >= 0) state.customers[existing] = { ...state.currentCustomer };
      else state.customers.push({ ...state.currentCustomer });
      saveState(); renderAccount(); toast("Profile saved in this browser.");
    } else if (form.id === "checkoutForm") {
      event.preventDefault();
      placeOrder(form);
    } else if (form.id === "productForm") {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const id = form.dataset.id || `p-${Date.now().toString(36)}`;
      const currentProduct = state.products.find(item => item.id === id);
      const specifications = Object.fromEntries(data.specifications.split(/\r?\n/).map(line => {
        const [key, ...value] = line.split(":");
        return [key.trim(), value.join(":").trim()];
      }).filter(([key, value]) => key && value));
      const product = normalizeProduct({
        id, name: data.name.trim(), description: data.description.trim(), details: data.details.trim(),
        price: Number(data.price), stock: Number(data.stock), category: data.category, subcategory: data.subcategory,
        brand: data.brand.trim(), discountPercent: Number(data.discountPercent), rating: Number(data.rating), reviewCount: Number(data.reviewCount),
        specifications: Object.keys(specifications).length ? specifications : currentProduct?.specifications || {},
        pets: data.pets.split(",").map(value => value.trim()).filter(value => PETS.includes(value)),
        tags: data.tags.split(",").map(value => value.trim()).filter(Boolean),
        options: data.options.split(",").map(value => value.trim()).filter(Boolean),
        image: data.image.trim(), fallbackImage: currentProduct?.fallbackImage, gallery: data.gallery.split(",").map(value => value.trim()).filter(Boolean),
        popularity: currentProduct?.popularity || 1
      });
      if (!product.pets.length) return toast("Add at least one supported pet type.");
      const index = state.products.findIndex(item => item.id === id);
      if (index >= 0) state.products[index] = product; else state.products.unshift(product);
      saveState(); renderAll(); renderAdmin("products", "Product saved.");
    } else if (form.id === "promotionForm") {
      event.preventDefault();
      const data = new FormData(form);
      const productIds = data.getAll("productIds");
      const startsAt = String(data.get("startsAt"));
      const endsAt = String(data.get("endsAt"));
      if (!productIds.length) return toast("Choose at least one product.");
      if (endsAt < startsAt) return toast("The end date must be on or after the start date.");
      state.promotions.push({ id: `promo-${Date.now().toString(36)}`, name: String(data.get("name")).trim(), discountPercent: Math.min(90, Number(data.get("discountPercent"))), productIds, startsAt, endsAt, active: true, announce: data.get("announce") === "yes" });
      saveState(); renderAll(); renderAdmin("promotions", "Promotion saved.");
    } else if (form.id === "settingsForm") {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      state.settings = { ...state.settings, ...data, deliveryFee: Number(data.deliveryFee), contactEmail: data.contactEmail.trim() };
      saveState(); renderAll(); renderAdmin("settings", "Store details saved.");
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      if (!document.getElementById("modalBackdrop").hidden) closeModal();
      closeCart();
      document.getElementById("searchPanel").hidden = true;
    }
    if (event.key === "Tab" && !document.getElementById("modalBackdrop").hidden) {
      const modal = document.getElementById("modal");
      const focusable = [...modal.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]')].filter(el => el.offsetParent !== null);
      if (!focusable.length) return;
      if (event.shiftKey && document.activeElement === focusable[0]) { event.preventDefault(); focusable[focusable.length - 1].focus(); }
      else if (!event.shiftKey && document.activeElement === focusable[focusable.length - 1]) { event.preventDefault(); focusable[0].focus(); }
    }
  });

  renderAll();
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll("main > section:not(.hero)").forEach(section => {
      section.classList.add("reveal-pending");
      revealObserver.observe(section);
    });
  }
})();

// Products data with categories
const products = [
    {
        id: 1,
        name: "Классическая белая рубашка",
        price: 3500,
        originalPrice: 4200,
        image: "https://images.unsplash.com/photo-1620799139834-6b8f844fbe61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHNoaXJ0JTIwY2xvdGhpbmd8ZW58MXx8fHwxNzU5MzMyOTAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        category: "Рубашки",
        mainCategory: "women",
        isNew: true,
        isSale: true
    },
    {
        id: 2,
        name: "Голубой свитер из кашемира",
        price: 7800,
        image: "https://images.unsplash.com/photo-1587878423573-2ae874dd1f21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwc3dlYXRlciUyMGZhc2hpb258ZW58MXx8fHwxNzU5MzMyOTA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        category: "Свитеры",
        mainCategory: "women",
        isNew: true
    },
    {
        id: 3,
        name: "Элегантное черное платье",
        price: 5600,
        image: "https://images.unsplash.com/photo-1586024795129-38d4e68bdd0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGRyZXNzJTIwZmFzaGlvbnxlbnwxfHx8fDE3NTkzMzI5MDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        category: "Платья",
        mainCategory: "women"
    },
    {
        id: 4,
        name: "Классические джинсы",
        price: 4200,
        originalPrice: 5000,
        image: "https://images.unsplash.com/photo-1564400143653-f881883b52df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGplYW5zJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzU5MzE3OTI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        category: "Джинсы",
        mainCategory: "women",
        isSale: true
    },
    {
        id: 5,
        name: "Стильная куртка",
        price: 8900,
        image: "https://images.unsplash.com/photo-1727518154538-59e7dc479f8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwamFja2V0JTIwY29hdHxlbnwxfHx8fDE3NTkyNTQ3OTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        category: "Верхняя одежда",
        mainCategory: "women",
        isNew: true
    },
    {
        id: 6,
        name: "Летнее платье",
        price: 4800,
        image: "https://images.unsplash.com/photo-1586024795129-38d4e68bdd0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGRyZXNzJTIwZmFzaGlvbnxlbnwxfHx8fDE3NTkzMzI5MDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        category: "Платья",
        mainCategory: "women"
    },
    {
        id: 7,
        name: "Голубая блузка со скидкой",
        price: 2800,
        originalPrice: 4500,
        image: "https://images.unsplash.com/photo-1620799139834-6b8f844fbe61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHNoaXJ0JTIwY2xvdGhpbmd8ZW58MXx8fHwxNzU5MzMyOTAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        category: "Блузки",
        mainCategory: "sale",
        isSale: true
    },
    {
        id: 8,
        name: "Зимнее пальто -40%",
        price: 6900,
        originalPrice: 11500,
        image: "https://images.unsplash.com/photo-1727518154538-59e7dc479f8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwamFja2V0JTIwY29hdHxlbnwxfHx8fDE3NTkyNTQ3OTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        category: "Верхняя одежда",
        mainCategory: "sale",
        isSale: true
    }
];

// Shopping cart
let cart = [];

// Current category
let currentCategory = 'women';

// Category titles
const categoryTitles = {
    'women': 'Женская одежда',
    'men': 'Мужская одежда',
    'accessories': 'Аксессуары',
    'sale': 'Распродажа'
};

// Format price
function formatPrice(price) {
    return price.toLocaleString('ru-RU') + ' ₽';
}

// Create product card HTML
function createProductCard(product) {
    const badges = [];
    if (product.isNew) badges.push('<span class="badge bg-sky-500 text-white">Новинка</span>');
    if (product.isSale) badges.push('<span class="badge bg-red-500 text-white">Скидка</span>');
    
    const originalPriceHtml = product.originalPrice 
        ? `<span class="text-sm text-gray-500 line-through">${formatPrice(product.originalPrice)}</span>` 
        : '';

    return `
        <div class="product-card">
            <div class="relative overflow-hidden">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                
                <div class="absolute top-3 left-3 flex flex-col gap-2">
                    ${badges.join('')}
                </div>
                
                <div class="product-favorite">
                    <button class="btn btn-secondary w-10 h-10 rounded-full bg-white/90 hover:bg-white" onclick="toggleFavorite(${product.id})">
                        ❤️
                    </button>
                </div>
                
                <div class="product-overlay">
                    <button class="btn btn-primary w-full" onclick="addToCart(${product.id})">
                        🛒 В корзину
                    </button>
                </div>
            </div>
            
            <div class="p-4">
                <p class="text-sm text-sky-600 mb-1">${product.category}</p>
                <h3 class="font-medium text-gray-900 mb-2">${product.name}</h3>
                <div class="flex items-center gap-2">
                    <span class="text-lg font-bold text-gray-900">${formatPrice(product.price)}</span>
                    ${originalPriceHtml}
                </div>
            </div>
        </div>
    `;
}

// Switch category
function switchCategory(category) {
    currentCategory = category;
    
    // Update title
    const titleElement = document.getElementById('category-title');
    if (titleElement) {
        titleElement.textContent = categoryTitles[category];
    }
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.dataset.category === category) {
            link.classList.add('text-sky-600', 'font-semibold');
            link.classList.remove('text-gray-700');
        } else {
            link.classList.remove('text-sky-600', 'font-semibold');
            link.classList.add('text-gray-700');
        }
    });
    
    // Filter and render products
    renderProducts();
    
    // Scroll to products section
    const productsSection = document.querySelector('#products-grid').parentElement.parentElement;
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Render products
function renderProducts(searchQuery = '') {
    const grid = document.getElementById('products-grid');
    const emptyState = document.getElementById('empty-state');
    
    if (!grid || !emptyState) return;
    
    // Filter products by category and search query
    let filteredProducts = products.filter(product => {
        const matchesCategory = product.mainCategory === currentCategory;
        const matchesSearch = !searchQuery || 
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });
    
    // Show empty state for men and accessories
    if (currentCategory === 'men' || currentCategory === 'accessories') {
        grid.classList.add('hidden');
        emptyState.classList.remove('hidden');
    } else if (filteredProducts.length === 0) {
        grid.classList.add('hidden');
        emptyState.classList.remove('hidden');
    } else {
        grid.classList.remove('hidden');
        emptyState.classList.add('hidden');
        grid.innerHTML = filteredProducts.map(createProductCard).join('');
    }
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCartUI();
        showNotification(`${product.name} добавлен в корзину!`);
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    renderCart();
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
            renderCart();
        }
    }
}

// Toggle favorite
function toggleFavorite(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        product.isFavorite = !product.isFavorite;
        showNotification(product.isFavorite ? 'Добавлено в избранное' : 'Удалено из избранного');
    }
}

// Update cart badge
function updateCartUI() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartBadge = document.getElementById('cart-badge');
    if (cartBadge) {
        cartBadge.textContent = cartCount;
    }
}

// Render cart
function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (!cartItemsContainer || !cartTotal) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="text-center py-12">
                <div class="text-6xl mb-4">🛒</div>
                <h3 class="text-xl font-semibold text-gray-900 mb-2">Корзина пуста</h3>
                <p class="text-gray-600">Добавьте товары для оформления заказа</p>
            </div>
        `;
        cartTotal.textContent = '0 ₽';
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = formatPrice(total);
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="flex gap-4 mb-4 pb-4 border-b">
            <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-lg">
            <div class="flex-1">
                <h4 class="font-medium text-gray-900 mb-1">${item.name}</h4>
                <p class="text-sm text-sky-600 mb-2">${item.category}</p>
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                        <button onclick="updateQuantity(${item.id}, -1)" class="w-7 h-7 flex items-center justify-center bg-gray-100 rounded hover:bg-gray-200">−</button>
                        <span class="w-8 text-center font-medium">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)" class="w-7 h-7 flex items-center justify-center bg-gray-100 rounded hover:bg-gray-200">+</button>
                    </div>
                    <span class="font-bold text-gray-900">${formatPrice(item.price * item.quantity)}</span>
                </div>
            </div>
            <button onclick="removeFromCart(${item.id})" class="text-gray-400 hover:text-red-500">
                🗑️
            </button>
        </div>
    `).join('');
}

// Toggle cart sidebar
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    
    if (!sidebar || !overlay) return;
    
    const isOpen = !sidebar.classList.contains('translate-x-full');
    
    if (isOpen) {
        sidebar.classList.add('translate-x-full');
        overlay.classList.add('hidden');
    } else {
        sidebar.classList.remove('translate-x-full');
        overlay.classList.remove('hidden');
        renderCart();
    }
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-sky-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 fade-in';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Toggle mobile menu
function toggleMobileMenu() {
    // This would be implemented if we had a mobile menu
    console.log('Mobile menu toggle');
}

// Search functionality
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value;
            renderProducts(query);
        });
    }
}

// Smooth scrolling for anchor links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') {
                e.preventDefault();
            } else {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Lazy loading for images
function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.remove('skeleton');
                        observer.unobserve(img);
                    }
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Initialize the application
function init() {
    // Set initial category
    switchCategory('women');
    
    setupSearch();
    setupSmoothScrolling();
    setupLazyLoading();
    updateCartUI();
    
    // Add fade-in animation to sections on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// Run when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Export functions for global access
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.toggleFavorite = toggleFavorite;
window.toggleCart = toggleCart;
window.toggleMobileMenu = toggleMobileMenu;
window.switchCategory = switchCategory;

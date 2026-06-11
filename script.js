// Little Master Pizza & Cafe - Main Script

// Menu Data
const defaultMenuItems = [
    {
        id: 1,
        name: "Margherita Pizza",
        description: "Classic pizza with fresh mozzarella, tomatoes, and basil",
        price: 350,
        category: "pizza",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500"
    },
    {
        id: 2,
        name: "Pepperoni Pizza",
        description: "Loaded with pepperoni and extra cheese",
        price: 450,
        category: "pizza",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500"
    },
    {
        id: 3,
        name: "Super Max Malai Boti Pizza",
        description: "Special malai boti topped pizza - customer favorite!",
        price: 500,
        category: "special",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500"
    },
    {
        id: 4,
        name: "Chicken Tikka Pizza",
        description: "Spicy chicken tikka with onions and peppers",
        price: 480,
        category: "pizza",
        image: "https://images.unsplash.com/photo-1593560708920-6316e4e6d7e5?w=500"
    },
    {
        id: 5,
        name: "Pasta Alfredo",
        description: "Creamy white sauce pasta with chicken",
        price: 400,
        category: "pasta",
        image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=500"
    },
    {
        id: 6,
        name: "Pasta Arrabiata",
        description: "Spicy tomato sauce pasta with herbs",
        price: 380,
        category: "pasta",
        image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500"
    },
    {
        id: 7,
        name: "Family Feast Pizza",
        description: "Large pizza with multiple toppings - perfect for sharing",
        price: 500,
        category: "special",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
        id: 8,
        name: "Veggie Supreme",
        description: "Fresh vegetables with olives and mushrooms",
        price: 420,
        category: "pizza",
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500"
    }
];

// Reviews Data
const defaultReviews = [
    {
        id: 1,
        name: "Mian Awais",
        rating: 5,
        text: "I ordered at 3am and they delivered at exactly 35 minutes. Order was hot and awesome. Food quality and quantity is great even more greater than other brands, prices are very reasonable!",
        date: "6 months ago"
    },
    {
        id: 2,
        name: "SherlockEats",
        rating: 5,
        text: "Definitely the best Pizza restaurant in this area. If you're looking for a good quality, delicious pizza then come here!",
        date: "2 years ago"
    },
    {
        id: 3,
        name: "Sami Atiq",
        rating: 5,
        text: "Great pizzas and pastas. Highly recommended for delivery!",
        date: "2 years ago"
    }
];

// Load data from localStorage or use defaults
function loadMenuData() {
    const stored = localStorage.getItem('menuItems');
    return stored ? JSON.parse(stored) : defaultMenuItems;
}

function loadReviewsData() {
    const stored = localStorage.getItem('reviews');
    return stored ? JSON.parse(stored) : defaultReviews;
}

// Initialize Website
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                navLinks.classList.remove('active');
            }
        });
    });

    // Load Menu Items
    loadMenuItems();
    
    // Load Reviews
    loadReviews();

    // Menu Category Filter
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterMenu(btn.dataset.category);
        });
    });
});

// Render Menu Items
function loadMenuItems() {
    const menuGrid = document.getElementById('menu-grid');
    if (!menuGrid) return;

    const menuItems = loadMenuData();
    menuGrid.innerHTML = menuItems.map(item => `
        <div class="menu-item" data-category="${item.category}">
            <img src="${item.image}" alt="${item.name}" class="menu-item-image">
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <h3 class="menu-item-title">${item.name}</h3>
                    <span class="menu-item-price">Rs ${item.price}</span>
                </div>
                <p class="menu-item-description">${item.description}</p>
                <span class="menu-item-category">${item.category.toUpperCase()}</span>
            </div>
        </div>
    `).join('');
}

// Filter Menu Items
function filterMenu(category) {
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Render Reviews
function loadReviews() {
    const reviewsGrid = document.getElementById('reviews-grid');
    if (!reviewsGrid) return;

    const reviews = loadReviewsData();
    reviewsGrid.innerHTML = reviews.map(review => `
        <div class="review-card">
            <div class="review-header">
                <span class="reviewer-name">${review.name}</span>
                <div class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
            </div>
            <p class="review-text">${review.text}</p>
            <span class="review-date">${review.date}</span>
        </div>
    `).join('');
}

// Admin Panel Functions
function showTab(tabName) {
    const tabs = document.querySelectorAll('.admin-tab');
    const contents = document.querySelectorAll('.admin-tab-content');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    contents.forEach(content => content.style.display = 'none');
    
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(`${tabName}-content`).style.display = 'block';
}

function saveMenuItem(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const newItem = {
        id: Date.now(),
        name: formData.get('name'),
        description: formData.get('description'),
        price: parseFloat(formData.get('price')),
        category: formData.get('category'),
        image: formData.get('image') || 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500'
    };

    const menuItems = loadMenuData();
    menuItems.push(newItem);
    localStorage.setItem('menuItems', JSON.stringify(menuItems));
    
    alert('Menu item added successfully!');
    event.target.reset();
    loadMenuItems();
    renderAdminMenuTable();
}

function deleteMenuItem(id) {
    if (confirm('Are you sure you want to delete this item?')) {
        let menuItems = loadMenuData();
        menuItems = menuItems.filter(item => item.id !== id);
        localStorage.setItem('menuItems', JSON.stringify(menuItems));
        loadMenuItems();
        renderAdminMenuTable();
    }
}

function renderAdminMenuTable() {
    const tableBody = document.getElementById('menu-table-body');
    if (!tableBody) return;

    const menuItems = loadMenuData();
    tableBody.innerHTML = menuItems.map(item => `
        <tr>
            <td>${item.name}</td>
            <td>Rs ${item.price}</td>
            <td>${item.category}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editMenuItem(${item.id})">Edit</button>
                <button class="action-btn delete-btn" onclick="deleteMenuItem(${item.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}

function editMenuItem(id) {
    const menuItems = loadMenuData();
    const item = menuItems.find(i => i.id === id);
    if (item) {
        document.getElementById('edit-item-id').value = item.id;
        document.getElementById('edit-name').value = item.name;
        document.getElementById('edit-description').value = item.description;
        document.getElementById('edit-price').value = item.price;
        document.getElementById('edit-category').value = item.category;
        document.getElementById('edit-image').value = item.image;
        showTab('edit-menu');
    }
}

function updateMenuItem(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const id = parseInt(formData.get('id'));
    
    let menuItems = loadMenuData();
    const index = menuItems.findIndex(item => item.id === id);
    
    if (index !== -1) {
        menuItems[index] = {
            id: id,
            name: formData.get('name'),
            description: formData.get('description'),
            price: parseFloat(formData.get('price')),
            category: formData.get('category'),
            image: formData.get('image')
        };
        localStorage.setItem('menuItems', JSON.stringify(menuItems));
        
        alert('Menu item updated successfully!');
        event.target.reset();
        loadMenuItems();
        renderAdminMenuTable();
        showTab('manage-menu');
    }
}

function addReview(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const newReview = {
        id: Date.now(),
        name: formData.get('name'),
        rating: parseInt(formData.get('rating')),
        text: formData.get('text'),
        date: 'Just now'
    };

    const reviews = loadReviewsData();
    reviews.push(newReview);
    localStorage.setItem('reviews', JSON.stringify(reviews));
    
    alert('Review added successfully!');
    event.target.reset();
    loadReviews();
    renderAdminReviewsTable();
}

function renderAdminReviewsTable() {
    const tableBody = document.getElementById('reviews-table-body');
    if (!tableBody) return;

    const reviews = loadReviewsData();
    tableBody.innerHTML = reviews.map(review => `
        <tr>
            <td>${review.name}</td>
            <td>${'★'.repeat(review.rating)}</td>
            <td>${review.text.substring(0, 50)}...</td>
            <td>${review.date}</td>
            <td>
                <button class="action-btn delete-btn" onclick="deleteReview(${review.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}

function deleteReview(id) {
    if (confirm('Are you sure you want to delete this review?')) {
        let reviews = loadReviewsData();
        reviews = reviews.filter(review => review.id !== id);
        localStorage.setItem('reviews', JSON.stringify(reviews));
        loadReviews();
        renderAdminReviewsTable();
    }
}

// Initialize Admin Panel
if (window.location.pathname.includes('admin.html')) {
    document.addEventListener('DOMContentLoaded', function() {
        renderAdminMenuTable();
        renderAdminReviewsTable();
    });
}

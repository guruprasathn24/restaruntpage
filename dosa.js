// dosa.js - Dosa page Vue.js application
import { userAuth, cartManager } from "./firebase-auth.js";

const { createApp } = Vue;

createApp({
    data() {
        return {
            currentUser: "Guest",
            userEmail: "",
            greetingMessage: "Craving Dosa?",
            currentCategory: "All",
            searchQuery: "",
            showCart: false,
            showUserMenu: false,
            cart: [],
            cartCount: 0,
            dosaCategories: [
                {
                    id: 1,
                    name: "All",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdirzijF7RpFVhqnFibUf9sVMfCvPVRcoV4w&s"
                },
                {
                    id: 2,
                    name: "Plain Dosa",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsFRVfND2Bcg3-kuhvi_OBQSwwuNSVE2OthEgG4iAqsQ&s"
                },
                {
                    id: 3,
                    name: "Masala Dosa",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWBs-GgWACSuDT0M00i4H7qlyBERROY76NvYvBkGXU7g&s"
                },
                {
                    id: 4,
                    name: "Rava Dosa",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2Fa6nZDGl35aMOEudXD9OwdNaiiePMYnjtg&s"
                },
                {
                    id: 5,
                    name: "Onion Dosa",
                    image: "https://media.vyaparify.com/vcards/products/177902/product_1743505073_67ebc6b142392.png"
                },
                {
                    id: 6,
                    name: "Special Dosa",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1lZucu3R71xEAPFC4Ee_fDQfOCNsQQzOoDA&s"
                }
            ],
            dosaItems: [
                {
                    id: 1,
                    name: "Plain Dosa",
                    category: "Plain Dosa",
                    description: "Crispy golden brown dosa served with coconut chutney and sambar.",
                    price: 80,
                    rating: 4.3,
                    time: "15-20 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2-NGuIyY6Hr_uAWegr3zVdnNKkYGScoKs2w&s",
                    restaurant: "South Indian Delight"
                },
                {
                    id: 2,
                    name: "Masala Dosa",
                    category: "Masala Dosa",
                    description: "Classic masala dosa with potato filling, served with chutney and sambar.",
                    price: 120,
                    rating: 4.7,
                    time: "20-25 mins",
                    image: "https://thumbs.dreamstime.com/b/delicious-indian-food-featuring-crispy-dosa-stuffed-flavorful-fillings-served-vibrant-green-red-chutneys-enticing-399789348.jpg",
                    restaurant: "Udipi Restaurant"
                },
                {
                    id: 3,
                    name: "Rava Dosa",
                    category: "Rava Dosa",
                    description: "Crispy semolina dosa with onions and green chilies.",
                    price: 110,
                    rating: 4.5,
                    time: "15-20 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTQbz5wkaSD9YY6lMYB8-KBUHVeWm8bl45vQ&s",
                    restaurant: "Anand Bhavan"
                },
                {
                    id: 4,
                    name: "Onion Dosa",
                    category: "Onion Dosa",
                    description: "Crispy dosa topped with fresh onions and green chilies.",
                    price: 95,
                    rating: 4.4,
                    time: "15-20 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwOg8bUbNCQdiILiiK7UGEgQBxF7nc9IjDnw&s",
                    restaurant: "Saravana Bhavan"
                },
                {
                    id: 5,
                    name: "Set Dosa",
                    category: "Plain Dosa",
                    description: "Soft and spongy mini dosas served in sets of three.",
                    price: 90,
                    rating: 4.2,
                    time: "15-20 mins",
                    image: "https://thumbs.dreamstime.com/b/indian-masala-dosa-set-photos-showing-entire-recipe-preparation-ingredients-cooking-method-final-dish-148971916.jpg",
                    restaurant: "Hotel Sri Krishna"
                },
                {
                    id: 6,
                    name: "Paper Dosa",
                    category: "Plain Dosa",
                    description: "Extra thin and crispy dosa, served with chutney and sambar.",
                    price: 100,
                    rating: 4.6,
                    time: "20-25 mins",
                    image: "https://media-cdn.tripadvisor.com/media/photo-s/0a/1b/aa/0d/mayura-indian-restaurant.jpg",
                    restaurant: "Murugan Idli Shop"
                },
                {
                    id: 7,
                    name: "Ghee Roast Dosa",
                    category: "Special Dosa",
                    description: "Dosa roasted in pure ghee for extra flavor and crispiness.",
                    price: 150,
                    rating: 4.8,
                    time: "20-25 mins",
                    image: "https://media-cdn.tripadvisor.com/media/photo-s/07/58/24/58/saravana-bhawan.jpg",
                    restaurant: "Sangeetha Restaurant"
                },
                {
                    id: 8,
                    name: "Podi Dosa",
                    category: "Special Dosa",
                    description: "Dosa sprinkled with spicy gunpowder masala.",
                    price: 130,
                    rating: 4.5,
                    time: "15-20 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKzT9jF_LMvaSv86dyLz7a7WsyjBdCLz80dA&s",
                    restaurant: "Annalakshmi Restaurant"
                },
                {
                    id: 9,
                    name: "Cheese Dosa",
                    category: "Special Dosa",
                    description: "Dosa filled with melted cheese and vegetables.",
                    price: 160,
                    rating: 4.4,
                    time: "20-25 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQN7jyGozhgB6VVdqELEuw9WQV7ab94OEQZwg&s",
                    restaurant: "Adyar Anandha Bhavan"
                },
                {
                    id: 10,
                    name: "Butter Dosa",
                    category: "Special Dosa",
                    description: "Dosa generously topped with butter for rich taste.",
                    price: 140,
                    rating: 4.6,
                    time: "15-20 mins",
                    image: "https://m.media-amazon.com/images/X/bxt1/M/Xbxt1R$TwakCSRE._SL828_QL90_FMwebp_.jpg",
                    restaurant: "Ratna Café"
                },
                {
                    id: 11,
                    name: "Mysore Masala Dosa",
                    category: "Masala Dosa",
                    description: "Spicy Mysore style masala dosa with red chutney.",
                    price: 135,
                    rating: 4.7,
                    time: "20-25 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6_6F8fClA_FopKcz5BDLZc5mJbcZkoZgAIg&s",
                    restaurant: "Mysore Café"
                },
                {
                    id: 12,
                    name: "Pesarattu (Green Gram Dosa)",
                    category: "Special Dosa",
                    description: "Healthy dosa made from green gram, served with ginger chutney.",
                    price: 125,
                    rating: 4.3,
                    time: "20-25 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh-RfQv6negtx7IacFkTuHGI4uuiNWqJbm0Q&s",
                    restaurant: "Andhra Spice"
                }
            ]
        };
    },

    computed: {
        filteredItems() {
            let items = this.currentCategory === "All"
                ? this.dosaItems
                : this.dosaItems.filter(item => item.category === this.currentCategory);

            if (this.searchQuery) {
                const query = this.searchQuery.toLowerCase();
                items = items.filter(item =>
                    item.name.toLowerCase().includes(query) ||
                    item.category.toLowerCase().includes(query) ||
                    item.restaurant.toLowerCase().includes(query) ||
                    item.description.toLowerCase().includes(query)
                );
            }

            return items;
        },

        cartTotal() {
            return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        }
    },

    async mounted() {
        await this.initializeApp();
        this.setupEventListeners();
    },

    methods: {
        async initializeApp() {
            // Initialize authentication
            await userAuth.init();

            // Get user data
            this.currentUser = userAuth.getUsername();
            this.userEmail = localStorage.getItem("userEmail") || "";

            // Update greeting message
            this.greetingMessage = `${this.currentUser}! Craving Dosa?`;

            // Load cart
            this.loadCart();
        },

        setupEventListeners() {
            // Close user menu when clicking outside
            document.addEventListener("click", () => {
                this.showUserMenu = false;
            });

            // Handle escape key for modals
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    if (this.showCart) this.closeCart();
                    if (this.showUserMenu) this.showUserMenu = false;
                }
            });

            // Prevent body scroll when modal is open
            this.$watch('showCart', (newVal) => {
                document.body.style.overflow = newVal ? 'hidden' : '';
            });

            // Handle mobile back button for cart
            if (window.history && window.history.pushState) {
                window.history.pushState(null, null, window.location.href);
                window.addEventListener('popstate', () => {
                    if (this.showCart) {
                        this.closeCart();
                        window.history.pushState(null, null, window.location.href);
                    }
                });
            }
        },

        loadCart() {
            this.cart = cartManager.getCart();
            this.cartCount = cartManager.getCartCount();
        },

        loadCategory(category) {
            this.currentCategory = category.name;
        },

        clearSearch() {
            this.searchQuery = '';
        },

        addToCart(item) {
            // Check if item already exists in cart
            const existingItemIndex = this.cart.findIndex(cartItem => cartItem.id === item.id);
            
            if (existingItemIndex > -1) {
                // Update quantity if item exists
                this.cart[existingItemIndex].quantity += 1;
            } else {
                // Add new item to cart
                const cartItem = {
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    image: item.image,
                    restaurant: item.restaurant,
                    category: item.category,
                    quantity: 1
                };
                this.cart.push(cartItem);
            }
            
            // Save cart to localStorage
            cartManager.saveCart(this.cart);
            this.updateCartCount();
            this.showNotification(`${item.name} added to cart!`);
        },

        updateQuantity(index, change) {
            const item = this.cart[index];
            const newQuantity = item.quantity + change;
            
            if (newQuantity <= 0) {
                this.cart.splice(index, 1);
            } else {
                this.cart[index].quantity = newQuantity;
            }
            
            cartManager.saveCart(this.cart);
            this.updateCartCount();
        },

        updateCartCount() {
            this.cartCount = this.cart.reduce((total, item) => total + item.quantity, 0);
        },

        openCart() {
            this.showCart = true;
            this.showUserMenu = false;
        },

        closeCart() {
            this.showCart = false;
        },

        checkout() {
            if (this.cart.length === 0) {
                alert("Your cart is empty!");
                return;
            }

            if (confirm(`Order total: ₹${this.cartTotal}\nProceed to checkout?`)) {
                alert(`Order placed successfully!\nTotal: ₹${this.cartTotal}\nThank you for your order, ${this.currentUser}!`);
                this.clearCart();
                this.closeCart();
            }
        },

        clearCart() {
            this.cart = [];
            cartManager.clearCart();
            this.updateCartCount();
        },

        showNotification(message) {
            // Remove existing notifications
            const existingNotifications = document.querySelectorAll('.cart-notification');
            existingNotifications.forEach(notification => notification.remove());

            // Create notification element
            const notification = document.createElement("div");
            notification.className = "cart-notification";
            notification.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <span>${message}</span>
            `;

            // Add to body
            document.body.appendChild(notification);

            // Remove after 3 seconds
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 3000);
        },

        toggleUserMenu(e) {
            e.stopPropagation();
            e.preventDefault();
            this.showUserMenu = !this.showUserMenu;
            if (this.showCart) this.closeCart();
        },

        showHelp() {
            alert("Help Center:\n\n1. How to order?\n2. Track your order\n3. Payment options\n4. Contact support\n\nComing soon!");
        },

        goToProfile() {
            window.location.href = "profile.html";
            this.showUserMenu = false;
        },

        goToOrders() {
            alert("Orders page coming soon!\n\nYou'll be able to view your order history and track current orders.");
            this.showUserMenu = false;
        },

        async logout() {
            if (confirm("Are you sure you want to logout?")) {
                await userAuth.logout();
            }
        }
    }
}).mount("#app");
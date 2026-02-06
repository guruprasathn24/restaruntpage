// biriyani.js - Biryani page Vue.js application
import { userAuth, cartManager } from "./firebase-auth.js";

const { createApp } = Vue;

createApp({
    data() {
        return {
            currentUser: "Guest",
            userEmail: "",
            greetingMessage: "Craving Biryani?",
            currentCategory: "All",
            searchQuery: "",
            showCart: false,
            showUserMenu: false,
            cart: [],
            cartCount: 0,
            biryaniCategories: [
                {
                    id: 1,
                    name: "All",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuBqN93WsHmDe0AsjSio-1AaQcPeb2G3yyOQ&s"
                },
                {
                    id: 2,
                    name: "Chicken",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTPUB9MBV3_WZy52tWs4T2A9khk-Kk5HVSVA&s"
                },
                {
                    id: 3,
                    name: "Mutton",
                    image: "https://static.vecteezy.com/system/resources/thumbnails/049/082/163/small/biryani-a-fragrant-rice-dish-with-meat-or-vegetables-prepared-with-a-variety-of-spices-popularity-during-festivals-like-eid-featuring-pieces-of-meat-rich-spices-and-aromatic-herbs-free-photo.jpg"
                },
                {
                    id: 4,
                    name: "Vegetable",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlo3DXFAcjs6qdcbcQUBrSQ9J-ITmlSEopkw&s"
                },
                {
                    id: 5,
                    name: "Fish",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOk6Ff7Li_8zuL_JmIdBUEa7zcRPIPVQtpQA&s"
                },
                {
                    id: 6,
                    name: "Prawn",
                    image: "https://www.shutterstock.com/image-photo/homemade-prawn-shrimp-biryani-served-600w-1929523517.jpg"
                }
            ],
            biryaniItems: [
                {
                    id: 1,
                    name: "Hyderabadi Chicken Biryani",
                    category: "Chicken",
                    description: "Authentic Hyderabadi style biryani with dum cooking.",
                    price: 320,
                    rating: 4.5,
                    time: "30-40 mins",
                    image: "https://t4.ftcdn.net/jpg/13/24/40/25/360_F_1324402503_blOJb5tsALKMSuHuljoIZbdrASKInWY0.jpg",
                    restaurant: "Hyderabad Spice"
                },
                {
                    id: 2,
                    name: "Mutton Dum Biryani",
                    category: "Mutton",
                    description: "Fragrant rice with tender mutton pieces cooked in rich spices.",
                    price: 450,
                    rating: 4.7,
                    time: "35-45 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX9moVJVi12gExgux3VYXsclAuN5p8nRoRIw&s",
                    restaurant: "Mughlai Kitchen"
                },
                {
                    id: 3,
                    name: "Vegetable Biryani",
                    category: "Vegetable",
                    description: "Flavorful rice with mixed vegetables and aromatic spices.",
                    price: 220,
                    rating: 4.3,
                    time: "25-35 mins",
                    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                    restaurant: "Green Leaf"
                },
                {
                    id: 4,
                    name: "Fish Biryani",
                    category: "Fish",
                    description: "Aromatic biryani with fresh fish pieces and spices.",
                    price: 380,
                    rating: 4.6,
                    time: "30-40 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOk6Ff7Li_8zuL_JmIdBUEa7zcRPIPVQtpQA&s",
                    restaurant: "Coastal Delights"
                },
                {
                    id: 5,
                    name: "Prawn Biryani",
                    category: "Prawn",
                    description: "Delicious biryani with succulent prawns and spices.",
                    price: 420,
                    rating: 4.8,
                    time: "30-40 mins",
                    image: "https://www.shutterstock.com/image-photo/homemade-prawn-shrimp-biryani-served-600w-1929523517.jpg",
                    restaurant: "Sea Food Hub"
                },
                {
                    id: 6,
                    name: "Chicken Tikka Biryani",
                    category: "Chicken",
                    description: "Biryani with tandoori chicken tikka pieces.",
                    price: 350,
                    rating: 4.4,
                    time: "30-40 mins",
                    image: "https://www.shutterstock.com/image-photo/traditional-chicken-biryani-served-brass-600nw-2622739739.jpg",
                    restaurant: "Tandoori Express"
                },
                {
                    id: 7,
                    name: "Egg Biryani",
                    category: "All",
                    description: "Flavorful biryani with boiled eggs and spices.",
                    price: 180,
                    rating: 4.2,
                    time: "25-35 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmtp-odJWZ3AXqfGzu902MWewOlk7othopzw&s",
                    restaurant: "Spice Kitchen"
                },
                {
                    id: 8,
                    name: "Paneer Biryani",
                    category: "Vegetable",
                    description: "Vegetarian delight with soft paneer cubes.",
                    price: 240,
                    rating: 4.3,
                    time: "25-35 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRVf65WeF5TvRISG_ltIuFljL1yiEXWMB2jQ&s",
                    restaurant: "Vegetarian Delight"
                },
                {
                    id: 9,
                    name: "Lucknowi Biryani",
                    category: "All",
                    description: "Awadhi style biryani with delicate flavors.",
                    price: 400,
                    rating: 4.7,
                    time: "35-45 mins",
                    image: "https://cdn.uengage.io/uploads/23764/image-7464-1766221131.jpg",
                    restaurant: "Awadhi Kitchen"
                },
                {
                    id: 10,
                    name: "Kolkata Biryani",
                    category: "Chicken",
                    description: "Bengali style biryani with potato and egg.",
                    price: 300,
                    rating: 4.6,
                    time: "30-40 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN4fMZnMawKaxIpoOSpTNrVgzp_Oi3vRjLvQ&s",
                    restaurant: "Bengali Spice"
                },
                {
                    id: 11,
                    name: "Schezwan Biryani",
                    category: "Chicken",
                    description: "Spicy Indo-Chinese style biryani.",
                    price: 280,
                    rating: 4.2,
                    time: "25-35 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR09uyXPdK7xyRPl_x_uagpgF4xggRIHtbQlA&s",
                    restaurant: "Chinese Corner"
                },
                {
                    id: 12,
                    name: "Arabian Biryani",
                    category: "Mutton",
                    description: "Middle Eastern style aromatic biryani.",
                    price: 390,
                    rating: 4.7,
                    time: "35-45 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoiaUZWtVoglU8aVGIYZcw33PYAGV2POOW_w&s",
                    restaurant: "Arabian Nights"
                }
            ]
        };
    },

    computed: {
        filteredItems() {
            let items = this.currentCategory === "All"
                ? this.biryaniItems
                : this.biryaniItems.filter(item => item.category === this.currentCategory);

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
            this.greetingMessage = `${this.currentUser}! Craving Biryani?`;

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
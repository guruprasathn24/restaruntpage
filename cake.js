// cake.js - Cake page Vue.js application
import { userAuth, cartManager } from "./firebase-auth.js";

const { createApp } = Vue;

createApp({
    data() {
        return {
            currentUser: "Guest",
            userEmail: "",
            greetingMessage: "Craving Cake?",
            currentCategory: "All",
            searchQuery: "",
            showCart: false,
            showUserMenu: false,
            cart: [],
            cartCount: 0,
            cakeCategories: [
                {
                    id: 1,
                    name: "All",
                    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                },
                {
                    id: 2,
                    name: "Chocolate",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFBhZqritzUS1GSD1hVnCRQ_rXfkImgH9FmA&s"
                },
                {
                    id: 3,
                    name: "Vanilla",
                    image: "https://www.flowersacrossindia.com/cdn/shop/products/FAICAK2017100.jpg?v=1554288288"
                },
                {
                    id: 4,
                    name: "Red Velvet",
                    image: "https://media.istockphoto.com/id/1344684639/photo/delicious-homemade-red-velvet-cake.jpg?s=612x612&w=0&k=20&c=vysz7N11IecZdYQYl2is8PwaKSMKVKF9WNbfDnADEKA="
                },
                {
                    id: 5,
                    name: "Fruit",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQwhfFSRd-aGbQ--IGOOLlbu3PPTqNYp65Hg&s"
                },
                {
                    id: 6,
                    name: "Designer",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGO_7uSPtMZP1nicnXjnPM70md3aXxTQXTRg&s"
                }
            ],
            cakeItems: [
                {
                    id: 1,
                    name: "Chocolate Truffle Cake",
                    category: "Chocolate",
                    description: "Rich chocolate cake with creamy truffle frosting and chocolate shavings.",
                    price: 550,
                    rating: 4.8,
                    time: "45-60 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXSikKFfzJm_-OUXLDeiQmw-aDDT7CijivhA&s",
                    restaurant: "Chocolate Heaven"
                },
                {
                    id: 2,
                    name: "Black Forest Cake",
                    category: "Chocolate",
                    description: "Classic chocolate cake with cherries and whipped cream.",
                    price: 600,
                    rating: 4.7,
                    time: "45-60 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS_MicVOrLXmO1tKfUY1jfhFZ2BUJZixUi5w&s",
                    restaurant: "German Bakery"
                },
                {
                    id: 3,
                    name: "Vanilla Buttercream Cake",
                    category: "Vanilla",
                    description: "Light vanilla sponge with creamy buttercream frosting.",
                    price: 450,
                    rating: 4.5,
                    time: "30-45 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAm19xHTEdglf1tXDiQc10wOdJjZ6mTdTwiQ&s",
                    restaurant: "Buttercream Delights"
                },
                {
                    id: 4,
                    name: "Red Velvet Cake",
                    category: "Red Velvet",
                    description: "Signature red velvet cake with cream cheese frosting.",
                    price: 650,
                    rating: 4.9,
                    time: "45-60 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5_tfJd-K8ey_btwFCt6S9PKxRD0r3YIKjEQ&s",
                    restaurant: "Velvet Cakes"
                },
                {
                    id: 5,
                    name: "Fresh Fruit Cake",
                    category: "Fruit",
                    description: "Vanilla cake topped with fresh seasonal fruits.",
                    price: 500,
                    rating: 4.6,
                    time: "30-45 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT28vFyb1q5-R2l-MRv7NonFZpnaeiP5uqHuA&s",
                    restaurant: "Fruit Fantasy"
                },
                {
                    id: 6,
                    name: "Cheesecake",
                    category: "Vanilla",
                    description: "Creamy New York style cheesecake with strawberry topping.",
                    price: 700,
                    rating: 4.8,
                    time: "45-60 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSii0XJab48yWiLJFjKfCW05jQVZfc2CggeHA&s",
                    restaurant: "Cheesecake Factory"
                },
                {
                    id: 7,
                    name: "Pineapple Cake",
                    category: "Fruit",
                    description: "Moist pineapple cake with pineapple cream frosting.",
                    price: 480,
                    rating: 4.4,
                    time: "30-45 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStbOCi-_M0QF-hqSaC4UbskgL7sqKsopNHRQ&s",
                    restaurant: "Tropical Bakery"
                },
                {
                    id: 8,
                    name: "Coffee Cake",
                    category: "Vanilla",
                    description: "Coffee infused cake with mocha frosting and walnuts.",
                    price: 520,
                    rating: 4.7,
                    time: "30-45 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ66piDceWINBzdfz3o6-mL47tmRP521ON37w&s",
                    restaurant: "Coffee & Cakes"
                },
                {
                    id: 9,
                    name: "Chocolate Mousse Cake",
                    category: "Chocolate",
                    description: "Layers of chocolate cake with light chocolate mousse.",
                    price: 680,
                    rating: 4.9,
                    time: "45-60 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFOdVEfFirfOFkmqChaQ6DAkjyO4EktSSGNg&s",
                    restaurant: "Mousse Masters"
                },
                {
                    id: 10,
                    name: "Birthday Designer Cake",
                    category: "Designer",
                    description: "Custom birthday cake with fondant decorations.",
                    price: 850,
                    rating: 4.8,
                    time: "60-90 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwsAc3XO9o-6vgjMhfS0pcwhACBn4JlzGQMg&s",
                    restaurant: "Designer Cakes Co."
                },
                {
                    id: 11,
                    name: "Caramel Cake",
                    category: "Vanilla",
                    description: "Vanilla cake with layers of caramel and caramel frosting.",
                    price: 580,
                    rating: 4.6,
                    time: "45-60 mins",
                    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                    restaurant: "Caramel Corner"
                },
                {
                    id: 12,
                    name: "Rainbow Cake",
                    category: "Designer",
                    description: "Multi-colored layers with vanilla buttercream.",
                    price: 750,
                    rating: 4.7,
                    time: "60-75 mins",
                    image: "https://images.unsplash.com/photo-1624353365286-3f8d62dadadf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                    restaurant: "Rainbow Bakery"
                },
                {
                    id: 13,
                    name: "Mango Cake",
                    category: "Fruit",
                    description: "Fresh mango flavored cake with mango cream.",
                    price: 530,
                    rating: 4.5,
                    time: "30-45 mins",
                    image: "https://images.unsplash.com/photo-1623334044303-241021148842?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                    restaurant: "Mango Delight"
                },
                {
                    id: 14,
                    name: "Oreo Cake",
                    category: "Chocolate",
                    description: "Chocolate cake with Oreo cookies and cream filling.",
                    price: 620,
                    rating: 4.8,
                    time: "45-60 mins",
                    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                    restaurant: "Cookie Crumble"
                },
                {
                    id: 15,
                    name: "Tiramisu Cake",
                    category: "Vanilla",
                    description: "Italian dessert cake with coffee and mascarpone cheese.",
                    price: 720,
                    rating: 4.9,
                    time: "45-60 mins",
                    image: "https://images.unsplash.com/photo-1571877227200-0c3c3d5ba5dc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                    restaurant: "Italian Desserts"
                },
                {
                    id: 16,
                    name: "Cupcake Box (6 pcs)",
                    category: "Vanilla",
                    description: "Assorted cupcakes - chocolate, vanilla, red velvet.",
                    price: 350,
                    rating: 4.4,
                    time: "20-30 mins",
                    image: "https://images.unsplash.com/photo-1596223575327-99a5be4faf1c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                    restaurant: "Cupcake World"
                }
            ]
        };
    },

    computed: {
        filteredItems() {
            let items = this.currentCategory === "All"
                ? this.cakeItems
                : this.cakeItems.filter(item => item.category === this.currentCategory);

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
            this.greetingMessage = `${this.currentUser}! Craving Cake?`;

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
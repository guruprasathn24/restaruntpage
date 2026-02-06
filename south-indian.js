// south-indian-food.js - South Indian Food page Vue.js application
import { userAuth, cartManager } from "./firebase-auth.js";

const { createApp } = Vue;

createApp({
    data() {
        return {
            currentUser: "Guest",
            userEmail: "",
            greetingMessage: "Craving South Indian Food?",
            currentCategory: "All",
            searchQuery: "",
            showCart: false,
            showUserMenu: false,
            cart: [],
            cartCount: 0,
            southIndianCategories: [
                {
                    id: 1,
                    name: "All",
                    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c291dGglMjBpbmRpYW4lMjBmb29kfGVufDB8fDB8fHww&auto=format&fit=crop&w=600&q=60"
                },
                {
                    id: 2,
                    name: "Dosa",
                    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bWFzYWxhJTIwZG9zYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=600&q=60"
                },
                {
                    id: 3,
                    name: "Idli",
                    image: "https://foodstylistpayalgupta.com/wp-content/uploads/2021/05/Idli.jpg"
                },
                {
                    id: 4,
                    name: "Uttapam",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCSkS9jWhOIpR_TK6TdZSy_3PorLQOsQac1Q&s"
                },
                {
                    id: 5,
                    name: "Vada",
                    image: "https://thumbs.dreamstime.com/b/delicious-south-indian-dish-medu-vada-serving-chutney-sambar-traditional-breakfast-photo-plate-crispy-golden-made-405438088.jpg"
                },
                {
                    id: 6,
                    name: "Rice Meals",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3ZTaLORH2VQIxvC9K9mSvmYnId-xrRIMa5Q&s"
                }
            ],
            southIndianItems: [
                {
                    id: 1,
                    name: "Masala Dosa",
                    category: "Dosa",
                    description: "Crispy rice crepe stuffed with spicy potato filling.",
                    price: 120,
                    rating: 4.7,
                    time: "15-20 mins",
                    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bWFzYWxhJTIwZG9zYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=80",
                    restaurant: "Dosa Corner"
                },
                {
                    id: 2,
                    name: "Rava Masala Dosa",
                    category: "Dosa",
                    description: "Semolina based crispy dosa with potato masala.",
                    price: 140,
                    rating: 4.6,
                    time: "15-20 mins",
                    image: "https://vanitascorner.com/wp-content/uploads/2019/01/Rava-Dosa-696x522.jpg",
                    restaurant: "Dosa Plaza"
                },
                {
                    id: 3,
                    name: "Plain Dosa",
                    category: "Dosa",
                    description: "Classic crispy rice and lentil crepe.",
                    price: 80,
                    rating: 4.3,
                    time: "10-15 mins",
                    image: "https://d2rdhxfof4qmbb.cloudfront.net/wp-content/uploads/2020/12/thumb__1200_0_0_0_auto.jpg",
                    restaurant: "Traditional Kitchen"
                },
                {
                    id: 4,
                    name: "Sada Idli",
                    category: "Idli",
                    description: "Soft steamed rice cakes served with sambar and chutney.",
                    price: 60,
                    rating: 4.4,
                    time: "10-15 mins",
                    image: "https://foodstylistpayalgupta.com/wp-content/uploads/2021/05/Idli.jpg",
                    restaurant: "Idli House"
                },
                {
                    id: 5,
                    name: "Rava Idli",
                    category: "Idli",
                    description: "Semolina idli with mild spices and vegetables.",
                    price: 80,
                    rating: 4.5,
                    time: "10-15 mins",
                    image: "https://media.istockphoto.com/id/1024549286/photo/idly-sambar-or-idli-with-sambhar-and-green-red-chutney-popular-south-indian-breakfast.jpg?s=612x612&w=0&k=20&c=pLE9fkx7E502vOhRZ0bwc6R9z2QgJzhRwd0F-6-nGT0=",
                    restaurant: "MTR Special"
                },
                {
                    id: 6,
                    name: "Onion Uttapam",
                    category: "Uttapam",
                    description: "Thick rice pancake topped with onions and herbs.",
                    price: 90,
                    rating: 4.4,
                    time: "15-20 mins",
                    image: "https://selfiefamily.com/wp-content/uploads/2023/04/Onion-Uttapam.jpg" ,
                    restaurant: "Uttapam Delight"
                },
                {
                    id: 7,
                    name: "Tomato Uttapam",
                    category: "Uttapam",
                    description: "Savory pancake with fresh tomatoes and coriander.",
                    price: 95,
                    rating: 4.3,
                    time: "15-20 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrFhZyZvXqAk0f4TO5lcP8cxp7gv7VfrHoRA&s",
                    restaurant: "Veg Treat"
                },
                {
                    id: 8,
                    name: "Medu Vada",
                    category: "Vada",
                    description: "Crispy lentil donuts served with sambar and chutney.",
                    price: 70,
                    rating: 4.6,
                    time: "10-15 mins",
                    image: "https://thumbs.dreamstime.com/b/delicious-south-indian-dish-medu-vada-serving-chutney-sambar-traditional-breakfast-photo-plate-crispy-golden-made-405438088.jpg",
                    restaurant: "Vada Special"
                },
                {
                    id: 9,
                    name: "Sambar Vada",
                    category: "Vada",
                    description: "Soft vada soaked in flavorful sambar.",
                    price: 85,
                    rating: 4.7,
                    time: "10-15 mins",
                    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg4r3LcXua3S9GaaX5mCG87ZtTKyv70Ce0tZR9WrHu0sb695pXiwTp_LTUI6W5O7fXNtohcMHfNhEA3q9OrsyayDkzccaQ-ImwwA4SLPQzF4yf23gqah84wl3PXs1ZhyphenhyphenDlgeLLcyXaqefo/w1200-h630-p-k-no-nu/Medu_Vada_Sambhar.JPG",
                    restaurant: "Sambar House"
                },
                {
                    id: 10,
                    name: "South Indian Meals",
                    category: "Rice Meals",
                    description: "Complete thali with rice, sambar, rasam, curries and dessert.",
                    price: 180,
                    rating: 4.8,
                    time: "20-25 mins",
                    image: "https://t3.ftcdn.net/jpg/08/23/85/92/360_F_823859281_TaiWjmCWf2xevl4hHuu0r5z25Zs82sH5.jpg",
                    restaurant: "Anand Bhavan"
                },
                {
                    id: 11,
                    name: "Vegetable Rice Meal",
                    category: "Rice Meals",
                    description: "Rice with vegetable curry, sambar, rasam and curd.",
                    price: 160,
                    rating: 4.5,
                    time: "20-25 mins",
                    image: "https://t3.ftcdn.net/jpg/08/23/85/92/360_F_823859281_TaiWjmCWf2xevl4hHuu0r5z25Zs82sH5.jpg",
                    restaurant: "Pure Veg Delight"
                },
                {
                    id: 12,
                    name: "Pongal",
                    category: "All",
                    description: "Comforting rice and lentil dish with pepper and ghee.",
                    price: 100,
                    rating: 4.6,
                    time: "15-20 mins",
                    image: "https://media.assettype.com/deccanherald/2026-01-13/1kp0nowx/Pongal.jpeg?w=1200&h=675&auto=format%2Ccompress&fit=max&enlarge=true",
                    restaurant: "Traditional Special"
                },
                {
                    id: 13,
                    name: "Upma",
                    category: "All",
                    description: "Savory semolina porridge with vegetables and spices.",
                    price: 75,
                    rating: 4.3,
                    time: "10-15 mins",
                    image: "https://t3.ftcdn.net/jpg/04/09/19/10/360_F_409191045_hKZVAPBdUXGuuKhbmi2DbbEktKIY33yb.jpg",
                    restaurant: "Healthy Breakfast"
                },
                {
                    id: 14,
                    name: "Pesarattu",
                    category: "Dosa",
                    description: "Green gram dosa served with ginger chutney.",
                    price: 110,
                    rating: 4.5,
                    time: "15-20 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQtkYbzaf81shVz_HW5H4wJSvR5pIuQOW3zw&s",
                    restaurant: "Andhra Special"
                },
                {
                    id: 15,
                    name: "Set Dosa",
                    category: "Dosa",
                    description: "Soft, fluffy mini dosas served in a set of 3.",
                    price: 130,
                    rating: 4.4,
                    time: "15-20 mins",
                    image: "https://media.istockphoto.com/id/1205482290/photo/masala-dosa-on-banana-leaf-with-both-sambar-and-coconut-chutney-south-indian-vegetarian-snack.jpg?s=612x612&w=0&k=20&c=FcujJMpizSvYEj5-2jspq5woZ4F5HloXuOX33CD1MeI=",
                    restaurant: "Karnataka Kitchen"
                },
                {
                    id: 16,
                    name: "Rava Kichadi",
                    category: "All",
                    description: "Semolina cooked with vegetables and spices.",
                    price: 85,
                    rating: 4.3,
                    time: "10-15 mins",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpIf7bjFJc2gFKcSDu6pImxzCZiWWUfZ7UIg&s",
                    restaurant: "Quick Breakfast"
                }
            ]
        };
    },

    computed: {
        filteredItems() {
            let items = this.currentCategory === "All"
                ? this.southIndianItems
                : this.southIndianItems.filter(item => item.category === this.currentCategory);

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
            this.greetingMessage = `${this.currentUser}! Craving South Indian Food?`;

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
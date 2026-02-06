// firebase-auth.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { 
    getAuth, 
    onAuthStateChanged, 
    signOut,
    updateProfile
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { 
    getFirestore, 
    doc, 
    getDoc,
    setDoc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDymGkPAMLwjWZoETlWONFf0qizEZizv5c",
    authDomain: "login-dfbcb.firebaseapp.com",
    projectId: "login-dfbcb",
    storageBucket: "login-dfbcb.appspot.com",
    messagingSenderId: "1076925952050",
    appId: "1:1076925952050:web:6840132fbe1862fb184c2b"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

class UserAuth {
    constructor() {
        this.currentUser = null;
        this.username = null;
        this.userId = null;
        this.userData = null;
        this.init();
    }

    async init() {
        return new Promise((resolve) => {
            onAuthStateChanged(auth, async (user) => {
                if (user) {
                    this.userId = user.uid;
                    
                    // Get user data from Firestore
                    try {
                        const userRef = doc(db, "users", user.uid);
                        const userSnap = await getDoc(userRef);
                        
                        if (userSnap.exists()) {
                            const userData = userSnap.data();
                            this.username = userData.username || user.displayName || user.email.split('@')[0];
                            this.userData = userData;
                            this.currentUser = user;
                            
                            // Store in localStorage for quick access
                            localStorage.setItem('currentUser', this.username);
                            localStorage.setItem('userEmail', user.email);
                            localStorage.setItem('userId', user.uid);
                            localStorage.setItem('isLoggedIn', 'true');
                            
                            // Store member since date
                            if (userData.createdAt) {
                                const joinDate = userData.createdAt.toDate ? 
                                    userData.createdAt.toDate() : 
                                    new Date(userData.createdAt);
                                localStorage.setItem('memberSince', joinDate.toISOString());
                            }
                            
                            // Store user profile data
                            localStorage.setItem('userProfile', JSON.stringify(userData));
                        } else {
                            // Create user document if doesn't exist
                            const newUserData = {
                                username: user.displayName || user.email.split('@')[0],
                                email: user.email,
                                createdAt: new Date(),
                                profile: {
                                    phone: '',
                                    address: '',
                                    city: 'Coimbatore',
                                    state: 'Tamil Nadu'
                                }
                            };
                            await setDoc(userRef, newUserData);
                            this.username = newUserData.username;
                            this.userData = newUserData;
                            localStorage.setItem('currentUser', this.username);
                            localStorage.setItem('userProfile', JSON.stringify(newUserData));
                        }
                    } catch (error) {
                        console.error("Error fetching user data:", error);
                    }
                } else {
                    // Check localStorage for cached user
                    const cachedUser = localStorage.getItem('currentUser');
                    if (cachedUser) {
                        this.username = cachedUser;
                    } else {
                        this.username = 'Guest';
                        localStorage.setItem('currentUser', 'Guest');
                    }
                    localStorage.setItem('isLoggedIn', 'false');
                }
                resolve();
            });
        });
    }

    getUsername() {
        return this.username || localStorage.getItem('currentUser') || 'Guest';
    }

    getUserId() {
        return this.userId || localStorage.getItem('userId');
    }

    getUserData() {
        try {
            return JSON.parse(localStorage.getItem('userProfile')) || null;
        } catch {
            return null;
        }
    }

    isLoggedIn() {
        return localStorage.getItem('isLoggedIn') === 'true';
    }

    async updateProfile(profileData) {
        try {
            const userId = this.getUserId();
            if (!userId) throw new Error("User not logged in");
            
            const userRef = doc(db, "users", userId);
            await updateDoc(userRef, {
                ...profileData,
                updatedAt: new Date()
            });
            
            // Update local storage
            const currentProfile = this.getUserData() || {};
            const updatedProfile = { ...currentProfile, ...profileData };
            localStorage.setItem('userProfile', JSON.stringify(updatedProfile));
            
            return true;
        } catch (error) {
            console.error("Error updating profile:", error);
            return false;
        }
    }

    async logout() {
        try {
            await signOut(auth);
            localStorage.removeItem('currentUser');
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userId');
            localStorage.removeItem('memberSince');
            localStorage.removeItem('userProfile');
            localStorage.removeItem('cart');
            localStorage.setItem('isLoggedIn', 'false');
            window.location.href = 'Login.html';
        } catch (error) {
            console.error("Logout error:", error);
        }
    }
}

// Cart Management Functions
const cartManager = {
    getCartKey() {
        const userId = localStorage.getItem('userId') || 'guest';
        return `cart_${userId}`;
    },

    getCart() {
        const cartKey = this.getCartKey();
        const cart = localStorage.getItem(cartKey);
        return cart ? JSON.parse(cart) : [];
    },

    saveCart(cart) {
        const cartKey = this.getCartKey();
        localStorage.setItem(cartKey, JSON.stringify(cart));
    },

    addToCart(item) {
        const cart = this.getCart();
        const existingItemIndex = cart.findIndex(cartItem => 
            cartItem.id === item.id && cartItem.restaurant === item.restaurant
        );
        
        if (existingItemIndex > -1) {
            cart[existingItemIndex].quantity += item.quantity || 1;
        } else {
            cart.push({
                ...item,
                quantity: item.quantity || 1,
                addedAt: new Date().toISOString()
            });
        }
        
        this.saveCart(cart);
        return cart;
    },

    removeFromCart(itemId) {
        const cart = this.getCart();
        const updatedCart = cart.filter(item => item.id !== itemId);
        this.saveCart(updatedCart);
        return updatedCart;
    },

    updateQuantity(itemId, newQuantity) {
        const cart = this.getCart();
        const itemIndex = cart.findIndex(item => item.id === itemId);
        
        if (itemIndex > -1) {
            if (newQuantity <= 0) {
                cart.splice(itemIndex, 1);
            } else {
                cart[itemIndex].quantity = newQuantity;
            }
            this.saveCart(cart);
        }
        
        return cart;
    },

    clearCart() {
        const cartKey = this.getCartKey();
        localStorage.removeItem(cartKey);
        return [];
    },

    getCartCount() {
        const cart = this.getCart();
        return cart.reduce((total, item) => total + item.quantity, 0);
    },

    getCartTotal() {
        const cart = this.getCart();
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
};

// Create and export a singleton instance
const userAuth = new UserAuth();
export { userAuth, cartManager };
import {
    collection,
    query,
    where,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Slide functions for form switching
function slideSignup() {
    const formContainer = document.getElementById("form-container");
    formContainer.style.transform = "translateX(-50%)";
}

function slideLogin() {
    const formContainer = document.getElementById("form-container");
    formContainer.style.transform = "translateX(0)";
}

// Make functions globally available
window.slideSignup = slideSignup;
window.slideLogin = slideLogin;

// Initialize form position on load
window.addEventListener("load", () => {
    slideLogin();
    // Adjust form height on mobile
    if (window.innerWidth <= 768) {
        const formBox = document.getElementById("form-box");
        formBox.style.height = window.innerHeight + "px";
    }
});

// Handle window resize
window.addEventListener("resize", () => {
    if (window.innerWidth <= 768) {
        const formBox = document.getElementById("form-box");
        formBox.style.height = window.innerHeight + "px";
    }
});

// Form elements
const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");

const usernameInput = document.getElementById("username-signup");
const usernameError = document.getElementById("username-error");

const emailInput = document.getElementById("email-signup");
const emailError = document.getElementById("email-error");

const passwordInput = document.getElementById("password-signup");
const passwordError = document.getElementById("password-error");

// Username validation
usernameInput.addEventListener("input", async () => {
    const username = usernameInput.value.trim();
    usernameError.textContent = "";

    if (username.length === 0) return;

    if (username.length < 3) {
        usernameError.textContent = "Username must be at least 3 characters";
        return;
    }

    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        usernameError.textContent = "Only letters, numbers, and underscores allowed";
        return;
    }

    try {
        if (!window.db) {
            console.error("Firestore not initialized");
            return;
        }

        const usernameDocRef = window.doc(window.db, "usernames", username);
        const usernameSnap = await window.getDoc(usernameDocRef);

        if (usernameSnap.exists()) {
            usernameError.textContent = "Username already taken!";
        }
    } catch (error) {
        console.error("Username check error:", error);
    }
});

// Email validation
emailInput.addEventListener("input", async () => {
    emailError.textContent = "";
    const email = emailInput.value.trim();

    if (email.length === 0) return;

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        emailError.textContent = "Invalid email format";
        return;
    }

    try {
        if (!window.db) {
            console.error("Firestore not initialized");
            return;
        }

        const q = query(
            collection(window.db, "users"),
            where("email", "==", email)
        );

        const result = await getDocs(q);

        if (!result.empty) {
            emailError.textContent = "Email already registered!";
        }
    } catch (error) {
        console.error("Email check error:", error);
    }
});

// Password validation
passwordInput.addEventListener("input", () => {
    const password = passwordInput.value;
    passwordError.textContent = "";

    if (password.length === 0) return;

    if (password.length < 8) {
        passwordError.textContent = "Minimum 8 characters required";
    } else if (!/[A-Z]/.test(password)) {
        passwordError.textContent = "At least one uppercase letter";
    } else if (!/[a-z]/.test(password)) {
        passwordError.textContent = "At least one lowercase letter";
    } else if (!/[0-9]/.test(password)) {
        passwordError.textContent = "At least one number";
    } else if (!/[@#$%!&*]/.test(password)) {
        passwordError.textContent = "At least one special character (@#$%!&*)";
    }
});

// Signup form submission
signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    console.log("Signup form submitted");

    if (!document.getElementById("agree-terms").checked) {
        alert("Please accept the Terms & Conditions first!");
        return;
    }

    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Show loading state
    const submitBtn = document.getElementById("signup-btn");
    const originalText = submitBtn.textContent;
    const originalHTML = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<span class="spinner"></span> Creating Account...';
    submitBtn.disabled = true;

    // Final validation
    let hasError = false;
    
    if (username.length === 0) {
        usernameError.textContent = "Username is required";
        hasError = true;
    }

    if (email.length === 0) {
        emailError.textContent = "Email is required";
        hasError = true;
    }

    if (password.length < 8) {
        passwordError.textContent = "Password must be at least 8 characters";
        hasError = true;
    }

    if (hasError) {
        submitBtn.innerHTML = originalHTML;
        submitBtn.disabled = false;
        return;
    }

    try {
        console.log("Starting signup process...");
        
        // Check if Firebase is initialized
        if (!window.auth || !window.db) {
            throw new Error("Firebase not initialized. Please refresh the page.");
        }
        
        // Check if username exists
        console.log("Checking username:", username);
        const usernameDocRef = window.doc(window.db, "usernames", username);
        const usernameSnap = await window.getDoc(usernameDocRef);

        if (usernameSnap.exists()) {
            usernameError.textContent = "Username already taken!";
            submitBtn.innerHTML = originalHTML;
            submitBtn.disabled = false;
            return;
        }

        console.log("Username available, checking email...");

        // Check if email exists
        const q = query(
            collection(window.db, "users"),
            where("email", "==", email)
        );

        const result = await getDocs(q);

        if (!result.empty) {
            emailError.textContent = "Email already registered!";
            submitBtn.innerHTML = originalHTML;
            submitBtn.disabled = false;
            return;
        }

        console.log("Creating Firebase Auth user...");

        // Create user with Firebase Auth
        const userCredential = await window.createUserWithEmailAndPassword(
            window.auth, 
            email, 
            password
        );
        
        const user = userCredential.user;
        console.log("Auth user created successfully:", user.uid);

        // Save username mapping
        console.log("Saving username mapping...");
        await window.setDoc(usernameDocRef, { 
            uid: user.uid,
            email: email,
            createdAt: new Date() 
        });

        // Save user data to Firestore
        console.log("Saving user data to Firestore...");
        await window.setDoc(window.doc(window.db, "users", user.uid), {
            uid: user.uid,
            username: username,
            email: email,
            createdAt: new Date(),
            updatedAt: new Date()
        });

        // Store user data in localStorage
        localStorage.setItem('currentUser', username);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userId', user.uid);
        localStorage.setItem('isLoggedIn', 'true');

        console.log("Registration completed successfully!");
        
        // Show success message
        submitBtn.innerHTML = '<span class="success-check">✓</span> Success! Redirecting...';
        submitBtn.style.backgroundColor = "#00B894";
        
        setTimeout(() => {
            alert("Registration Successful! Welcome to LaunchSite!");
            window.location.href = "home.html";
        }, 1500);

    } catch (err) {
        console.error("SIGNUP ERROR DETAILS:");
        console.error("Error code:", err.code);
        console.error("Error message:", err.message);
        console.error("Full error:", err);
        
        // Reset button state
        submitBtn.innerHTML = originalHTML;
        submitBtn.disabled = false;
        
        // Show specific error messages
        if (err.code === 'auth/email-already-in-use') {
            emailError.textContent = "This email is already registered";
            alert("This email is already registered. Please use a different email or try logging in.");
        } else if (err.code === 'auth/weak-password') {
            passwordError.textContent = "Password is too weak";
            alert("Password is too weak. Please use a stronger password with at least 8 characters including uppercase, lowercase, numbers, and special characters.");
        } else if (err.code === 'auth/invalid-email') {
            emailError.textContent = "Invalid email format";
            alert("Invalid email format. Please enter a valid email address.");
        } else if (err.code === 'auth/operation-not-allowed') {
            alert("Email/password accounts are not enabled. Please contact support.");
        } else if (err.code === 'permission-denied') {
            alert("Database permission denied. Please check Firestore security rules or contact administrator.");
        } else if (err.message.includes("Firebase not initialized")) {
            alert("Firebase not initialized. Please refresh the page and try again.");
        } else {
            alert("Sign Up Failed: " + err.message);
        }
    }
});

// Login form submission
loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    console.log("Login form submitted");
    
    let identifier = document.getElementById("email-login").value.trim();
    const password = document.getElementById("password-login").value;
    
    // Show loading state
    const loginBtn = loginForm.querySelector('.submit-btn');
    const originalText = loginBtn.textContent;
    loginBtn.textContent = 'Signing In...';
    loginBtn.disabled = true;

    try {
        if (!window.auth || !window.db) {
            throw new Error("Firebase not initialized. Please refresh the page.");
        }
        
        let username = identifier;
        let email = identifier;

        // If identifier doesn't contain @, assume it's a username
        if (!identifier.includes("@")) {
            console.log("Identifier is username:", identifier);
            const ref = window.doc(window.db, "usernames", identifier);
            const snap = await window.getDoc(ref);

            if (!snap.exists()) {
                alert("Username not found. Please check your username or use email instead.");
                loginBtn.textContent = originalText;
                loginBtn.disabled = false;
                return;
            }

            const userData = snap.data();
            email = userData.email;
            username = identifier;
            
            console.log("Found email for username:", email);
        } else {
            console.log("Identifier is email:", identifier);
            // If it's an email, we need to get the username
            const q = query(
                collection(window.db, "users"),
                where("email", "==", email)
            );
            
            const result = await getDocs(q);
            if (!result.empty) {
                const userData = result.docs[0].data();
                username = userData.username;
                console.log("Found username for email:", username);
            }
        }

        console.log("Attempting to sign in with email:", email);
        
        // Sign in with Firebase Auth
        await window.signInWithEmailAndPassword(window.auth, email, password);

        // Store user data in localStorage
        localStorage.setItem('currentUser', username);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('isLoggedIn', 'true');

        console.log("Login successful!");
        
        // Show success and redirect
        loginBtn.textContent = 'Success! Redirecting...';
        loginBtn.style.backgroundColor = "#00B894";
        
        setTimeout(() => {
            alert("Login Successful! Welcome back!");
            window.location.href = "home.html";
        }, 1000);

    } catch (err) {
        console.error("LOGIN ERROR DETAILS:");
        console.error("Error code:", err.code);
        console.error("Error message:", err.message);
        
        // Reset button state
        loginBtn.textContent = originalText;
        loginBtn.disabled = false;
        
        // Show specific error messages
        if (err.code === 'auth/user-not-found') {
            alert("User not found. Please check your email/username or create a new account.");
        } else if (err.code === 'auth/wrong-password') {
            alert("Incorrect password. Please try again.");
        } else if (err.code === 'auth/invalid-credential') {
            alert("Invalid login credentials. Please check your email/username and password.");
        } else if (err.code === 'auth/too-many-requests') {
            alert("Too many failed login attempts. Please try again later.");
        } else {
            alert("Login Failed: " + err.message);
        }
    }
});
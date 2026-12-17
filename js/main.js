// Campus Connect JavaScript

console.log("Campus Connect is running!");
// Registration Form
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (event) {
        console.log("Registration form submitted!");
        event.preventDefault();

        const fullName = document.getElementById("fullname").value;
        const email = document.getElementById("reg-email").value;
        const password = document.getElementById("reg-password").value;
        const department = document.getElementById("department").value;
        const semester = document.getElementById("semester").value;

        const message = document.getElementById("registerMessage");

        try {
            const response = await fetch("http://localhost:5000/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    fullName,
                    email,
                    password,
                    department,
                    semester
                })
            });

            const data = await response.json();

            if (response.ok) {
                message.textContent = "Account created successfully!";
                message.style.color = "green";
                registerForm.reset();
            } else {
                message.textContent = data.message || "Registration failed.";
                message.style.color = "red";
            }

        } catch (error) {
            message.textContent = "Cannot connect to server. Please try again.";
            message.style.color = "red";
            console.error(error);
        }
    });
}
// Login Form
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const email = document.getElementById("login-email").value;
        const password = document.getElementById("login-password").value;

        const message = document.getElementById("loginMessage");

        try {
            const response = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });

            const data = await response.json();
            console.log("Login response:", data);

            if (response.ok) {
                localStorage.setItem("token", data.token);

                message.textContent = "Login successful!";
                message.style.color = "green";

                window.location.href = "dashboard.html";
            } else {
                message.textContent = data.message || "Invalid email or password.";
                message.style.color = "red";
            }

        } catch (error) {
            message.textContent = "Cannot connect to server.";
            message.style.color = "red";
            console.error(error);
        }
    });
}

// Load Logged-in Student Information
const welcomeName = document.getElementById("welcomeName");

if (welcomeName) {
    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "login.html";
    } else {
        fetch("http://localhost:5000/api/auth/me", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        })
        .then(response => {
            if (!response.ok) {
                throw new Error("Authentication failed");
            }
            return response.json();
        })
        .then(data => {
            welcomeName.textContent = `Hello, ${data.user.fullName}! 👋`;
            const profileInitial = document.getElementById("profileInitial");
const profileShortcutName = document.getElementById("profileShortcutName");

if (profileInitial) {
    profileInitial.textContent = data.user.fullName.charAt(0).toUpperCase();
}

if (profileShortcutName) {
    profileShortcutName.textContent = data.user.fullName;
}
     const studentDetails = document.getElementById("studentDetails");

if (studentDetails) {
    studentDetails.textContent =
        `${data.user.department} | ${data.user.semester} Semester`;
}
        })
        .catch(error => {
            localStorage.removeItem("token");
            window.location.href = "login.html";
        });
    }
}
// Logout Functionality
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        localStorage.removeItem("token");

        window.location.href = "login.html";
    });
}
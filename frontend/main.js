// Get all the form and button elements
const loginFormContent = document.getElementById('login-form-content');
const signupFormContent = document.getElementById('signup-form-content');

const showSignupBtn = document.getElementById('show-signup');
const showLoginBtn = document.getElementById('show-login');

const loginContainer = document.getElementById('login-form');
const signupContainer = document.getElementById('signup-form');

// Function to handle form toggling
showSignupBtn.addEventListener('click', (e) => {
    e.preventDefault();
    loginContainer.classList.add('hidden');
    signupContainer.classList.remove('hidden');
});

showLoginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    signupContainer.classList.add('hidden');
    loginContainer.classList.remove('hidden');
});

// Function to show a toast message
function showToast(message, isError = false) {
    const toast = document.createElement('div');
    toast.classList.add('toast');
    if (isError) {
        toast.classList.add('error');
    }
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('show');
    }, 100); // Small delay to trigger CSS transition

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 500); // Match CSS transition duration
    }, 3000); // How long the toast stays visible (3 seconds)
}

// Handle Login Form Submission
loginFormContent.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
        const res = await fetch('http://localhost:5001/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
        if (res.ok) {
            localStorage.setItem('token', data.token);
            window.location.href = 'dashboard.html';
        } else {
            showToast(data.msg, true); // Show error toast
        }
    } catch (err) {
        showToast('An error occurred. Please try again.', true);
        console.error(err);
    }
});

// Handle Signup Form Submission
signupFormContent.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const role = e.target.role.value;

    try {
        const res = await fetch('http://localhost:5001/api/auth/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password, role }),
        });

        const data = await res.json();
        if (res.ok) {
            showToast('Signup successful! Redirecting to dashboard...');
            // Assuming the backend returns a token on successful signup
            localStorage.setItem('token', data.token); 
            // Now, redirect without waiting for user interaction
            window.location.href = 'dashboard.html';
        } else {
            showToast(data.msg, true);
        }
    } catch (err) {
        showToast('An error occurred. Please try again.', true);
        console.error(err);
    }
});
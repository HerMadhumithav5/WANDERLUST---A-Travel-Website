document.getElementById('login').addEventListener('submit', function(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    alert(`Login attempted with email: ${email}`);
    // Add actual login logic here
});

document.getElementById('signup').addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    alert(`Signup attempted with email: ${email} and name: ${name}`);
    // Add actual signup logic here
});

document.getElementById('forgot-password').addEventListener('submit', function(event) {
    event.preventDefault();
    const email = document.getElementById('forgot-email').value;
    alert(`Password reset requested for email: ${email}`);
    // Add actual password reset logic here
});

function showForm(formId) {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('signup-form').style.display = 'none';
    document.getElementById('forgot-password-form').style.display = 'none';
    document.getElementById(formId).style.display = 'block';
}

const form = document.getElementById("registrationForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const formMessage = document.getElementById("formMessage");

function validateFullName() {
    const value = fullName.value.trim();
    const message = document.getElementById("fullNameMessage");

    if (value.length < 2) {
        showError(fullName, message, "Họ và tên phải có ít nhất 2 ký tự.");
        return false;
    }

    showSuccess(fullName, message);
    return true;
}
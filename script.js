"use strict";

// رسالة تسجيل الدخول
function loginMessage(event) {
    if (event) event.preventDefault();
    alert("Welcome back to Sumer Cinema! It's not connected to a database yet, so this feature will be available soon.");
    window.location.href = "index.html";
}

// رسالة إنشاء حساب جديد
function signupMessage(event) {
    if (event) event.preventDefault();
    alert("Account created successfully! It's not connected to a database yet, so this feature will be available soon.");
    window.location.href = "signin.html";
}

// رسالة تأكيد حجز التذكرة
function bookingMessage(event) {
    if (event) event.preventDefault();
    alert("Your ticket has been booked successfully! It's not connected to a database yet, so this feature will be available soon.");
    if (event && event.target) event.target.reset();
}
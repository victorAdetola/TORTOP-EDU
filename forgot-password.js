
import { auth } from "./app.js";

import {
    sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";


const recoveryForm = document.getElementById("login-form");
const recoveryButton = document.getElementById("login-button");
const recoveryMessage = document.getElementById("login-message");


recoveryForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    recoveryMessage.textContent = "";

    recoveryButton.disabled = true;
    recoveryButton.textContent = "Sending...";

    try {

        await sendPasswordResetEmail(auth, email);

        recoveryMessage.textContent =
            "If an account exists with this email, a password reset link has been sent. Please check your inbox.";

        recoveryMessage.style.color = "green";

        recoveryForm.reset();

    } catch (error) {

        console.error("Password recovery error:", error);

        if (error.code === "auth/invalid-email") {

            recoveryMessage.textContent =
                "Please enter a valid email address.";

        } else if (error.code === "auth/too-many-requests") {

            recoveryMessage.textContent =
                "Too many requests. Please try again later.";

        } else if (error.code === "auth/network-request-failed") {

            recoveryMessage.textContent =
                "Network error. Please check your internet connection.";

        } else {

            recoveryMessage.textContent =
                "Unable to process your request. Please try again.";

        }

        recoveryMessage.style.color = "red";

    } finally {

        recoveryButton.disabled = false;
        recoveryButton.textContent = "Send Reset Link";

    }

});

const loadButton = document.getElementById("loadButton");
const loader = document.getElementById("loader");

const toast = document.getElementById("toast");

const noteForm = document.getElementById("noteForm");
const noteInput = document.getElementById("noteInput");

const validationMessage =
    document.getElementById("validationMessage");

let toastTimer;

// Function to show toast notification
function showToast(text, type = "success") {

    clearTimeout(toastTimer);

    toast.textContent = text;

    if (type === "error") {
        toast.className = "toast show error-toast";
    } else {
        toast.className = "toast show";
    }

    toastTimer = setTimeout(() => {
        toast.className = "toast";
    }, 2800);
}

// Loading button effect
loadButton.addEventListener("click", () => {

    loadButton.disabled = true;
    loadButton.textContent = "Loading...";

    loader.classList.add("show");

    setTimeout(() => {

        loader.classList.remove("show");

        loadButton.disabled = false;
        loadButton.textContent = "Start Loading";

        showToast("Content loaded successfully!");

    }, 1800);

});

// Success toast
document.getElementById("successButton")
    .addEventListener("click", () => {

        showToast("Success! Your action was completed.");

    });

// Error toast
document.getElementById("errorButton")
    .addEventListener("click", () => {

        showToast("Oops! Something went wrong.", "error");

    });

// Input validation
noteForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const value = noteInput.value.trim();

    if (value === "") {

        validationMessage.textContent =
            "Please enter a message. This field cannot be empty.";

        validationMessage.className = "validation error";

        noteInput.focus();
        return;
    }

    if (value.length < 3) {

        validationMessage.textContent =
            "Message must contain at least 3 characters.";

        validationMessage.className = "validation error";

        noteInput.focus();
        return;
    }

    validationMessage.textContent =
        "Your message has been submitted successfully.";

    validationMessage.className = "validation success";

    showToast("Message submitted successfully!");

    noteForm.reset();

});

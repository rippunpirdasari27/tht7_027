document.addEventListener("DOMContentLoaded", function () {

    let form = document.getElementById("contactForm");

    let nameInput = document.getElementById("name");
    let emailInput = document.getElementById("email");
    let messageInput = document.getElementById("message");

    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let messageError = document.getElementById("messageError");

    let successMessage = document.getElementById("successMessage");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        let valid = true;
        successMessage.style.display = "none";

        let nama = nameInput.value.trim();
        if (nama.length === 0) {
            nameError.textContent = "Nama harus diisi";
            nameError.style.color = "red";
            nameInput.style.border = "2px solid red";
            valid = false;
        } else {
            nameError.textContent = "";
            nameInput.style.border = "1px solid #ccc";
        }

        let email = emailInput.value.trim();
        if (email.length === 0) {
            emailError.textContent = "Email harus diisi";
            emailError.style.color = "red";
            emailInput.style.border = "2px solid red";
            valid = false;
        } else {
            emailError.textContent = "";
            emailInput.style.border = "1px solid #ccc";
        }

        let pesan = messageInput.value.trim();
        if (pesan.length === 0) {
            messageError.textContent = "Pesan tidak boleh kosong";
            messageError.style.color = "red";
            messageInput.style.border = "2px solid red";
            valid = false;
        } else {
            messageError.textContent = "";
            messageInput.style.border = "1px solid #ccc";
        }

        if (!valid) {
            return;
        }

        successMessage.textContent = "Pesan berhasil dikirim!";
        successMessage.style.color = "green";
        successMessage.style.display = "block";

        form.reset();
    });

});

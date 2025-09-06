document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        alert("Por favor, completa todos los campos.");
        return;
    }

    alert(`Gracias por contactarnos, ${name}. Tu mensaje ha sido enviado.`);
    this.reset();
});
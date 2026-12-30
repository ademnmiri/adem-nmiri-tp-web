

let formulaire = document.getElementById("contactForm");

formulaire.addEventListener("submit", function(event) {

    event.preventDefault();

    let nom = document.getElementById("nom").value;

    let resultat = document.getElementById("resultat");

    resultat.textContent = "Merci " + nom + " ! Votre message a été envoyé.";

    formulaire.reset();

});



let input = document.getElementById("tache");
let bouton = document.getElementById("ajouter");
let liste = document.getElementById("liste");
let message = document.getElementById("message");

bouton.addEventListener("click", ajouterTache);

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        ajouterTache();
    }
});

function ajouterTache() {

    let texte = input.value.trim();

    if (texte === "") {
        message.textContent = "Veuillez écrire une tâche !";
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = texte;

    span.addEventListener("click", function() {
        li.classList.toggle("terminee");
    });

    let supprimer = document.createElement("button");
    supprimer.textContent = "Supprimer";
    supprimer.className = "supprimer";

    supprimer.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(supprimer);

    liste.appendChild(li);

    input.value = "";
    message.textContent = "";
}

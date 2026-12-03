// Ce que le programme doit retenir
let memoire = 100;
let enPause = false;

// Les éléments de la page, retrouvés par leur id
const compteur = document.querySelector("#compteur");
const boutonPause = document.querySelector("#btn-pause");

// Enlève 5 % de mémoire, sauf en pause
function effacer() {
  if (enPause) return;
  memoire = Math.max(0, memoire - 5);
  compteur.textContent = memoire;
}

// Au clic : on inverse l'état et on change le texte du bouton
boutonPause.addEventListener("click", () => {
  enPause = !enPause;
  boutonPause.textContent = enPause
    ? "Reprendre l'effacement"
    : "Mettre en pause l'effacement";
});

// Lance effacer() toutes les 4 secondes
setInterval(effacer, 4000);
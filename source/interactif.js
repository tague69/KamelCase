const oeuvres = [
  { titre: "Œuvre A", memoire: 100 },
  { titre: "Œuvre B", memoire: 60 },
  { titre: "Œuvre C", memoire: 80 },
];
let enPause = false;

const compteur = document.querySelector("#compteur");
const boutonPause = document.querySelector("#btn-pause");
const liste = document.querySelector("#liste");

function moyenne() {
  let total = 0;
  for (const oeuvre of oeuvres) {
    total += oeuvre.memoire;
  }
  return Math.round(total / oeuvres.length);
}

function afficher() {
  compteur.textContent = moyenne();
  liste.textContent = "";
  for (const oeuvre of oeuvres) {
    const ligne = document.createElement("li");
    ligne.textContent = `${oeuvre.titre} : ${oeuvre.memoire} %`;
    liste.append(ligne);
  }
}

function effacer() {
  if (enPause) return;
  for (const oeuvre of oeuvres) {
    oeuvre.memoire = Math.max(0, oeuvre.memoire - 5);
  }
  afficher();
}

boutonPause.addEventListener("click", () => {
  enPause = !enPause;
  boutonPause.textContent = enPause
    ? "Reprendre l'effacement"
    : "Mettre en pause l'effacement";
});

afficher();
setInterval(effacer, 4000);
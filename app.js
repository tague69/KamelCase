const app = document.getElementById("app");

const salles = {
  accueil: {
    titre: "Musée 2046",
    description: "Bienvenue dans l'exposition. Choisis une salle pour explorer.",
    prochaine: "salle-1"
  },
  "salle-1": {
    titre: "Salle 1 — Mémoire numérique",
    description: "Archives, traces et souvenirs conservés dans le temps.",
    prochaine: "salle-2"
  },
  "salle-2": {
    titre: "Salle 2 — Horizons futurs",
    description: "Scénarios, créations et visions collectives.",
    prochaine: "accueil"
  }
};

function afficherSalle(idSalle) {
  const salle = salles[idSalle];
  if (!salle) return;

  app.innerHTML = `
    <section>
      <h1>${salle.titre}</h1>
      <p>${salle.description}</p>
      <nav>
        <button data-salle="accueil">Accueil</button>
        <button data-salle="salle-1">Salle 1</button>
        <button data-salle="salle-2">Salle 2</button>
        <button data-salle="${salle.prochaine}">Suivant</button>
      </nav>
    </section>
  `;
}

app.addEventListener("click", (event) => {
  const bouton = event.target.closest("button[data-salle]");
  if (!bouton) return;

  const cible = bouton.getAttribute("data-salle");
  afficherSalle(cible);
});

afficherSalle("accueil");
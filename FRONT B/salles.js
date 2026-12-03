
function afficherSalle(conteneur, salle) {

    conteneur.innerHTML = `
        <section class="salles">
            <h2>${salle.nom}</h2>
            <p>${salle.description}</p>

            <label for="tri">Trier les œuvres :</label>
            <select id="tri">
                <option value="ancien">De la plus ancienne à la plus récente</option>
                <option value="recent">De la plus récente à la plus ancienne</option>
            </select>

            <div class="oeuvres" id="liste-oeuvres"></div>
        </section>
    `;

    const liste = document.getElementById("liste-oeuvres");
    const tri = document.getElementById("tri");

    function afficherOeuvres(ordre) {

        let oeuvresTriees = [...salle.oeuvres];

        if (ordre === "recent") {
            oeuvresTriees.sort((a, b) => b.annee - a.annee);
        } else {
            oeuvresTriees.sort((a, b) => a.annee - b.annee);
        }

        liste.innerHTML = oeuvresTriees.map(oeuvre => `
            <article class="oeuvre">

                ${oeuvre.image
                    ? `<img src="${oeuvre.image}" alt="${oeuvre.titre}">`
                    : `<div class="image-defaut">Aucune image disponible</div>`
                }

                <h3>${oeuvre.titre}</h3>
                <p>Année : ${oeuvre.annee}</p>
                <p>${oeuvre.description}</p>

            </article>
        `).join("");
    }

    afficherOeuvres("ancien");

    tri.addEventListener("change", function() {
        afficherOeuvres(tri.value);
    });
}


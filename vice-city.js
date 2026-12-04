<link rel="stylesheet" href="./affichage.css"></link>
// 1. Définissez votre suite de touches (sensible à la casse pour les lettres)
const secretCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight', 'b', 'a'];
let userInput = [];

document.addEventListener('keydown', (event) => {
  // Ignore si l'utilisateur tape dans un champ de formulaire
  if (['INPUT', 'TEXTAREA'].includes(event.target.tagName)) return;

  // Ajoute la touche pressée à la liste
  userInput.push(event.key);

  // Ne garde que les X dernières touches (où X = longueur du code secret)
  userInput = userInput.slice(-secretCode.length);

  // Vérifie si la suite correspond au code secret
  if (userInput.join('') === secretCode.join('')) {
    activerModeSecret();
    userInput = []; // Réinitialise après succès
  }
});

function activerModeSecret() {
  // Ajoute ou retire une classe CSS sur le <body>
  document.body.classList.toggle('secret-mode');
  console.log('Code activé !');
}

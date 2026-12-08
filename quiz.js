/* ==========================================
   1. DECLARATION DU TABLEAU DES QUESTIONS
========================================== */
// Création d'un tableau contenant les questions du quiz
const quiz = [
  // Première question : catégorie Social Media
  {
    category: "Social Media", // Catégorie de la question
    q: "Quelle plateforme est principalement connue pour le partage de photos et de vidéos courtes ?",
    // q représente l'énoncé de la question
    options: ["Instagram", "LinkedIn", "GitHub"],
    // Tableau contenant les propositions de réponse
    correct: 0
    // Indice de la bonne réponse dans le tableau options
    // 0 = Instagram, 1 = LinkedIn, 2 = GitHub
  },
  // Deuxième question
  {
    category: "Social Media",
    q: "Quel est l’objectif principal d’un hashtag (#) sur les réseaux sociaux ?",
    options: [
      "Supprimer une publication",
      "Regrouper les contenus autour d’un thème",
      "Envoyer un message privé"
    ],
    correct: 1
  },
  // Troisième question
  {
    category: "Social Media",
    q: "Quel réseau social est particulièrement orienté vers le monde professionnel ?",
    options: ["TikTok", "Snapchat", "LinkedIn"],
    correct: 2
  },
  // Quatrième question : catégorie Sport
  {
    category: "Sport",
    q: "Combien de joueurs d’une même équipe sont présents sur le terrain au début d’un match de football ?",
    options: ["11", "9", "7"],
    correct: 0
  },
  // Cinquième question
  {
    category: "Sport",
    q: "Combien de points vaut un panier marqué derrière la ligne des trois points au basketball ?",
    options: ["1 point", "3 points", "2 points"],
    correct: 1
  },
  // Sixième question
  {
    category: "Sport",
    q: "Quel sport se pratique avec une raquette et un volant ?",
    options: ["Tennis", "Padel", "Badminton"],
    correct: 2
  },
  // Septième question : catégorie Music
  {
    category: "Music",
    q: "Combien de notes contient une gamme diatonique classique ?",
    options: ["7", "5", "8"],
    correct: 0
  },
  // Huitième question
  {
    category: "Music",
    q: "Quel instrument possède généralement six cordes ?",
    options: ["Piano", "Guitare", "Flûte"],
    correct: 1
  },
  // Neuvième question
  {
    category: "Music",
    q: "Quel appareil permet d’amplifier le son d’un instrument électrique ?",
    options: ["Micro-ondes", "Imprimante", "Amplificateur"],
    correct: 2
  },
  // Dixième question
  {
    category: "Music",
    q: "Quel symbole musical indique généralement le silence sur une partition ?",
    options: ["Le soupir", "Le dièse", "La clé de sol"],
    correct: 0
  }
]; // Fin du tableau quiz
/* ==========================================
   2. RECUPERATION DES ELEMENTS HTML
========================================== */
// Récupérer le conteneur HTML qui affichera les questions
const container = document.getElementById("questions");
// Initialiser une variable pour mémoriser la catégorie actuelle
let currentCategory = "";
/* ==========================================
   3. AFFICHAGE DES QUESTIONS
========================================== */
// Parcourir toutes les questions du tableau quiz
quiz.forEach((item, index) => {
  // Vérifier si la catégorie a changé
  if (item.category !== currentCategory) {
    // Mettre à jour la catégorie actuelle
    currentCategory = item.category;
    // Créer un élément HTML h3 pour afficher la catégorie
    const heading = document.createElement("h3");
    // Ajouter le nom de la catégorie dans le titre
    heading.textContent = currentCategory;
    // Ajouter une marge supérieure de 22 pixels
    heading.style.marginTop = "22px";
    // Ajouter le titre dans le conteneur principal
    container.appendChild(heading);
  }
  // Créer une section HTML pour chaque question
  const section = document.createElement("section");
  // Ajouter la classe CSS question à la section
  section.className = "question";
  // Créer un paragraphe pour afficher l'énoncé
  const title = document.createElement("p");
  // Afficher le numéro et le texte de la question
  // index + 1 car les indices commencent à 0
  title.textContent = `${index + 1}. ${item.q}`;
  // Ajouter le paragraphe dans la section
  section.appendChild(title);
  /* ==========================================
     4. AFFICHAGE DES PROPOSITIONS
  ========================================== */
  // Parcourir les propositions de la question actuelle
  item.options.forEach((option, optionIndex) => {
    // Créer un élément label pour chaque proposition
    const label = document.createElement("label");
    // Créer un élément input de type radio
    const radio = document.createElement("input");
    // Définir le type du champ comme radio
    radio.type = "radio";
    // Donner le même nom aux réponses d'une même question
    // Cela permet de sélectionner une seule réponse par question
    radio.name = `q${index}`;
    // Donner à chaque réponse son indice comme valeur
    radio.value = optionIndex;
    // Adapter la largeur du bouton radio
    radio.style.width = "auto";
    // Rendre obligatoire le choix d'une réponse
    // Le premier radio rend le groupe obligatoire
    radio.required = optionIndex === 0;
    // Ajouter le bouton radio dans le label
    label.appendChild(radio);
    // Ajouter le texte de la proposition après le bouton radio
    label.append(` ${option}`);
    // Ajouter le label dans la section de la question
    section.appendChild(label);
  });
  // Ajouter la section complète dans le conteneur HTML
  container.appendChild(section);
});
/* ==========================================
   5. GESTION DE LA SOUMISSION DU FORMULAIRE
========================================== */
// Récupérer le formulaire et détecter l'événement submit
document.getElementById("quizForm").addEventListener("submit", function (event) {
  // Empêcher le rechargement automatique de la page
  event.preventDefault();
  // Initialiser le score à zéro
  let score = 0;
  /* ==========================================
     6. VERIFICATION DES REPONSES
  ========================================== */
  // Parcourir les questions et préparer les corrections
  const corrections = quiz.map((item, index) => {
    // Récupérer la réponse sélectionnée par l'utilisateur
    // pour la question actuelle
    const selected = document.querySelector(
      `input[name="q${index}"]:checked`
    );
    // Vérifier si une réponse est sélectionnée
    // et si elle correspond à la bonne réponse
    const isCorrect = selected && Number(selected.value) === item.correct;
    // Si la réponse est correcte, augmenter le score de 1
    if (isCorrect) score++;
    // Retourner le contenu HTML de la correction
    return `<li>
      <strong>${item.category} :</strong> ${item.q}<br>
      <strong>Bonne réponse :</strong> ${item.options[item.correct]}
      ${isCorrect ? "✓" : ""}
    </li>`;
  });
  /* ==========================================
     7. AFFICHAGE DU RESULTAT
  ========================================== */
  // Récupérer l'élément HTML qui affichera le résultat
  const result = document.getElementById("resultat");
  // Afficher la zone du résultat
  result.style.display = "block";
  // Afficher la note et les bonnes réponses
  // corrections.join("") rassemble les corrections
  // dans une seule chaîne HTML
  result.innerHTML = `
    <h3>Votre note : ${score}/10</h3>
    <p>Voici les bonnes réponses :</p>
    <ol>${corrections.join("")}</ol>
  `;
  /* ==========================================
     8. DEFILEMENT VERS LE RESULTAT
  ========================================== */
  // Faire défiler automatiquement la page
  // jusqu'à la zone du résultat
  result.scrollIntoView({
    behavior: "smooth", // Défilement fluide
    block: "start"      // Placer le résultat en haut de la zone visible
  });
});

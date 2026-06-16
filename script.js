JavaScript
// Fonction pour ajouter un chiffre ou un symbole sur l'écran
function ajouter(valeur) {
    document.getElementById("ecran").value += valeur;
}

// Fonction pour effacer tout l'écran (le bouton C)
function effacer() {
    document.getElementById("ecran").value = "";
}

// Fonction pour faire le calcul mathématique (le bouton =)
function calculer() {
    let expression = document.getElementById("ecran").value;
    
    try {
        // La fonction magique eval() calcule directement l'opération contenue dans le texte
        let resultat = eval(expression);
        document.getElementById("ecran").value = resultat;
    } catch (erreur) {
        // Si l'utilisateur a tapé n'importe quoi (ex: "++")
        document.getElementById("ecran").value = "Erreur";
    }
}
async function search() {
    let word = document.getElementById("text").value;
    let resultat = document.getElementById("resultat");

    if (word.length !== 0) {
        try {
            const response = await fetch("http://localhost:3000/search", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ word })
            });

            const data = await response.json();

            if (data.definition) {
                resultat.innerHTML = `<p class='res'><span>Définition :</span><br>${data.definition}</p>`;
            } else {
                resultat.innerHTML = `<p class='res'>Aucune définition trouvée !</p>`;
            }
        } catch (error) {
            resultat.innerHTML = `<p class='res'>Erreur : Impossible de contacter le serveur.</p>`;
        }
    } else {
        resultat.innerHTML = `<p class='res'>Veuillez remplir ce champ !</p>`;
    }
}

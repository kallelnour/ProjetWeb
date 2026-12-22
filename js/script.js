/*partie contact*/


function verifierContact(form) {
    var nom = form.nom.value;
    var email = form.email.value;
    var sujet = form.sujet.value;
    var message = form.message.value;
/*trim fonction qui supp les espaces en debut et fin*/
    if (nom.trim() === "" || email.trim() === "" ||
        sujet.trim() === "" || message.trim() === "") {
        alert("Veuillez remplir tous les champs ");
        return;
    }
    
    var formeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formeEmail.test(email.trim())) {
        alert("Adresse email invalide ");
        return;
    }

    var contenu = "Nom : " + nom + "\n"
                + "Email : " + email + "\n"
                + "Message : " + message;

    window.location.href = "mailto:kallelnour8@gmail.com"+ "?body=" + encodeURIComponent(contenu);
}
/*?indique 1er caractere*/

/*partie quiz*/

function verifierQuiz(form) {

    for (var i = 1; i <= 10; i++) {
        var q = form["q" + i];

        if (!q[0].checked && !q[1].checked && !q[2].checked) {
            alert("Vous devez répondre aux 10 questions ");
            return;
        }
    }

    var score = 0;

    if (form.q1[1].checked) { score++; }
    if (form.q2[0].checked) { score++; }
    if (form.q3[0].checked) { score++; }
    if (form.q4[1].checked) { score++; }
    if (form.q5[0].checked) { score++; }
    if (form.q6[0].checked) { score++; }
    if (form.q7[1].checked) { score++; }
    if (form.q8[0].checked) { score++; }
    if (form.q9[1].checked) { score++; }
    if (form.q10[0].checked) { score++; }

    alert("Votre score est de " + score + "/10");
    document.getElementById("correction").hidden = false;
}
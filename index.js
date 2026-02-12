// Ligne à mettre dans chaque fichier JS au début
// Cette ligne elle permet de vérifier que mes elements DOM soient bien chargés
document.addEventListener("DOMContentLoaded", function(){
    // Récupération d'un element DOM(HTML) par son ID
    const addTask = document.getElementById("add-task");
    const libelleTask = document.getElementById("libelle-task");
    const tasks = document.getElementById("tasks");

    // Met le curseur de l'utilisateur automatiquement dans l'input à son arriver sur la page
    libelleTask.focus();

    // Écoute l'evenement d'envoie sur ma variable addTask qui contient mon formulaire
    // e => Récupère l'evenement qui se produit
    addTask.addEventListener("submit", function(e){
        // Bloque le rafraichissement de la page
        e.preventDefault();

        // libelleTask.value => input.value pour récupérer la valeur d'un input HTML
        console.log(libelleTask.value);

        // document.createElement(balise) qui crée l'element HTML en JS
        // Ici je crée <li></li>
        let li = document.createElement('li');
        // Je crée une div pour accueillir la checkbox et la corbeille
        let div = document.createElement('div');

        // Création du checkbox
        let checkbox = document.createElement('input');
        checkbox.type = "checkbox";

        // Ecouter un changement de valeur sur ma checkbox
        checkbox.addEventListener("change", function(){
            if (checkbox.checked == true) {
                // Ici on ajoute la class finished à mon li 
                li.classList.add("finished");  
            }else{
                // Ici on supprime la class finished de mon li 
                li.classList.remove("finished");
            }
        })

        // <i class="fa-solid fa-trash" style="color: #ff0000;"></i>
        let deleteIcon = document.createElement("i");
        deleteIcon.classList.add("fa-solid")
        deleteIcon.classList.add("fa-trash")
        deleteIcon.style.color = "#ff0000";

        // On écoute l'évenement click sur mon element deleteIcon
        deleteIcon.addEventListener('click', function(){
            // Supprimer le li de mon HTML avec la fonction remove()
            li.remove();
        })

        // Le innerText vient mettre du texte entre les chevrons <li> ICI </li>
        li.innerText = libelleTask.value;

        // Ajouter la checkbox à ma div
        div.appendChild(checkbox);

        // Ajoute l'icon trash a ma div
        div.appendChild(deleteIcon);

        // Ajoute la div qui comprend checkbox et deleteIcon à mon li
        li.appendChild(div);

        // Ici, mon li est crée mais n'est ajouter à mon HTML
        // Donc je vais ajouter ce li à mon ul grace à la fonction appendChild();
        // appendChild => je lui ajoute l'enfant dans les paranthèses
        tasks.appendChild(li);

        // Remet l'input a une valeur vide
        libelleTask.value = "";
    })
    
})
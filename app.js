fetch('https://fakestoreapi.com/products')
	.then(response => response.json())
	.then(data => {
		console.log(data)
		afficheLesProduits(data)
	})


// correction de l'exercice :

//role: affiche les produits dans le document, dans une section qui a l'id liste-produits
//parametre: produits, le tableau des produits
//retour: rien

function afficheLesProduits(produits) {
	// je vais chercher ma section dans le document :
	let section = document.getElementById("liste-produits")

	// Pour chacun des produits de mon tableau :
	produits.forEach(produit=>{
	// je construit le petit bout de template
	let template = `<div class="card">
	<h2>${produit.title}</h2>
	<img src="${produit.image}" alt="">
	<h3>${produit.price}€</h3>
	</div>`
	// je l'ajoute a ma section
	section.innerHTML += template
})
}

/*-------------------Séparation de l'exercie : (Aide mémoire)------------------------ */

	/*  
	//Je parcours mon tableau de vetements:

	//Pour chacun des vetements
	vetements.forEach(vetement => {
		//Je construit le template en injectant la donnée
		let template = `<div class="card">
        <h1>${vetement.title}</h1>
		<h2>${vetement.description}</h2>
        <h3>${vetement.price}</h3>
    </div>`

		//Je l'envoie dans le document là où je souhaite l'afficher
		//Je rajoute le template dans la section
		section.innerHTML += template
	})
}
	*/

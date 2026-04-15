const app = document.getElementById("app");
const boutons = document.getElementById("boutons");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTitre = document.getElementById("modal-titre");
const fermer = document.getElementById("fermer");
const filmsAction = [
    { titre: "Mad Max: Fury Road", image: "images/madmax.webp"},
    { titre:"Die Hard", image:"images/diehard.jpg"},
    { titre: "John Wick", image: "images/Jhon-wick-Chapitre-4.jpg"},
    { titre:"Gladiator", image: "images/OIP (1).webp"},
    { titre:"The Dark Knight", image: "images/theDark.jpg"},
    { titre:"Mission: Impossible", image:"images/mission impossible-affiche.jpg"},
    { titre:"Casino Royale", image:"images/casinoroyale.jpg"},
    { titre:"Terminator 2", image:"images/terminator2.webp"},
    { titre:"Speed", image:"images/speed.webp"},
    { titre:"The Avengers", image:"images/avengers.webp"},
];
const filmsComedie = [
    { titre: "The Mask", image: "images/The_Mask.webp" },
    { titre: "Superbad", image: "images/superbad.jpg" },
    { titre: "Le Diner de cons", image: "images/Le-Diner-de-Cons-film-images-be2eb93b-62b2-4117-bff1-bfd16c361b1.jpg" },
    { titre: "Intouchables", image: "images/intouchable.jpg" },
    { titre: "Camping", image: "images/camping.jpg" },
    { titre: "Ace Ventura", image: "images/aceventura.jpg" },
    { titre: "Maman, j'ai rate l'avion", image: "images/maman-jai-raté-l'avion.jpg" },
    { titre: "Bruce Almighty", image: "images/bruce-almighty.webp" },
    { titre: "Les Tuche", image: "images/lestuchess.jpg" },
    { titre: "Babysitting", image: "images/babysitting.jpg" }
];

const filmsAnimation = [
    { titre: "Toy Story", image: "images/toystory.jpg" },
    { titre: "Le Roi Lion", image: "images/le-roi-lion-vignette-article-bande-annonce-film.jpg" },
    { titre: "Shrek", image: "images/SHREK.webp" },
    { titre: "Vice-Versa", image: "images/Vice-Versa-la-bande-annonce-qui-nous-met-l-eau-a-la-bouche.jpg" },
    { titre: "Frozen", image: "images/frozen-la-reine-des-neiges-affiche-52453e2161a47.jpg" },
    { titre: "Cars", image: "images/cars.jpg" },
    { titre: "Ratatouille", image: "images/ratatouille.jpeg" },
    { titre: "Kung Fu Panda", image: "images/kungfupanda.jpg" },
    { titre: "Moi, moche et mechant", image: "images/moi moche et méchant.jpg" },
    { titre: "Le Monde de Nemo", image: "images/NEMO.jpg" }
];
const filmsScienceFiction = [
    { titre: "Interstellar", image: "images/interstellar.jpg" },
    { titre: "Inception", image: "images/inception_affiche.webp" },
    { titre: "Avatar", image: "images/avatar.jpg" },
    { titre: "Matrix", image: "images/Matrix.jpeg" },
    { titre: "Star Wars", image: "images/starwars-bande-annonce-affiche-septieme-saison-1.webp" },
    { titre: "Jurassic Park", image: "images/jurassic park.jpg" },
    { titre: "Blade Runner", image: "images/blade runner.jpg" },
    { titre: "E.T.", image: "images/affet.jpg" },
    { titre: "Ready Player One", image: "images/READY PLAYER ONE.jpg" },
    { titre: "The Martian", image: "images/THE MARTIAN.jpg" }
];

function afficherFilms(tableau, genre) {
    for (let i = 0; i < tableau.length; i++) {
        const div = document.createElement("div");
        div.classList.add("film");
        div.dataset.genre = genre;
        // Je crée l'image
        const img = document.createElement("img");
        img.src = tableau[i].image;
        img.alt = tableau[i].titre;
        // Je crée le titre
        const titre = document.createElement("p");
        titre.textContent = tableau[i].titre;
        // J'ajoute l'image et le titre dans la div
        div.appendChild(img);
        div.appendChild(titre);

        // Clic sur le film = ouvre la modal
        div.addEventListener("click", function() {
            modalImg.src = tableau[i].image;
            modalTitre.textContent = tableau[i].titre;
            modal.classList.remove("cache");
        });
        
        app.appendChild(div);
    }
}
afficherFilms(filmsAction, "Action");
afficherFilms(filmsComedie, "Comedie");
afficherFilms(filmsAnimation, "Animation");
afficherFilms(filmsScienceFiction, "ScienceFiction");

// Fermer avec la croix
fermer.addEventListener("click", function() {
    modal.classList.add("cache");
});

// Fermer en cliquant en dehors de la croix 
modal.addEventListener("click", function(e) {
    if (e.target === modal) {
        modal.classList.add("cache");
    }
});

boutons.addEventListener("click", function(e) {
    const genreChoisi = e.target.dataset.genre;
    const tousLesFilms = document.querySelectorAll(".film");

    for (let i = 0; i < tousLesFilms.length; i++) {
        if (genreChoisi === "Tous") {
            tousLesFilms[i].classList.remove("cache");
        } else if (tousLesFilms[i].dataset.genre === genreChoisi) {
            tousLesFilms[i].classList.remove("cache");
        } else {
            tousLesFilms[i].classList.add("cache");
        }
    }
});

// //Je récup la div qui va contenir tt les films  //
// const app = document.getElementById("app");
// //Je recup la div qui contient les boutons//
// const boutons = document.getElementById("boutons");
// // je declare les 4 tableaux de film par genre //

// //Japplique ma fonction par genre - coreespond au data genre du html 
// afficherFilms(filmsAction, "Action");
// afficherFilms(filmsComedie, "Comedie");
// afficherFilms(filmsAnimation, "Animation");
// afficherFilms(filmsScienceFiction, "ScienceFiction");

// boutons.addEventListener("click",function(e) {
//     const genreChoisi = e.target.dataset.genre;
//     const tousLesFilms = document.querySelectorAll(".film");

//     const filmsAction = [
//   "Mad Max: Fury Road",
//   "Die Hard",
//   "John Wick",
//   "Gladiator",
//   "The Dark Knight",
//   "Mission: Impossible",
//   "Casino Royale",
//   "Terminator 2",
//   "Speed",
//   "The Avengers"
// ];
// const filmsComedie = [
//   "The Mask",
//   "Superbad",
//   "Le Diner de cons",
//   "Intouchables",
//   "Camping",
//   "Ace Ventura",
//   "Maman, j'ai rate l'avion",
//   "Bruce Almighty",
//   "Les Tuche",
//   "Babysitting"
// ];
// const filmsAnimation = [
//   "Toy Story",
//   "Le Roi Lion",
//   "Shrek",
//   "Vice-Versa",
//   "Frozen",
//   "Cars",
//   "Ratatouille",
//   "Kung Fu Panda",
//   "Moi, moche et mechant",
//   "Le Monde de Nemo"
// ];
// const filmsScienceFiction = [
//   "Interstellar",
//   "Inception",
//   "Avatar",
//   "Matrix",
//   "Star Wars",
//   "Jurassic Park",
//   "Blade Runner",
//   "E.T.",
//   "Ready Player One",
//   "The Martian"
// ];
    
//     //parcourir tt les films avec for et non foreach :/
//     for (let i = 0; i < tousLesFilms.length;i ++) {
//         if (genreChoisi === "Tous") {
//             tousLesFilms[i].classList.remove("cache");
            
//         } else if (tousLesFilms[i].dataset.genre === genreChoisi) {
//             tousLesFilms[i].classList.remove("cache");
            
//         } else {
//             tousLesFilms[i].classList.add("cache");
//         }
//     }
// });

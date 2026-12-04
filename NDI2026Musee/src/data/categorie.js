// Images : photographies libres de Wikimedia Commons (crédit et licence obligatoires,
// affichés sur la page de chaque salle). Pour les remplacer, changer image + credit.
const commons = (fichier) =>
    `https://thumb.wikimedia.org/wikipedia/commons/thumb/${fichier}/960px-${fichier.split('/').pop()}`

export const categorie = [
    {
        id: 1,
        nom: "Informatique",
        image: commons("d/d7/CERN_Server_03.jpg"),
        alt: "Allée de baies de serveurs éclairées dans le centre de calcul du CERN",
        credit: {
            auteur: "Florian Hirzinger",
            licence: "CC BY-SA 3.0",
            source: "https://commons.wikimedia.org/wiki/File:CERN_Server_03.jpg",
        },
        description: "Des premiers écrans tactiles aux intelligences artificielles qui parlent notre langue : la salle des machines qui ont changé notre façon de penser et de communiquer.",
    },
    {
        id: 2,
        nom: "Mobilité",
        image: commons("d/d1/A_maglev_train_coming_out%2C_Pudong_International_Airport%2C_Shanghai.jpg"),
        alt: "Le train à sustentation magnétique de Shanghai entrant en gare de l'aéroport de Pudong",
        credit: {
            auteur: "Alex Needham",
            licence: "Domaine public",
            source: "https://commons.wikimedia.org/wiki/File:A_maglev_train_coming_out,_Pudong_International_Airport,_Shanghai.jpg",
        },
        description: "Drones, voitures qui se conduisent seules, véhicules qui décollent : la salle de celles et ceux qui ont réinventé la façon de se déplacer.",
    },
    {
        id: 3,
        nom: "Santé",
        image: commons("6/6f/A_group_of_scientists_working_in_a_laboratory_Esculab.jpg"),
        alt: "Une équipe de scientifiques au travail dans un laboratoire",
        credit: {
            auteur: "Esculab",
            licence: "CC0",
            source: "https://commons.wikimedia.org/wiki/File:A_group_of_scientists_working_in_a_laboratory_Esculab.jpg",
        },
        description: "Couper l'ADN, remplacer un membre, protéger le cerveau : la salle des découvertes qui soignent, réparent et prolongent la vie.",
    },
    {
        id: 4,
        nom: "Sciences",
        image: commons("d/d3/Third_Falcon_9_climb_up_from_Launch_Pad_40.jpg"),
        alt: "Décollage d'une fusée Falcon 9 depuis le pas de tir 40 de Cap Canaveral",
        credit: {
            auteur: "NASA / Rick Wetherington, Tim Powers, Tim Terry",
            licence: "Domaine public",
            source: "https://commons.wikimedia.org/wiki/File:Third_Falcon_9_climb_up_from_Launch_Pad_40.jpg",
        },
        description: "Fusées réutilisables, protéines dévoilées par l'IA, énigmes mathématiques enfin résolues : la salle des grandes avancées du savoir.",
    },
    {
        id: 5,
        nom: "Culture",
        image: commons("0/09/London_Dulwich_Picture_Gallery_%285587821481%29.jpg"),
        alt: "Enfilade de salles de la Dulwich Picture Gallery à Londres, murs rouges couverts de tableaux",
        credit: {
            auteur: "nathalie_r",
            licence: "CC BY 2.0",
            source: "https://commons.wikimedia.org/wiki/File:London_Dulwich_Picture_Gallery_(5587821481).jpg",
        },
        description: "Jeux vidéo, décors virtuels, rêves partagés : la salle des créations qui nous font jouer, rêver et raconter des histoires.",
    }
];

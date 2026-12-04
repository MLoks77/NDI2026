import { categorie } from './categorie.js'

// Photographies libres (Wikimedia Commons) des inventions réelles, par id d'invention.
// Les inventions fictives, ou sans photo libre, reprennent la photo de leur salle.
const COMMONS = 'https://commons.wikimedia.org/wiki/File:'

const images = {
    1: {
        image: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/IPhone_First_Generation_%28cropped%29.jpg',
        alt: "L'iPhone de première génération posé sur fond blanc",
        credit: { auteur: 'Carl Berkeley', licence: 'CC BY-SA 2.0', source: COMMONS + 'IPhone_First_Generation_(cropped).jpg' },
    },
    3: {
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Neuralink_Robot.jpg/960px-Neuralink_Robot.jpg',
        alt: "Le robot chirurgical de Neuralink chargé de poser l'implant cérébral",
        credit: { auteur: 'Leijurv', licence: 'CC BY-SA 4.0', source: COMMONS + 'Neuralink_Robot.jpg' },
    },
    4: {
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/DJI_Phantom_4K_drone_in_action.jpg/960px-DJI_Phantom_4K_drone_in_action.jpg',
        alt: 'Un drone DJI Phantom en vol sur fond noir',
        credit: { auteur: 'Suyash Dwivedi', licence: 'CC BY-SA 4.0', source: COMMONS + 'DJI_Phantom_4K_drone_in_action.jpg' },
    },
    5: {
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Waymo_self-driving_car_front_view.gk.jpg/960px-Waymo_self-driving_car_front_view.gk.jpg',
        alt: 'La petite voiture autonome de Waymo, sans volant, garée dans une rue',
        credit: { auteur: 'Grendelkhan', licence: 'CC BY-SA 4.0', source: COMMONS + 'Waymo_self-driving_car_front_view.gk.jpg' },
    },
    7: {
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Dr_Emmanuelle_Charpentier_at_York_University%2C_Toronto.jpg/960px-Dr_Emmanuelle_Charpentier_at_York_University%2C_Toronto.jpg',
        alt: "Emmanuelle Charpentier, co-inventrice des ciseaux génétiques CRISPR-Cas9",
        credit: { auteur: 'Carries mum', licence: 'CC BY-SA 4.0', source: COMMONS + 'Dr_Emmanuelle_Charpentier_at_York_University,_Toronto.jpg' },
    },
    10: {
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Falcon_9_first_stage_landing_on_Droneship.jpg/960px-Falcon_9_first_stage_landing_on_Droneship.jpg',
        alt: "Le premier étage d'une Falcon 9 se posant sur une barge en pleine mer",
        credit: { auteur: 'SpaceX', licence: 'CC0', source: COMMONS + 'Falcon_9_first_stage_landing_on_Droneship.jpg' },
    },
    11: {
        image: 'https://upload.wikimedia.org/wikipedia/commons/2/29/C17orf58_protein_%28UPF0450%29_structure_with_AlphaFold.png',
        alt: "Structure 3D d'une protéine prédite par AlphaFold, rubans colorés",
        credit: { auteur: 'Luyu9927', licence: 'CC BY 4.0', source: COMMONS + 'C17orf58_protein_(UPF0450)_structure_with_AlphaFold.png' },
    },
    12: {
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Riemann_zeta_function_absolute_value_vi.png/960px-Riemann_zeta_function_absolute_value_vi.png',
        alt: 'Carte en dégradé de bleu du module de la fonction zêta de Riemann',
        credit: { auteur: 'Conscious', licence: 'CC BY 2.5', source: COMMONS + 'Riemann_zeta_function_absolute_value_vi.png' },
    },
    13: {
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Minecraft_-_Lush_caves.jpg/960px-Minecraft_-_Lush_caves.jpg',
        alt: 'Une grotte luxuriante dans Minecraft, couverte de lianes',
        credit: { auteur: 'Xbox México', licence: 'CC BY 3.0', source: COMMONS + 'Minecraft_-_Lush_caves.jpg' },
    },
}

// Visuel à afficher pour une invention : sa photo, sinon celle de sa salle (illustration: true)
export const visuelInvention = (inv) => {
    if (images[inv.id]) return { ...images[inv.id], illustration: false }
    const salle = categorie.find((c) => c.id === inv.idCategorie)
    return { image: salle?.image, alt: '', credit: salle?.credit, illustration: true }
}

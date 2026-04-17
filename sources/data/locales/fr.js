export default {
    common: {
        yes: 'Oui',
        no: 'Non',
        ok: 'OK',
        cancel: 'Annuler',
        submit: 'Soumettre',
        reset: 'Réinitialiser',
        close: 'Fermer',
        open: 'Ouvrir',
        save: 'Enregistrer',
        loading: 'Chargement...',
        error: 'Erreur',
        success: 'Succès',
        warning: 'Avertissement',
        info: 'Information',
        online: 'En ligne',
        offline: 'Hors ligne',
        pending: 'En attente',
        now: 'maintenant',
        in: 'dans',
        and: 'et',
        or: 'ou',
        search: 'Rechercher...',
        noResult: 'Aucun résultat',
        yourMessageHere: 'Votre message ici',
        interact: 'Interagir',
        unstuck: 'Dégager',
        previous: 'Précédent',
        next: 'Suivant'
    },

    menu: {
        home: 'Accueil',
        options: 'Options',
        controls: 'Contrôles',
        achievements: 'Succès',
        circuit: 'Circuit',
        whispers: 'Chuchotements',
        behindTheScene: 'Les coulisses'
    },

    home: {
        title: 'Chez Bruno',
        welcome: 'Bienvenue !',
        intro1: 'Je m\'appelle <strong>Bruno Simon</strong>, et je suis <strong>développeur créatif</strong> (principalement pour le web).',
        intro2: 'Ceci est mon portfolio. Conduisez-vous pour en savoir plus sur moi et découvrir les nombreux secrets de ce monde.',
        intro3: 'Et ne cassez rien !'
    },

    options: {
        title: 'Options',
        audio: 'Audio',
        audioTooltip: 'Active/désactive le son',
        quality: 'Qualité',
        qualityTooltip: 'Active/désactive certains effets',
        qualityHigh: 'Haute',
        qualityLow: 'Basse',
        respawn: 'Je suis coincé !',
        respawnTooltip: 'Vous téléporte au point de réapparition le plus proche',
        respawnButton: 'Réapparaître',
        reset: 'Réinitialiser',
        resetTooltip: 'Réinitialise tous les objets',
        resetButton: 'Réinitialiser',
        renderer: 'Moteur de rendu',
        rendererWebGPU: 'WebGPU',
        rendererWebGL: 'WebGL',
        rendererTooltipSuccess: 'Meilleur pour les performances',
        rendererTooltipError: 'Votre navigateur n\'est <strong>pas compatible</strong> avec WebGPU, ce qui entraîne une perte de performances',
        server: 'Serveur',
        serverTooltipOnline: 'Profitez des fonctionnalités <strong>multijoueur</strong>',
        serverTooltipOffline: 'Devrait revenir bientôt',
        language: 'Langue',
        languageTooltip: 'Changer la langue d\'affichage'
    },

    controls: {
        title: 'Contrôles',
        mouseKeyboard: 'Souris Clavier',
        mobileTablet: 'Mobile Tablette',
        gamepad: 'Manette',
        moveAround: 'Se déplacer',
        boost: 'Boost',
        brake: 'Freiner',
        jump: 'Sauter',
        interact: 'Interagir',
        map: 'Carte',
        mute: 'Muet',
        postWhisper: 'Poster un chuchotement',
        respawn: 'Réapparaître',
        activateHydraulics: 'Activer les hydrauliques',
        moveCamera: 'Déplacer la caméra',
        honk: 'Klaxonner',
        moveCar: 'Déplacer la voiture',
        zoomCamera: 'Déplacer la caméra / Zoomer',
        accelerate: 'Accélérer',
        backwardAccelerate: 'Accélérer en marche arrière',
        hydraulics: 'Hydrauliques',
        turnWheels: 'Tourner les roues',
        reset: 'Réinitialiser',
        pause: 'Pause',
        exit: 'Quitter'
    },

    achievements: {
        title: 'Succès',
        rewards: 'Récompenses',
        resetButton: 'Réinitialiser les succès',
        areYouSure: 'Êtes-vous sûr ?',
        definitely: 'Absolument ?',
        done: 'Fait !',
        unlockAt: 'Débloquer à <strong></strong>',

        landingLeave: {
            title: 'Je pars à l\'aventure !',
            description: 'Sortir de la zone d\'atterrissage.'
        },
        areas: {
            title: 'Voyageur',
            description: 'Visiter chaque zone.'
        },
        projects: {
            title: 'Mais tu peux réparer le wifi ?',
            description: 'Consulter chaque projet dans la zone <strong>projets</strong>.'
        },
        lab: {
            title: 'Je suis moi aussi un peu scientifique',
            description: 'Consulter chaque projet dans la zone <strong>labo</strong>.'
        },
        cookie: {
            title1: 'Réveil et cuisson',
            description1: 'Accepter <strong>1</strong> cookie.',
            title2: 'Faire du fric',
            description2: 'Accepter <strong>10</strong> cookies.',
            title3: 'Trop défoncé maintenant',
            description3: 'Accepter <strong>100</strong> cookies.',
            title4: 'Cookie Clicker',
            description4: 'Accepter <strong>1000</strong> cookies.'
        },
        whisper: {
            title: 'Il s\'agit d\'envoyer un message',
            description: 'Poster un chuchotement.'
        },
        sea: {
            title: 'Sous la mer',
            description: 'Aller se lier d\'amitié avec les poissons.'
        },
        upsideDown: {
            title: 'Tortue',
            description: 'Se retrouver à l\'envers.'
        },
        frontFlip: {
            title: 'Dents en premier',
            description: 'Faire un salto avant et atterrir sur les 4 roues.'
        },
        backFlip: {
            title: 'Salto de la foi',
            description: 'Faire un salto arrière et atterrir sur les 4 roues.'
        },
        suspensions: {
            title: 'Lowrider',
            description: 'Utiliser les suspensions du véhicule.'
        },
        honk: {
            title: 'Klaxon',
            description: 'Me klaxonner comme un de ces conducteurs français.'
        },
        explosiveCrates: {
            title: 'Grand Dieu Dynamight de l\'explosion meurtrière',
            description: 'Faire exploser chaque caisse explosive.'
        },
        goHigh: {
            title: 'Le ciel est la limite',
            description: 'Atteindre <strong>15 mètres</strong> de hauteur.'
        },
        strike: {
            title: 'Fais chier, mec. Allons au bowling',
            description: 'Réaliser un strike.'
        },
        toiletDown: {
            title: 'Ne pas déranger',
            description: 'Renverser les toilettes.'
        },
        circuitFinish: {
            title: 'Médaille de participation',
            description: 'Terminer une course.'
        },
        circuitFinishFast: {
            title: 'KA-CHOW !',
            description: 'Terminer une course en moins de <strong>30s</strong>.'
        },
        circuitLeaderboard: {
            title: 'L\'oiseau tôt attrape le ver',
            description: 'Entrer dans le classement.'
        },
        fullDay: {
            title: 'Tu n\'as pas de travail à faire ?',
            description: 'Passer un cycle de jour complet ici d\'affilée.'
        },
        distanceDriven: {
            title1: 'Pas de bébé',
            description1: 'Conduire 1km.',
            title2: 'On y est presque ?',
            description2: 'Conduire 10km.',
            title3: 'Chérie, je suis à la maison !',
            description3: 'Conduire 100km.'
        },
        sacrifice: {
            title: 'Un pour le dieu du Chaos',
            description: 'Se sacrifier sur l\'autel.'
        },
        cataclysm: {
            title: 'Témoin de moi !',
            description: 'Assister à un cataclysme'
        },
        weatherSnow: {
            title: 'Veux-tu construire un bonhomme de neige ?',
            description: 'Assister à une météo enneigée.'
        },
        weatherRain: {
            title: 'Je chante sous la pluie',
            description: 'Assister à une météo pluvieuse.'
        },
        lightning: {
            title: '1,21 Gigawatts !',
            description: 'Se faire frapper par la foudre.'
        },
        waterfall: {
            title: 'Instinct de joueur',
            description: 'À quoi tu t\'attendais ? Un trésor ?'
        },
        fan: {
            title: 'Tu es mon seul fan',
            description: 'Faire apparaître un fan.'
        },
        reset: {
            title: 'Range ta chambre',
            description: 'Remettre tout en place.'
        },
        statueDown: {
            title: 'Révolution !',
            description: 'Renverser cette statue.'
        },
        konami: {
            title: 'Haut haut bas bas...',
            description: 'Tu connais la suite.'
        },
        debug: {
            title: 'Ce n\'est pas un bug, c\'est une fonctionnalité',
            description: 'Accéder à l\'interface de débogage.'
        },
        hacker: {
            title: 'Hacker',
            description: 'Celui-ci ne peut pas être obtenu.'
        }
    },

    circuit: {
        title: 'Circuit',
        serverOffline: 'Serveur actuellement hors ligne. Les scores ne peuvent pas être sauvegardés.',
        noScoreYet: 'Pas de score aujourd\'hui',
        resetsIn: 'Réinitialise dans',
        restart: 'Recommencer',
        end: 'Terminer',
        controls: 'Contrôles',
        yourTime: 'Ton temps',
        notTop10: 'Désolé, tu n\'as pas réussi à entrer dans le top 10.',
        submit: 'Soumettre',
        or: 'ou',
        startRace: 'Commencer la course !'
    },

    whispers: {
        title: 'Laisser un chuchotement',
        description: 'Les chuchotements sont des messages laissés par les visiteurs.',
        rules: [
            'Tout le monde peut les voir',
            'Les nouveaux chuchotements remplacent les anciens (max 30)',
            'Un chuchotement par utilisateur',
            'Choisir un drapeau',
            'Pas d\'insulte !',
            'Max 30 caractères'
        ],
        serverOffline: 'Serveur actuellement hors ligne',
        placeholder: 'Ton message'
    },

    behindTheScene: {
        title: 'Les coulisses',
        intro: 'Merci d\'avoir visité mon portfolio !<br />Si tu es curieux de connaître la pile technique et comment j\'ai construit ce projet, voici tout ce que tu dois savoir.',
        threejs: 'Three.js',
        threejsDescription: '<a href="https://threejs.org" target="_blank" rel="noreferrer">Three.js</a> est la bibliothèque que j\'utilise pour rendre ce monde 3D.<br />Elle a été créée par <strong>mr.doob</strong> (<a href="https://x.com/mrdoob" target="_blank" rel="noreferrer">X</a>, <a href="http://github.com/mrdoob" target="_blank" rel="noreferrer">GitHub</a>), suivie par des centaines de développeurs géniaux, dont Sunag (<a href="https://x.com/sea3dformat" target="_blank" rel="noreferrer">X</a>, <a href="https://github.com/sunag" target="_blank" rel="noreferrer">GitHub</a>) qui a ajouté <a href="https://github.com/mrdoob/three.js/wiki/Three.js-Shading-Language" target="_blank" rel="noreferrer">TSL</a>, permettant d\'utiliser à la fois WebGL et WebGPU, rendant ce portfolio possible.',
        threejsJourney: 'Three.js Journey',
        threejsJourneyDescription: 'Si tu veux apprendre Three.js, je te couvre avec cette <a href="https://threejs-journey.com" target="_blank" rel="noreferrer">formation énorme</a>.<br />Elle contient tout ce dont tu as besoin pour commencer à construire des trucs géniaux avec Three.js (et bien plus).',
        devlogs: 'Journaux de développement',
        devlogsDescription: 'Je fais des journaux de développement depuis le tout début de ce portfolio et tu peux tous les trouver sur ma <a href="https://www.youtube.com/playlist?list=PL5nApUt6Z8sTZxEsEMd8x89OCKCAAfNL0" target="_blank" rel="noreferrer">chaîne Youtube</a>.',
        sourceCode: 'Code source',
        sourceCodeDescription: 'Le code est disponible sur <a href="https://github.com/brunosimon/folio-2025" target="_blank" rel="noreferrer">GitHub</a> sous licence <a href="https://choosealicense.com/licenses/mit/" target="_blank" rel="noreferrer">MIT</a>. Même les fichiers Blender sont là, alors amuse-toi bien !<br />Pour des raisons de sécurité, je ne partage pas le code du serveur, mais le portfolio fonctionne sans lui.',
        musics: 'Musiques',
        musicsDescription: 'La musique que tu entends a été créée spécialement pour ce portfolio par le génial Kounine (<a href="https://linktr.ee/Kounine" target="_blank" rel="noreferrer">Linktree</a>).<br />Elles sont maintenant sous licence <a href="https://choosealicense.com/licenses/cc0-1.0/" target="_blank" rel="noreferrer">CC0</a>, ce qui signifie que tu peux en faire ce que tu veux !<br />Télécharge-les <a href="https://github.com/brunosimon/folio-2025/tree/main/static/sounds/musics" target="_blank" rel="noreferrer">ici</a>.',
        someMoreLinks: 'Quelques liens supplémentaires',
        physicsLibrary: 'Bibliothèque de physique',
        audioLibrary: 'Bibliothèque audio',
        fonts: 'Polices',
        signature: '— Bruno'
    },

    discord: {
        title: 'Discord',
        publicServer: 'Serveur public',
        publicServerDescription: 'Viens traîner avec la communauté<span class="optional">, montre-nous tes projets et pose-nous n\'importe quelle question</span>.',
        joinServer: 'Rejoindre le serveur',
        privateMessages: 'Messages privés',
        privateMessagesDescription: 'Me contacter directement.<span class="optional"><br />Je dois te prévenir, j\'essaie de répondre à tout le monde, mais ça peut prendre un certain temps.</span>',
        startChatting: 'Commencer à discuter'
    },

    lab: {
        title: 'Labo',
        blackHole: 'Trou noir',
        infiniteWorld: 'Monde infini',
        myRoomIn3D: 'Ma chambre en 3D',
        particlesSystem: 'Système de particules',
        stylizedLowPoly: 'Low poly stylisé',
        holographicTerrain: 'Terrain holographique',
        woodkidVolcanoRobot: 'Robot volcan Woodkid',
        bounceFriday: 'Bounce Friday',
        vfxFlames: 'VFX flammes',
        vfxTornado: 'VFX tornade',
        doomPortal: 'Portail DOOM',
        organicSphere: 'Sphère organique',
        attractors: 'Attracteurs'
    },

    projects: {
        threejsJourney: 'Three.js Journey',
        bonhomme10Ans: 'Bonhomme | 10 ans',
        madbox: 'Madbox',
        luni: 'Luni',
        scout: 'Scout',
        priorHoldings: 'Prior Holdings',
        orano: 'Orano',
        citrixRedbull: 'Citrix / Redbull',
        developer: 'développeur',
        formater: 'formateur',
        webglDeveloper: 'développeur WebGL',
        frontDeveloper: 'développeur Front',
        at: 'chez',
        with: 'avec'
    },

    notifications: {
        achievementUnlocked: 'Succès débloqué !'
    },

    languages: {
        en: 'English',
        zh: '中文',
        fr: 'Français',
        ja: '日本語'
    }
}

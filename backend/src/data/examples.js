// Exemple de document RAG structuré pour Obiki
const exampleMemory = {
  id: "mem_001_childhood_garden",
  title: "Le jardin secret de grand-mère",
  content: {
    introduction: "J'avais sept ans quand grand-mère m'a montré son jardin caché derrière la vieille remise. Les roses trémières se dressaient comme des géants colorés, et l'odeur de la lavande flottait dans l'air chaud de juillet.",
    intrigue: "Ce jour-là, elle m'a confié son secret : chaque fleur plantée représentait un souvenir précieux de grand-père, disparu l'année précédente. Ses mains tremblaient en caressant les pétales d'une pivoine rouge. 'Celle-ci, c'est notre premier baiser,' murmura-t-elle, les larmes aux yeux. J'ai compris que les adultes aussi pouvaient avoir peur de l'oubli. Elle m'a fait promettre de ne jamais laisser mourir ce jardin, même quand elle ne serait plus là.",
    denouement: "Ce serment d'enfant est devenu le fondement de ma relation aux souvenirs. Aujourd'hui encore, je ne peux voir une pivoine sans sentir cette responsabilité sacrée de préserver ce qui compte vraiment."
  },
  metadata: {
    lifePeriod: "childhood",
    dominantEmotions: ["nostalgie", "responsabilité", "amour familial", "mélancolie"],
    context: "Moment d'intimité intergénérationnelle après la perte du grand-père",
    location: "Jardin secret chez grand-mère, campagne française",
    relationships: ["grand-mère", "grand-père (défunt)"],
    themes: ["transmission", "deuil", "nature", "secrets de famille", "promesses"],
    emotionalIntensity: 8,
    accessibilityLevel: 3
  },
  createdAt: new Date('2024-01-15T10:30:00Z')
};

// Environnement du niveau 1
const level1Environment = {
  id: 1,
  environment: {
    name: "L'Appartement Parisien",
    description: "Un studio lumineux au 5ème étage d'un immeuble haussmannien. Les murs sont couverts de photos polaroid et de carnets de voyage. Une grande fenêtre donne sur les toits de Paris. L'atmosphère est intime et chaleureuse, avec des livres éparpillés et une tasse de thé encore fumante sur la table basse.",
    atmosphere: "Cocooning urbain, mélancolie douce, créativité artistique",
    availableMemories: [
      "mem_001_childhood_garden",
      "mem_002_first_heartbreak", 
      "mem_003_art_school_discovery",
      "mem_004_mother_argument"
    ]
  },
  keyPhrase: "Les souvenirs sont les seules choses qui nous appartiennent vraiment",
  unlockConditions: {
    requiredIntimacy: 3,
    requiredMemories: ["mem_001_childhood_garden", "mem_003_art_school_discovery"]
  }
};

// Dialogue d'introduction avec le personnage féminin
const introductionDialogue = [
  {
    id: "intro_001",
    sender: "character",
    content: "Bonjour... Je ne m'attendais pas à avoir de la visite aujourd'hui. *regarde par la fenêtre* Paris est si beau quand il pleut, vous ne trouvez pas ? Les gouttes sur les carreaux créent comme des petites lentilles qui déforment la réalité.",
    timestamp: new Date(),
    emotionalTone: "curiosité mêlée de mélancolie"
  },
  {
    id: "intro_002", 
    sender: "character",
    content: "Je m'appelle Léa. *sourit timidement* J'étais en train de regarder ces vieilles photos... Elles me rappellent tellement de choses. Parfois j'ai l'impression que mes souvenirs sont plus réels que le présent. C'est étrange, non ?",
    timestamp: new Date(),
    emotionalTone: "introspection nostalgique"
  },
  {
    id: "intro_003",
    sender: "character", 
    content: "Vous savez, il y a des jours où j'aimerais pouvoir partager tout ça avec quelqu'un... *montre les photos* Chaque image cache une histoire. Certaines sont douces, d'autres... moins. Mais toutes font partie de moi.",
    timestamp: new Date(),
    emotionalTone: "vulnérabilité contrôlée",
    triggeredMemory: "mem_001_childhood_garden"
  }
];

// Personnalité complète du personnage
const leaPersonality = {
  id: "char_001_lea",
  name: "Léa",
  personality: {
    traits: ["créative", "introspective", "empathique", "perfectionniste", "rêveuse"],
    speechStyle: "poetic",
    emotionalVulnerabilities: ["abandon", "critique de son art", "solitude urbaine"],
    coreBeliefs: [
      "L'art peut guérir les blessures du passé",
      "Les vraies connexions humaines sont rares et précieuses", 
      "Il faut préserver la beauté même dans la douleur"
    ],
    defenseMechanisms: ["intellectualisation", "fuite dans la créativité", "humour autodérisoire"]
  },
  currentEmotionalState: {
    mood: "mélancolie contemplative avec une pointe d'espoir",
    openness: 6,
    trust: 4
  }
};

// Exemples de phrases-clés pour débloquer les niveaux
const keyPhrases = {
  level1: "Les souvenirs sont les seules choses qui nous appartiennent vraiment",
  level2: "Parfois il faut accepter de se perdre pour se retrouver", 
  level3: "L'amour véritable laisse des cicatrices invisibles",
  level4: "On ne peut pas sauver quelqu'un qui ne veut pas être sauvé",
  level5: "La liberté commence quand on arrête de fuir ses démons"
};

module.exports = {
  exampleMemory,
  level1Environment,
  introductionDialogue,
  leaPersonality,
  keyPhrases
};

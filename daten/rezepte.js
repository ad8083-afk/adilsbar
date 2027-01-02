/* Rezeptdaten. Quellen: IBA-Rezepte (Daten via github.com/rasmusab/iba-cocktails, CC BY 4.0), Fotos Wikimedia Commons (Lizenzen je Bild). */
window.KATEGORIEN = [
 {
  "id": "klassiker",
  "name": "Klassiker",
  "text": "Zeitlose Drinks, die jede Bar beherrscht."
 },
 {
  "id": "modern",
  "name": "Modern",
  "text": "Neue Klassiker der letzten Jahrzehnte."
 },
 {
  "id": "exotisch",
  "name": "Exotisch & Tiki",
  "text": "Rum, Früchte und Urlaubsgefühl."
 },
 {
  "id": "longdrink",
  "name": "Highballs & Longdrinks",
  "text": "Lang, kühl und unkompliziert."
 },
 {
  "id": "alkoholfrei",
  "name": "Alkoholfrei",
  "text": "Voller Geschmack, ganz ohne Alkohol."
 }
];
window.REZEPTE = [
 {
  "id": "old-fashioned",
  "name": "Old Fashioned",
  "kategorie": "klassiker",
  "glas": "Tumbler (Rocks)",
  "technik": "Bauen",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "herb",
   "würzig"
  ],
  "beschreibung": "Der Urahn aller Cocktails: Whiskey, Zucker und Bitters. Ruhig, kräftig, zeitlos.",
  "garnitur": "Orangenzeste",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Bourbon oder Rye Whiskey",
    "v": 40
   },
   {
    "m": 1,
    "e": "Stk",
    "n": "Zuckerwürfel",
    "v": 0,
    "ml": 0
   },
   {
    "m": 3,
    "e": "Dash",
    "n": "Angostura Bitters",
    "v": 44.7,
    "ml": 0.6
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Wasser",
    "v": 0,
    "ml": 0.6
   }
  ],
  "schritte": [
   {
    "t": "Zuckerwürfel ins Glas geben und mit Bitters tränken.",
    "z": [
     1,
     2
    ]
   },
   {
    "t": "Wasser dazugeben und den Zucker zerdrücken, bis er sich löst.",
    "z": [
     3
    ]
   },
   {
    "t": "Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Whiskey eingießen.",
    "z": [
     0
    ]
   },
   {
    "t": "Sanft rühren, bis das Glas außen beschlägt.",
    "z": []
   },
   {
    "t": "Orangenzeste über dem Drink ausdrücken und hineingeben.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/old-fashioned.jpg",
  "credit": {
   "datei": "Whiskey Old Fashioned1.jpg",
   "autor": "Erich Wagner (www.eventografie.de)",
   "lizenz": "CC BY-SA 4.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Whiskey_Old_Fashioned1.jpg"
  },
  "profil": {
   "suess": 1,
   "bitter": 1,
   "herb": 3,
   "wuerzig": 2
  },
  "basis": [
   "whiskey"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "negroni",
  "name": "Negroni",
  "kategorie": "klassiker",
  "glas": "Tumbler (Rocks)",
  "technik": "Bauen",
  "staerke": 4,
  "zeit": 2,
  "geschmack": [
   "bitter",
   "herb"
  ],
  "beschreibung": "Drei gleiche Teile, ein Weltklassiker aus Florenz. Bitter, süß, tief rot.",
  "garnitur": "Orangenscheibe",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Campari",
    "v": 25
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Roter Wermut",
    "v": 15
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Gin, Campari und Wermut direkt ins Glas gießen.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Sanft umrühren.",
    "z": []
   },
   {
    "t": "Mit einer Orangenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/negroni.jpg",
  "credit": {
   "datei": "Negroni (cocktail).png",
   "autor": "Matthias Friedlein (www.augustine-bar.de)",
   "lizenz": "CC BY-SA 4.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Negroni_(cocktail).png"
  },
  "profil": {
   "suess": 1,
   "bitter": 3,
   "herb": 2,
   "wuerzig": 1
  },
  "basis": [
   "gin",
   "bitter",
   "wermut"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "dry-martini",
  "name": "Dry Martini",
  "kategorie": "klassiker",
  "glas": "Martiniglas",
  "technik": "Rühren",
  "staerke": 5,
  "zeit": 3,
  "geschmack": [
   "herb",
   "trocken"
  ],
  "beschreibung": "Klar, kalt und kompromisslos: Gin und ein Hauch trockener Wermut.",
  "garnitur": "Zitronenzeste oder Olive",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Trockener Wermut",
    "v": 18
   }
  ],
  "schritte": [
   {
    "t": "Martiniglas mit Eis vorkühlen.",
    "z": []
   },
   {
    "t": "Rührglas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Gin und Wermut hinzugeben.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Etwa 30 Sekunden gut kalt rühren.",
    "z": []
   },
   {
    "t": "Eis aus dem Martiniglas entfernen und den Drink hineinseihen.",
    "z": []
   },
   {
    "t": "Mit Zitronenzeste oder Olive garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/dry-martini.jpg",
  "credit": {
   "datei": "Dry martini.jpg",
   "autor": "Arnaud 25",
   "lizenz": "CC BY-SA 4.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Dry_martini.jpg"
  },
  "profil": {
   "herb": 3,
   "wuerzig": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "daiquiri",
  "name": "Daiquiri",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "frisch"
  ],
  "beschreibung": "Rum, Limette, Zucker: drei Zutaten, die perfekt balanciert alles sagen.",
  "garnitur": "Limettenscheibe (optional)",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 2,
    "e": "BL",
    "n": "Feinzucker",
    "v": 0,
    "ml": 4
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Alle Zutaten in den Shaker geben und kurz rühren, bis sich der Zucker löst.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/daiquiri.jpg",
  "credit": {
   "datei": "Classic Daiquiri in Cocktail Glass.jpg",
   "autor": "Will Shenton",
   "lizenz": "CC BY-SA 3.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Classic_Daiquiri_in_Cocktail_Glass.jpg"
  },
  "profil": {
   "sauer": 3,
   "suess": 1,
   "fruchtig": 1
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "whiskey-sour",
  "name": "Whiskey Sour",
  "kategorie": "klassiker",
  "glas": "Cocktailschale oder Tumbler",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "sauer",
   "cremig"
  ],
  "beschreibung": "Bourbon trifft Zitrone, mit Eiweiß wird er samtig und bekommt eine feine Schaumkrone.",
  "garnitur": "Orangenscheibe und Cocktailkirsche",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Bourbon",
    "v": 40
   },
   {
    "m": 25,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Eiweiß (optional)",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Bourbon, Zitronensaft, Zuckersirup und Eiweiß in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Zuerst ohne Eis kräftig shaken (Dry Shake), damit der Schaum entsteht.",
    "z": []
   },
   {
    "t": "Eis hinzufügen und nochmals shaken.",
    "z": []
   },
   {
    "t": "In die Schale abseihen, auf Eis in einen Tumbler.",
    "z": []
   },
   {
    "t": "Mit Orangenscheibe und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/whiskey-sour.jpg",
  "credit": {
   "datei": "Whiskey Sour Served Up.jpg",
   "autor": "Will Shenton",
   "lizenz": "CC BY-SA 3.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Whiskey_Sour_Served_Up.jpg"
  },
  "profil": {
   "sauer": 2,
   "suess": 2,
   "cremig": 1
  },
  "basis": [
   "whiskey"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "margarita",
  "name": "Margarita",
  "kategorie": "klassiker",
  "glas": "Margaritaglas",
  "technik": "Shaken",
  "staerke": 4,
  "zeit": 4,
  "geschmack": [
   "sauer",
   "frisch",
   "salzig"
  ],
  "beschreibung": "Tequila, Orangenlikör und Limette mit Salzrand: der Partyklassiker aus Mexiko.",
  "garnitur": "Salzrand, Limettenspalte",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Tequila (100 % Agave)",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Triple Sec",
    "v": 30
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Glasrand mit Limette befeuchten und in Salz drehen (optional).",
    "z": []
   },
   {
    "t": "Alle Zutaten in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In das gekühlte Glas abseihen.",
    "z": []
   },
   {
    "t": "Mit Limettenspalte garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/margarita.jpg",
  "credit": {
   "datei": "MargaritaReal.jpg",
   "autor": "Akke Monasso",
   "lizenz": "CC BY-SA 3.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:MargaritaReal.jpg"
  },
  "profil": {
   "sauer": 3,
   "salzig": 2,
   "suess": 1,
   "fruchtig": 1
  },
  "basis": [
   "tequila",
   "likoer"
  ],
  "stil": [
   "klassiker",
   "exotisch"
  ]
 },
 {
  "id": "cosmopolitan",
  "name": "Cosmopolitan",
  "kategorie": "klassiker",
  "glas": "Martiniglas",
  "technik": "Shaken",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "sauer"
  ],
  "beschreibung": "Pink, elegant und frisch, der Stadtcocktail der Neunziger.",
  "garnitur": "Limettenzeste",
  "zutaten": [
   {
    "m": 40,
    "e": "ml",
    "n": "Zitronenwodka",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Cointreau",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Cranberrysaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Martiniglas kühlen.",
    "z": []
   },
   {
    "t": "Alle Zutaten in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und gut shaken.",
    "z": []
   },
   {
    "t": "In das Glas abseihen.",
    "z": []
   },
   {
    "t": "Mit Limettenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/cosmopolitan.jpg",
  "credit": {
   "datei": "Cosmopolitan - CrystalMixer.jpg",
   "autor": "CrystalMixer - CrystalMixer.com",
   "lizenz": "CC BY 4.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Cosmopolitan_-_CrystalMixer.jpg"
  },
  "profil": {
   "fruchtig": 2,
   "sauer": 2,
   "suess": 1
  },
  "basis": [
   "wodka",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "sidecar",
  "name": "Sidecar",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "fruchtig"
  ],
  "beschreibung": "Cognac, Orangenlikör und Zitrone: der elegante Sour aus den Pariser Bars der 1920er.",
  "garnitur": "Orangenzeste (optional Zuckerrand)",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Cognac",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Triple Sec (Orangenlikör)",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Cognac, Triple Sec und Zitronensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   },
   {
    "t": "Mit Orangenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/sidecar.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "fruchtig": 2,
   "suess": 1,
   "herb": 1
  },
  "basis": [
   "brandy",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "alexander",
  "name": "Alexander",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "cremig",
   "süß"
  ],
  "beschreibung": "Cognac, Kakaolikör und Sahne: samtig wie ein Dessert im Glas.",
  "garnitur": "Frisch geriebene Muskatnuss",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Cognac",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Crème de Cacao (braun)",
    "v": 25
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Sahne",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Cognac, Crème de Cacao und Sahne in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken, damit die Sahne schön luftig wird.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   },
   {
    "t": "Etwas Muskatnuss darüberreiben.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/alexander.svg",
  "credit": null,
  "profil": {
   "cremig": 3,
   "suess": 3,
   "wuerzig": 1
  },
  "basis": [
   "brandy",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "pisco-sour",
  "name": "Pisco Sour",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "sauer",
   "frisch"
  ],
  "beschreibung": "Perus Nationaldrink: Traubenbrand, Zitrone und eine samtige Schaumkrone mit Bitters-Tropfen.",
  "garnitur": "Einige Tropfen Angostura auf dem Schaum",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Pisco",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Eiweiß",
    "v": 0
   },
   {
    "m": 3,
    "e": "Dash",
    "n": "Angostura Bitters",
    "v": 44.7,
    "ml": 0.6
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Pisco, Zitronensaft, Zuckersirup und Eiweiß in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Zuerst ohne Eis kräftig shaken (Dry Shake), damit der Schaum entsteht.",
    "z": []
   },
   {
    "t": "Eis hinzufügen und nochmals kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   },
   {
    "t": "Ein paar Tropfen Angostura auf den Schaum geben.",
    "z": [
     4
    ]
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/pisco-sour.svg",
  "credit": null,
  "profil": {
   "sauer": 3,
   "suess": 1,
   "cremig": 1,
   "fruchtig": 1
  },
  "basis": [
   "pisco"
  ],
  "stil": [
   "klassiker",
   "exotisch"
  ]
 },
 {
  "id": "boulevardier",
  "name": "Boulevardier",
  "kategorie": "klassiker",
  "glas": "Tumbler (Rocks)",
  "technik": "Rühren",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "bitter",
   "herb"
  ],
  "beschreibung": "Der Negroni mit Whiskey statt Gin: wärmer, runder und mit bittersüßem Nachklang.",
  "garnitur": "Orangenzeste",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Bourbon oder Rye Whiskey",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Campari",
    "v": 25
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Roter Wermut",
    "v": 16
   }
  ],
  "schritte": [
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Whiskey, Campari und Wermut dazugeben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Etwa 20 Sekunden rühren, bis alles gut gekühlt ist.",
    "z": []
   },
   {
    "t": "In einen Tumbler auf frisches Eis abseihen.",
    "z": []
   },
   {
    "t": "Orangenzeste über dem Drink ausdrücken und hineingeben.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/boulevardier.svg",
  "credit": null,
  "profil": {
   "bitter": 3,
   "herb": 2,
   "suess": 1,
   "wuerzig": 1
  },
  "basis": [
   "whiskey",
   "bitter",
   "wermut"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "manhattan",
  "name": "Manhattan",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Rühren",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "herb",
   "würzig"
  ],
  "beschreibung": "Rye Whiskey, roter Wermut und ein Spritzer Bitters: der große New Yorker Klassiker, kräftig und samtig.",
  "garnitur": "Cocktailkirsche",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Rye Whiskey",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Roter Wermut",
    "v": 16
   },
   {
    "m": 1,
    "e": "Dash",
    "n": "Angostura Bitters",
    "v": 44.7,
    "ml": 0.2
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Whiskey, Wermut und Bitters dazugeben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Etwa 20 Sekunden rühren, bis alles gut gekühlt ist.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   },
   {
    "t": "Mit einer Cocktailkirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/manhattan.svg",
  "credit": null,
  "profil": {
   "herb": 3,
   "wuerzig": 2,
   "suess": 1,
   "bitter": 1
  },
  "basis": [
   "whiskey"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "americano",
  "name": "Americano",
  "kategorie": "klassiker",
  "glas": "Tumbler (Rocks)",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "bitter",
   "frisch"
  ],
  "beschreibung": "Campari, roter Wermut und ein Schuss Soda: der leichte, bittersüße Vorfahre des Negroni.",
  "garnitur": "Halbe Orangenscheibe und Zitronenzeste",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Campari",
    "v": 25
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Roter Wermut",
    "v": 16
   },
   {
    "m": null,
    "e": "",
    "n": "Sodawasser (ein Schuss)",
    "v": 0,
    "ml": 30
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Campari und Wermut eingießen.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Mit einem Schuss Sodawasser auffüllen.",
    "z": [
     2
    ]
   },
   {
    "t": "Kurz und sanft umrühren.",
    "z": []
   },
   {
    "t": "Mit halber Orangenscheibe und Zitronenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/americano.svg",
  "credit": null,
  "profil": {
   "bitter": 3,
   "suess": 1,
   "herb": 1,
   "fruchtig": 1
  },
  "basis": [
   "bitter",
   "wermut"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "irish-coffee",
  "name": "Irish Coffee",
  "kategorie": "klassiker",
  "glas": "Irish-Coffee-Glas",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 4,
  "geschmack": [
   "kaffee",
   "cremig"
  ],
  "beschreibung": "Heißer Kaffee, Irish Whiskey und Zucker unter einer kühlen Sahnehaube: wärmt von innen.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 120,
    "e": "ml",
    "n": "Heißer Kaffee",
    "v": 0
   },
   {
    "m": 50,
    "e": "ml",
    "n": "Irish Whiskey",
    "v": 40
   },
   {
    "m": 1,
    "e": "TL",
    "n": "Zucker",
    "v": 0,
    "ml": 0
   },
   {
    "m": 50,
    "e": "ml",
    "n": "Sahne, gekühlt und leicht angeschlagen",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Glas mit heißem Wasser vorwärmen, dann ausleeren.",
    "z": []
   },
   {
    "t": "Heißen Kaffee eingießen.",
    "z": [
     0
    ]
   },
   {
    "t": "Whiskey und Zucker dazugeben und rühren, bis sich der Zucker gelöst hat.",
    "z": [
     1,
     2
    ]
   },
   {
    "t": "Sahne vorsichtig über einen Löffelrücken obenauf gießen, sodass sie schwimmt.",
    "z": [
     3
    ]
   },
   {
    "t": "Nicht umrühren: durch die Sahne trinken.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/irish-coffee.svg",
  "credit": null,
  "profil": {
   "kaffee": 3,
   "cremig": 2,
   "suess": 2,
   "herb": 1
  },
  "basis": [
   "whiskey"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "french-75",
  "name": "French 75",
  "kategorie": "klassiker",
  "glas": "Sektflöte",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "frisch",
   "sauer"
  ],
  "beschreibung": "Gin, Zitrone und Zucker, aufgefüllt mit Champagner: prickelnd, elegant und gefährlich leicht.",
  "garnitur": "Zitronenzeste (optional)",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Champagner oder trockener Sekt",
    "v": 12
   }
  ],
  "schritte": [
   {
    "t": "Sektflöte kühlen.",
    "z": []
   },
   {
    "t": "Gin, Zitronensaft und Zuckersirup in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Sektflöte abseihen.",
    "z": []
   },
   {
    "t": "Mit Champagner auffüllen und einmal sanft umrühren.",
    "z": [
     3
    ]
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/french-75.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "suess": 1,
   "herb": 1,
   "fruchtig": 1
  },
  "basis": [
   "gin",
   "schaumwein"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "mint-julep",
  "name": "Mint Julep",
  "kategorie": "klassiker",
  "glas": "Julep-Becher oder Tumbler",
  "technik": "Bauen",
  "staerke": 4,
  "zeit": 4,
  "geschmack": [
   "würzig",
   "frisch"
  ],
  "beschreibung": "Bourbon, frische Minze und Zucker auf viel crushed Eis: der Drink des Kentucky Derby.",
  "garnitur": "Minzzweig",
  "zutaten": [
   {
    "m": 4,
    "e": "Zweige",
    "n": "Frische Minze",
    "v": 0,
    "ml": 0
   },
   {
    "m": 1,
    "e": "TL",
    "n": "Puderzucker",
    "v": 0,
    "ml": 0
   },
   {
    "m": 2,
    "e": "TL",
    "n": "Wasser",
    "v": 0,
    "ml": 10
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Bourbon Whiskey",
    "v": 40
   }
  ],
  "schritte": [
   {
    "t": "Minze, Puderzucker und Wasser in den Becher geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Die Minze sanft andrücken, nicht zerreiben.",
    "z": []
   },
   {
    "t": "Becher mit crushed Eis füllen.",
    "z": []
   },
   {
    "t": "Bourbon eingießen.",
    "z": [
     3
    ]
   },
   {
    "t": "Gut rühren, bis der Becher außen beschlägt.",
    "z": []
   },
   {
    "t": "Mit einem Minzzweig garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/mint-julep.svg",
  "credit": null,
  "profil": {
   "wuerzig": 2,
   "herb": 2,
   "suess": 1
  },
  "basis": [
   "whiskey"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "aviation",
  "name": "Aviation",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "blumig"
  ],
  "beschreibung": "Gin, Maraschino, Zitrone und ein Hauch Veilchenlikör: zartblau wie der Himmel über den ersten Flugzeugen.",
  "garnitur": "Cocktailkirsche (optional)",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Maraschino-Likör",
    "v": 32
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 1,
    "e": "BL",
    "n": "Crème de Violette",
    "v": 20,
    "ml": 5
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Gin, Maraschino, Zitronensaft und Crème de Violette in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   },
   {
    "t": "Nach Wunsch mit einer Cocktailkirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/aviation.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "herb": 2,
   "suess": 1,
   "fruchtig": 1
  },
  "basis": [
   "gin",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "rusty-nail",
  "name": "Rusty Nail",
  "kategorie": "klassiker",
  "glas": "Tumbler (Rocks)",
  "technik": "Bauen",
  "staerke": 4,
  "zeit": 2,
  "geschmack": [
   "würzig",
   "süß"
  ],
  "beschreibung": "Scotch und Drambuie, ein Whisky-Honig-Kräuterlikör: nur zwei Zutaten, warm und rund.",
  "garnitur": "Zitronenzeste",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Scotch Whisky",
    "v": 40
   },
   {
    "m": 25,
    "e": "ml",
    "n": "Drambuie",
    "v": 40
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Scotch und Drambuie direkt ins Glas geben.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Sanft umrühren.",
    "z": []
   },
   {
    "t": "Mit Zitronenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/rusty-nail.svg",
  "credit": null,
  "profil": {
   "wuerzig": 2,
   "suess": 2,
   "herb": 2,
   "rauchig": 1
  },
  "basis": [
   "whiskey",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "stinger",
  "name": "Stinger",
  "kategorie": "klassiker",
  "glas": "Martiniglas",
  "technik": "Rühren",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "würzig",
   "frisch"
  ],
  "beschreibung": "Cognac mit weißem Pfefferminzlikör: ein kühler, kräftiger Digestif aus der Gründerzeit der Cocktails.",
  "garnitur": "Minzblatt (optional)",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Cognac",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Weiße Crème de Menthe",
    "v": 24
   }
  ],
  "schritte": [
   {
    "t": "Martiniglas kühlen.",
    "z": []
   },
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Cognac und Crème de Menthe dazugeben.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Gut rühren, bis alles kalt ist.",
    "z": []
   },
   {
    "t": "In das gekühlte Glas abseihen und nach Wunsch mit einem Minzblatt garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/stinger.svg",
  "credit": null,
  "profil": {
   "wuerzig": 2,
   "suess": 2,
   "herb": 2
  },
  "basis": [
   "brandy",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "sazerac",
  "name": "Sazerac",
  "kategorie": "klassiker",
  "glas": "Tumbler (Rocks)",
  "technik": "Rühren",
  "staerke": 4,
  "zeit": 5,
  "geschmack": [
   "würzig",
   "herb"
  ],
  "beschreibung": "Der Stolz von New Orleans: Cognac, Zucker und Peychaud's Bitters in einem Glas mit Absinth-Hauch.",
  "garnitur": "Zitronenzeste",
  "zutaten": [
   {
    "m": 1,
    "e": "Spritzer",
    "n": "Absinth zum Ausspülen",
    "v": 68,
    "ml": 2
   },
   {
    "m": 1,
    "e": "Stk",
    "n": "Zuckerwürfel",
    "v": 0,
    "ml": 0
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Peychaud's Bitters",
    "v": 35,
    "ml": 0.6
   },
   {
    "m": 50,
    "e": "ml",
    "n": "Cognac",
    "v": 40
   }
  ],
  "schritte": [
   {
    "t": "Tumbler kühlen, mit Absinth ausschwenken, crushed Eis hineingeben und beiseitestellen.",
    "z": [
     0
    ]
   },
   {
    "t": "Zuckerwürfel mit den Bitters im Rührglas zerdrücken.",
    "z": [
     1,
     2
    ]
   },
   {
    "t": "Cognac und Eis dazugeben und gut rühren.",
    "z": [
     3
    ]
   },
   {
    "t": "Eis und überschüssigen Absinth aus dem Tumbler entfernen.",
    "z": []
   },
   {
    "t": "Den Drink ohne Eis ins vorbereitete Glas abseihen.",
    "z": []
   },
   {
    "t": "Zitronenzeste über dem Glas ausdrücken.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/sazerac.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "herb": 2,
   "suess": 1,
   "bitter": 1
  },
  "basis": [
   "brandy"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "clover-club",
  "name": "Clover Club",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "fruchtig",
   "sauer"
  ],
  "beschreibung": "Gin, Himbeersirup und Zitrone unter einer zarten Schaumkrone: rosa, fruchtig und elegant.",
  "garnitur": "Frische Himbeeren",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Himbeersirup",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 1,
    "e": "Spritzer",
    "n": "Eiweiß",
    "v": 0,
    "ml": 5
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Gin, Himbeersirup, Zitronensaft und Eiweiß in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und sehr kräftig shaken, damit Schaum entsteht.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   },
   {
    "t": "Mit frischen Himbeeren garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/clover-club.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "sauer": 2,
   "suess": 2,
   "cremig": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "white-lady",
  "name": "White Lady",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "frisch"
  ],
  "beschreibung": "Gin, Orangenlikör und Zitrone: klar, hell und zitrusfrisch, ein Klassiker aus den Londoner Bars der 1920er.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 40,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Triple Sec (Orangenlikör)",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Gin, Triple Sec und Zitronensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/white-lady.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "fruchtig": 2,
   "suess": 1,
   "herb": 1
  },
  "basis": [
   "gin",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "black-russian",
  "name": "Black Russian",
  "kategorie": "klassiker",
  "glas": "Tumbler (Rocks)",
  "technik": "Bauen",
  "staerke": 4,
  "zeit": 2,
  "geschmack": [
   "kaffee",
   "süß"
  ],
  "beschreibung": "Wodka und Kaffeelikör auf Eis: dunkel, süß und kräftig. Mit Sahne obenauf wird daraus ein White Russian.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Kaffeelikör",
    "v": 20
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Wodka und Kaffeelikör eingießen.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Sanft umrühren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "Variante White Russian: frische Sahne obenauf geben und langsam einrühren.",
  "bild": "bilder/black-russian.svg",
  "credit": null,
  "profil": {
   "kaffee": 3,
   "suess": 2,
   "herb": 1
  },
  "basis": [
   "wodka",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "bellini",
  "name": "Bellini",
  "kategorie": "klassiker",
  "glas": "Sektflöte",
  "technik": "Rühren",
  "staerke": 1,
  "zeit": 2,
  "geschmack": [
   "fruchtig",
   "frisch"
  ],
  "beschreibung": "Weißes Pfirsichpüree mit Prosecco: in Harry's Bar in Venedig erfunden, zart, fruchtig und leicht.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Weißes Pfirsichpüree",
    "v": 0
   },
   {
    "m": 100,
    "e": "ml",
    "n": "Prosecco",
    "v": 11
   }
  ],
  "schritte": [
   {
    "t": "Sektflöte kühlen.",
    "z": []
   },
   {
    "t": "Pfirsichpüree in ein Rührglas mit Eis geben.",
    "z": [
     0
    ]
   },
   {
    "t": "Prosecco dazugießen.",
    "z": [
     1
    ]
   },
   {
    "t": "Sanft umrühren, damit die Kohlensäure erhalten bleibt.",
    "z": []
   },
   {
    "t": "In die gekühlte Sektflöte gießen.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "Varianten: Puccini mit Mandarinensaft, Rossini mit Erdbeerpüree, Tintoretto mit Granatapfelsaft.",
  "bild": "bilder/bellini.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2,
   "sauer": 1
  },
  "basis": [
   "schaumwein"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "between-the-sheets",
  "name": "Between the Sheets",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "fruchtig"
  ],
  "beschreibung": "Rum und Cognac zu gleichen Teilen mit Orangenlikör und Zitrone: ein kräftiger Verwandter des Sidecar.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Cognac",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Triple Sec (Orangenlikör)",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Rum, Cognac, Triple Sec und Zitronensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/between-the-sheets.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "fruchtig": 2,
   "suess": 1,
   "herb": 2
  },
  "basis": [
   "rum",
   "brandy",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "golden-dream",
  "name": "Golden Dream",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "cremig",
   "süß"
  ],
  "beschreibung": "Galliano, Orangenlikör, Orangensaft und Sahne: goldgelb, cremig und mit feiner Vanillenote, ein Dessertdrink der 1960er.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 20,
    "e": "ml",
    "n": "Galliano",
    "v": 42.3
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Triple Sec (Orangenlikör)",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Frischer Orangensaft",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Sahne",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Galliano, Triple Sec, Orangensaft und Sahne in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und ein paar Sekunden kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/golden-dream.svg",
  "credit": null,
  "profil": {
   "cremig": 3,
   "suess": 3,
   "fruchtig": 2,
   "wuerzig": 1
  },
  "basis": [
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "vieux-carre",
  "name": "Vieux Carré",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Rühren",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "würzig",
   "herb"
  ],
  "beschreibung": "Rye, Cognac und roter Wermut mit Bénédictine und Peychaud's: benannt nach dem French Quarter von New Orleans, vielschichtig und samtig.",
  "garnitur": "Orangenzeste und Cocktailkirsche",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Rye Whiskey",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Cognac",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Roter Wermut",
    "v": 16
   },
   {
    "m": 1,
    "e": "BL",
    "n": "Bénédictine",
    "v": 40,
    "ml": 5
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Peychaud's Bitters",
    "v": 35,
    "ml": 0.4
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Rye, Cognac, Wermut, Bénédictine und Bitters dazugeben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Gut rühren, bis alles kalt ist.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit Orangenzeste und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/vieux-carre.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "herb": 2,
   "suess": 1,
   "bitter": 1
  },
  "basis": [
   "whiskey",
   "brandy",
   "wermut"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "corpse-reviver-2",
  "name": "Corpse Reviver #2",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "frisch"
  ],
  "beschreibung": "Gin, Orangenlikör, Lillet und Zitrone zu gleichen Teilen mit einem Hauch Absinth: hell, spritzig und überraschend leicht.",
  "garnitur": "Orangenzeste",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Cointreau",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Lillet Blanc",
    "v": 17
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 1,
    "e": "Dash",
    "n": "Absinth",
    "v": 68,
    "ml": 0.5
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Gin, Cointreau, Lillet, Zitronensaft und Absinth in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit Orangenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/corpse-reviver-2.svg",
  "credit": null,
  "profil": {
   "sauer": 3,
   "fruchtig": 2,
   "herb": 1,
   "wuerzig": 1,
   "suess": 1
  },
  "basis": [
   "gin",
   "likoer",
   "wermut"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "last-word",
  "name": "Last Word",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "würzig",
   "sauer"
  ],
  "beschreibung": "Gin, grüner Chartreuse, Maraschino und Limette zu gleichen Teilen: kräuterig, scharf ausbalanciert und in Detroit erfunden.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 22.5,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Grüner Chartreuse",
    "v": 55
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Maraschino-Likör",
    "v": 32
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Gin, Chartreuse, Maraschino und Limettensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/last-word.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "sauer": 2,
   "suess": 2,
   "herb": 1
  },
  "basis": [
   "gin",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "mimosa",
  "name": "Mimosa",
  "kategorie": "klassiker",
  "glas": "Sektflöte",
  "technik": "Bauen",
  "staerke": 1,
  "zeit": 1,
  "geschmack": [
   "fruchtig",
   "frisch"
  ],
  "beschreibung": "Frischer Orangensaft und Prosecco zu gleichen Teilen: der Brunch-Klassiker, in Großbritannien auch Buck's Fizz genannt.",
  "garnitur": "Orangenzeste (optional)",
  "zutaten": [
   {
    "m": 75,
    "e": "ml",
    "n": "Frischer Orangensaft",
    "v": 0
   },
   {
    "m": 75,
    "e": "ml",
    "n": "Prosecco",
    "v": 11
   }
  ],
  "schritte": [
   {
    "t": "Orangensaft in die Sektflöte gießen.",
    "z": [
     0
    ]
   },
   {
    "t": "Prosecco vorsichtig dazugießen.",
    "z": [
     1
    ]
   },
   {
    "t": "Einmal sanft umrühren.",
    "z": []
   },
   {
    "t": "Nach Wunsch mit Orangenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/mimosa.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "sauer": 1,
   "suess": 1
  },
  "basis": [
   "schaumwein"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "french-connection",
  "name": "French Connection",
  "kategorie": "klassiker",
  "glas": "Tumbler (Rocks)",
  "technik": "Bauen",
  "staerke": 4,
  "zeit": 2,
  "geschmack": [
   "süß",
   "würzig"
  ],
  "beschreibung": "Cognac und Amaretto zu gleichen Teilen auf Eis: weich, mandelig und wärmend, ideal nach dem Essen.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 35,
    "e": "ml",
    "n": "Cognac",
    "v": 40
   },
   {
    "m": 35,
    "e": "ml",
    "n": "Amaretto",
    "v": 28
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Cognac und Amaretto direkt ins Glas gießen.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Sanft umrühren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/french-connection.svg",
  "credit": null,
  "profil": {
   "suess": 3,
   "wuerzig": 2,
   "herb": 1
  },
  "basis": [
   "brandy",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "grasshopper",
  "name": "Grasshopper",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "cremig",
   "süß"
  ],
  "beschreibung": "Grüner Pfefferminzlikör, weißer Kakaolikör und Sahne: knallgrün, cremig und wie ein Minzschokoladen-Dessert.",
  "garnitur": "Minzblatt (optional)",
  "zutaten": [
   {
    "m": 20,
    "e": "ml",
    "n": "Weiße Crème de Cacao",
    "v": 25
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Grüne Crème de Menthe",
    "v": 24
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Sahne",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Crème de Cacao, Crème de Menthe und Sahne in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und ein paar Sekunden kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und nach Wunsch mit einem Minzblatt garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/grasshopper.svg",
  "credit": null,
  "profil": {
   "cremig": 3,
   "suess": 3,
   "wuerzig": 1
  },
  "basis": [
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "vesper",
  "name": "Vesper",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 5,
  "zeit": 3,
  "geschmack": [
   "herb",
   "frisch"
  ],
  "beschreibung": "Gin, Wodka und Lillet Blanc, geschüttelt statt gerührt: der Martini, den James Bond in Casino Royale bestellt.",
  "garnitur": "Zitronenzeste",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 7.5,
    "e": "ml",
    "n": "Lillet Blanc",
    "v": 17
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Gin, Wodka und Lillet in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit Zitronenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/vesper.svg",
  "credit": null,
  "profil": {
   "herb": 3,
   "wuerzig": 1,
   "bitter": 1
  },
  "basis": [
   "gin",
   "wodka"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "angel-face",
  "name": "Angel Face",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "herb"
  ],
  "beschreibung": "Gin, Aprikosenlikör und Calvados zu gleichen Teilen: kräftig, mit Steinobst- und Apfelaroma.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Apricot Brandy (Aprikosenlikör)",
    "v": 24
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Calvados",
    "v": 40
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Gin, Aprikosenlikör und Calvados in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/angel-face.svg",
  "credit": null,
  "profil": {
   "fruchtig": 2,
   "herb": 2,
   "suess": 2
  },
  "basis": [
   "gin",
   "brandy",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "hanky-panky",
  "name": "Hanky Panky",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Rühren",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "bitter",
   "würzig"
  ],
  "beschreibung": "Gin und roter Wermut mit einem Schuss Fernet: im Savoy in London erfunden, süß-bitter und kräuterig.",
  "garnitur": "Orangenzeste",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "London Dry Gin",
    "v": 40
   },
   {
    "m": 45,
    "e": "ml",
    "n": "Roter Wermut",
    "v": 16
   },
   {
    "m": 7.5,
    "e": "ml",
    "n": "Fernet-Branca",
    "v": 39
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Gin, Wermut und Fernet dazugeben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Gut rühren, bis alles kalt ist.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit Orangenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/hanky-panky.svg",
  "credit": null,
  "profil": {
   "bitter": 2,
   "wuerzig": 3,
   "suess": 2,
   "herb": 1
  },
  "basis": [
   "gin",
   "wermut"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "martinez",
  "name": "Martinez",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Rühren",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "würzig",
   "süß"
  ],
  "beschreibung": "Gin und roter Wermut zu gleichen Teilen mit Maraschino und Orangenbitter: der Vorfahre des Martini, runder und süßer.",
  "garnitur": "Zitronenzeste",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "London Dry Gin",
    "v": 40
   },
   {
    "m": 45,
    "e": "ml",
    "n": "Roter Wermut",
    "v": 16
   },
   {
    "m": 1,
    "e": "BL",
    "n": "Maraschino-Likör",
    "v": 32,
    "ml": 5
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Orange Bitters",
    "v": 28,
    "ml": 0.4
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Gin, Wermut, Maraschino und Orange Bitters dazugeben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Gut rühren, bis alles kalt ist.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit Zitronenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/martinez.svg",
  "credit": null,
  "profil": {
   "wuerzig": 2,
   "suess": 2,
   "herb": 2,
   "bitter": 1
  },
  "basis": [
   "gin",
   "wermut"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "champagne-cocktail",
  "name": "Champagne Cocktail",
  "kategorie": "klassiker",
  "glas": "Sektflöte",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "frisch",
   "herb"
  ],
  "beschreibung": "Ein mit Bitters getränkter Zuckerwürfel, ein Schuss Cognac und eiskalter Champagner: perlend und festlich.",
  "garnitur": "Orangenzeste und Cocktailkirsche",
  "zutaten": [
   {
    "m": 1,
    "e": "Stk",
    "n": "Zuckerwürfel",
    "v": 0,
    "ml": 0
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Angostura Bitters",
    "v": 44.7,
    "ml": 0.4
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Cognac",
    "v": 40
   },
   {
    "m": 90,
    "e": "ml",
    "n": "Champagner, gut gekühlt",
    "v": 12
   },
   {
    "m": 1,
    "e": "Spritzer",
    "n": "Grand Marnier (optional)",
    "v": 40,
    "ml": 1
   }
  ],
  "schritte": [
   {
    "t": "Zuckerwürfel ins Glas legen und mit Angostura tränken.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Cognac dazugeben.",
    "z": [
     2
    ]
   },
   {
    "t": "Vorsichtig mit kaltem Champagner auffüllen.",
    "z": [
     3
    ]
   },
   {
    "t": "Nach Wunsch ein paar Tropfen Grand Marnier dazugeben.",
    "z": [
     4
    ]
   },
   {
    "t": "Mit Orangenzeste und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/champagne-cocktail.svg",
  "credit": null,
  "profil": {
   "herb": 2,
   "suess": 1,
   "fruchtig": 1,
   "bitter": 1
  },
  "basis": [
   "schaumwein",
   "brandy"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "brandy-crusta",
  "name": "Brandy Crusta",
  "kategorie": "klassiker",
  "glas": "Schmales Cocktailglas",
  "technik": "Rühren",
  "staerke": 4,
  "zeit": 5,
  "geschmack": [
   "sauer",
   "würzig"
  ],
  "beschreibung": "Brandy mit Maraschino, Curaçao, Zitrone und Bitters im Glas mit Zuckerrand und langer Zitrusschale: ein Klassiker aus dem New Orleans der 1850er.",
  "garnitur": "Zuckerrand und lange Orangen- oder Zitronenschale im Glas",
  "zutaten": [
   {
    "m": 52.5,
    "e": "ml",
    "n": "Brandy",
    "v": 40
   },
   {
    "m": 7.5,
    "e": "ml",
    "n": "Maraschino-Likör",
    "v": 32
   },
   {
    "m": 1,
    "e": "BL",
    "n": "Curaçao",
    "v": 30,
    "ml": 5
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 1,
    "e": "BL",
    "n": "Zuckersirup",
    "v": 0,
    "ml": 5
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Aromatic Bitters",
    "v": 44.7,
    "ml": 0.4
   }
  ],
  "schritte": [
   {
    "t": "Glasrand mit einer Orangen- oder Zitronenscheibe einreiben und in Zucker tauchen.",
    "z": []
   },
   {
    "t": "Eine lange Zitrusschale innen ins Glas legen.",
    "z": []
   },
   {
    "t": "Brandy, Maraschino, Curaçao, Zitronensaft, Zuckersirup und Bitters mit Eis ins Rührglas geben.",
    "z": [
     0,
     1,
     2,
     3,
     4,
     5
    ]
   },
   {
    "t": "Gut rühren, bis alles kalt ist.",
    "z": []
   },
   {
    "t": "In das vorbereitete Glas abseihen.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/brandy-crusta.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "wuerzig": 2,
   "suess": 2,
   "herb": 1
  },
  "basis": [
   "brandy"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "casino",
  "name": "Casino",
  "kategorie": "klassiker",
  "glas": "Tumbler (Rocks)",
  "technik": "Shaken",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "herb"
  ],
  "beschreibung": "Old Tom Gin mit Maraschino, Zitrone und Orangenbitter auf Eis: ein schlanker, zitrusfrischer Klassiker.",
  "garnitur": "Zitronenzeste und Cocktailkirsche",
  "zutaten": [
   {
    "m": 40,
    "e": "ml",
    "n": "Old Tom Gin",
    "v": 40
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Maraschino-Likör",
    "v": 32
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Orange Bitters",
    "v": 28,
    "ml": 0.4
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Gin, Maraschino, Zitronensaft und Orange Bitters in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas auf das Eis abseihen und mit Zeste und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/casino.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "herb": 2,
   "suess": 1,
   "fruchtig": 1
  },
  "basis": [
   "gin",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "porto-flip",
  "name": "Porto Flip",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "cremig",
   "süß"
  ],
  "beschreibung": "Tawny Port mit einem Schuss Brandy und Eigelb, kräftig geshakt: samtig, nussig und wie ein flüssiges Dessert.",
  "garnitur": "Frisch geriebene Muskatnuss",
  "zutaten": [
   {
    "m": 15,
    "e": "ml",
    "n": "Brandy",
    "v": 40
   },
   {
    "m": 45,
    "e": "ml",
    "n": "Tawny Portwein",
    "v": 20
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Eigelb",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Brandy, Portwein und Eigelb in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und sehr kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   },
   {
    "t": "Etwas Muskatnuss darüberreiben.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/porto-flip.svg",
  "credit": null,
  "profil": {
   "cremig": 3,
   "suess": 2,
   "fruchtig": 1,
   "wuerzig": 1
  },
  "basis": [
   "portwein",
   "brandy"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "paradise",
  "name": "Paradise",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Gin mit Aprikosenlikör und Orangensaft: fruchtig, sonnig und leicht zu trinken.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Apricot Brandy (Aprikosenlikör)",
    "v": 24
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Orangensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Gin, Aprikosenlikör und Orangensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/paradise.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2,
   "herb": 1
  },
  "basis": [
   "gin",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "tuxedo",
  "name": "Tuxedo",
  "kategorie": "klassiker",
  "glas": "Martiniglas",
  "technik": "Rühren",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "herb",
   "würzig"
  ],
  "beschreibung": "Old Tom Gin und trockener Wermut mit Maraschino, Absinth und Orangenbitter: ein feiner, vielschichtiger Martini-Verwandter.",
  "garnitur": "Cocktailkirsche und Zitronenzeste",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Old Tom Gin",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Trockener Wermut",
    "v": 18
   },
   {
    "m": 0.5,
    "e": "BL",
    "n": "Maraschino-Likör",
    "v": 32,
    "ml": 2.5
   },
   {
    "m": 0.25,
    "e": "BL",
    "n": "Absinth",
    "v": 68,
    "ml": 1.25
   },
   {
    "m": 3,
    "e": "Dash",
    "n": "Orange Bitters",
    "v": 28,
    "ml": 0.6
   }
  ],
  "schritte": [
   {
    "t": "Martiniglas kühlen.",
    "z": []
   },
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Gin, Wermut, Maraschino, Absinth und Orange Bitters dazugeben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Gut rühren, bis alles kalt ist.",
    "z": []
   },
   {
    "t": "In das gekühlte Glas abseihen und mit Kirsche und Zeste garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/tuxedo.svg",
  "credit": null,
  "profil": {
   "herb": 3,
   "wuerzig": 2,
   "bitter": 1,
   "suess": 1
  },
  "basis": [
   "gin",
   "wermut"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "monkey-gland",
  "name": "Monkey Gland",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "würzig"
  ],
  "beschreibung": "Gin und Orangensaft mit Grenadine und einem Löffel Absinth: fruchtig, mit kräuterigem Anis-Nachklang, aus dem Paris der 1920er.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Dry Gin",
    "v": 40
   },
   {
    "m": 45,
    "e": "ml",
    "n": "Frischer Orangensaft",
    "v": 0
   },
   {
    "m": 1,
    "e": "EL",
    "n": "Absinth",
    "v": 68,
    "ml": 15
   },
   {
    "m": 1,
    "e": "EL",
    "n": "Grenadine",
    "v": 0,
    "ml": 15
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Gin, Orangensaft, Absinth und Grenadine in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/monkey-gland.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "wuerzig": 2,
   "suess": 2
  },
  "basis": [
   "gin",
   "absinth"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "kir",
  "name": "Kir",
  "kategorie": "klassiker",
  "glas": "Weinglas",
  "technik": "Bauen",
  "staerke": 1,
  "zeit": 1,
  "geschmack": [
   "fruchtig",
   "frisch"
  ],
  "beschreibung": "Trockener Weißwein mit einem Schuss Crème de Cassis: der burgundische Aperitif. Mit Champagner statt Wein wird daraus ein Kir Royal.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 10,
    "e": "ml",
    "n": "Crème de Cassis",
    "v": 15
   },
   {
    "m": 90,
    "e": "ml",
    "n": "Trockener Weißwein, gekühlt",
    "v": 12
   }
  ],
  "schritte": [
   {
    "t": "Crème de Cassis ins Glas geben.",
    "z": [
     0
    ]
   },
   {
    "t": "Mit gekühltem Weißwein auffüllen.",
    "z": [
     1
    ]
   },
   {
    "t": "Einmal sanft umrühren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "Variante Kir Royal: Champagner statt Weißwein verwenden.",
  "bild": "bilder/kir.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "sauer": 1,
   "suess": 1
  },
  "basis": [
   "wein"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "gimlet",
  "name": "Gimlet",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "frisch"
  ],
  "beschreibung": "Gin, Limette und Zucker: kurz, klar und knackig sauer, einst der Drink der britischen Marine.",
  "garnitur": "Limettenscheibe",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Gin, Limettensaft und Zuckersirup in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit einer Limettenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/gimlet.svg",
  "credit": null,
  "profil": {
   "sauer": 3,
   "herb": 1,
   "suess": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "hot-toddy",
  "name": "Hot Toddy",
  "kategorie": "klassiker",
  "glas": "Glas mit Henkel",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 4,
  "geschmack": [
   "würzig",
   "süß"
  ],
  "beschreibung": "Whisky mit Honig, Zitrone und heißem Wasser, dazu Nelke und Zimt: der wärmende Klassiker für kalte Winterabende.",
  "garnitur": "Zitronenscheibe mit Nelken, Zimtstange",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Whisky",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Honig",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Heißes Wasser",
    "v": 0
   },
   {
    "m": 3,
    "e": "Stk",
    "n": "Gewürznelken",
    "v": 0,
    "ml": 0
   },
   {
    "m": 1,
    "e": "Stk",
    "n": "Zimtstange",
    "v": 0,
    "ml": 0
   }
  ],
  "schritte": [
   {
    "t": "Glas mit heißem Wasser vorwärmen, dann ausleeren.",
    "z": []
   },
   {
    "t": "Honig und Zitronensaft ins Glas geben.",
    "z": [
     1,
     2
    ]
   },
   {
    "t": "Mit heißem Wasser aufgießen und umrühren, bis sich der Honig löst.",
    "z": [
     3
    ]
   },
   {
    "t": "Whisky dazugeben.",
    "z": [
     0
    ]
   },
   {
    "t": "Zitronenscheibe mit Nelken spicken, mit der Zimtstange ins Glas geben.",
    "z": [
     4,
     5
    ]
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/hot-toddy.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "suess": 2,
   "sauer": 1
  },
  "basis": [
   "whiskey"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "gluehwein",
  "name": "Glühwein",
  "kategorie": "klassiker",
  "glas": "Glühweinbecher",
  "technik": "Bauen",
  "staerke": 1,
  "zeit": 10,
  "geschmack": [
   "würzig",
   "süß"
  ],
  "beschreibung": "Rotwein mit Orange, Zimt, Nelken und Sternanis sanft erhitzt: der Duft des Weihnachtsmarkts im Becher.",
  "garnitur": "Orangenscheibe und Zimtstange",
  "zutaten": [
   {
    "m": 200,
    "e": "ml",
    "n": "Trockener Rotwein",
    "v": 13
   },
   {
    "m": 1,
    "e": "Scheibe",
    "n": "Bio-Orange",
    "v": 0,
    "ml": 0
   },
   {
    "m": 1,
    "e": "Stk",
    "n": "Zimtstange",
    "v": 0,
    "ml": 0
   },
   {
    "m": 3,
    "e": "Stk",
    "n": "Gewürznelken",
    "v": 0,
    "ml": 0
   },
   {
    "m": 1,
    "e": "Stk",
    "n": "Sternanis",
    "v": 0,
    "ml": 0
   },
   {
    "m": 1,
    "e": "EL",
    "n": "Zucker oder Honig",
    "v": 0,
    "ml": 0
   }
  ],
  "schritte": [
   {
    "t": "Rotwein in einen Topf gießen.",
    "z": [
     0
    ]
   },
   {
    "t": "Orangenscheibe, Zimt, Nelken, Sternanis und Zucker dazugeben.",
    "z": [
     1,
     2,
     3,
     4,
     5
    ]
   },
   {
    "t": "Langsam erhitzen, aber nicht kochen lassen, sonst verfliegen Alkohol und Aroma.",
    "z": []
   },
   {
    "t": "Etwa 10 Minuten ziehen lassen.",
    "z": []
   },
   {
    "t": "In vorgewärmte Becher gießen und mit Orangenscheibe und Zimtstange servieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Traditionelles Rezept, Mengen redaktionell festgelegt. Der Alkoholgehalt bleibt beim sanften Erhitzen weitgehend erhalten.",
  "bild": "bilder/gluehwein.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "suess": 2,
   "fruchtig": 2
  },
  "basis": [
   "wein"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "eggnog",
  "name": "Eggnog",
  "kategorie": "klassiker",
  "glas": "Punschglas oder Tumbler",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 4,
  "geschmack": [
   "cremig",
   "süß"
  ],
  "beschreibung": "Brandy und Rum mit Milch, Sahne, Ei und Zucker, mit Muskat bestäubt: der cremige Wintertrunk aus der Weihnachtszeit.",
  "garnitur": "Frisch geriebene Muskatnuss",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Brandy",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Dunkler Rum",
    "v": 40
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Vollmilch",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Sahne",
    "v": 0
   },
   {
    "m": 1,
    "e": "Stk",
    "n": "Frisches Ei",
    "v": 0,
    "ml": 50
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Brandy, Rum, Milch, Sahne, Ei und Zuckersirup in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4,
     5
    ]
   },
   {
    "t": "Zuerst ohne Eis kräftig shaken, damit sich alles cremig verbindet.",
    "z": []
   },
   {
    "t": "Eis hinzufügen und nochmals kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas abseihen.",
    "z": []
   },
   {
    "t": "Etwas Muskatnuss darüberreiben.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Traditionelles Rezept, Mengen redaktionell festgelegt. Enthält rohes Ei.",
  "bild": "bilder/eggnog.svg",
  "credit": null,
  "profil": {
   "cremig": 3,
   "suess": 2,
   "wuerzig": 1
  },
  "basis": [
   "brandy",
   "rum"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "jack-rose",
  "name": "Jack Rose",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "sauer"
  ],
  "beschreibung": "Apfelbrand mit Grenadine und Zitrone: rosig, apfelig und ein Klassiker aus den 1920er-Jahren.",
  "garnitur": "Apfelscheibe (optional)",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Calvados oder Applejack",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Apfelbrand, Grenadine und Zitronensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/jack-rose.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "sauer": 2,
   "suess": 2
  },
  "basis": [
   "brandy"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "whiskey-smash",
  "name": "Whiskey Smash",
  "kategorie": "klassiker",
  "glas": "Tumbler (Rocks)",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "frisch",
   "sauer"
  ],
  "beschreibung": "Bourbon mit angedrückter Zitrone, Minze und Zucker auf crushed Eis: frisch, kräuterig und ein Vorfahre des Mojito-Gefühls im Whiskey-Glas.",
  "garnitur": "Minzzweig",
  "zutaten": [
   {
    "m": 0.5,
    "e": "Stk",
    "n": "Zitrone, in Viertel geschnitten",
    "v": 0,
    "ml": 15
   },
   {
    "m": 6,
    "e": "Blätter",
    "n": "Frische Minze",
    "v": 0,
    "ml": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Bourbon",
    "v": 40
   }
  ],
  "schritte": [
   {
    "t": "Zitronenviertel im Shaker kräftig andrücken.",
    "z": [
     0
    ]
   },
   {
    "t": "Minze und Zuckersirup dazugeben und sanft andrücken.",
    "z": [
     1,
     2
    ]
   },
   {
    "t": "Bourbon und Eis dazugeben und kräftig shaken.",
    "z": [
     3
    ]
   },
   {
    "t": "Doppelt in einen Tumbler auf crushed Eis abseihen.",
    "z": []
   },
   {
    "t": "Mit einem Minzzweig garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/whiskey-smash.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "wuerzig": 2,
   "suess": 2,
   "herb": 1
  },
  "basis": [
   "whiskey"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "rob-roy",
  "name": "Rob Roy",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Rühren",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "herb",
   "würzig"
  ],
  "beschreibung": "Der Manhattan mit Scotch statt Rye: Scotch Whisky, roter Wermut und Bitters, rund und leicht malzig.",
  "garnitur": "Cocktailkirsche",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Blended Scotch Whisky",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Roter Wermut",
    "v": 16
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Angostura Bitters",
    "v": 44.7,
    "ml": 0.4
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Scotch, Wermut und Bitters dazugeben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Etwa 20 Sekunden rühren.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit einer Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/rob-roy.svg",
  "credit": null,
  "profil": {
   "herb": 3,
   "wuerzig": 2,
   "suess": 1,
   "rauchig": 1
  },
  "basis": [
   "whiskey"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "brown-derby",
  "name": "Brown Derby",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "herb"
  ],
  "beschreibung": "Bourbon, Grapefruit und Honig: ein Hollywood-Klassiker der 1930er, herb-fruchtig und rund.",
  "garnitur": "Grapefruitzeste",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Bourbon",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Grapefruitsaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Honigsirup",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Bourbon, Grapefruitsaft und Honigsirup in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit Grapefruitzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/brown-derby.svg",
  "credit": null,
  "profil": {
   "fruchtig": 2,
   "herb": 2,
   "suess": 2,
   "sauer": 1
  },
  "basis": [
   "whiskey"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "pink-lady",
  "name": "Pink Lady",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "fruchtig",
   "cremig"
  ],
  "beschreibung": "Gin und Apfelbrand mit Zitrone, Grenadine und Eiweiß: zartrosa, schaumig und ein Liebling der 1930er.",
  "garnitur": "Cocktailkirsche",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Calvados oder Applejack",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Eiweiß",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Alle Zutaten in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Zuerst ohne Eis kräftig shaken (Dry Shake).",
    "z": []
   },
   {
    "t": "Eis hinzufügen und nochmals kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit einer Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/pink-lady.svg",
  "credit": null,
  "profil": {
   "fruchtig": 2,
   "cremig": 2,
   "sauer": 2,
   "suess": 1
  },
  "basis": [
   "gin",
   "brandy"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "ward-eight",
  "name": "Ward Eight",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "fruchtig"
  ],
  "beschreibung": "Rye Whiskey mit Zitrone, Orange und Grenadine: ein Bostoner Klassiker von 1898, fruchtig-sauer mit würzigem Rückgrat.",
  "garnitur": "Orangenzeste",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Rye Whiskey",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Orangensaft",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Rye, Zitronen- und Orangensaft sowie Grenadine in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit Orangenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/ward-eight.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "fruchtig": 2,
   "wuerzig": 1,
   "suess": 1
  },
  "basis": [
   "whiskey"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "toronto",
  "name": "Toronto",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Rühren",
  "staerke": 5,
  "zeit": 3,
  "geschmack": [
   "herb",
   "bitter"
  ],
  "beschreibung": "Rye Whiskey mit einem Schuss Fernet, Zucker und Bitters: ein kräftiger, kräuterig-bitterer Old-Fashioned-Verwandter aus Kanada.",
  "garnitur": "Orangenzeste",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Rye Whiskey",
    "v": 40
   },
   {
    "m": 7.5,
    "e": "ml",
    "n": "Fernet-Branca",
    "v": 39
   },
   {
    "m": 7.5,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Angostura Bitters",
    "v": 44.7,
    "ml": 0.4
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Rye, Fernet, Zuckersirup und Bitters dazugeben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Etwa 20 Sekunden rühren.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit Orangenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/toronto.svg",
  "credit": null,
  "profil": {
   "herb": 3,
   "bitter": 2,
   "wuerzig": 2,
   "suess": 1
  },
  "basis": [
   "whiskey"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "bijou",
  "name": "Bijou",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Rühren",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "würzig",
   "süß"
  ],
  "beschreibung": "Gin, roter Wermut und grüner Chartreuse zu gleichen Teilen: ein Juwel aus den 1890ern, kräuterig und vollmundig.",
  "garnitur": "Cocktailkirsche und Zitronenzeste",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Roter Wermut",
    "v": 16
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Grüner Chartreuse",
    "v": 55
   },
   {
    "m": 1,
    "e": "Dash",
    "n": "Orange Bitters",
    "v": 28,
    "ml": 0.2
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Gin, Wermut, Chartreuse und Orange Bitters dazugeben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Gut rühren, bis alles kalt ist.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit Kirsche und Zeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/bijou.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "suess": 2,
   "herb": 2
  },
  "basis": [
   "gin",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "bobby-burns",
  "name": "Bobby Burns",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Rühren",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "würzig",
   "herb"
  ],
  "beschreibung": "Scotch, roter Wermut und ein Schuss Bénédictine: ein Rob Roy mit Kräuternote, benannt nach dem schottischen Dichter.",
  "garnitur": "Zitronenzeste",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Blended Scotch Whisky",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Roter Wermut",
    "v": 16
   },
   {
    "m": 7.5,
    "e": "ml",
    "n": "Bénédictine",
    "v": 40
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Scotch, Wermut und Bénédictine dazugeben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Etwa 20 Sekunden rühren.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit Zitronenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/bobby-burns.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "herb": 2,
   "suess": 2
  },
  "basis": [
   "whiskey",
   "wermut"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "bronx",
  "name": "Bronx",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "herb"
  ],
  "beschreibung": "Gin mit trockenem und rotem Wermut und frischem Orangensaft: ein „Perfect Martini“ mit Orange, beliebt in den 1920ern.",
  "garnitur": "Orangenzeste",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Trockener Wermut",
    "v": 18
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Roter Wermut",
    "v": 16
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Orangensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Gin, beide Wermutsorten und Orangensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit Orangenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/bronx.svg",
  "credit": null,
  "profil": {
   "fruchtig": 2,
   "herb": 2,
   "suess": 1,
   "wuerzig": 1
  },
  "basis": [
   "gin",
   "wermut"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "blood-and-sand",
  "name": "Blood and Sand",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Scotch, Kirschlikör, roter Wermut und Orangensaft zu gleichen Teilen: benannt nach einem Stierkampf-Film von 1922, fruchtig und rund.",
  "garnitur": "Orangenzeste",
  "zutaten": [
   {
    "m": 22.5,
    "e": "ml",
    "n": "Blended Scotch Whisky",
    "v": 40
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Kirschlikör (Cherry Heering)",
    "v": 24
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Roter Wermut",
    "v": 16
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Frischer Orangensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Scotch, Kirschlikör, Wermut und Orangensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit Orangenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/blood-and-sand.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2,
   "herb": 1,
   "rauchig": 1
  },
  "basis": [
   "whiskey",
   "likoer",
   "wermut"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "corpse-reviver-1",
  "name": "Corpse Reviver #1",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Rühren",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "würzig",
   "herb"
  ],
  "beschreibung": "Cognac, Calvados und roter Wermut: der ältere, dunklere Bruder des Corpse Reviver #2, warm und fruchtig-würzig.",
  "garnitur": "Orangenzeste",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Cognac",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Calvados",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Roter Wermut",
    "v": 16
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Cognac, Calvados und Wermut dazugeben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Gut rühren, bis alles kalt ist.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit Orangenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/corpse-reviver-1.svg",
  "credit": null,
  "profil": {
   "wuerzig": 2,
   "herb": 2,
   "fruchtig": 1,
   "suess": 1
  },
  "basis": [
   "brandy"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "old-pal",
  "name": "Old Pal",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Rühren",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "bitter",
   "herb"
  ],
  "beschreibung": "Rye, Campari und trockener Wermut zu gleichen Teilen: ein trockenerer Verwandter des Boulevardier aus dem Paris der 1920er.",
  "garnitur": "Zitronenzeste",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Rye Whiskey",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Campari",
    "v": 25
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Trockener Wermut",
    "v": 18
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Rye, Campari und Wermut dazugeben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Etwa 20 Sekunden rühren.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit Zitronenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/old-pal.svg",
  "credit": null,
  "profil": {
   "bitter": 3,
   "herb": 3,
   "wuerzig": 1
  },
  "basis": [
   "whiskey",
   "bitter",
   "wermut"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "algonquin",
  "name": "Algonquin",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "herb"
  ],
  "beschreibung": "Rye Whiskey mit trockenem Wermut und Ananassaft: benannt nach dem New Yorker Hotel, würzig mit tropischer Note.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Rye Whiskey",
    "v": 40
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Trockener Wermut",
    "v": 18
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Ananassaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Rye, Wermut und Ananassaft in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/algonquin.svg",
  "credit": null,
  "profil": {
   "fruchtig": 2,
   "herb": 2,
   "wuerzig": 1
  },
  "basis": [
   "whiskey"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "brandy-milk-punch",
  "name": "Brandy Milk Punch",
  "kategorie": "klassiker",
  "glas": "Tumbler (Rocks)",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "cremig",
   "süß"
  ],
  "beschreibung": "Brandy, Milch, Zucker und Vanille, mit Muskat bestäubt: der cremige Brunch-Klassiker aus New Orleans.",
  "garnitur": "Frisch geriebene Muskatnuss",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Brandy",
    "v": 40
   },
   {
    "m": 90,
    "e": "ml",
    "n": "Vollmilch",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 2,
    "e": "Tropfen",
    "n": "Vanilleextrakt",
    "v": 0,
    "ml": 0.1
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Brandy, Milch, Zuckersirup und Vanille in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas auf das Eis abseihen.",
    "z": []
   },
   {
    "t": "Etwas Muskatnuss darüberreiben.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/brandy-milk-punch.svg",
  "credit": null,
  "profil": {
   "cremig": 3,
   "suess": 2,
   "wuerzig": 1
  },
  "basis": [
   "brandy"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "gin-daisy",
  "name": "Gin Daisy",
  "kategorie": "klassiker",
  "glas": "Tumbler (Rocks)",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "fruchtig"
  ],
  "beschreibung": "Gin mit Zitrone und Grenadine, mit einem Schuss Soda gekrönt: ein rosiger Sour-Klassiker aus dem 19. Jahrhundert.",
  "garnitur": "Zitronenscheibe und Minzzweig",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 25,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Sodawasser",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit crushed Eis füllen.",
    "z": []
   },
   {
    "t": "Gin, Zitronensaft und Grenadine in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas abseihen und mit einem Schuss Soda toppen.",
    "z": [
     3
    ]
   },
   {
    "t": "Mit Zitronenscheibe und Minzzweig garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/gin-daisy.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "fruchtig": 2,
   "suess": 1,
   "herb": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "brooklyn",
  "name": "Brooklyn",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Rühren",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "herb",
   "würzig"
  ],
  "beschreibung": "Rye Whiskey mit trockenem Wermut, Maraschino und einem Schuss bitterem Orangenlikör: der trockenere, kantigere Bruder des Manhattan.",
  "garnitur": "Cocktailkirsche",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Rye Whiskey",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Trockener Wermut",
    "v": 18
   },
   {
    "m": 7.5,
    "e": "ml",
    "n": "Maraschino-Likör",
    "v": 32
   },
   {
    "m": 7.5,
    "e": "ml",
    "n": "Amer Picon (oder anderer Orangen-Amaro)",
    "v": 18
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Rye, Wermut, Maraschino und Amaro dazugeben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Etwa 20 Sekunden rühren.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit einer Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/brooklyn.svg",
  "credit": null,
  "profil": {
   "herb": 3,
   "wuerzig": 2,
   "bitter": 1,
   "suess": 1
  },
  "basis": [
   "whiskey",
   "wermut"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "widows-kiss",
  "name": "Widow's Kiss",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Rühren",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "würzig",
   "süß"
  ],
  "beschreibung": "Calvados mit gelbem Chartreuse, Bénédictine und Bitters: ein Kräuter-Apfel-Klassiker aus den 1890ern, warm und komplex.",
  "garnitur": "Cocktailkirsche",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Calvados",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Gelber Chartreuse",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Bénédictine",
    "v": 40
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Angostura Bitters",
    "v": 44.7,
    "ml": 0.4
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Calvados, Chartreuse, Bénédictine und Bitters dazugeben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Gut rühren, bis alles kalt ist.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit einer Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/widows-kiss.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "suess": 2,
   "fruchtig": 1,
   "herb": 1
  },
  "basis": [
   "brandy",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "hot-buttered-rum",
  "name": "Hot Buttered Rum",
  "kategorie": "klassiker",
  "glas": "Glas mit Henkel",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 5,
  "geschmack": [
   "würzig",
   "süß"
  ],
  "beschreibung": "Dunkler Rum mit Butter, braunem Zucker und Wintergewürzen, mit heißem Wasser aufgegossen: ein wärmender Klassiker aus Neuengland.",
  "garnitur": "Zimtstange und frisch geriebene Muskatnuss",
  "zutaten": [
   {
    "m": 1,
    "e": "TL",
    "n": "Weiche Butter",
    "v": 0,
    "ml": 0
   },
   {
    "m": 1,
    "e": "TL",
    "n": "Brauner Zucker",
    "v": 0,
    "ml": 0
   },
   {
    "m": 1,
    "e": "Prise",
    "n": "Zimt, Nelke und Muskat",
    "v": 0,
    "ml": 0
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Dunkler Rum",
    "v": 40
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Heißes Wasser",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Glas mit heißem Wasser vorwärmen, dann ausleeren.",
    "z": []
   },
   {
    "t": "Butter, braunen Zucker und Gewürze im Glas verrühren.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Rum dazugeben.",
    "z": [
     3
    ]
   },
   {
    "t": "Mit heißem Wasser aufgießen und rühren, bis sich die Butter gelöst hat.",
    "z": [
     4
    ]
   },
   {
    "t": "Mit Zimtstange und Muskat garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Traditionelles Rezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/hot-buttered-rum.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "suess": 2,
   "cremig": 1
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "white-russian",
  "name": "White Russian",
  "kategorie": "klassiker",
  "glas": "Tumbler",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "cremig",
   "süß"
  ],
  "beschreibung": "Wodka und Kaffeelikör mit einer Haube aus Sahne: samtig, süß und mit feinem Kaffeearoma.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Kaffeelikör",
    "v": 20
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Sahne",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Wodka und Kaffeelikör ins Glas geben und kurz rühren.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Sahne vorsichtig obenauf gießen.",
    "z": [
     2
    ]
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/white-russian.svg",
  "credit": null,
  "profil": {
   "cremig": 3,
   "suess": 2,
   "kaffee": 2
  },
  "basis": [
   "wodka",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "godfather",
  "name": "Godfather",
  "kategorie": "klassiker",
  "glas": "Tumbler",
  "technik": "Bauen",
  "staerke": 3,
  "zeit": 2,
  "geschmack": [
   "süß",
   "herb"
  ],
  "beschreibung": "Scotch Whisky und Amaretto zu gleichen Teilen auf Eis: kräftig, mit süßem Mandelton und rauchig-malzigem Abgang.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 35,
    "e": "ml",
    "n": "Scotch Whisky",
    "v": 40
   },
   {
    "m": 35,
    "e": "ml",
    "n": "Amaretto",
    "v": 28
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Whisky und Amaretto ins Glas geben.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Kurz umrühren und servieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/godfather.svg",
  "credit": null,
  "profil": {
   "suess": 2,
   "herb": 2,
   "rauchig": 1
  },
  "basis": [
   "whiskey",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "tom-and-jerry",
  "name": "Tom and Jerry",
  "kategorie": "klassiker",
  "glas": "Glas mit Henkel",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 8,
  "geschmack": [
   "cremig",
   "würzig"
  ],
  "beschreibung": "Heißer Weihnachtsklassiker aus Amerika: schaumig geschlagenes Ei mit Zucker und Gewürzen, dazu Rum, Cognac und heiße Milch.",
  "garnitur": "Frisch geriebene Muskatnuss",
  "zutaten": [
   {
    "m": 1,
    "e": "Stk",
    "n": "Ei (getrennt)",
    "v": 0,
    "ml": 50
   },
   {
    "m": 1,
    "e": "EL",
    "n": "Zucker",
    "v": 0,
    "ml": 0
   },
   {
    "m": 1,
    "e": "Prise",
    "n": "Zimt, Nelke und Piment",
    "v": 0,
    "ml": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Dunkler Rum",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Cognac",
    "v": 40
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Heiße Milch",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Eiweiß steif schlagen, Eigelb mit Zucker und Gewürzen cremig rühren.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Beides vorsichtig zu einem lockeren Teig vermengen und in ein vorgewärmtes Glas geben.",
    "z": []
   },
   {
    "t": "Rum und Cognac dazugeben und unterrühren.",
    "z": [
     3,
     4
    ]
   },
   {
    "t": "Mit heißer Milch aufgießen und dabei rühren, bis es schäumt.",
    "z": [
     5
    ]
   },
   {
    "t": "Mit Muskatnuss bestreuen.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Traditionelles Rezept, Mengen redaktionell festgelegt. Enthält rohes Ei.",
  "bild": "bilder/tom-and-jerry.svg",
  "credit": null,
  "profil": {
   "cremig": 3,
   "wuerzig": 2,
   "suess": 2
  },
  "basis": [
   "rum",
   "brandy"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "kir-royal",
  "name": "Kir Royal",
  "kategorie": "klassiker",
  "glas": "Sektflöte",
  "technik": "Bauen",
  "staerke": 1,
  "zeit": 2,
  "geschmack": [
   "fruchtig",
   "spritzig"
  ],
  "beschreibung": "Johannisbeerlikör mit Champagner aufgefüllt: die festliche Variante des Kir, tiefrot und prickelnd.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 10,
    "e": "ml",
    "n": "Crème de Cassis",
    "v": 16
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Champagner (gekühlt)",
    "v": 12
   }
  ],
  "schritte": [
   {
    "t": "Crème de Cassis in die gekühlte Sektflöte geben.",
    "z": [
     0
    ]
   },
   {
    "t": "Langsam mit Champagner auffüllen.",
    "z": [
     1
    ]
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/kir-royal.svg",
  "credit": null,
  "profil": {
   "fruchtig": 2,
   "suess": 1
  },
  "basis": [
   "schaumwein"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "charlie-chaplin",
  "name": "Charlie Chaplin",
  "kategorie": "klassiker",
  "glas": "Coupette",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "sauer"
  ],
  "beschreibung": "Schlehenlikör, Aprikosenlikör und Limette zu gleichen Teilen: ein fruchtig-saurer Klassiker aus dem New York der Vorkriegszeit.",
  "garnitur": "Limettenzeste",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Sloe Gin",
    "v": 26
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Aprikosenlikör",
    "v": 24
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Sloe Gin, Aprikosenlikör und Limettensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Coupette abseihen und mit Limettenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/charlie-chaplin.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "sauer": 2,
   "suess": 2
  },
  "basis": [
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "rosita",
  "name": "Rosita",
  "kategorie": "klassiker",
  "glas": "Tumbler",
  "technik": "Rühren",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "bitter",
   "herb"
  ],
  "beschreibung": "Tequila mit süßem und trockenem Wermut und einem Schuss Campari: ein eleganter, bittersüßer Verwandter des Negroni.",
  "garnitur": "Zitronenzeste",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Tequila Reposado",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Roter Wermut",
    "v": 16
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Trockener Wermut",
    "v": 18
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Campari",
    "v": 25
   },
   {
    "m": 1,
    "e": "Spritzer",
    "n": "Angostura Bitters",
    "v": 44,
    "ml": 1
   }
  ],
  "schritte": [
   {
    "t": "Alle Zutaten in ein Rührglas mit Eis geben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Etwa 30 Sekunden kalt rühren.",
    "z": []
   },
   {
    "t": "In einen Tumbler auf frisches Eis abseihen und mit Zitronenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/rosita.svg",
  "credit": null,
  "profil": {
   "bitter": 2,
   "herb": 2,
   "suess": 1
  },
  "basis": [
   "tequila",
   "wermut"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "el-presidente",
  "name": "El Presidente",
  "kategorie": "klassiker",
  "glas": "Coupette",
  "technik": "Rühren",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "herb"
  ],
  "beschreibung": "Weißer Rum mit Wermut Blanc, Orangenlikör und einem Hauch Grenadine: ein eleganter Klassiker aus dem Havanna der 1920er-Jahre.",
  "garnitur": "Orangenzeste",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   },
   {
    "m": 22,
    "e": "ml",
    "n": "Wermut Blanc",
    "v": 16
   },
   {
    "m": 7,
    "e": "ml",
    "n": "Orangenlikör (Curaçao)",
    "v": 40
   },
   {
    "m": 1,
    "e": "TL",
    "n": "Grenadine",
    "v": 0,
    "ml": 5
   }
  ],
  "schritte": [
   {
    "t": "Alle Zutaten in ein Rührglas mit Eis geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Etwa 30 Sekunden kalt rühren.",
    "z": []
   },
   {
    "t": "In die gekühlte Coupette abseihen und mit Orangenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/el-presidente.svg",
  "credit": null,
  "profil": {
   "fruchtig": 2,
   "herb": 1,
   "suess": 2
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "klassiker",
   "exotisch"
  ]
 },
 {
  "id": "death-in-the-afternoon",
  "name": "Death in the Afternoon",
  "kategorie": "klassiker",
  "glas": "Sektflöte",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "herb",
   "spritzig"
  ],
  "beschreibung": "Absinth mit eiskaltem Champagner aufgefüllt, bis er milchig schimmert: ein Klassiker aus den 1930er-Jahren mit Anis und feiner Perlage.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 15,
    "e": "ml",
    "n": "Absinth",
    "v": 68
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Champagner (gekühlt)",
    "v": 12
   }
  ],
  "schritte": [
   {
    "t": "Absinth in die gekühlte Sektflöte geben.",
    "z": [
     0
    ]
   },
   {
    "t": "Langsam mit Champagner auffüllen, bis der Drink milchig wird.",
    "z": [
     1
    ]
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/death-in-the-afternoon.svg",
  "credit": null,
  "profil": {
   "herb": 2,
   "wuerzig": 2
  },
  "basis": [
   "absinth",
   "schaumwein"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "seelbach",
  "name": "Seelbach",
  "kategorie": "klassiker",
  "glas": "Sektflöte",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "würzig",
   "spritzig"
  ],
  "beschreibung": "Bourbon mit Orangenlikör und reichlich Bitters, mit Champagner aufgefüllt: ein festlicher Drink aus einem Hotel in Louisville, würzig und prickelnd.",
  "garnitur": "Orangenzeste",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Bourbon Whiskey",
    "v": 45
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Orangenlikör (Cointreau)",
    "v": 40
   },
   {
    "m": 7,
    "e": "Spritzer",
    "n": "Angostura Bitters",
    "v": 44,
    "ml": 2
   },
   {
    "m": 7,
    "e": "Spritzer",
    "n": "Peychaud's Bitters",
    "v": 35,
    "ml": 2
   },
   {
    "m": 90,
    "e": "ml",
    "n": "Champagner (gekühlt)",
    "v": 12
   }
  ],
  "schritte": [
   {
    "t": "Bourbon, Orangenlikör und beide Bitters in die gekühlte Sektflöte geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Langsam mit Champagner auffüllen.",
    "z": [
     4
    ]
   },
   {
    "t": "Mit Orangenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/seelbach.svg",
  "credit": null,
  "profil": {
   "wuerzig": 2,
   "herb": 2,
   "fruchtig": 1,
   "bitter": 1
  },
  "basis": [
   "whiskey",
   "likoer",
   "schaumwein"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "gibson",
  "name": "Gibson",
  "kategorie": "klassiker",
  "glas": "Martiniglas",
  "technik": "Rühren",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "herb",
   "trocken"
  ],
  "beschreibung": "Ein sehr trockener Gin-Martini, garniert mit eingelegten Perlzwiebeln statt Olive: klar, kühl und mit feiner, würzig-saurer Note.",
  "garnitur": "Zwei bis drei Perlzwiebeln am Spieß",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Trockener Wermut",
    "v": 18
   }
  ],
  "schritte": [
   {
    "t": "Martiniglas im Gefrierfach oder mit Eiswasser kühlen.",
    "z": []
   },
   {
    "t": "Gin und Wermut in ein Rührglas mit Eis geben.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Etwa 30 Sekunden kalt rühren.",
    "z": []
   },
   {
    "t": "In das gekühlte Glas abseihen und mit Perlzwiebeln am Spieß garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/gibson.svg",
  "credit": null,
  "profil": {
   "herb": 3,
   "salzig": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "scofflaw",
  "name": "Scofflaw",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "herb"
  ],
  "beschreibung": "Rye Whiskey mit trockenem Wermut, Zitrone und Grenadine: ein fruchtig-herber Klassiker aus der Prohibitionszeit, benannt nach den Verächtern des Alkoholverbots.",
  "garnitur": "Orangenzeste",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Rye Whiskey",
    "v": 45
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Trockener Wermut",
    "v": 18
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   },
   {
    "m": 1,
    "e": "Spritzer",
    "n": "Orange Bitters",
    "v": 28,
    "ml": 1
   }
  ],
  "schritte": [
   {
    "t": "Alle Zutaten in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Mit Eis kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Cocktailschale abseihen und mit Orangenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/scofflaw.svg",
  "credit": null,
  "profil": {
   "fruchtig": 2,
   "herb": 2,
   "sauer": 2,
   "suess": 1
  },
  "basis": [
   "whiskey",
   "wermut"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "alaska",
  "name": "Alaska",
  "kategorie": "klassiker",
  "glas": "Cocktailschale",
  "technik": "Rühren",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "herb",
   "würzig"
  ],
  "beschreibung": "Gin mit gelbem Chartreuse und einem Spritzer Orange Bitters: goldgelb, kräuterwürzig und elegant, ein Klassiker aus den 1910er-Jahren.",
  "garnitur": "Zitronenzeste",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Gelber Chartreuse",
    "v": 40
   },
   {
    "m": 2,
    "e": "Spritzer",
    "n": "Orange Bitters",
    "v": 28,
    "ml": 1
   }
  ],
  "schritte": [
   {
    "t": "Gin, Chartreuse und Orange Bitters in ein Rührglas mit Eis geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Etwa 30 Sekunden kalt rühren.",
    "z": []
   },
   {
    "t": "In die gekühlte Cocktailschale abseihen und mit Zitronenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/alaska.svg",
  "credit": null,
  "profil": {
   "herb": 2,
   "wuerzig": 3,
   "suess": 1
  },
  "basis": [
   "gin",
   "likoer"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "japanese-cocktail",
  "name": "Japanese Cocktail",
  "kategorie": "klassiker",
  "glas": "Coupette",
  "technik": "Rühren",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "süß",
   "würzig"
  ],
  "beschreibung": "Cognac mit Mandelsirup und Bitters: einer der ältesten Cocktails überhaupt, 1862 von Jerry Thomas veröffentlicht, nussig, rund und mild.",
  "garnitur": "Zitronenzeste",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Cognac",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Mandelsirup (Orgeat)",
    "v": 0
   },
   {
    "m": 2,
    "e": "Spritzer",
    "n": "Angostura Bitters",
    "v": 44,
    "ml": 1
   }
  ],
  "schritte": [
   {
    "t": "Cognac, Mandelsirup und Bitters in ein Rührglas mit Eis geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Etwa 30 Sekunden kalt rühren.",
    "z": []
   },
   {
    "t": "In die gekühlte Coupette abseihen und mit Zitronenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/japanese-cocktail.svg",
  "credit": null,
  "profil": {
   "suess": 2,
   "wuerzig": 2,
   "herb": 1
  },
  "basis": [
   "brandy"
  ],
  "stil": [
   "klassiker"
  ]
 },
 {
  "id": "espresso-martini",
  "name": "Espresso Martini",
  "kategorie": "modern",
  "glas": "Martiniglas",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "kaffee",
   "süß"
  ],
  "beschreibung": "Wach und dunkel: Wodka, Kaffeelikör und ein frischer Espresso mit cremiger Krone.",
  "garnitur": "3 Kaffeebohnen",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Kahlúa",
    "v": 20
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Espresso",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Espresso zubereiten und kurz abkühlen lassen.",
    "z": [
     3
    ]
   },
   {
    "t": "Wodka, Kahlúa, Sirup und Espresso in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit viel Eis sehr kräftig shaken, das gibt die Crema.",
    "z": []
   },
   {
    "t": "In das gekühlte Martiniglas abseihen.",
    "z": []
   },
   {
    "t": "Mit drei Kaffeebohnen garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/espresso-martini.jpg",
  "credit": {
   "datei": "Espresso martini - November 2024 - Sarah Stierch.jpg",
   "autor": "Missvain",
   "lizenz": "CC0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Espresso_martini_-_November_2024_-_Sarah_Stierch.jpg"
  },
  "profil": {
   "kaffee": 3,
   "suess": 2,
   "cremig": 1
  },
  "basis": [
   "wodka",
   "likoer"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "penicillin",
  "name": "Penicillin",
  "kategorie": "modern",
  "glas": "Tumbler (Rocks)",
  "technik": "Shaken",
  "staerke": 4,
  "zeit": 5,
  "geschmack": [
   "rauchig",
   "würzig"
  ],
  "beschreibung": "Moderner Klassiker von Sam Ross: Ingwer, Honig, Zitrone und eine Rauchnote vom Islay-Whisky.",
  "garnitur": "Kandierter Ingwer",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Blended Scotch",
    "v": 40
   },
   {
    "m": 7.5,
    "e": "ml",
    "n": "Islay Single Malt (z. B. Lagavulin 16)",
    "v": 43
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Honigsirup",
    "v": 0
   },
   {
    "m": 3,
    "e": "Scheiben",
    "n": "Frischer Ingwer",
    "v": 0,
    "ml": 0
   }
  ],
  "schritte": [
   {
    "t": "Ingwerscheiben im Shaker zerdrücken.",
    "z": [
     4
    ]
   },
   {
    "t": "Scotch, Zitronensaft und Honigsirup dazugeben, den Islay-Whisky noch nicht.",
    "z": [
     0,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und shaken.",
    "z": []
   },
   {
    "t": "Doppelt abseihen in einen Tumbler mit frischem Eis.",
    "z": []
   },
   {
    "t": "Den rauchigen Islay-Whisky obenauf schwimmen lassen.",
    "z": [
     1
    ]
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/penicillin.jpg",
  "credit": {
   "datei": "Penicillin Cocktail.png",
   "autor": "Matthias Friedlein (www.augustine-bar.de)",
   "lizenz": "CC BY-SA 4.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Penicillin_Cocktail.png"
  },
  "profil": {
   "wuerzig": 3,
   "rauchig": 3,
   "sauer": 1,
   "suess": 1
  },
  "basis": [
   "whiskey"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "paper-plane",
  "name": "Paper Plane",
  "kategorie": "modern",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "bitter",
   "sauer",
   "herb"
  ],
  "beschreibung": "Vier gleiche Teile, ausgewogen bitter, zitronig und leicht kräuterig. Ein moderner Klassiker.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Bourbon",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Amaro Nonino",
    "v": 35
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Aperol",
    "v": 11
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Alle Zutaten in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In eine gekühlte Schale abseihen.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/paper-plane.jpg",
  "credit": {
   "datei": "Taub Family Outpost - June 11 2021 - Sarah Stierch 02.jpg",
   "autor": "Missvain",
   "lizenz": "CC BY 4.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Taub_Family_Outpost_-_June_11_2021_-_Sarah_Stierch_02.jpg"
  },
  "profil": {
   "bitter": 2,
   "sauer": 2,
   "suess": 1,
   "wuerzig": 1
  },
  "basis": [
   "bitter",
   "whiskey"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "bramble",
  "name": "Bramble",
  "kategorie": "modern",
  "glas": "Tumbler (Rocks)",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "fruchtig",
   "sauer"
  ],
  "beschreibung": "Brombeere auf Crushed Ice, ein britischer Moderne-Klassiker von Dick Bradsell.",
  "garnitur": "Brombeeren und Zitronenscheibe",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 25,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 12.5,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Crème de Mûre (Brombeerlikör)",
    "v": 16
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Crushed Ice füllen.",
    "z": []
   },
   {
    "t": "Gin, Zitronensaft und Zuckersirup in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und shaken.",
    "z": []
   },
   {
    "t": "Über das Crushed Ice abseihen.",
    "z": []
   },
   {
    "t": "Brombeerlikör in kreisender Bewegung darübergießen.",
    "z": [
     3
    ]
   },
   {
    "t": "Mit Brombeeren und Zitrone garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/bramble.jpg",
  "credit": {
   "datei": "Bramble Cocktail2.jpg",
   "autor": "Erich Wagner (www.eventografie.de)",
   "lizenz": "CC BY-SA 4.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Bramble_Cocktail2.jpg"
  },
  "profil": {
   "fruchtig": 2,
   "sauer": 2,
   "suess": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "naked-and-famous",
  "name": "Naked and Famous",
  "kategorie": "modern",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "rauchig",
   "sauer"
  ],
  "beschreibung": "Rauchiger Mezcal trifft Kräuterlikör, Aperol und Limette: vier gleiche Teile, perfekt ausbalanciert.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 22.5,
    "e": "ml",
    "n": "Mezcal",
    "v": 40
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Gelber Chartreuse",
    "v": 40
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Aperol",
    "v": 11
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Mezcal, Chartreuse, Aperol und Limettensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale doppelt abseihen.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/naked-and-famous.svg",
  "credit": null,
  "profil": {
   "rauchig": 2,
   "sauer": 2,
   "bitter": 1,
   "wuerzig": 2,
   "suess": 1
  },
  "basis": [
   "mezcal",
   "likoer"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "tommys-margarita",
  "name": "Tommy's Margarita",
  "kategorie": "modern",
  "glas": "Tumbler (Rocks)",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "frisch"
  ],
  "beschreibung": "Die Margarita ohne Orangenlikör: Tequila, Limette und Agavensirup, pur und klar.",
  "garnitur": "Limettenscheibe",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Tequila Reposado (100 % Agave)",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Agavensirup (halb Agavendicksaft, halb Wasser)",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Tequila, Limettensaft und Agavensirup in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In den Tumbler auf das Eis abseihen.",
    "z": []
   },
   {
    "t": "Mit einer Limettenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/tommys-margarita.svg",
  "credit": null,
  "profil": {
   "sauer": 3,
   "suess": 2,
   "fruchtig": 1
  },
  "basis": [
   "tequila"
  ],
  "stil": [
   "modern",
   "exotisch"
  ]
 },
 {
  "id": "russian-spring-punch",
  "name": "Russian Spring Punch",
  "kategorie": "modern",
  "glas": "Hohes Glas",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "frisch"
  ],
  "beschreibung": "Wodka, Zitrone und Cassis, aufgefüllt mit Sekt: beerig, spritzig und frühlingshaft.",
  "garnitur": "Brombeeren, optional Zitronenscheibe",
  "zutaten": [
   {
    "m": 25,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 25,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Crème de Cassis",
    "v": 15
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": null,
    "e": "",
    "n": "Sekt zum Auffüllen",
    "v": 12,
    "ml": 80
   }
  ],
  "schritte": [
   {
    "t": "Hohes Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Wodka, Zitronensaft, Crème de Cassis und Zuckersirup in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas auf das Eis abseihen.",
    "z": []
   },
   {
    "t": "Mit Sekt auffüllen.",
    "z": [
     4
    ]
   },
   {
    "t": "Mit Brombeeren garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/russian-spring-punch.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "sauer": 2,
   "suess": 2
  },
  "basis": [
   "wodka",
   "schaumwein"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "lemon-drop-martini",
  "name": "Lemon Drop Martini",
  "kategorie": "modern",
  "glas": "Martiniglas",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "süß"
  ],
  "beschreibung": "Zitronenwodka, Orangenlikör und Zitrone im Glas mit Zuckerrand: wie ein Zitronenbonbon zum Trinken.",
  "garnitur": "Zuckerrand",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Zitronenwodka",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Triple Sec (Orangenlikör)",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Rand des Martiniglases mit Zitrone befeuchten und in Zucker tauchen, dann kühlen.",
    "z": []
   },
   {
    "t": "Wodka, Triple Sec und Zitronensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In das vorbereitete Glas abseihen.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/lemon-drop-martini.svg",
  "credit": null,
  "profil": {
   "sauer": 3,
   "suess": 2,
   "fruchtig": 1
  },
  "basis": [
   "wodka",
   "likoer"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "bees-knees",
  "name": "Bee's Knees",
  "kategorie": "modern",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "süß"
  ],
  "beschreibung": "Gin mit Honig, Zitrone und Orange: ein Drink aus der Prohibitionszeit, frisch und blumig.",
  "garnitur": "Zitronen- oder Orangenzeste (optional)",
  "zutaten": [
   {
    "m": 52.5,
    "e": "ml",
    "n": "Dry Gin",
    "v": 40
   },
   {
    "m": 2,
    "e": "TL",
    "n": "Honigsirup",
    "v": 0,
    "ml": 10
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Frischer Orangensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Honigsirup mit Zitronen- und Orangensaft im Shaker verrühren, bis er sich löst.",
    "z": [
     1,
     2,
     3
    ]
   },
   {
    "t": "Gin dazugeben.",
    "z": [
     0
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und nach Wunsch mit Zeste garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/bees-knees.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "suess": 2,
   "fruchtig": 2,
   "herb": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "spicy-fifty",
  "name": "Spicy Fifty",
  "kategorie": "modern",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "würzig",
   "süß"
  ],
  "beschreibung": "Vanillewodka, Holunderblüte, Limette und Honig mit einem Hauch Chili: süß, blumig und mit leichter Schärfe.",
  "garnitur": "Rote Chilischote",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Vanillewodka",
    "v": 37.5
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Holunderblütensirup",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Honigsirup",
    "v": 0
   },
   {
    "m": 2,
    "e": "Scheiben",
    "n": "Rote Chili, dünn geschnitten",
    "v": 0,
    "ml": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Wodka, Holunderblütensirup, Limettensaft, Honigsirup und Chili in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Doppelt in die gekühlte Schale abseihen, damit keine Chilistücke ins Glas kommen.",
    "z": []
   },
   {
    "t": "Mit einer roten Chilischote garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/spicy-fifty.svg",
  "credit": null,
  "profil": {
   "wuerzig": 2,
   "suess": 2,
   "sauer": 2,
   "fruchtig": 1
  },
  "basis": [
   "wodka"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "southside",
  "name": "Southside",
  "kategorie": "modern",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "frisch",
   "sauer"
  ],
  "beschreibung": "Gin, Zitrone und frische Minze: wie ein Mojito mit Gin, kühl und klar.",
  "garnitur": "Minzzweig",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "London Dry Gin",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 6,
    "e": "Blätter",
    "n": "Frische Minze",
    "v": 0,
    "ml": 0
   },
   {
    "m": 1,
    "e": "Spritzer",
    "n": "Eiweiß (optional)",
    "v": 0,
    "ml": 5
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Gin, Zitronensaft, Zuckersirup, Minze und nach Wunsch Eiweiß in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken, mit Eiweiß besonders lange.",
    "z": []
   },
   {
    "t": "Doppelt in die gekühlte Schale abseihen.",
    "z": []
   },
   {
    "t": "Mit einem Minzzweig garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/southside.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "wuerzig": 2,
   "suess": 1,
   "herb": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "new-york-sour",
  "name": "New York Sour",
  "kategorie": "modern",
  "glas": "Tumbler (Rocks)",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "sauer",
   "fruchtig"
  ],
  "beschreibung": "Ein Whiskey Sour mit schwebender Rotweinschicht: zweifarbig, frisch und mit fruchtiger Tiefe.",
  "garnitur": "Zitronen- oder Orangenzeste mit Kirsche",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Rye Whiskey oder Bourbon",
    "v": 40
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 1,
    "e": "Spritzer",
    "n": "Eiweiß",
    "v": 0,
    "ml": 5
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Kräftiger Rotwein (Shiraz oder Malbec)",
    "v": 13.5
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Whiskey, Zuckersirup, Zitronensaft und Eiweiß in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas auf das Eis abseihen.",
    "z": []
   },
   {
    "t": "Rotwein langsam über einen Löffelrücken obenauf gießen, damit er schwimmt.",
    "z": [
     4
    ]
   },
   {
    "t": "Mit Zeste und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/new-york-sour.svg",
  "credit": null,
  "profil": {
   "sauer": 3,
   "suess": 2,
   "fruchtig": 1,
   "herb": 1
  },
  "basis": [
   "whiskey"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "french-martini",
  "name": "French Martini",
  "kategorie": "modern",
  "glas": "Martiniglas",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Wodka, Himbeerlikör und Ananas: samtig, beerig und mit feinem Schaum obenauf.",
  "garnitur": "Zitronenzeste, nur das Öl darüber ausdrücken",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Himbeerlikör",
    "v": 16.5
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Ananassaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Martiniglas kühlen.",
    "z": []
   },
   {
    "t": "Wodka, Himbeerlikör und Ananassaft in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken, damit sich Schaum bildet.",
    "z": []
   },
   {
    "t": "In das gekühlte Glas abseihen.",
    "z": []
   },
   {
    "t": "Zitronenzeste über dem Drink ausdrücken.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/french-martini.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2,
   "sauer": 1
  },
  "basis": [
   "wodka"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "trinidad-sour",
  "name": "Trinidad Sour",
  "kategorie": "modern",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "bitter",
   "würzig"
  ],
  "beschreibung": "Ein Sour mit einem ganzen Schuss Angostura als Basis: tiefrot, würzig und überraschend rund dank Mandelsirup.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Angostura Bitters",
    "v": 44.7
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Mandelsirup (Orgeat)",
    "v": 0
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Rye Whiskey",
    "v": 40
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Angostura, Mandelsirup, Zitronensaft und Rye in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/trinidad-sour.svg",
  "credit": null,
  "profil": {
   "bitter": 3,
   "wuerzig": 3,
   "suess": 2,
   "sauer": 1
  },
  "basis": [
   "bitter",
   "whiskey"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "old-cuban",
  "name": "Old Cuban",
  "kategorie": "modern",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "frisch",
   "würzig"
  ],
  "beschreibung": "Gereifter Rum, Minze, Limette und Bitters, mit Champagner gekrönt: ein eleganter Mojito für besondere Abende.",
  "garnitur": "Minzzweig",
  "zutaten": [
   {
    "m": 7,
    "e": "Blätter",
    "n": "Frische Minze",
    "v": 0,
    "ml": 0
   },
   {
    "m": 45,
    "e": "ml",
    "n": "Gereifter Rum",
    "v": 40
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Angostura Bitters",
    "v": 44.7,
    "ml": 0.4
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Champagner oder Prosecco",
    "v": 12
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Minze, Rum, Limettensaft, Zuckersirup und Bitters in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   },
   {
    "t": "Mit Champagner auffüllen.",
    "z": [
     5
    ]
   },
   {
    "t": "Mit einem Minzzweig garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/old-cuban.svg",
  "credit": null,
  "profil": {
   "wuerzig": 2,
   "sauer": 2,
   "suess": 2,
   "herb": 1
  },
  "basis": [
   "rum",
   "schaumwein"
  ],
  "stil": [
   "modern",
   "exotisch"
  ]
 },
 {
  "id": "illegal",
  "name": "Illegal",
  "kategorie": "modern",
  "glas": "Cocktailschale oder Tonbecher",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "rauchig",
   "würzig"
  ],
  "beschreibung": "Mezcal und kräftiger Jamaika-Rum mit Falernum, Maraschino und Limette: rauchig, würzig und tropisch zugleich.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Mezcal (Espadín)",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Weißer Jamaika-Rum (Overproof)",
    "v": 63
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Falernum",
    "v": 11
   },
   {
    "m": 1,
    "e": "BL",
    "n": "Maraschino-Likör",
    "v": 32,
    "ml": 5
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 1,
    "e": "Spritzer",
    "n": "Eiweiß (optional)",
    "v": 0,
    "ml": 5
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Mezcal, Rum, Falernum, Maraschino, Limettensaft, Zuckersirup und nach Wunsch Eiweiß in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ]
   },
   {
    "t": "Mit Eis füllen und sehr kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen oder in einem Tonbecher auf Eis servieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/illegal.svg",
  "credit": null,
  "profil": {
   "rauchig": 2,
   "wuerzig": 2,
   "sauer": 2,
   "suess": 1,
   "fruchtig": 1
  },
  "basis": [
   "mezcal",
   "rum"
  ],
  "stil": [
   "modern",
   "exotisch"
  ]
 },
 {
  "id": "tipperary",
  "name": "Tipperary",
  "kategorie": "modern",
  "glas": "Martiniglas",
  "technik": "Rühren",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "würzig",
   "herb"
  ],
  "beschreibung": "Irish Whiskey, roter Wermut und grüner Chartreuse: kräftig, kräuterig und angenehm süß.",
  "garnitur": "Orangenscheibe",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Irish Whiskey",
    "v": 40
   },
   {
    "m": 25,
    "e": "ml",
    "n": "Roter Wermut",
    "v": 16
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Grüner Chartreuse",
    "v": 55
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Angostura Bitters",
    "v": 44.7,
    "ml": 0.4
   }
  ],
  "schritte": [
   {
    "t": "Martiniglas kühlen.",
    "z": []
   },
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Whiskey, Wermut, Chartreuse und Bitters dazugeben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Gut rühren, bis alles kalt ist.",
    "z": []
   },
   {
    "t": "In das gekühlte Glas abseihen und mit einer Orangenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/tipperary.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "herb": 2,
   "suess": 2,
   "bitter": 1
  },
  "basis": [
   "whiskey",
   "likoer"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "vento",
  "name": "VE.N.TO",
  "kategorie": "modern",
  "glas": "Kleiner Tumbler",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "sauer",
   "blumig"
  ],
  "beschreibung": "Milder Grappa mit Zitrone, Honig und Kamille: ein italienischer Sour, sanft und blumig.",
  "garnitur": "Zitronenzeste und weiße Trauben",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Milder weißer Grappa",
    "v": 40
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Honigsirup (mit Kamillentee statt Wasser)",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Kamillensirup",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Eiweiß (optional)",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Kleinen Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Grappa, Zitronensaft, Honigsirup, Kamillensirup und nach Wunsch Eiweiß in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Mit Eis füllen und sehr kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas auf das Eis abseihen.",
    "z": []
   },
   {
    "t": "Mit Zitronenzeste und weißen Trauben garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/vento.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "suess": 2,
   "fruchtig": 1,
   "wuerzig": 1
  },
  "basis": [
   "grappa"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "amaretto-sour",
  "name": "Amaretto Sour",
  "kategorie": "modern",
  "glas": "Tumbler (Rocks)",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 4,
  "geschmack": [
   "süß",
   "sauer"
  ],
  "beschreibung": "Mandellikör, Zitrone und eine seidige Schaumkrone: süß-sauer, weich und ein Liebling vieler Bars.",
  "garnitur": "Zitronenzeste und Cocktailkirsche",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Amaretto",
    "v": 28
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Eiweiß",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Amaretto, Zitronensaft, Zuckersirup und Eiweiß in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Zuerst ohne Eis kräftig shaken (Dry Shake), damit der Schaum entsteht.",
    "z": []
   },
   {
    "t": "Eis hinzufügen und nochmals kräftig shaken.",
    "z": []
   },
   {
    "t": "In einen Tumbler auf frisches Eis abseihen.",
    "z": []
   },
   {
    "t": "Mit Zitronenzeste und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/amaretto-sour.svg",
  "credit": null,
  "profil": {
   "suess": 3,
   "sauer": 2,
   "cremig": 1,
   "fruchtig": 1
  },
  "basis": [
   "likoer"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "gin-basil-smash",
  "name": "Gin Basil Smash",
  "kategorie": "modern",
  "glas": "Tumbler (Rocks)",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "frisch",
   "würzig"
  ],
  "beschreibung": "Gin, Zitrone und eine Handvoll frisches Basilikum, kräftig geshakt: knallgrün, kräuterig und 2008 in Hamburg erfunden.",
  "garnitur": "Basilikumzweig",
  "zutaten": [
   {
    "m": 12,
    "e": "Blätter",
    "n": "Frisches Basilikum",
    "v": 0,
    "ml": 0
   },
   {
    "m": 25,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Gin",
    "v": 40
   }
  ],
  "schritte": [
   {
    "t": "Basilikum mit Zitronensaft und Zuckersirup im Shaker kräftig andrücken.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Gin dazugeben.",
    "z": [
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Doppelt in einen Tumbler auf frisches Eis abseihen.",
    "z": []
   },
   {
    "t": "Mit einem Basilikumzweig garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Moderner Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/gin-basil-smash.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "sauer": 2,
   "herb": 1,
   "suess": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "pornstar-martini",
  "name": "Pornstar Martini",
  "kategorie": "modern",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Vanillewodka mit Maracuja und Limette, dazu ein Gläschen Prosecco: der fruchtige Londoner Bar-Hit der 2000er.",
  "garnitur": "Halbe Maracuja, Prosecco als Shot daneben",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Vanillewodka",
    "v": 37.5
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Maracujalikör",
    "v": 20
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Vanillesirup",
    "v": 0
   },
   {
    "m": 0.5,
    "e": "Stk",
    "n": "Maracuja (Fruchtfleisch)",
    "v": 0,
    "ml": 15
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Prosecco (separat)",
    "v": 11
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Fruchtfleisch einer halben Maracuja mit Wodka, Maracujalikör, Limettensaft und Vanillesirup in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Doppelt in die gekühlte Schale abseihen.",
    "z": []
   },
   {
    "t": "Mit der anderen Maracuja-Hälfte garnieren und den Prosecco in einem kleinen Glas dazu servieren.",
    "z": [
     5
    ]
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Moderner Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/pornstar-martini.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2,
   "sauer": 2
  },
  "basis": [
   "wodka",
   "schaumwein"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "negroni-sbagliato",
  "name": "Negroni Sbagliato",
  "kategorie": "modern",
  "glas": "Tumbler (Rocks)",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "bitter",
   "frisch"
  ],
  "beschreibung": "Campari und roter Wermut, aufgefüllt mit Prosecco statt Gin: der „falsche“ Negroni aus Mailand, leichter und prickelnd.",
  "garnitur": "Orangenscheibe",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Campari",
    "v": 25
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Roter Wermut",
    "v": 16
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Prosecco",
    "v": 11
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Campari und Wermut eingießen.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Mit Prosecco auffüllen.",
    "z": [
     2
    ]
   },
   {
    "t": "Einmal sanft umrühren und mit einer Orangenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannte Negroni-Variante außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/negroni-sbagliato.svg",
  "credit": null,
  "profil": {
   "bitter": 3,
   "suess": 1,
   "herb": 1,
   "fruchtig": 1
  },
  "basis": [
   "bitter",
   "wermut",
   "schaumwein"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "gold-rush",
  "name": "Gold Rush",
  "kategorie": "modern",
  "glas": "Tumbler (Rocks)",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "süß",
   "sauer"
  ],
  "beschreibung": "Bourbon, Honigsirup und Zitrone: ein Whiskey Sour mit Honig statt Zucker, rund und goldgelb.",
  "garnitur": "Zitronenzeste",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Bourbon",
    "v": 40
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Honigsirup",
    "v": 0
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit einem großen Eiswürfel füllen.",
    "z": []
   },
   {
    "t": "Bourbon, Honigsirup und Zitronensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas auf das Eis abseihen und mit Zitronenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Moderner Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/gold-rush.svg",
  "credit": null,
  "profil": {
   "suess": 2,
   "sauer": 2,
   "herb": 1,
   "wuerzig": 1
  },
  "basis": [
   "whiskey"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "air-mail",
  "name": "Air Mail",
  "kategorie": "modern",
  "glas": "Sektflöte",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "frisch",
   "süß"
  ],
  "beschreibung": "Goldener Rum mit Limette und Honig, aufgefüllt mit Champagner: wie ein prickelnder Daiquiri mit Honignote.",
  "garnitur": "Limettenzeste",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Goldener Rum",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Honigsirup",
    "v": 0
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Champagner oder trockener Sekt",
    "v": 12
   }
  ],
  "schritte": [
   {
    "t": "Sektflöte kühlen.",
    "z": []
   },
   {
    "t": "Rum, Limettensaft und Honigsirup in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Flöte abseihen.",
    "z": []
   },
   {
    "t": "Mit Champagner auffüllen und mit Limettenzeste garnieren.",
    "z": [
     3
    ]
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/air-mail.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "suess": 2,
   "fruchtig": 1
  },
  "basis": [
   "rum",
   "schaumwein"
  ],
  "stil": [
   "modern",
   "exotisch"
  ]
 },
 {
  "id": "mezcal-negroni",
  "name": "Mezcal Negroni",
  "kategorie": "modern",
  "glas": "Tumbler (Rocks)",
  "technik": "Rühren",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "rauchig",
   "bitter"
  ],
  "beschreibung": "Der Negroni mit Mezcal statt Gin: bittersüß wie das Original, dazu ein rauchiger Hauch.",
  "garnitur": "Orangenzeste",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Mezcal",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Campari",
    "v": 25
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Roter Wermut",
    "v": 16
   }
  ],
  "schritte": [
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Mezcal, Campari und Wermut dazugeben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Etwa 20 Sekunden rühren.",
    "z": []
   },
   {
    "t": "In einen Tumbler auf frisches Eis abseihen und mit Orangenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannte Negroni-Variante außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/mezcal-negroni.svg",
  "credit": null,
  "profil": {
   "rauchig": 2,
   "bitter": 3,
   "suess": 1,
   "herb": 2
  },
  "basis": [
   "mezcal",
   "bitter",
   "wermut"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "oaxaca-old-fashioned",
  "name": "Oaxaca Old Fashioned",
  "kategorie": "modern",
  "glas": "Tumbler (Rocks)",
  "technik": "Rühren",
  "staerke": 5,
  "zeit": 3,
  "geschmack": [
   "rauchig",
   "herb"
  ],
  "beschreibung": "Reposado-Tequila und Mezcal mit Agavensirup und Bitters: ein Old Fashioned aus Agave, rauchig und tief.",
  "garnitur": "Abgeflämmte Orangenzeste",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Tequila Reposado",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Mezcal",
    "v": 40
   },
   {
    "m": 5,
    "e": "ml",
    "n": "Agavensirup",
    "v": 0
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Angostura Bitters",
    "v": 44.7,
    "ml": 0.4
   }
  ],
  "schritte": [
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Tequila, Mezcal, Agavensirup und Bitters dazugeben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Etwa 20 Sekunden rühren.",
    "z": []
   },
   {
    "t": "In einen Tumbler auf einen großen Eiswürfel abseihen.",
    "z": []
   },
   {
    "t": "Orangenzeste über einer Flamme ausdrücken und hineingeben.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Moderner Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/oaxaca-old-fashioned.svg",
  "credit": null,
  "profil": {
   "rauchig": 2,
   "herb": 3,
   "wuerzig": 2,
   "suess": 1
  },
  "basis": [
   "tequila",
   "mezcal"
  ],
  "stil": [
   "modern",
   "exotisch"
  ]
 },
 {
  "id": "siesta",
  "name": "Siesta",
  "kategorie": "modern",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "bitter",
   "fruchtig"
  ],
  "beschreibung": "Tequila mit Campari, Limette und Grapefruit: eine bittersüße Kreuzung aus Margarita und Negroni.",
  "garnitur": "Grapefruitzeste",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Tequila Blanco",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Campari",
    "v": 25
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Grapefruitsaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Tequila, Campari, Limetten- und Grapefruitsaft sowie Zuckersirup in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit Grapefruitzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Moderner Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/siesta.svg",
  "credit": null,
  "profil": {
   "bitter": 2,
   "fruchtig": 2,
   "sauer": 2,
   "suess": 1
  },
  "basis": [
   "tequila",
   "bitter"
  ],
  "stil": [
   "modern",
   "exotisch"
  ]
 },
 {
  "id": "gin-gin-mule",
  "name": "Gin Gin Mule",
  "kategorie": "modern",
  "glas": "Highball",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "frisch",
   "würzig"
  ],
  "beschreibung": "Gin, Limette und Minze, kurz geshakt und mit Ginger Beer aufgefüllt: halb Mojito, halb Moscow Mule.",
  "garnitur": "Minzzweig und Limettenscheibe",
  "zutaten": [
   {
    "m": 6,
    "e": "Blätter",
    "n": "Frische Minze",
    "v": 0,
    "ml": 0
   },
   {
    "m": 45,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Ginger Beer",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Minze mit Limettensaft und Zuckersirup im Shaker sanft andrücken.",
    "z": [
     0,
     2,
     3
    ]
   },
   {
    "t": "Gin und Eis dazugeben und kräftig shaken.",
    "z": [
     1
    ]
   },
   {
    "t": "In ein Highball-Glas auf frisches Eis abseihen.",
    "z": []
   },
   {
    "t": "Mit Ginger Beer auffüllen.",
    "z": [
     4
    ]
   },
   {
    "t": "Mit Minzzweig und Limettenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Moderner Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/gin-gin-mule.svg",
  "credit": null,
  "profil": {
   "wuerzig": 2,
   "sauer": 2,
   "suess": 2,
   "herb": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "breakfast-martini",
  "name": "Breakfast Martini",
  "kategorie": "modern",
  "glas": "Martiniglas",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "sauer"
  ],
  "beschreibung": "Gin, Orangenlikör, Zitrone und ein Löffel Orangenmarmelade: ein Londoner Klassiker der 1990er, bittersüß und fruchtig.",
  "garnitur": "Orangenzeste oder ein Stück Toast",
  "zutaten": [
   {
    "m": 1,
    "e": "BL",
    "n": "Orangenmarmelade",
    "v": 0,
    "ml": 10
   },
   {
    "m": 50,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Cointreau",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Martiniglas kühlen.",
    "z": []
   },
   {
    "t": "Marmelade mit dem Gin im Shaker verrühren, bis sie sich löst.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Cointreau und Zitronensaft dazugeben.",
    "z": [
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Doppelt in das gekühlte Glas abseihen und mit Orangenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Moderner Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/breakfast-martini.svg",
  "credit": null,
  "profil": {
   "fruchtig": 2,
   "sauer": 2,
   "bitter": 1,
   "suess": 2
  },
  "basis": [
   "gin",
   "likoer"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "garibaldi",
  "name": "Garibaldi",
  "kategorie": "modern",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 1,
  "zeit": 2,
  "geschmack": [
   "bitter",
   "fruchtig"
  ],
  "beschreibung": "Campari mit frisch gepresstem, aufgeschäumtem Orangensaft: zwei Zutaten, bittersüß und luftig, ein Mailänder Aperitivo.",
  "garnitur": "Orangenspalte",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Campari",
    "v": 25
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Frisch gepresster Orangensaft, aufgeschäumt",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Campari eingießen.",
    "z": [
     0
    ]
   },
   {
    "t": "Orangensaft im Mixer oder Shaker kurz aufschäumen.",
    "z": [
     1
    ]
   },
   {
    "t": "Den fluffigen Saft obenauf gießen und mit einer Orangenspalte garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Aperitivo außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/garibaldi.svg",
  "credit": null,
  "profil": {
   "bitter": 2,
   "fruchtig": 3,
   "suess": 1
  },
  "basis": [
   "bitter"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "jasmine",
  "name": "Jasmine",
  "kategorie": "modern",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "bitter"
  ],
  "beschreibung": "Gin, Zitrone, Cointreau und ein Hauch Campari: zartrosa und schmeckt erstaunlich nach Grapefruit, ein Klassiker der 1990er.",
  "garnitur": "Zitronenzeste",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 7.5,
    "e": "ml",
    "n": "Campari",
    "v": 25
   },
   {
    "m": 7.5,
    "e": "ml",
    "n": "Cointreau",
    "v": 40
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Gin, Campari, Cointreau und Zitronensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit Zitronenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Moderner Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/jasmine.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "bitter": 2,
   "fruchtig": 1,
   "herb": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "chartreuse-swizzle",
  "name": "Chartreuse Swizzle",
  "kategorie": "modern",
  "glas": "Hohes Glas",
  "technik": "Bauen",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "würzig",
   "fruchtig"
  ],
  "beschreibung": "Grüner Chartreuse mit Falernum, Ananas und Limette auf crushed Eis gequirlt: kräuterig, tropisch und ein Bar-Liebling aus San Francisco.",
  "garnitur": "Minzzweig und geriebene Muskatnuss",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Grüner Chartreuse",
    "v": 55
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Falernum",
    "v": 11
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Ananassaft",
    "v": 0
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Alle Zutaten ins Glas geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Glas mit crushed Eis füllen.",
    "z": []
   },
   {
    "t": "Mit einem Swizzle-Stab oder Barlöffel quirlen, bis das Glas außen beschlägt.",
    "z": []
   },
   {
    "t": "Mit frischem crushed Eis auffüllen und mit Minze und Muskat garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Moderner Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/chartreuse-swizzle.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "fruchtig": 2,
   "suess": 2,
   "sauer": 1
  },
  "basis": [
   "likoer"
  ],
  "stil": [
   "modern",
   "exotisch"
  ]
 },
 {
  "id": "aperol-sour",
  "name": "Aperol Sour",
  "kategorie": "modern",
  "glas": "Tumbler (Rocks)",
  "technik": "Shaken",
  "staerke": 1,
  "zeit": 4,
  "geschmack": [
   "fruchtig",
   "sauer"
  ],
  "beschreibung": "Aperol mit Zitrone, Zucker und Eiweiß: orange leuchtend, bittersüß und mit seidiger Schaumkrone.",
  "garnitur": "Orangenzeste",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Aperol",
    "v": 11
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Eiweiß",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Aperol, Zitronensaft, Zuckersirup und Eiweiß in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Zuerst ohne Eis kräftig shaken (Dry Shake).",
    "z": []
   },
   {
    "t": "Eis hinzufügen und nochmals kräftig shaken.",
    "z": []
   },
   {
    "t": "In einen Tumbler auf frisches Eis abseihen und mit Orangenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter moderner Drink außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/aperol-sour.svg",
  "credit": null,
  "profil": {
   "fruchtig": 2,
   "sauer": 2,
   "bitter": 1,
   "suess": 2,
   "cremig": 1
  },
  "basis": [
   "bitter"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "earl-grey-martini",
  "name": "Earl Grey MarTEAni",
  "kategorie": "modern",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "frisch",
   "sauer"
  ],
  "beschreibung": "Mit Earl-Grey-Tee aromatisierter Gin, Zitrone, Zucker und Eiweiß: ein New Yorker Klassiker der 2000er, zart nach Bergamotte.",
  "garnitur": "Zitronenzeste",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Gin, mit Earl-Grey-Tee aromatisiert",
    "v": 40
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Eiweiß",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Vorher: 1 EL Earl-Grey-Tee 2 Stunden in 250 ml Gin ziehen lassen und abseihen.",
    "z": [
     0
    ]
   },
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Tee-Gin, Zitronensaft, Zuckersirup und Eiweiß in den Shaker geben und ohne Eis shaken.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Eis hinzufügen und nochmals kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen und mit Zitronenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Moderner Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/earl-grey-martini.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "herb": 1,
   "suess": 2,
   "cremig": 1,
   "wuerzig": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "spicy-margarita",
  "name": "Spicy Margarita",
  "kategorie": "modern",
  "glas": "Tumbler (Rocks)",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "würzig",
   "sauer"
  ],
  "beschreibung": "Tequila, Orangenlikör, Limette und Agave mit frischen Jalapeño-Scheiben: die Margarita mit feurigem Kick.",
  "garnitur": "Salz-Chili-Rand und Jalapeño-Scheibe",
  "zutaten": [
   {
    "m": 2,
    "e": "Scheiben",
    "n": "Frische Jalapeño",
    "v": 0,
    "ml": 0
   },
   {
    "m": 50,
    "e": "ml",
    "n": "Tequila Blanco",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Triple Sec (Orangenlikör)",
    "v": 40
   },
   {
    "m": 25,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Agavensirup",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Glasrand mit Limette befeuchten und in eine Mischung aus Salz und Chili tauchen.",
    "z": []
   },
   {
    "t": "Jalapeño-Scheiben im Shaker leicht andrücken.",
    "z": [
     0
    ]
   },
   {
    "t": "Tequila, Triple Sec, Limettensaft und Agavensirup dazugeben.",
    "z": [
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Doppelt ins Glas auf frisches Eis abseihen und mit einer Jalapeño-Scheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Beliebte Margarita-Variante außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/spicy-margarita.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "sauer": 2,
   "suess": 1,
   "salzig": 1
  },
  "basis": [
   "tequila",
   "likoer"
  ],
  "stil": [
   "modern",
   "exotisch"
  ]
 },
 {
  "id": "white-negroni",
  "name": "White Negroni",
  "kategorie": "modern",
  "glas": "Tumbler (Rocks)",
  "technik": "Rühren",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "bitter",
   "herb"
  ],
  "beschreibung": "Gin, Lillet Blanc und Enzianlikör: der helle Negroni aus London, blumig-bitter statt rot und süß.",
  "garnitur": "Zitronenzeste",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Lillet Blanc",
    "v": 17
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Enzianlikör (z. B. Suze)",
    "v": 15
   }
  ],
  "schritte": [
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Gin, Lillet und Enzianlikör dazugeben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Etwa 20 Sekunden rühren.",
    "z": []
   },
   {
    "t": "In einen Tumbler auf frisches Eis abseihen und mit Zitronenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Moderner Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/white-negroni.svg",
  "credit": null,
  "profil": {
   "bitter": 2,
   "herb": 3,
   "wuerzig": 1,
   "suess": 1
  },
  "basis": [
   "gin",
   "wermut"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "rossini",
  "name": "Rossini",
  "kategorie": "modern",
  "glas": "Sektflöte",
  "technik": "Bauen",
  "staerke": 1,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "spritzig"
  ],
  "beschreibung": "Püree aus frischen Erdbeeren, aufgefüllt mit eiskaltem Prosecco: die rote Schwester des Bellini, benannt nach dem Komponisten.",
  "garnitur": "Halbe Erdbeere am Glasrand",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Erdbeerpüree",
    "v": 0
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Prosecco (gekühlt)",
    "v": 11
   }
  ],
  "schritte": [
   {
    "t": "Erdbeerpüree in die gekühlte Sektflöte geben.",
    "z": [
     0
    ]
   },
   {
    "t": "Langsam mit Prosecco auffüllen.",
    "z": [
     1
    ]
   },
   {
    "t": "Einmal vorsichtig umrühren und mit Erdbeere garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/rossini.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2
  },
  "basis": [
   "schaumwein"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "mudslide",
  "name": "Mudslide",
  "kategorie": "modern",
  "glas": "Tumbler",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "cremig",
   "süß"
  ],
  "beschreibung": "Wodka mit Kaffeelikör, Irish Cream und Sahne: ein schokoladig-cremiger Dessertdrink, wie ein flüssiges Tiramisu.",
  "garnitur": "Geraspelte Schokolade",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Kaffeelikör",
    "v": 20
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Irish Cream",
    "v": 17
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Sahne",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Wodka, Kaffeelikör, Irish Cream und Sahne in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas abseihen und mit Schokolade bestreuen.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/mudslide.svg",
  "credit": null,
  "profil": {
   "cremig": 3,
   "suess": 3,
   "kaffee": 2
  },
  "basis": [
   "wodka",
   "likoer"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "fuzzy-navel",
  "name": "Fuzzy Navel",
  "kategorie": "modern",
  "glas": "Highball-Glas",
  "technik": "Bauen",
  "staerke": 1,
  "zeit": 2,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Pfirsichlikör mit Orangensaft: ein einfacher, sonniger Drink aus den 1980er-Jahren, fruchtig und leicht.",
  "garnitur": "Orangenscheibe",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Pfirsichlikör",
    "v": 20
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Orangensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Pfirsichlikör und Orangensaft dazugeben.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Umrühren und mit Orangenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/fuzzy-navel.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2
  },
  "basis": [
   "likoer"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "kamikaze",
  "name": "Kamikaze",
  "kategorie": "modern",
  "glas": "Coupette",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "fruchtig"
  ],
  "beschreibung": "Wodka, Orangenlikör und frische Limette zu gleichen Teilen: spritzig-sauer und klar, ein Vorläufer des Cosmopolitan.",
  "garnitur": "Limettenspalte",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Orangenlikör (Triple Sec)",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Wodka, Orangenlikör und Limettensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Coupette abseihen und mit Limettenspalte garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/kamikaze.svg",
  "credit": null,
  "profil": {
   "sauer": 3,
   "fruchtig": 2,
   "suess": 1
  },
  "basis": [
   "wodka",
   "likoer"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "cable-car",
  "name": "Cable Car",
  "kategorie": "modern",
  "glas": "Coupette",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 4,
  "geschmack": [
   "würzig",
   "sauer"
  ],
  "beschreibung": "Spiced Rum mit Orangenlikör und Zitrone im Glas mit Zimt-Zucker-Rand: ein moderner Klassiker aus San Francisco, benannt nach der berühmten Seilbahn.",
  "garnitur": "Zimt-Zucker-Rand und Orangenspirale",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Spiced Rum",
    "v": 35
   },
   {
    "m": 22,
    "e": "ml",
    "n": "Orangenlikör (Curaçao)",
    "v": 30
   },
   {
    "m": 22,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 1,
    "e": "TL",
    "n": "Zimt-Zucker für den Rand",
    "v": 0,
    "ml": 0
   }
  ],
  "schritte": [
   {
    "t": "Rand der Coupette befeuchten und in Zimt-Zucker tupfen.",
    "z": [
     4
    ]
   },
   {
    "t": "Rum, Orangenlikör, Zitronensaft und Zuckersirup in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis kräftig shaken.",
    "z": []
   },
   {
    "t": "In die Coupette abseihen und mit Orangenspirale garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/cable-car.svg",
  "credit": null,
  "profil": {
   "wuerzig": 2,
   "sauer": 2,
   "suess": 2,
   "fruchtig": 1
  },
  "basis": [
   "rum",
   "likoer"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "japanese-slipper",
  "name": "Japanese Slipper",
  "kategorie": "modern",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "sauer"
  ],
  "beschreibung": "Melonenlikör, Orangenlikör und frische Zitrone zu gleichen Teilen: leuchtend grün, süß-sauer und fruchtig, ein Klassiker der 1980er aus Melbourne.",
  "garnitur": "Melonenkugel oder Cocktailkirsche",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Melonenlikör",
    "v": 20
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Orangenlikör (Cointreau)",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Melonenlikör, Orangenlikör und Zitronensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Cocktailschale abseihen und garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/japanese-slipper.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "sauer": 2,
   "suess": 2
  },
  "basis": [
   "likoer"
  ],
  "stil": [
   "modern"
  ]
 },
 {
  "id": "tequila-sour",
  "name": "Tequila Sour",
  "kategorie": "modern",
  "glas": "Tumbler",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 4,
  "geschmack": [
   "sauer",
   "frisch"
  ],
  "beschreibung": "Tequila mit Limette, Agavensirup und Eiweiß zu einem samtigen Sour geshakt: frisch, leicht süß und mit schöner Schaumkrone.",
  "garnitur": "Einige Tropfen Angostura auf dem Schaum",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Tequila Blanco",
    "v": 40
   },
   {
    "m": 25,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Agavensirup",
    "v": 0
   },
   {
    "m": 1,
    "e": "Stk",
    "n": "Eiweiß",
    "v": 0,
    "ml": 25
   },
   {
    "m": 2,
    "e": "Spritzer",
    "n": "Angostura Bitters",
    "v": 44,
    "ml": 1
   }
  ],
  "schritte": [
   {
    "t": "Tequila, Limettensaft, Agavensirup und Eiweiß in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Erst ohne Eis kräftig shaken, damit das Eiweiß aufschäumt.",
    "z": []
   },
   {
    "t": "Eis dazugeben und noch einmal kräftig shaken.",
    "z": []
   },
   {
    "t": "In einen Tumbler auf frisches Eis abseihen.",
    "z": []
   },
   {
    "t": "Ein paar Tropfen Angostura auf den Schaum geben.",
    "z": [
     4
    ]
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation. Enthält rohes Eiweiß.",
  "bild": "bilder/tequila-sour.svg",
  "credit": null,
  "profil": {
   "sauer": 3,
   "suess": 1,
   "cremig": 1
  },
  "basis": [
   "tequila"
  ],
  "stil": [
   "modern",
   "exotisch"
  ]
 },
 {
  "id": "pina-colada",
  "name": "Piña Colada",
  "kategorie": "exotisch",
  "glas": "Großes Glas",
  "technik": "Mixen",
  "staerke": 2,
  "zeit": 4,
  "geschmack": [
   "cremig",
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Kokos, Ananas und Rum: der Urlaubsklassiker aus Puerto Rico, eiskalt und cremig.",
  "garnitur": "Ananasscheibe und Cocktailkirsche",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Kokoscreme",
    "v": 0
   },
   {
    "m": 50,
    "e": "ml",
    "n": "Frischer Ananassaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Alle Zutaten mit einer Tasse Crushed Ice in den Mixer geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Cremig mixen, bis keine Eisstücke mehr da sind.",
    "z": []
   },
   {
    "t": "In ein großes Glas gießen.",
    "z": []
   },
   {
    "t": "Mit Ananas und Kirsche garnieren, Strohhalme dazu.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/pina-colada.jpg",
  "credit": {
   "datei": "Pina Colada (Cocktail).jpg",
   "autor": "Martin Asche",
   "lizenz": "CC BY-SA 3.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Pina_Colada_(Cocktail).jpg"
  },
  "profil": {
   "suess": 3,
   "cremig": 3,
   "fruchtig": 3
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "mai-tai",
  "name": "Mai Tai",
  "kategorie": "exotisch",
  "glas": "Tumbler (Rocks)",
  "technik": "Shaken",
  "staerke": 4,
  "zeit": 4,
  "geschmack": [
   "fruchtig",
   "nussig",
   "sauer"
  ],
  "beschreibung": "Tiki-Legende von Trader Vic: Rum, Limette und Mandelsirup. Vielschichtig und frisch.",
  "garnitur": "Minze und Limettenhälfte",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Jamaika-Rum (amber)",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Rhum Martinique",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Orangenlikör (Curaçao)",
    "v": 30
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Orgeat (Mandelsirup)",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 7.5,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Alle Zutaten in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4,
     5
    ]
   },
   {
    "t": "Mit Eis füllen und shaken.",
    "z": []
   },
   {
    "t": "In einen Tumbler mit Crushed Ice gießen.",
    "z": []
   },
   {
    "t": "Mit Minzzweig und Limette garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/mai-tai.jpg",
  "credit": {
   "datei": "Mai Tai 4.JPG",
   "autor": "Achim Schleuning (E-Mail: comander02_de@yahoo.de)",
   "lizenz": "CC BY-SA 3.0 de",
   "quelle": "https://commons.wikimedia.org/wiki/File:Mai_Tai_4.JPG"
  },
  "profil": {
   "fruchtig": 2,
   "sauer": 2,
   "suess": 2,
   "wuerzig": 1
  },
  "basis": [
   "rum",
   "likoer"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "zombie",
  "name": "Zombie",
  "kategorie": "exotisch",
  "glas": "Hohes Glas (Tumbler)",
  "technik": "Mixen",
  "staerke": 5,
  "zeit": 6,
  "geschmack": [
   "fruchtig",
   "würzig",
   "stark"
  ],
  "beschreibung": "Der berüchtigte Tiki-Klassiker von Don the Beachcomber: drei Rums, Zitrus, Gewürze. Vorsicht, stark.",
  "garnitur": "Minze, Ananasstück",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Dunkler Jamaika-Rum",
    "v": 43
   },
   {
    "m": 45,
    "e": "ml",
    "n": "Goldener Rum",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Demerara-Rum",
    "v": 43
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Falernum",
    "v": 11
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Donn's Mix (2 Teile Grapefruit, 1 Teil Zimtsirup)",
    "v": 0
   },
   {
    "m": 1,
    "e": "TL",
    "n": "Grenadine",
    "v": 0,
    "ml": 5
   },
   {
    "m": 1,
    "e": "Dash",
    "n": "Angostura Bitters",
    "v": 44.7,
    "ml": 0.6
   },
   {
    "m": 6,
    "e": "Tropfen",
    "n": "Pernod",
    "v": 40,
    "ml": 0.05
   }
  ],
  "schritte": [
   {
    "t": "Alle Zutaten mit 170 g Crushed Ice in den Mixer geben.",
    "z": [
     0,
     1,
     2,
     3,
     4,
     5,
     6,
     7,
     8
    ]
   },
   {
    "t": "Nur wenige Sekunden kurz mixen.",
    "z": []
   },
   {
    "t": "In ein hohes Glas gießen.",
    "z": []
   },
   {
    "t": "Mit Minze und Ananas garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/zombie.jpg",
  "credit": {
   "datei": "Zombie Cocktail.jpg",
   "autor": "Matthias Friedlein (www.augustine-bar.de)",
   "lizenz": "CC BY-SA 4.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Zombie_Cocktail.jpg"
  },
  "profil": {
   "fruchtig": 2,
   "sauer": 1,
   "wuerzig": 3,
   "suess": 1
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "singapore-sling",
  "name": "Singapore Sling",
  "kategorie": "exotisch",
  "glas": "Hurricane-Glas",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 5,
  "geschmack": [
   "fruchtig",
   "süß",
   "kräuterig"
  ],
  "beschreibung": "Der berühmte Gin-Cocktail aus dem Raffles Hotel: rosa, fruchtig und leicht kräuterig.",
  "garnitur": "Ananasscheibe und Kirsche",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Kirschlikör",
    "v": 24
   },
   {
    "m": 7.5,
    "e": "ml",
    "n": "Cointreau",
    "v": 40
   },
   {
    "m": 7.5,
    "e": "ml",
    "n": "Bénédictine",
    "v": 40
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Frischer Ananassaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   },
   {
    "m": 1,
    "e": "Dash",
    "n": "Angostura Bitters",
    "v": 44.7,
    "ml": 0.6
   }
  ],
  "schritte": [
   {
    "t": "Alle Zutaten in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4,
     5,
     6,
     7
    ]
   },
   {
    "t": "Mit Eiswürfeln füllen und gut shaken.",
    "z": []
   },
   {
    "t": "In ein Hurricane-Glas abseihen.",
    "z": []
   },
   {
    "t": "Mit Ananas und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/singapore-sling.jpg",
  "credit": {
   "datei": "Singapore Sling Cocktail.jpg",
   "autor": "James Cridland",
   "lizenz": "CC BY 2.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Singapore_Sling_Cocktail.jpg"
  },
  "profil": {
   "fruchtig": 3,
   "suess": 2,
   "wuerzig": 1
  },
  "basis": [
   "gin",
   "likoer"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "sex-on-the-beach",
  "name": "Sex on the Beach",
  "kategorie": "exotisch",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Fruchtig, bunt und mild, der Strandklassiker mit Pfirsich, Orange und Cranberry.",
  "garnitur": "Orangenscheibe und Kirsche",
  "zutaten": [
   {
    "m": 40,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Pfirsichlikör",
    "v": 20
   },
   {
    "m": 40,
    "e": "ml",
    "n": "Frischer Orangensaft",
    "v": 0
   },
   {
    "m": 40,
    "e": "ml",
    "n": "Cranberrysaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Wodka und Pfirsichlikör eingießen.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Orangensaft und Cranberrysaft dazugeben.",
    "z": [
     2,
     3
    ]
   },
   {
    "t": "Kurz umrühren und garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/sex-on-the-beach.jpg",
  "credit": {
   "datei": "Sex On The Beach Recipe.jpg",
   "autor": "CrystalMixer - CrystalMixer.com",
   "lizenz": "CC BY-SA 4.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Sex_On_The_Beach_Recipe.jpg"
  },
  "profil": {
   "suess": 3,
   "fruchtig": 3
  },
  "basis": [
   "wodka",
   "likoer"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "tequila-sunrise",
  "name": "Tequila Sunrise",
  "kategorie": "exotisch",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Der Sonnenaufgang im Glas: Orange oben, Grenadine unten, ein Farbverlauf zum Genießen.",
  "garnitur": "Orangenscheibe, Kirsche",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Tequila",
    "v": 40
   },
   {
    "m": 90,
    "e": "ml",
    "n": "Frischer Orangensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Tequila und Orangensaft direkt eingießen.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Grenadine langsam am Rand einlaufen lassen, nicht rühren. So entsteht der Sonnenaufgang.",
    "z": [
     2
    ]
   },
   {
    "t": "Mit Orangenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/tequila-sunrise.jpg",
  "credit": {
   "datei": "Tequila Sunrise 2013.JPG",
   "autor": "stavros1",
   "lizenz": "CC BY 3.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Tequila_Sunrise_2013.JPG"
  },
  "profil": {
   "suess": 3,
   "fruchtig": 3
  },
  "basis": [
   "tequila"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "caribbean-summer",
  "name": "Caribbean Summer",
  "kategorie": "exotisch",
  "glas": "Hurricane-Glas oder Highball",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "fruchtig",
   "cremig",
   "frisch"
  ],
  "beschreibung": "Karibischer Sommerdrink in Türkis: Kokosrum, Ananas und Blue Curaçao.",
  "garnitur": "Ananasblatt, Minze, Kirsche",
  "zutaten": [
   {
    "m": 40,
    "e": "ml",
    "n": "Kokosrum",
    "v": 21
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Blue Curaçao",
    "v": 20
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Frischer Ananassaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Glas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Kokosrum, Blue Curaçao, Ananassaft, Limette und Sirup in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Kräftig shaken.",
    "z": []
   },
   {
    "t": "In das Glas auf frisches Eis abseihen.",
    "z": []
   },
   {
    "t": "Mit Ananasblatt, Minze und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Hausrezept",
  "hinweis": "Eigenes Rezept in Anlehnung an Blue-Caribbean-Varianten, kein feststehender Standard.",
  "bild": "bilder/caribbean-summer.jpg",
  "credit": {
   "datei": "BlueLagoon copier.jpg",
   "autor": "Franzarthurmacelhone",
   "lizenz": "CC BY-SA 4.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:BlueLagoon_copier.jpg"
  },
  "profil": {
   "suess": 2,
   "fruchtig": 3,
   "cremig": 2
  },
  "basis": [
   "rum",
   "likoer"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "aloha-ice-jam",
  "name": "Aloha Ice Jam",
  "kategorie": "exotisch",
  "glas": "Hohes Glas",
  "technik": "Mixen",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "fruchtig",
   "eisig",
   "süß"
  ],
  "beschreibung": "Eisige Hawaii-Variante: Rum, Wodka und Blue Curaçao frozen mit Ananas.",
  "garnitur": "Ananasscheibe, Cocktailschirmchen",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Blue Curaçao",
    "v": 20
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Frischer Ananassaft",
    "v": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Alle Zutaten mit einer Tasse Crushed Ice in den Mixer geben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Mixen, bis eine feine, eisige Konsistenz entsteht.",
    "z": []
   },
   {
    "t": "In ein hohes Glas füllen.",
    "z": []
   },
   {
    "t": "Mit Ananas und Schirmchen garnieren.",
    "z": []
   }
  ],
  "quelle": "Hausrezept",
  "hinweis": "Zu dem Namen gibt es kein bekanntes Standardrezept. Das ist ein Vorschlag, bitte bei Bedarf austauschen.",
  "bild": "bilder/aloha-ice-jam.jpg",
  "credit": {
   "datei": "Koh Lipe & Blue Hawaii 💚💙.jpg",
   "autor": "Sharon Hahn Darlin",
   "lizenz": "CC BY 2.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Koh_Lipe_%26_Blue_Hawaii_%F0%9F%92%9A%F0%9F%92%99.jpg"
  },
  "profil": {
   "suess": 2,
   "fruchtig": 3,
   "sauer": 1
  },
  "basis": [
   "rum",
   "wodka",
   "likoer"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "planters-punch",
  "name": "Planter's Punch",
  "kategorie": "exotisch",
  "glas": "Tumbler (Rocks)",
  "technik": "Bauen",
  "staerke": 3,
  "zeit": 2,
  "geschmack": [
   "süß",
   "fruchtig"
  ],
  "beschreibung": "Jamaika-Rum, Limette und Zuckerrohr: der Urahn der karibischen Punches.",
  "garnitur": "Orangenzeste",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Jamaika-Rum",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Zuckerrohrsaft oder Zuckerrohrsirup",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Rum, Limettensaft und Zuckerrohrsaft direkt ins Glas geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Umrühren und nach Geschmack mit etwas Wasser oder frischem Saft verlängern.",
    "z": []
   },
   {
    "t": "Mit Orangenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/planters-punch.svg",
  "credit": null,
  "profil": {
   "suess": 2,
   "fruchtig": 2,
   "sauer": 1,
   "wuerzig": 1
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "canchanchara",
  "name": "Canchanchara",
  "kategorie": "exotisch",
  "glas": "Tumbler oder Tonbecher",
  "technik": "Bauen",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "süß",
   "sauer"
  ],
  "beschreibung": "Kubas ältester Cocktail: Aguardiente, Honig und Limette, kräftig auf Eis gerührt.",
  "garnitur": "Limettenspalte",
  "zutaten": [
   {
    "m": 15,
    "e": "ml",
    "n": "Honig",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 50,
    "e": "ml",
    "n": "Wasser",
    "v": 0
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Kubanischer Aguardiente (oder weißer Rum)",
    "v": 40
   }
  ],
  "schritte": [
   {
    "t": "Honig, Limettensaft und Wasser im Glas verrühren.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Die Mischung am Boden und an den Seiten des Glases verteilen.",
    "z": []
   },
   {
    "t": "Mit crushed Eis füllen.",
    "z": []
   },
   {
    "t": "Aguardiente eingießen.",
    "z": [
     3
    ]
   },
   {
    "t": "Kräftig von unten nach oben rühren.",
    "z": []
   },
   {
    "t": "Mit einer Limettenspalte garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/canchanchara.svg",
  "credit": null,
  "profil": {
   "suess": 2,
   "sauer": 2,
   "fruchtig": 1
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "mary-pickford",
  "name": "Mary Pickford",
  "kategorie": "exotisch",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Weißer Rum, Ananas, Maraschino und Grenadine: in Havanna zu Ehren eines Stummfilmstars gemixt.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   },
   {
    "m": 45,
    "e": "ml",
    "n": "Frischer Ananassaft",
    "v": 0
   },
   {
    "m": 7.5,
    "e": "ml",
    "n": "Maraschino-Likör",
    "v": 32
   },
   {
    "m": 5,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Rum, Ananassaft, Maraschino und Grenadine in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/mary-pickford.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2,
   "sauer": 1
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "exotisch",
   "klassiker"
  ]
 },
 {
  "id": "yellow-bird",
  "name": "Yellow Bird",
  "kategorie": "exotisch",
  "glas": "Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Weißer Rum, Galliano, Orangenlikör und Limette: sonnengelb, mit einem Hauch Vanille und Anis.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Galliano",
    "v": 42.3
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Triple Sec (Orangenlikör)",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Rum, Galliano, Triple Sec und Limettensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/yellow-bird.svg",
  "credit": null,
  "profil": {
   "fruchtig": 2,
   "suess": 2,
   "sauer": 2,
   "wuerzig": 1
  },
  "basis": [
   "rum",
   "likoer"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "barracuda",
  "name": "Barracuda",
  "kategorie": "exotisch",
  "glas": "Highball",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "frisch"
  ],
  "beschreibung": "Goldener Rum, Galliano und Ananas, aufgefüllt mit Prosecco: tropisch und prickelnd.",
  "garnitur": "Ananasstück und Kirsche, optional Minzzweig",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Goldener Rum",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Galliano",
    "v": 42.3
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Frischer Ananassaft",
    "v": 0
   },
   {
    "m": 1,
    "e": "Dash",
    "n": "Frischer Limettensaft",
    "v": 0,
    "ml": 1
   },
   {
    "m": null,
    "e": "",
    "n": "Prosecco zum Auffüllen",
    "v": 11,
    "ml": 60
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Rum, Galliano, Ananassaft und Limettensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas auf das Eis abseihen.",
    "z": []
   },
   {
    "t": "Mit Prosecco auffüllen.",
    "z": [
     4
    ]
   },
   {
    "t": "Mit Ananas und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/barracuda.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2,
   "wuerzig": 1
  },
  "basis": [
   "rum",
   "likoer",
   "schaumwein"
  ],
  "stil": [
   "exotisch",
   "modern"
  ]
 },
 {
  "id": "hemingway-special",
  "name": "Hemingway Special",
  "kategorie": "exotisch",
  "glas": "Große Cocktailschale",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "herb"
  ],
  "beschreibung": "Der Daiquiri, den Hemingway in Havanna trank: Rum, Grapefruit, Maraschino und Limette, herb und kaum süß.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   },
   {
    "m": 40,
    "e": "ml",
    "n": "Grapefruitsaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Maraschino-Likör",
    "v": 32
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Cocktailschale kühlen.",
    "z": []
   },
   {
    "t": "Rum, Grapefruitsaft, Maraschino und Limettensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Schale abseihen.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/hemingway-special.svg",
  "credit": null,
  "profil": {
   "sauer": 3,
   "herb": 2,
   "fruchtig": 2,
   "bitter": 1
  },
  "basis": [
   "rum",
   "likoer"
  ],
  "stil": [
   "exotisch",
   "klassiker"
  ]
 },
 {
  "id": "jungle-bird",
  "name": "Jungle Bird",
  "kategorie": "exotisch",
  "glas": "Tumbler (Doppel-Rocks)",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "bitter"
  ],
  "beschreibung": "Dunkler Rum, Campari, Ananas und Limette: ein Tiki-Drink aus Kuala Lumpur, tropisch-fruchtig mit bitterem Biss.",
  "garnitur": "Ananasstück",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Dunkler Rum",
    "v": 40
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Campari",
    "v": 25
   },
   {
    "m": 45,
    "e": "ml",
    "n": "Ananassaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Rum, Campari, Ananassaft, Limettensaft und Zuckersirup in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas auf das Eis abseihen und mit einem Ananasstück garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Tiki-Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/jungle-bird.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "bitter": 2,
   "suess": 2,
   "sauer": 1
  },
  "basis": [
   "rum",
   "bitter"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "hurricane",
  "name": "Hurricane",
  "kategorie": "exotisch",
  "glas": "Hurricane-Glas",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Weißer und dunkler Rum mit Maracuja, Orange, Limette und Grenadine: der kräftige Party-Klassiker aus New Orleans.",
  "garnitur": "Orangenscheibe und Cocktailkirsche",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   },
   {
    "m": 50,
    "e": "ml",
    "n": "Dunkler Rum",
    "v": 40
   },
   {
    "m": 50,
    "e": "ml",
    "n": "Maracujasaft",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Orangensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Hurricane-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Beide Rumsorten, Maracujasaft, Orangensaft, Limettensaft und Grenadine in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4,
     5
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas auf das Eis abseihen und mit Orangenscheibe und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/hurricane.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 3,
   "sauer": 1
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "painkiller",
  "name": "Painkiller",
  "kategorie": "exotisch",
  "glas": "Tumbler oder Tiki-Becher",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "cremig",
   "fruchtig"
  ],
  "beschreibung": "Dunkler Rum mit Ananas, Orange und Kokoscreme, Muskat obendrauf: der Karibik-Klassiker von den Britischen Jungferninseln.",
  "garnitur": "Frisch geriebene Muskatnuss und Ananasstück",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Dunkler Rum",
    "v": 40
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Ananassaft",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Orangensaft",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Kokoscreme",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Glas mit crushed Eis füllen.",
    "z": []
   },
   {
    "t": "Rum, Ananassaft, Orangensaft und Kokoscreme in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas gießen.",
    "z": []
   },
   {
    "t": "Muskatnuss darüberreiben und mit Ananas garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Tiki-Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/painkiller.svg",
  "credit": null,
  "profil": {
   "cremig": 2,
   "fruchtig": 3,
   "suess": 2,
   "wuerzig": 1
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "corn-n-oil",
  "name": "Corn 'n' Oil",
  "kategorie": "exotisch",
  "glas": "Tumbler (Rocks)",
  "technik": "Bauen",
  "staerke": 4,
  "zeit": 2,
  "geschmack": [
   "würzig",
   "süß"
  ],
  "beschreibung": "Dunkler Rum mit Falernum, Limette und Bitters: ein Klassiker aus Barbados, dicht, würzig und nach Nelke duftend.",
  "garnitur": "Limettenspalte",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Dunkler Rum (Blackstrap)",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Falernum",
    "v": 11
   },
   {
    "m": 7.5,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Angostura Bitters",
    "v": 44.7,
    "ml": 0.4
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Rum, Falernum, Limettensaft und Bitters direkt ins Glas geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Gut umrühren.",
    "z": []
   },
   {
    "t": "Mit einer Limettenspalte garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/corn-n-oil.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "suess": 2,
   "herb": 1,
   "sauer": 1
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "navy-grog",
  "name": "Navy Grog",
  "kategorie": "exotisch",
  "glas": "Tumbler (Doppel-Rocks)",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "fruchtig",
   "würzig"
  ],
  "beschreibung": "Weißer und dunkler Rum mit Limette, Grapefruit und Honig: ein kräftiger Tiki-Klassiker aus den 1940ern.",
  "garnitur": "Minzzweig und Limettenscheibe",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Dunkler Rum",
    "v": 40
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Grapefruitsaft",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Honigsirup",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Glas mit crushed Eis füllen.",
    "z": []
   },
   {
    "t": "Beide Rumsorten, Limetten- und Grapefruitsaft sowie Honigsirup in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas auf das crushed Eis abseihen.",
    "z": []
   },
   {
    "t": "Mit Minzzweig und Limettenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Tiki-Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation (vereinfacht auf zwei Rumsorten).",
  "bild": "bilder/navy-grog.svg",
  "credit": null,
  "profil": {
   "fruchtig": 2,
   "sauer": 2,
   "suess": 2,
   "wuerzig": 1
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "scorpion",
  "name": "Scorpion",
  "kategorie": "exotisch",
  "glas": "Tiki-Becher oder großes Glas",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Weißer Rum und Brandy mit Orange, Zitrone und Mandelsirup: ein Tiki-Klassiker, ursprünglich als Bowle für viele.",
  "garnitur": "Gardenie oder Orangenscheibe",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Brandy",
    "v": 40
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Orangensaft",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Mandelsirup (Orgeat)",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Glas mit crushed Eis füllen.",
    "z": []
   },
   {
    "t": "Rum, Brandy, Orangen- und Zitronensaft sowie Mandelsirup in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas auf das crushed Eis abseihen und mit einer Orangenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Tiki-Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/scorpion.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2,
   "sauer": 2
  },
  "basis": [
   "rum",
   "brandy"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "mexican-firing-squad",
  "name": "Mexican Firing Squad",
  "kategorie": "exotisch",
  "glas": "Tumbler (Rocks)",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "sauer"
  ],
  "beschreibung": "Tequila mit Limette, Grenadine und Bitters: ein mexikanischer Klassiker aus den 1930ern, fruchtig-herb und knallrot.",
  "garnitur": "Limettenscheibe",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Tequila Blanco",
    "v": 40
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   },
   {
    "m": 4,
    "e": "Dash",
    "n": "Angostura Bitters",
    "v": 44.7,
    "ml": 0.8
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Tequila, Limettensaft, Grenadine und Bitters in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas auf das Eis abseihen und mit einer Limettenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/mexican-firing-squad.svg",
  "credit": null,
  "profil": {
   "fruchtig": 2,
   "sauer": 2,
   "suess": 2,
   "wuerzig": 1
  },
  "basis": [
   "tequila"
  ],
  "stil": [
   "exotisch",
   "klassiker"
  ]
 },
 {
  "id": "rum-runner",
  "name": "Rum Runner",
  "kategorie": "exotisch",
  "glas": "Hurricane-Glas",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Weißer und dunkler Rum mit Bananen- und Brombeerlikör, Ananas und Orange: der Tiki-Klassiker aus den Florida Keys.",
  "garnitur": "Orangenscheibe und Kirsche",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Dunkler Rum",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Bananenlikör",
    "v": 25
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Brombeerlikör",
    "v": 25
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Ananassaft",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Orangensaft",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Alle Zutaten in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas auf das Eis abseihen und mit Orangenscheibe und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Tiki-Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/rum-runner.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 3,
   "sauer": 1
  },
  "basis": [
   "rum",
   "likoer"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "pisco-punch",
  "name": "Pisco Punch",
  "kategorie": "exotisch",
  "glas": "Tumbler (Rocks)",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "sauer"
  ],
  "beschreibung": "Pisco mit Ananassirup und Zitrone: der Kult-Drink aus dem San Francisco des Goldrauschs, tropisch und frisch.",
  "garnitur": "Ananasstück",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Pisco",
    "v": 40
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Ananassirup",
    "v": 0
   },
   {
    "m": 22.5,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Tumbler mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Pisco, Ananassirup und Zitronensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas auf das Eis abseihen und mit einem Ananasstück garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/pisco-punch.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "sauer": 2,
   "suess": 2
  },
  "basis": [
   "pisco"
  ],
  "stil": [
   "exotisch",
   "klassiker"
  ]
 },
 {
  "id": "bahama-mama",
  "name": "Bahama Mama",
  "kategorie": "exotisch",
  "glas": "Hurricane-Glas",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Dunkler Rum und Kokoslikör mit Kaffeelikör, Ananas, Orange und Grenadine: ein süßer Strand-Klassiker aus der Karibik.",
  "garnitur": "Ananasstück und Kirsche",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Dunkler Rum",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Kokoslikör (auf Rumbasis)",
    "v": 21
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Kaffeelikör",
    "v": 20
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Ananassaft",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Orangensaft",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Alle Zutaten in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4,
     5
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas auf das Eis abseihen und mit Ananas und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Tiki-Drink außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/bahama-mama.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 3,
   "kaffee": 1
  },
  "basis": [
   "rum",
   "likoer"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "saturn",
  "name": "Saturn",
  "kategorie": "exotisch",
  "glas": "Tumbler oder Tiki-Becher",
  "technik": "Mixen",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Ein seltener Tiki-Drink mit Gin statt Rum: Maracuja, Zitrone, Falernum und Mandelsirup, kurz mit Eis gemixt.",
  "garnitur": "Zitronenzeste und Kirsche",
  "zutaten": [
   {
    "m": 37.5,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Maracujasirup",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 7.5,
    "e": "ml",
    "n": "Falernum",
    "v": 11
   },
   {
    "m": 7.5,
    "e": "ml",
    "n": "Mandelsirup (Orgeat)",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Alle Zutaten mit einer Handvoll crushed Eis in den Mixer geben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Wenige Sekunden kurz mixen.",
    "z": []
   },
   {
    "t": "Ins Glas gießen.",
    "z": []
   },
   {
    "t": "Mit Zitronenzeste und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Tiki-Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/saturn.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2,
   "sauer": 2,
   "wuerzig": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "queens-park-swizzle",
  "name": "Queen's Park Swizzle",
  "kategorie": "exotisch",
  "glas": "Hohes Glas",
  "technik": "Bauen",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "frisch",
   "würzig"
  ],
  "beschreibung": "Demerara-Rum mit Minze, Limette und Zucker auf crushed Eis gequirlt, gekrönt von Bitters: ein Klassiker aus Trinidad, wie ein Mojito mit Tiefe.",
  "garnitur": "Minzzweig",
  "zutaten": [
   {
    "m": 8,
    "e": "Blätter",
    "n": "Frische Minze",
    "v": 0,
    "ml": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Demerara-Zuckersirup",
    "v": 0
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Demerara-Rum",
    "v": 40
   },
   {
    "m": 4,
    "e": "Dash",
    "n": "Angostura Bitters",
    "v": 44.7,
    "ml": 0.8
   }
  ],
  "schritte": [
   {
    "t": "Minze, Limettensaft und Zuckersirup im Glas sanft andrücken.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Rum dazugeben und das Glas mit crushed Eis füllen.",
    "z": [
     3
    ]
   },
   {
    "t": "Mit einem Swizzle-Stab oder Barlöffel quirlen, bis das Glas beschlägt.",
    "z": []
   },
   {
    "t": "Mit crushed Eis auffüllen und die Bitters obenauf träufeln.",
    "z": [
     4
    ]
   },
   {
    "t": "Mit einem Minzzweig garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/queens-park-swizzle.svg",
  "credit": null,
  "profil": {
   "wuerzig": 2,
   "sauer": 2,
   "suess": 2,
   "herb": 1
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "fog-cutter",
  "name": "Fog Cutter",
  "kategorie": "exotisch",
  "glas": "Tiki-Becher oder großes Glas",
  "technik": "Shaken",
  "staerke": 4,
  "zeit": 4,
  "geschmack": [
   "fruchtig",
   "würzig"
  ],
  "beschreibung": "Rum, Brandy und Gin mit Orangen- und Zitronensaft und Mandelsirup, dazu ein Schuss Sherry obenauf: ein kräftiger Tiki-Klassiker.",
  "garnitur": "Minzzweig und Orangenscheibe",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Brandy",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 45,
    "e": "ml",
    "n": "Orangensaft",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Mandelsirup (Orgeat)",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Amontillado-Sherry",
    "v": 17
   }
  ],
  "schritte": [
   {
    "t": "Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Rum, Brandy, Gin, Orangen- und Zitronensaft sowie Mandelsirup in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4,
     5
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas abseihen.",
    "z": []
   },
   {
    "t": "Den Sherry obenauf gießen und mit Minze und Orangenscheibe garnieren.",
    "z": [
     6
    ]
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Tiki-Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/fog-cutter.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "wuerzig": 2,
   "sauer": 2,
   "suess": 1
  },
  "basis": [
   "rum",
   "brandy",
   "gin"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "rum-swizzle",
  "name": "Rum Swizzle",
  "kategorie": "exotisch",
  "glas": "Hohes Glas",
  "technik": "Bauen",
  "staerke": 3,
  "zeit": 4,
  "geschmack": [
   "fruchtig",
   "würzig"
  ],
  "beschreibung": "Dunkler und goldener Rum mit Ananas, Orange, Falernum und Bitters auf crushed Eis gequirlt: der Nationaldrink der Bermudas.",
  "garnitur": "Orangenscheibe und Kirsche",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Dunkler Rum",
    "v": 40
   },
   {
    "m": 45,
    "e": "ml",
    "n": "Goldener Rum",
    "v": 40
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Ananassaft",
    "v": 0
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Orangensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Falernum",
    "v": 11
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   },
   {
    "m": 3,
    "e": "Dash",
    "n": "Angostura Bitters",
    "v": 44.7,
    "ml": 0.6
   }
  ],
  "schritte": [
   {
    "t": "Alle Zutaten in ein großes Glas oder einen Krug geben.",
    "z": [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ]
   },
   {
    "t": "Mit crushed Eis füllen.",
    "z": []
   },
   {
    "t": "Mit einem Swizzle-Stab kräftig quirlen, bis sich Schaum bildet.",
    "z": []
   },
   {
    "t": "In hohe Gläser auf frisches Eis gießen und mit Orangenscheibe und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/rum-swizzle.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "wuerzig": 2,
   "suess": 2
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "blue-hawaiian",
  "name": "Blue Hawaiian",
  "kategorie": "exotisch",
  "glas": "Hurricane-Glas",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "cremig"
  ],
  "beschreibung": "Weißer Rum mit Blue Curaçao, Ananas und Kokoscreme: türkisblau wie eine hawaiianische Lagune, süß und cremig.",
  "garnitur": "Ananasstück und Kirsche",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Blue Curaçao",
    "v": 25
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Ananassaft",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Kokoscreme",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Glas mit crushed Eis füllen.",
    "z": []
   },
   {
    "t": "Rum, Blue Curaçao, Ananassaft und Kokoscreme in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas abseihen und mit Ananas und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Tiki-Drink außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/blue-hawaiian.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "cremig": 2,
   "suess": 3
  },
  "basis": [
   "rum",
   "likoer"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "missionarys-downfall",
  "name": "Missionary's Downfall",
  "kategorie": "exotisch",
  "glas": "Coupette",
  "technik": "Mixen",
  "staerke": 2,
  "zeit": 4,
  "geschmack": [
   "fruchtig",
   "frisch"
  ],
  "beschreibung": "Weißer Rum mit Pfirsichlikör, Honig, Limette, Ananas und frischer Minze, im Mixer mit Eis aufgeschlagen: ein Tiki-Klassiker aus den 1940ern.",
  "garnitur": "Minzzweig",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Pfirsichlikör",
    "v": 20
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Honigsirup",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 3,
    "e": "Stk",
    "n": "Frische Ananasstücke",
    "v": 0,
    "ml": 30
   },
   {
    "m": 10,
    "e": "Blätter",
    "n": "Minze",
    "v": 0,
    "ml": 0
   }
  ],
  "schritte": [
   {
    "t": "Alle Zutaten in den Mixer geben.",
    "z": [
     0,
     1,
     2,
     3,
     4,
     5
    ]
   },
   {
    "t": "Eine Handvoll crushed Eis dazugeben und kurz glatt mixen.",
    "z": []
   },
   {
    "t": "In die gekühlte Coupette gießen und mit Minzzweig garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Tiki-Drink außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/missionarys-downfall.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "sauer": 1,
   "suess": 2,
   "herb": 1
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "matador",
  "name": "Matador",
  "kategorie": "exotisch",
  "glas": "Coupette",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "sauer"
  ],
  "beschreibung": "Tequila mit Ananassaft und frischer Limette: ein einfacher, sonnig-fruchtiger Drink aus Mexiko.",
  "garnitur": "Ananasstück oder Limettenrad",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Tequila Blanco",
    "v": 40
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Ananassaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Tequila, Ananassaft und Limettensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis kräftig shaken.",
    "z": []
   },
   {
    "t": "In die gekühlte Coupette abseihen und garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/matador.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "sauer": 2,
   "suess": 1
  },
  "basis": [
   "tequila"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "three-dots-and-a-dash",
  "name": "Three Dots and a Dash",
  "kategorie": "exotisch",
  "glas": "Tiki-Becher",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 5,
  "geschmack": [
   "fruchtig",
   "würzig"
  ],
  "beschreibung": "Zwei Rumsorten mit Piment-Likör, Falernum, Limette, Orange und Honig: ein würziger Tiki-Klassiker, benannt nach dem Morsecode für V wie Victory.",
  "garnitur": "Drei Cocktailkirschen und ein Ananasstück am Spieß",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Rhum Agricole (gereift)",
    "v": 50
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Demerara-Rum",
    "v": 40
   },
   {
    "m": 7,
    "e": "ml",
    "n": "Piment-Likör (Allspice Dram)",
    "v": 22
   },
   {
    "m": 7,
    "e": "ml",
    "n": "Falernum",
    "v": 11
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Orangensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Honigsirup",
    "v": 0
   },
   {
    "m": 1,
    "e": "Spritzer",
    "n": "Angostura Bitters",
    "v": 44,
    "ml": 1
   }
  ],
  "schritte": [
   {
    "t": "Becher mit crushed Eis füllen.",
    "z": []
   },
   {
    "t": "Alle Zutaten in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4,
     5,
     6,
     7
    ]
   },
   {
    "t": "Mit etwas crushed Eis kurz und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ungefiltert in den Becher gießen und mit drei Kirschen und Ananas garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Tiki-Drink außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/three-dots-and-a-dash.svg",
  "credit": null,
  "profil": {
   "fruchtig": 2,
   "wuerzig": 3,
   "suess": 2,
   "sauer": 1
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "caipirissima",
  "name": "Caipirissima",
  "kategorie": "exotisch",
  "glas": "Tumbler",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 4,
  "geschmack": [
   "sauer",
   "frisch"
  ],
  "beschreibung": "Die Rum-Variante der Caipirinha: Limettenachtel mit braunem Zucker zerdrückt, mit weißem Rum und viel Crushed Ice.",
  "garnitur": "Limettenachtel",
  "zutaten": [
   {
    "m": 0.5,
    "e": "Stk",
    "n": "Limette, in Achtel geschnitten",
    "v": 0,
    "ml": 20
   },
   {
    "m": 2,
    "e": "TL",
    "n": "Brauner Rohrzucker",
    "v": 0,
    "ml": 0
   },
   {
    "m": 50,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   }
  ],
  "schritte": [
   {
    "t": "Limettenachtel und Zucker in den Tumbler geben.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Mit dem Stößel kräftig andrücken, bis Saft austritt.",
    "z": []
   },
   {
    "t": "Glas mit Crushed Ice füllen und den Rum darübergießen.",
    "z": [
     2
    ]
   },
   {
    "t": "Gut durchrühren und mit etwas Crushed Ice auffüllen.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/caipirissima.svg",
  "credit": null,
  "profil": {
   "sauer": 3,
   "suess": 2,
   "fruchtig": 1
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "exotisch"
  ]
 },
 {
  "id": "mojito",
  "name": "Mojito",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 4,
  "geschmack": [
   "frisch",
   "minzig",
   "sauer"
  ],
  "beschreibung": "Kubas Sommerdrink: Minze, Limette, Rum und Soda. Leicht, erfrischend, unverwüstlich.",
  "garnitur": "Minzzweig, Limettenspalte",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 6,
    "e": "Zweige",
    "n": "Minze",
    "v": 0,
    "ml": 0
   },
   {
    "m": 2,
    "e": "TL",
    "n": "Rohrzucker",
    "v": 0,
    "ml": 5
   },
   {
    "m": null,
    "e": "",
    "n": "Sodawasser zum Auffüllen",
    "v": 0,
    "ml": 60
   }
  ],
  "schritte": [
   {
    "t": "Minze, Zucker und Limettensaft im Glas vorsichtig andrücken, nicht zerreißen.",
    "z": [
     1,
     2,
     3
    ]
   },
   {
    "t": "Einen Schuss Sodawasser dazugeben.",
    "z": []
   },
   {
    "t": "Glas mit Eis füllen und den Rum eingießen.",
    "z": [
     0
    ]
   },
   {
    "t": "Mit Sodawasser auffüllen.",
    "z": [
     4
    ]
   },
   {
    "t": "Einmal kurz umrühren, mit Minze garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/mojito.jpg",
  "credit": {
   "datei": "Fresh Mojito Premium.jpg",
   "autor": "Rjcastillo",
   "lizenz": "CC BY-SA 4.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Fresh_Mojito_Premium.jpg"
  },
  "profil": {
   "sauer": 2,
   "wuerzig": 2,
   "suess": 1
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "longdrink",
   "exotisch"
  ]
 },
 {
  "id": "caipirinha",
  "name": "Caipirinha",
  "kategorie": "longdrink",
  "glas": "Tumbler (Doppel-Rocks)",
  "technik": "Bauen",
  "staerke": 4,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "frisch"
  ],
  "beschreibung": "Brasiliens Nationaldrink: Cachaça, Limette und Zucker auf Eis.",
  "garnitur": "Limettenspalte",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Cachaça",
    "v": 40
   },
   {
    "m": 1,
    "e": "Stk",
    "n": "Limette, in Spalten",
    "v": 0,
    "ml": 25
   },
   {
    "m": 4,
    "e": "TL",
    "n": "Weißer Rohrzucker",
    "v": 0,
    "ml": 5
   }
  ],
  "schritte": [
   {
    "t": "Limettenspalten und Zucker ins Glas geben und leicht andrücken.",
    "z": [
     1,
     2
    ]
   },
   {
    "t": "Glas mit Crushed Ice füllen.",
    "z": []
   },
   {
    "t": "Cachaça darübergießen.",
    "z": [
     0
    ]
   },
   {
    "t": "Sanft umrühren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/caipirinha.jpg",
  "credit": {
   "datei": "Caipirinha on ice cubes.jpg",
   "autor": "Cocktailmarler",
   "lizenz": "CC BY-SA 4.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Caipirinha_on_ice_cubes.jpg"
  },
  "profil": {
   "sauer": 3,
   "suess": 1
  },
  "basis": [
   "cachaca"
  ],
  "stil": [
   "longdrink",
   "exotisch"
  ]
 },
 {
  "id": "long-island",
  "name": "Long Island Iced Tea",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 5,
  "zeit": 3,
  "geschmack": [
   "stark",
   "frisch",
   "süß"
  ],
  "beschreibung": "Fünf Spirituosen, die nach Eistee aussehen und deutlich stärker sind, als sie schmecken.",
  "garnitur": "Zitronenscheibe",
  "zutaten": [
   {
    "m": 15,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Tequila",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Cointreau",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": null,
    "e": "",
    "n": "Cola zum Auffüllen",
    "v": 0,
    "ml": 80
   }
  ],
  "schritte": [
   {
    "t": "Highball mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Alle Spirituosen, Zitronensaft und Sirup eingießen.",
    "z": [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ]
   },
   {
    "t": "Mit Cola auffüllen.",
    "z": [
     7
    ]
   },
   {
    "t": "Sanft umrühren und mit Zitrone garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/long-island.jpg",
  "credit": {
   "datei": "Long Island Iced Tea with Lemon and Straw.jpg",
   "autor": "Alisdair McDiarmid from Glasgow, United Kingdom",
   "lizenz": "CC BY 2.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Long_Island_Iced_Tea_with_Lemon_and_Straw.jpg"
  },
  "profil": {
   "suess": 2,
   "sauer": 2
  },
  "basis": [
   "wodka",
   "tequila",
   "rum",
   "gin",
   "likoer"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "moscow-mule",
  "name": "Moscow Mule",
  "kategorie": "longdrink",
  "glas": "Kupferbecher",
  "technik": "Bauen",
  "staerke": 3,
  "zeit": 2,
  "geschmack": [
   "würzig",
   "frisch",
   "scharf"
  ],
  "beschreibung": "Wodka, Ginger Beer und Limette im kalten Kupferbecher.",
  "garnitur": "Limettenspalte, Minze",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Ginger Beer",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Kupferbecher mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Wodka und Ginger Beer eingießen.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Limettensaft dazugeben und sanft umrühren.",
    "z": [
     2
    ]
   },
   {
    "t": "Mit Limette und Minze garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/moscow-mule.jpg",
  "credit": {
   "datei": "Moscow Mule.jpg",
   "autor": "edseloh",
   "lizenz": "CC BY-SA 2.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Moscow_Mule.jpg"
  },
  "profil": {
   "wuerzig": 3,
   "sauer": 1,
   "suess": 1
  },
  "basis": [
   "wodka"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "cuba-libre",
  "name": "Cuba Libre",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "süß",
   "frisch"
  ],
  "beschreibung": "Rum, Cola und ein Spritzer Limette: simpel und überall beliebt.",
  "garnitur": "Limettenspalte",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Weißer Rum",
    "v": 40
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Cola",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Rum und Limettensaft eingießen.",
    "z": [
     0,
     2
    ]
   },
   {
    "t": "Mit Cola auffüllen.",
    "z": [
     1
    ]
   },
   {
    "t": "Einmal umrühren, Limettenspalte dazu.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/cuba-libre.jpg",
  "credit": {
   "datei": "15-09-26-RalfR-WLC-0056.jpg",
   "autor": "Ralf Roletschek",
   "lizenz": "CC BY-SA 3.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:15-09-26-RalfR-WLC-0056.jpg"
  },
  "profil": {
   "suess": 3,
   "sauer": 1
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "longdrink",
   "exotisch"
  ]
 },
 {
  "id": "paloma",
  "name": "Paloma",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "herb",
   "frisch",
   "salzig"
  ],
  "beschreibung": "Mexikos meistgetrunkener Tequila-Drink: Grapefruit, Limette und eine Prise Salz.",
  "garnitur": "Grapefruit- oder Limettenscheibe",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Tequila (100 % Agave)",
    "v": 40
   },
   {
    "m": 5,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 1,
    "e": "Prise",
    "n": "Salz",
    "v": 0,
    "ml": 0
   },
   {
    "m": 100,
    "e": "ml",
    "n": "Pink-Grapefruit-Soda",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Tequila ins Highball gießen und Limettensaft dazupressen.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Eis und eine Prise Salz hinzufügen.",
    "z": [
     2
    ]
   },
   {
    "t": "Mit Grapefruit-Soda auffüllen.",
    "z": [
     3
    ]
   },
   {
    "t": "Sanft umrühren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/paloma.jpg",
  "credit": {
   "datei": "Paloma Cocktail2.jpg",
   "autor": "Erich Wagner (www.eventografie.de)",
   "lizenz": "CC BY-SA 4.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Paloma_Cocktail2.jpg"
  },
  "profil": {
   "sauer": 2,
   "salzig": 2,
   "bitter": 1,
   "fruchtig": 1
  },
  "basis": [
   "tequila"
  ],
  "stil": [
   "longdrink",
   "exotisch"
  ]
 },
 {
  "id": "spritz",
  "name": "Spritz Veneziano",
  "kategorie": "longdrink",
  "glas": "Weinglas",
  "technik": "Bauen",
  "staerke": 1,
  "zeit": 2,
  "geschmack": [
   "bitter",
   "frisch",
   "spritzig"
  ],
  "beschreibung": "Italienischer Aperitivo: Prosecco, Aperol und Soda auf Eis.",
  "garnitur": "Orangenscheibe",
  "zutaten": [
   {
    "m": 90,
    "e": "ml",
    "n": "Prosecco",
    "v": 11
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Aperol",
    "v": 11
   },
   {
    "m": null,
    "e": "",
    "n": "Schuss Sodawasser",
    "v": 0,
    "ml": 30
   }
  ],
  "schritte": [
   {
    "t": "Weinglas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Prosecco eingießen, dann Aperol.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Einen Schuss Sodawasser dazugeben.",
    "z": [
     2
    ]
   },
   {
    "t": "Sanft umrühren, Orangenscheibe dazu.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/spritz.jpg",
  "credit": {
   "datei": "Aperol Spritz - July 2024 - Sarah Stierch.jpg",
   "autor": "Missvain",
   "lizenz": "CC0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Aperol_Spritz_-_July_2024_-_Sarah_Stierch.jpg"
  },
  "profil": {
   "bitter": 2,
   "suess": 2,
   "fruchtig": 1
  },
  "basis": [
   "schaumwein",
   "bitter"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "gin-fizz",
  "name": "Gin Fizz",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "frisch"
  ],
  "beschreibung": "Gin, Zitrone und Zucker, kräftig geshakt und mit Soda aufgefüllt: spritzig und leicht.",
  "garnitur": "Zitronenscheibe",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 80,
    "e": "ml",
    "n": "Sodawasser",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Gin, Zitronensaft und Zuckersirup in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "In ein Highball-Glas ohne Eis abseihen.",
    "z": []
   },
   {
    "t": "Mit Sodawasser auffüllen.",
    "z": [
     3
    ]
   },
   {
    "t": "Mit einer Zitronenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/gin-fizz.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "suess": 1,
   "herb": 1,
   "wuerzig": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "dark-n-stormy",
  "name": "Dark 'n' Stormy",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "würzig",
   "frisch"
  ],
  "beschreibung": "Dunkler Rum schwebt auf scharfem Ginger Beer: wie eine Gewitterwolke im Glas.",
  "garnitur": "Limettenspalte",
  "zutaten": [
   {
    "m": 100,
    "e": "ml",
    "n": "Ginger Beer",
    "v": 0
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Dunkler Rum",
    "v": 40
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Ginger Beer eingießen.",
    "z": [
     0
    ]
   },
   {
    "t": "Rum langsam über einen Löffelrücken obenauf gießen, damit er schwimmt.",
    "z": [
     1
    ]
   },
   {
    "t": "Mit einer Limettenspalte garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/dark-n-stormy.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "suess": 2,
   "herb": 1
  },
  "basis": [
   "rum"
  ],
  "stil": [
   "longdrink",
   "exotisch"
  ]
 },
 {
  "id": "suffering-bastard",
  "name": "Suffering Bastard",
  "kategorie": "longdrink",
  "glas": "Hohes Glas (Collins)",
  "technik": "Shaken",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "würzig",
   "frisch"
  ],
  "beschreibung": "Cognac und Gin mit Limette, Bitters und Ginger Beer: in Kairo als Mittel gegen den Kater erfunden.",
  "garnitur": "Minzzweige, optional Orangenscheibe",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Cognac oder Brandy",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Angostura Bitters",
    "v": 44.7,
    "ml": 0.4
   },
   {
    "m": null,
    "e": "",
    "n": "Ginger Beer zum Auffüllen",
    "v": 0,
    "ml": 90
   }
  ],
  "schritte": [
   {
    "t": "Cognac, Gin, Limettensaft und Bitters in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Mitsamt Eis in ein hohes Glas schütten, nicht abseihen.",
    "z": []
   },
   {
    "t": "Mit Ginger Beer auffüllen.",
    "z": [
     4
    ]
   },
   {
    "t": "Mit Minzzweigen garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/suffering-bastard.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "herb": 1,
   "sauer": 1,
   "suess": 1
  },
  "basis": [
   "brandy",
   "gin"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "fernandito",
  "name": "Fernandito",
  "kategorie": "longdrink",
  "glas": "Tumbler (Doppel-Rocks)",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 1,
  "geschmack": [
   "bitter",
   "würzig"
  ],
  "beschreibung": "Fernet mit Cola: in Argentinien der Nationaldrink, herb-kräuterig und überraschend erfrischend.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Fernet-Branca",
    "v": 39
   },
   {
    "m": null,
    "e": "",
    "n": "Cola zum Auffüllen",
    "v": 0,
    "ml": 150
   }
  ],
  "schritte": [
   {
    "t": "Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Fernet eingießen.",
    "z": [
     0
    ]
   },
   {
    "t": "Mit Cola auffüllen.",
    "z": [
     1
    ]
   },
   {
    "t": "Sanft umrühren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/fernandito.svg",
  "credit": null,
  "profil": {
   "bitter": 3,
   "wuerzig": 3,
   "suess": 2
  },
  "basis": [
   "bitter"
  ],
  "stil": [
   "longdrink",
   "exotisch"
  ]
 },
 {
  "id": "horses-neck",
  "name": "Horse's Neck",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "würzig",
   "frisch"
  ],
  "beschreibung": "Cognac mit Ginger Ale und einer langen Zitronenspirale, die wie ein Pferdehals aus dem Glas ragt.",
  "garnitur": "Lange Zitronenschalen-Spirale",
  "zutaten": [
   {
    "m": 40,
    "e": "ml",
    "n": "Cognac",
    "v": 40
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Ginger Ale",
    "v": 0
   },
   {
    "m": 1,
    "e": "Dash",
    "n": "Angostura Bitters (optional)",
    "v": 44.7,
    "ml": 0.2
   }
  ],
  "schritte": [
   {
    "t": "Zitronenschale in einer langen Spirale abschälen und ins Glas hängen.",
    "z": []
   },
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Cognac und Ginger Ale direkt ins Glas gießen.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Sanft umrühren und nach Wunsch einen Spritzer Angostura dazugeben.",
    "z": [
     2
    ]
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/horses-neck.svg",
  "credit": null,
  "profil": {
   "wuerzig": 2,
   "suess": 2,
   "herb": 1
  },
  "basis": [
   "brandy"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "sea-breeze",
  "name": "Sea Breeze",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "fruchtig",
   "frisch"
  ],
  "beschreibung": "Wodka mit Cranberry und Grapefruit: herb-fruchtig, leicht und so erfrischend wie eine Meeresbrise.",
  "garnitur": "Orangenzeste und Kirsche",
  "zutaten": [
   {
    "m": 40,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Cranberrysaft",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Grapefruitsaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Wodka, Cranberrysaft und Grapefruitsaft direkt ins Glas gießen.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Kurz umrühren.",
    "z": []
   },
   {
    "t": "Mit Orangenzeste und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/sea-breeze.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "sauer": 2,
   "herb": 1,
   "suess": 1
  },
  "basis": [
   "wodka"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "john-collins",
  "name": "John Collins",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "sauer",
   "frisch"
  ],
  "beschreibung": "Gin, Zitrone, Zucker und Soda auf Eis: der erfrischende Urvater der Collins-Familie. Mit Old Tom Gin wird daraus ein Tom Collins.",
  "garnitur": "Zitronenscheibe und Cocktailkirsche",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Sodawasser",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Gin, Zitronensaft und Zuckersirup ins Glas geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Sodawasser auffüllen.",
    "z": [
     3
    ]
   },
   {
    "t": "Sanft umrühren und mit Zitronenscheibe und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "Variante Tom Collins: Old Tom Gin statt London Dry Gin verwenden.",
  "bild": "bilder/john-collins.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "suess": 1,
   "herb": 1,
   "fruchtig": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "bloody-mary",
  "name": "Bloody Mary",
  "kategorie": "longdrink",
  "glas": "Tumbler oder Highball",
  "technik": "Rühren",
  "staerke": 2,
  "zeit": 3,
  "geschmack": [
   "salzig",
   "würzig"
  ],
  "beschreibung": "Wodka mit Tomatensaft, Zitrone und kräftiger Würze: der herzhafte Klassiker für den späten Vormittag.",
  "garnitur": "Selleriestange, optional Zitronenspalte",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 90,
    "e": "ml",
    "n": "Tomatensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Worcestersauce",
    "v": 0,
    "ml": 0.6
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Tabasco",
    "v": 0,
    "ml": 0.4
   },
   {
    "m": 1,
    "e": "Prise",
    "n": "Selleriesalz",
    "v": 0,
    "ml": 0
   },
   {
    "m": 1,
    "e": "Prise",
    "n": "Schwarzer Pfeffer",
    "v": 0,
    "ml": 0
   }
  ],
  "schritte": [
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Wodka, Tomatensaft und Zitronensaft dazugeben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Worcestersauce, Tabasco, Selleriesalz und Pfeffer abschmecken.",
    "z": [
     3,
     4,
     5,
     6
    ]
   },
   {
    "t": "Sanft rühren und in einen Tumbler gießen, auf Wunsch auf Eis im Highball.",
    "z": []
   },
   {
    "t": "Mit einer Selleriestange garnieren.",
    "z": []
   }
  ],
  "quelle": "IBA",
  "hinweis": "Alkoholfreie Variante: Virgin Mary.",
  "bild": "bilder/bloody-mary.svg",
  "credit": null,
  "profil": {
   "salzig": 3,
   "wuerzig": 3,
   "sauer": 1
  },
  "basis": [
   "wodka"
  ],
  "stil": [
   "longdrink",
   "klassiker"
  ]
 },
 {
  "id": "ramos-fizz",
  "name": "Ramos Fizz",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Shaken",
  "staerke": 2,
  "zeit": 6,
  "geschmack": [
   "cremig",
   "frisch"
  ],
  "beschreibung": "Gin, Zitrus, Sahne, Eiweiß und Orangenblütenwasser, lange geshakt: wolkig-leicht mit hoher Schaumkrone, aus New Orleans.",
  "garnitur": "Keine",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Sahne",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Eiweiß",
    "v": 0
   },
   {
    "m": 3,
    "e": "Dash",
    "n": "Orangenblütenwasser",
    "v": 0,
    "ml": 0.6
   },
   {
    "m": 2,
    "e": "Tropfen",
    "n": "Vanilleextrakt",
    "v": 0,
    "ml": 0.1
   },
   {
    "m": null,
    "e": "",
    "n": "Sodawasser zum Auffüllen",
    "v": 0,
    "ml": 40
   }
  ],
  "schritte": [
   {
    "t": "Alle Zutaten außer Soda mit Eis in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4,
     5,
     6,
     7
    ]
   },
   {
    "t": "Zwei Minuten kräftig shaken.",
    "z": []
   },
   {
    "t": "Doppelt abseihen und zurück in den Shaker geben.",
    "z": []
   },
   {
    "t": "Ohne Eis noch eine Minute kräftig shaken.",
    "z": []
   },
   {
    "t": "In ein Highball-Glas gießen.",
    "z": []
   },
   {
    "t": "Mit Soda auffüllen, bis der Schaum über den Rand steigt.",
    "z": [
     8
    ]
   }
  ],
  "quelle": "IBA",
  "hinweis": "",
  "bild": "bilder/ramos-fizz.svg",
  "credit": null,
  "profil": {
   "cremig": 3,
   "sauer": 2,
   "suess": 2,
   "fruchtig": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "longdrink",
   "klassiker"
  ]
 },
 {
  "id": "hugo",
  "name": "Hugo",
  "kategorie": "longdrink",
  "glas": "Weinglas",
  "technik": "Bauen",
  "staerke": 1,
  "zeit": 2,
  "geschmack": [
   "fruchtig",
   "frisch"
  ],
  "beschreibung": "Prosecco mit Holunderblütensirup, Minze, Limette und Soda: der leichte, blumige Sommer-Spritz aus Südtirol.",
  "garnitur": "Minzzweig und Limettenscheibe",
  "zutaten": [
   {
    "m": 20,
    "e": "ml",
    "n": "Holunderblütensirup",
    "v": 0
   },
   {
    "m": 4,
    "e": "Blätter",
    "n": "Frische Minze",
    "v": 0,
    "ml": 0
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Prosecco",
    "v": 11
   },
   {
    "m": null,
    "e": "",
    "n": "Sodawasser (ein Schuss)",
    "v": 0,
    "ml": 30
   },
   {
    "m": 1,
    "e": "Scheibe",
    "n": "Limette",
    "v": 0,
    "ml": 0
   }
  ],
  "schritte": [
   {
    "t": "Weinglas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Holunderblütensirup und Minzblätter hineingeben.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Mit Prosecco auffüllen.",
    "z": [
     2
    ]
   },
   {
    "t": "Einen Schuss Soda dazugeben und sanft umrühren.",
    "z": [
     3
    ]
   },
   {
    "t": "Mit Limettenscheibe und Minzzweig garnieren.",
    "z": [
     4
    ]
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Aperitif außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/hugo.svg",
  "credit": null,
  "profil": {
   "fruchtig": 2,
   "suess": 2,
   "wuerzig": 1,
   "sauer": 1
  },
  "basis": [
   "schaumwein"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "caipiroska",
  "name": "Caipiroska",
  "kategorie": "longdrink",
  "glas": "Tumbler (Doppel-Rocks)",
  "technik": "Bauen",
  "staerke": 3,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "frisch"
  ],
  "beschreibung": "Die Caipirinha mit Wodka statt Cachaça: Limette und Rohrzucker auf crushed Eis, klar und spritzig.",
  "garnitur": "Limettenachtel",
  "zutaten": [
   {
    "m": 0.5,
    "e": "Stk",
    "n": "Limette, in Achtel geschnitten",
    "v": 0,
    "ml": 15
   },
   {
    "m": 2,
    "e": "BL",
    "n": "Weißer Rohrzucker",
    "v": 0,
    "ml": 4
   },
   {
    "m": 50,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   }
  ],
  "schritte": [
   {
    "t": "Limettenachtel und Rohrzucker ins Glas geben.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Kräftig andrücken, bis der Saft austritt.",
    "z": []
   },
   {
    "t": "Glas mit crushed Eis füllen.",
    "z": []
   },
   {
    "t": "Wodka darübergießen und gut umrühren.",
    "z": [
     2
    ]
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannte Variante der Caipirinha, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/caipiroska.svg",
  "credit": null,
  "profil": {
   "sauer": 3,
   "suess": 2,
   "fruchtig": 1
  },
  "basis": [
   "wodka"
  ],
  "stil": [
   "longdrink",
   "exotisch"
  ]
 },
 {
  "id": "el-diablo",
  "name": "El Diablo",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "würzig",
   "fruchtig"
  ],
  "beschreibung": "Tequila, Cassis und Limette mit scharfem Ginger Beer: beerig, würzig und mit teuflisch roter Farbe.",
  "garnitur": "Limettenspalte",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Tequila Reposado",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Crème de Cassis",
    "v": 15
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 100,
    "e": "ml",
    "n": "Ginger Beer",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Tequila und Limettensaft hineingeben.",
    "z": [
     0,
     2
    ]
   },
   {
    "t": "Mit Ginger Beer auffüllen.",
    "z": [
     3
    ]
   },
   {
    "t": "Crème de Cassis langsam darüberträufeln, damit sie nach unten sinkt.",
    "z": [
     1
    ]
   },
   {
    "t": "Mit einer Limettenspalte garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/el-diablo.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "fruchtig": 2,
   "sauer": 1,
   "suess": 1
  },
  "basis": [
   "tequila"
  ],
  "stil": [
   "longdrink",
   "exotisch"
  ]
 },
 {
  "id": "gin-tonic",
  "name": "Gin Tonic",
  "kategorie": "longdrink",
  "glas": "Ballonglas oder Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "herb",
   "frisch"
  ],
  "beschreibung": "Gin und Tonic Water auf viel Eis mit einer Zitrusscheibe: herb, prickelnd und der meistbestellte Longdrink überhaupt.",
  "garnitur": "Limetten- oder Gurkenscheibe",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 150,
    "e": "ml",
    "n": "Tonic Water, gut gekühlt",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Glas randvoll mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Gin eingießen.",
    "z": [
     0
    ]
   },
   {
    "t": "Tonic Water langsam am Barlöffel entlang dazugießen, damit die Kohlensäure bleibt.",
    "z": [
     1
    ]
   },
   {
    "t": "Einmal kurz umrühren und mit einer Limetten- oder Gurkenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/gin-tonic.svg",
  "credit": null,
  "profil": {
   "herb": 3,
   "bitter": 2,
   "sauer": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "batanga",
  "name": "Batanga",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "salzig",
   "frisch"
  ],
  "beschreibung": "Tequila mit Limette und Cola im Glas mit Salzrand: der einfache, kultige Longdrink aus Tequila in Mexiko.",
  "garnitur": "Salzrand und Limettenspalte",
  "zutaten": [
   {
    "m": 1,
    "e": "Prise",
    "n": "Salz für den Rand",
    "v": 0,
    "ml": 0
   },
   {
    "m": 50,
    "e": "ml",
    "n": "Tequila Blanco",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Cola",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Glasrand mit Limette befeuchten und in Salz tauchen.",
    "z": [
     0
    ]
   },
   {
    "t": "Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Tequila und Limettensaft hineingeben.",
    "z": [
     1,
     2
    ]
   },
   {
    "t": "Mit Cola auffüllen, kurz umrühren und mit einer Limettenspalte garnieren.",
    "z": [
     3
    ]
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/batanga.svg",
  "credit": null,
  "profil": {
   "salzig": 2,
   "suess": 2,
   "sauer": 1,
   "herb": 1
  },
  "basis": [
   "tequila"
  ],
  "stil": [
   "longdrink",
   "exotisch"
  ]
 },
 {
  "id": "gin-rickey",
  "name": "Gin Rickey",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "sauer",
   "frisch"
  ],
  "beschreibung": "Gin, frische Limette und Soda, ganz ohne Zucker: trocken, spritzig und eine echte Erfrischung.",
  "garnitur": "Limettenhälfte im Glas",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Sodawasser",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Limettensaft hineinpressen und die ausgepresste Hälfte ins Glas geben.",
    "z": [
     1
    ]
   },
   {
    "t": "Gin dazugießen.",
    "z": [
     0
    ]
   },
   {
    "t": "Mit Sodawasser auffüllen und kurz umrühren.",
    "z": [
     2
    ]
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/gin-rickey.svg",
  "credit": null,
  "profil": {
   "sauer": 3,
   "herb": 2
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "blue-lagoon",
  "name": "Blue Lagoon",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Wodka mit Blue Curaçao und Zitronenlimonade: knallblau wie eine Lagune, süß-zitrisch und einfach gemacht.",
  "garnitur": "Zitronenscheibe und Cocktailkirsche",
  "zutaten": [
   {
    "m": 40,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Blue Curaçao",
    "v": 25
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Zitronenlimonade",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Wodka und Blue Curaçao eingießen.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Mit Zitronenlimonade auffüllen und kurz umrühren.",
    "z": [
     2
    ]
   },
   {
    "t": "Mit Zitronenscheibe und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/blue-lagoon.svg",
  "credit": null,
  "profil": {
   "fruchtig": 2,
   "suess": 3,
   "sauer": 1
  },
  "basis": [
   "wodka",
   "likoer"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "whisky-highball",
  "name": "Whisky Highball",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "frisch",
   "herb"
  ],
  "beschreibung": "Whisky und eiskaltes Sodawasser auf viel Eis: schlicht, spritzig und in Japan ein Kult-Drink.",
  "garnitur": "Zitronenzeste",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Whisky",
    "v": 40
   },
   {
    "m": 135,
    "e": "ml",
    "n": "Sodawasser, sehr kalt",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas randvoll mit Eis füllen und kurz rühren, damit es kalt wird.",
    "z": []
   },
   {
    "t": "Whisky eingießen und einige Male rühren.",
    "z": [
     0
    ]
   },
   {
    "t": "Soda langsam am Barlöffel entlang dazugießen.",
    "z": [
     1
    ]
   },
   {
    "t": "Einmal sanft von unten nach oben rühren und mit Zitronenzeste garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/whisky-highball.svg",
  "credit": null,
  "profil": {
   "herb": 2,
   "wuerzig": 1
  },
  "basis": [
   "whiskey"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "lynchburg-lemonade",
  "name": "Lynchburg Lemonade",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "sauer",
   "süß"
  ],
  "beschreibung": "Tennessee Whiskey, Orangenlikör und Zitrone, aufgefüllt mit Zitronenlimonade: spritzig, zitronig und ideal für warme Tage.",
  "garnitur": "Zitronenscheibe",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Tennessee Whiskey",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Triple Sec (Orangenlikör)",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Zitronenlimonade",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Whiskey, Triple Sec und Zitronensaft ins Glas geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Zitronenlimonade auffüllen und kurz umrühren.",
    "z": [
     3
    ]
   },
   {
    "t": "Mit einer Zitronenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/lynchburg-lemonade.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "suess": 2,
   "fruchtig": 1
  },
  "basis": [
   "whiskey",
   "likoer"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "screwdriver",
  "name": "Screwdriver",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 1,
  "geschmack": [
   "fruchtig",
   "frisch"
  ],
  "beschreibung": "Wodka und frischer Orangensaft auf Eis: der einfachste Longdrink überhaupt, fruchtig und unkompliziert.",
  "garnitur": "Orangenscheibe",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Frischer Orangensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Wodka eingießen.",
    "z": [
     0
    ]
   },
   {
    "t": "Mit Orangensaft auffüllen und umrühren.",
    "z": [
     1
    ]
   },
   {
    "t": "Mit einer Orangenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/screwdriver.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 1,
   "sauer": 1
  },
  "basis": [
   "wodka"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "cape-codder",
  "name": "Cape Codder",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 1,
  "geschmack": [
   "fruchtig",
   "herb"
  ],
  "beschreibung": "Wodka mit Cranberrysaft und einer Limettenspalte: herb-fruchtig, einfach und benannt nach der Halbinsel Cape Cod.",
  "garnitur": "Limettenspalte",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Cranberrysaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Wodka eingießen.",
    "z": [
     0
    ]
   },
   {
    "t": "Mit Cranberrysaft auffüllen und umrühren.",
    "z": [
     1
    ]
   },
   {
    "t": "Mit einer Limettenspalte garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/cape-codder.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "herb": 1,
   "sauer": 1
  },
  "basis": [
   "wodka"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "kentucky-mule",
  "name": "Kentucky Mule",
  "kategorie": "longdrink",
  "glas": "Kupferbecher",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "würzig",
   "frisch"
  ],
  "beschreibung": "Bourbon mit Limette und scharfem Ginger Beer im Kupferbecher: der Moscow Mule mit Whiskey, wärmer und runder.",
  "garnitur": "Limettenspalte und Minzzweig",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Bourbon",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Ginger Beer",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Kupferbecher mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Bourbon und Limettensaft hineingeben.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Mit Ginger Beer auffüllen und kurz umrühren.",
    "z": [
     2
    ]
   },
   {
    "t": "Mit Limettenspalte und Minzzweig garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannte Mule-Variante außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/kentucky-mule.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "sauer": 1,
   "suess": 1
  },
  "basis": [
   "whiskey"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "greyhound",
  "name": "Greyhound",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 1,
  "geschmack": [
   "herb",
   "fruchtig"
  ],
  "beschreibung": "Wodka mit frischem Grapefruitsaft auf Eis: herb, erfrischend und mit Salzrand als „Salty Dog“ bekannt.",
  "garnitur": "Grapefruitspalte",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Frischer Grapefruitsaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Wodka eingießen.",
    "z": [
     0
    ]
   },
   {
    "t": "Mit Grapefruitsaft auffüllen und umrühren.",
    "z": [
     1
    ]
   },
   {
    "t": "Mit einer Grapefruitspalte garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation. Variante Salty Dog: mit Salzrand servieren.",
  "bild": "bilder/greyhound.svg",
  "credit": null,
  "profil": {
   "herb": 2,
   "fruchtig": 2,
   "sauer": 2
  },
  "basis": [
   "wodka"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "harvey-wallbanger",
  "name": "Harvey Wallbanger",
  "kategorie": "longdrink",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 2,
  "zeit": 2,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Wodka mit Orangensaft und einem Schuss Galliano obenauf: der Screwdriver mit Vanille-Anis-Note, Kult der 1970er.",
  "garnitur": "Orangenscheibe und Kirsche",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 90,
    "e": "ml",
    "n": "Orangensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Galliano",
    "v": 42.3
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Wodka und Orangensaft eingießen und umrühren.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Galliano langsam über einen Löffelrücken obenauf gießen.",
    "z": [
     2
    ]
   },
   {
    "t": "Mit Orangenscheibe und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/harvey-wallbanger.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2,
   "wuerzig": 1
  },
  "basis": [
   "wodka",
   "likoer"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "tom-collins",
  "name": "Tom Collins",
  "kategorie": "longdrink",
  "glas": "Collins-Glas",
  "technik": "Bauen",
  "staerke": 1,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "spritzig"
  ],
  "beschreibung": "Gin mit frischer Zitrone und Zucker, aufgefüllt mit Soda: der Urahn aller Collins-Drinks, spritzig und erfrischend.",
  "garnitur": "Zitronenscheibe und Cocktailkirsche",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Sodawasser",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Collins-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Gin, Zitronensaft und Zuckersirup ins Glas geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Sodawasser auffüllen und kurz umrühren.",
    "z": [
     3
    ]
   },
   {
    "t": "Mit Zitronenscheibe und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/tom-collins.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "fruchtig": 1,
   "suess": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "bay-breeze",
  "name": "Bay Breeze",
  "kategorie": "longdrink",
  "glas": "Highball-Glas",
  "technik": "Bauen",
  "staerke": 1,
  "zeit": 2,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Wodka mit Cranberry- und Ananassaft: ein leichter, fruchtiger Longdrink aus der Familie des Sea Breeze.",
  "garnitur": "Limettenspalte",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 90,
    "e": "ml",
    "n": "Cranberrysaft",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Ananassaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Wodka, Cranberrysaft und Ananassaft ins Glas geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Umrühren und mit Limettenspalte garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/bay-breeze.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2,
   "sauer": 1
  },
  "basis": [
   "wodka"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "salty-dog",
  "name": "Salty Dog",
  "kategorie": "longdrink",
  "glas": "Highball-Glas",
  "technik": "Bauen",
  "staerke": 1,
  "zeit": 3,
  "geschmack": [
   "herb",
   "salzig"
  ],
  "beschreibung": "Gin mit frischem Grapefruitsaft im Glas mit Salzrand: herb, erfrischend und mit feiner salziger Note.",
  "garnitur": "Salzrand und Grapefruitspalte",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Gin",
    "v": 40
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Grapefruitsaft",
    "v": 0
   },
   {
    "m": 1,
    "e": "Prise",
    "n": "Grobes Salz für den Rand",
    "v": 0,
    "ml": 0
   }
  ],
  "schritte": [
   {
    "t": "Glasrand mit Grapefruit befeuchten und in Salz tupfen.",
    "z": [
     2
    ]
   },
   {
    "t": "Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Gin und Grapefruitsaft dazugeben und umrühren.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Mit Grapefruitspalte garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/salty-dog.svg",
  "credit": null,
  "profil": {
   "herb": 2,
   "salzig": 2,
   "fruchtig": 2,
   "sauer": 1
  },
  "basis": [
   "gin"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "sloe-gin-fizz",
  "name": "Sloe Gin Fizz",
  "kategorie": "longdrink",
  "glas": "Highball-Glas",
  "technik": "Shaken",
  "staerke": 1,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "spritzig"
  ],
  "beschreibung": "Schlehenlikör mit Zitrone und Zucker geshakt und mit Soda aufgefüllt: rubinrot, fruchtig-herb und prickelnd.",
  "garnitur": "Zitronenscheibe",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Sloe Gin",
    "v": 26
   },
   {
    "m": 25,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Sodawasser",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Sloe Gin, Zitronensaft und Zuckersirup in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis kräftig shaken.",
    "z": []
   },
   {
    "t": "In ein Highball-Glas auf Eis abseihen.",
    "z": []
   },
   {
    "t": "Mit Sodawasser auffüllen und mit Zitronenscheibe garnieren.",
    "z": [
     3
    ]
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/sloe-gin-fizz.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "sauer": 2,
   "suess": 1
  },
  "basis": [
   "likoer"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "woo-woo",
  "name": "Woo Woo",
  "kategorie": "longdrink",
  "glas": "Highball-Glas",
  "technik": "Bauen",
  "staerke": 1,
  "zeit": 2,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Wodka mit Pfirsichlikör und Cranberrysaft: fruchtig, leicht herb und unkompliziert, ein Partydrink aus den 1980ern.",
  "garnitur": "Limettenspalte",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Wodka",
    "v": 40
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Pfirsichlikör",
    "v": 20
   },
   {
    "m": 90,
    "e": "ml",
    "n": "Cranberrysaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Wodka, Pfirsichlikör und Cranberrysaft dazugeben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Umrühren und mit Limettenspalte garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/woo-woo.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2,
   "sauer": 1
  },
  "basis": [
   "wodka",
   "likoer"
  ],
  "stil": [
   "longdrink"
  ]
 },
 {
  "id": "mexican-mule",
  "name": "Mexican Mule",
  "kategorie": "longdrink",
  "glas": "Kupferbecher",
  "technik": "Bauen",
  "staerke": 1,
  "zeit": 2,
  "geschmack": [
   "würzig",
   "frisch"
  ],
  "beschreibung": "Der Moscow Mule mit Tequila statt Wodka: Ginger Beer und frische Limette im eiskalten Kupferbecher, scharf, frisch und mit Agavennote.",
  "garnitur": "Limettenspalte und Minzzweig",
  "zutaten": [
   {
    "m": 45,
    "e": "ml",
    "n": "Tequila Blanco",
    "v": 40
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Ginger Beer",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Kupferbecher mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Tequila und Limettensaft dazugeben.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Mit Ginger Beer auffüllen und kurz umrühren.",
    "z": [
     2
    ]
   },
   {
    "t": "Mit Limettenspalte und Minzzweig garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter Klassiker außerhalb der IBA-Liste, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/mexican-mule.svg",
  "credit": null,
  "profil": {
   "wuerzig": 2,
   "sauer": 2,
   "fruchtig": 1
  },
  "basis": [
   "tequila"
  ],
  "stil": [
   "longdrink",
   "exotisch"
  ]
 },
 {
  "id": "virgin-colada",
  "name": "Virgin Colada",
  "kategorie": "alkoholfrei",
  "glas": "Großes Glas",
  "technik": "Mixen",
  "staerke": 0,
  "zeit": 4,
  "geschmack": [
   "cremig",
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Die Piña Colada ohne Rum: Ananas und Kokos, eiskalt und cremig gemixt.",
  "garnitur": "Ananasscheibe und Cocktailkirsche",
  "zutaten": [
   {
    "m": 120,
    "e": "ml",
    "n": "Frischer Ananassaft",
    "v": 0
   },
   {
    "m": 40,
    "e": "ml",
    "n": "Kokoscreme",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Alle Zutaten mit einer Tasse Crushed Ice in den Mixer geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Cremig mixen, bis keine Eisstücke mehr da sind.",
    "z": []
   },
   {
    "t": "In ein großes Glas gießen.",
    "z": []
   },
   {
    "t": "Mit Ananas und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreie Variante nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/virgin-colada.jpg",
  "credit": {
   "datei": "Virgin Colada - Enzo's 2026-05-05.jpg",
   "autor": "Andy Li",
   "lizenz": "CC0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Virgin_Colada_-_Enzo%27s_2026-05-05.jpg"
  },
  "profil": {
   "suess": 3,
   "cremig": 3,
   "fruchtig": 3
  },
  "basis": [],
  "stil": [
   "alkoholfrei",
   "exotisch"
  ]
 },
 {
  "id": "virgin-mojito",
  "name": "Virgin Mojito",
  "kategorie": "alkoholfrei",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 0,
  "zeit": 3,
  "geschmack": [
   "frisch",
   "minzig",
   "sauer"
  ],
  "beschreibung": "Minze, Limette und Soda wie beim Mojito, nur ohne Rum. Der Klassiker unter den Alkoholfreien.",
  "garnitur": "Minzzweig, Limettenspalte",
  "zutaten": [
   {
    "m": 25,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 8,
    "e": "Zweige",
    "n": "Minze",
    "v": 0,
    "ml": 0
   },
   {
    "m": 2,
    "e": "TL",
    "n": "Rohrzucker",
    "v": 0,
    "ml": 5
   },
   {
    "m": null,
    "e": "",
    "n": "Sodawasser zum Auffüllen",
    "v": 0,
    "ml": 120
   }
  ],
  "schritte": [
   {
    "t": "Minze, Zucker und Limettensaft im Glas vorsichtig andrücken.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Glas mit Crushed Ice füllen.",
    "z": []
   },
   {
    "t": "Mit Sodawasser auffüllen.",
    "z": [
     3
    ]
   },
   {
    "t": "Einmal umrühren, mit Minze und Limette garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreie Variante nach gängigem Standardrezept, Mengen redaktionell festgelegt. Das Foto zeigt einen Mojito, der genauso aussieht.",
  "bild": "bilder/virgin-mojito.jpg",
  "credit": {
   "datei": "Mojito, Mazatlán, 30 de noviembre de 2022.jpg",
   "autor": "El Nuevo Doge",
   "lizenz": "CC0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Mojito,_Mazatl%C3%A1n,_30_de_noviembre_de_2022.jpg"
  },
  "profil": {
   "sauer": 2,
   "wuerzig": 2,
   "suess": 1
  },
  "basis": [],
  "stil": [
   "alkoholfrei",
   "exotisch"
  ]
 },
 {
  "id": "shirley-temple",
  "name": "Shirley Temple",
  "kategorie": "alkoholfrei",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 0,
  "zeit": 2,
  "geschmack": [
   "süß",
   "fruchtig",
   "spritzig"
  ],
  "beschreibung": "Der berühmteste Mocktail der Welt: Ginger Ale mit Grenadine und einer Kirsche.",
  "garnitur": "Cocktailkirsche, Limettenscheibe",
  "zutaten": [
   {
    "m": 150,
    "e": "ml",
    "n": "Ginger Ale",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Ginger Ale und Limettensaft eingießen.",
    "z": [
     0,
     2
    ]
   },
   {
    "t": "Grenadine langsam darüberlaufen lassen.",
    "z": [
     1
    ]
   },
   {
    "t": "Mit Kirsche und Limette garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreie Variante nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/shirley-temple.jpg",
  "credit": {
   "datei": "Canadia-style Shirley Temple.jpg",
   "autor": "Ryan Forsythe (fweez)",
   "lizenz": "CC BY-SA 2.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Canadia-style_Shirley_Temple.jpg"
  },
  "profil": {
   "suess": 3,
   "fruchtig": 1,
   "wuerzig": 1
  },
  "basis": [],
  "stil": [
   "alkoholfrei"
  ]
 },
 {
  "id": "virgin-margarita",
  "name": "Virgin Margarita",
  "kategorie": "alkoholfrei",
  "glas": "Tumbler oder Margaritaglas",
  "technik": "Shaken",
  "staerke": 0,
  "zeit": 3,
  "geschmack": [
   "sauer",
   "frisch",
   "salzig"
  ],
  "beschreibung": "Limette, Orange und ein Hauch Agave mit Salzrand. Schmeckt nach Margarita, ganz ohne Tequila.",
  "garnitur": "Salzrand, Limettenscheibe",
  "zutaten": [
   {
    "m": 30,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 40,
    "e": "ml",
    "n": "Frischer Orangensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Agavendicksaft",
    "v": 0
   },
   {
    "m": null,
    "e": "",
    "n": "Schuss Sodawasser",
    "v": 0,
    "ml": 30
   }
  ],
  "schritte": [
   {
    "t": "Glasrand mit Limette befeuchten und in Salz drehen.",
    "z": []
   },
   {
    "t": "Limettensaft, Orangensaft und Agavendicksaft in den Shaker geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Auf Eis ins Glas abseihen und mit einem Schuss Soda toppen.",
    "z": [
     3
    ]
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreie Variante nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/virgin-margarita.jpg",
  "credit": {
   "datei": "Mocktail Margarita - Food for Friends 2026-03-09.jpg",
   "autor": "Andy Li",
   "lizenz": "CC0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Mocktail_Margarita_-_Food_for_Friends_2026-03-09.jpg"
  },
  "profil": {
   "sauer": 3,
   "salzig": 2,
   "fruchtig": 1,
   "suess": 1
  },
  "basis": [],
  "stil": [
   "alkoholfrei",
   "exotisch"
  ]
 },
 {
  "id": "apfel-holunder-fizz",
  "name": "Apfel-Holunder-Fizz",
  "kategorie": "alkoholfrei",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 0,
  "zeit": 2,
  "geschmack": [
   "fruchtig",
   "frisch",
   "spritzig"
  ],
  "beschreibung": "Apfelsaft und Holunderblüte, aufgefüllt mit Soda. Leicht, blumig und erfrischend.",
  "garnitur": "Apfelscheibe oder getrocknete Zitrone",
  "zutaten": [
   {
    "m": 80,
    "e": "ml",
    "n": "Naturtrüber Apfelsaft",
    "v": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Holunderblütensirup",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": null,
    "e": "",
    "n": "Sodawasser zum Auffüllen",
    "v": 0,
    "ml": 80
   }
  ],
  "schritte": [
   {
    "t": "Highball mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Apfelsaft, Holunderblütensirup und Zitronensaft eingießen.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Sodawasser auffüllen.",
    "z": [
     3
    ]
   },
   {
    "t": "Sanft umrühren und garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreie Variante nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/apfel-holunder-fizz.jpg",
  "credit": {
   "datei": "Apple & Elderflower Fizz - Petit Pois Restaurant 2024-07-11.jpg",
   "autor": "Andy Li",
   "lizenz": "CC0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Apple_%26_Elderflower_Fizz_-_Petit_Pois_Restaurant_2024-07-11.jpg"
  },
  "profil": {
   "fruchtig": 2,
   "suess": 2,
   "sauer": 1,
   "wuerzig": 1
  },
  "basis": [],
  "stil": [
   "alkoholfrei"
  ]
 },
 {
  "id": "maracuja-spritz",
  "name": "Maracuja Spritz",
  "kategorie": "alkoholfrei",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 0,
  "zeit": 2,
  "geschmack": [
   "fruchtig",
   "exotisch",
   "spritzig"
  ],
  "beschreibung": "Exotisch und prickelnd: Maracuja und Limette mit einem Schuss Grenadine, aufgefüllt mit Soda.",
  "garnitur": "Getrocknete Orangenscheibe",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Maracujasaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   },
   {
    "m": null,
    "e": "",
    "n": "Sodawasser zum Auffüllen",
    "v": 0,
    "ml": 100
   }
  ],
  "schritte": [
   {
    "t": "Highball mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Maracujasaft und Limettensaft eingießen.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Grenadine dazugeben.",
    "z": [
     2
    ]
   },
   {
    "t": "Mit Sodawasser auffüllen, sanft umrühren und garnieren.",
    "z": [
     3
    ]
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Hausrezept, inspiriert von alkoholfreien Passionsfrucht-Spritz-Drinks.",
  "bild": "bilder/maracuja-spritz.jpg",
  "credit": {
   "datei": "Passionola Spritz - Mocktail at High Hat Cafe, New Orleans.jpg",
   "autor": "Paul Lowry",
   "lizenz": "CC BY 4.0",
   "quelle": "https://commons.wikimedia.org/wiki/File:Passionola_Spritz_-_Mocktail_at_High_Hat_Cafe,_New_Orleans.jpg"
  },
  "profil": {
   "fruchtig": 3,
   "sauer": 2,
   "suess": 2
  },
  "basis": [],
  "stil": [
   "alkoholfrei",
   "exotisch"
  ]
 },
 {
  "id": "virgin-mary",
  "name": "Virgin Mary",
  "kategorie": "alkoholfrei",
  "glas": "Tumbler (Rocks)",
  "technik": "Rühren",
  "staerke": 0,
  "zeit": 3,
  "geschmack": [
   "salzig",
   "würzig"
  ],
  "beschreibung": "Die Bloody Mary ohne Wodka: Tomatensaft, Zitrone und ordentlich Würze, herzhaft statt süß.",
  "garnitur": "Selleriestange und Zitronenspalte",
  "zutaten": [
   {
    "m": 120,
    "e": "ml",
    "n": "Tomatensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Worcestersauce",
    "v": 0,
    "ml": 0.6
   },
   {
    "m": 2,
    "e": "Dash",
    "n": "Tabasco",
    "v": 0,
    "ml": 0.4
   },
   {
    "m": 1,
    "e": "Prise",
    "n": "Selleriesalz",
    "v": 0,
    "ml": 0
   },
   {
    "m": 1,
    "e": "Prise",
    "n": "Schwarzer Pfeffer",
    "v": 0,
    "ml": 0
   }
  ],
  "schritte": [
   {
    "t": "Rührglas mit Eis füllen.",
    "z": []
   },
   {
    "t": "Tomatensaft und Zitronensaft dazugeben.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Mit Worcestersauce, Tabasco, Selleriesalz und Pfeffer würzen.",
    "z": [
     2,
     3,
     4,
     5
    ]
   },
   {
    "t": "Sanft rühren und in einen Tumbler auf Eis gießen.",
    "z": []
   },
   {
    "t": "Mit Selleriestange und Zitronenspalte garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreie Variante der IBA-Bloody-Mary, Mengen redaktionell festgelegt.",
  "bild": "bilder/virgin-mary.svg",
  "credit": null,
  "profil": {
   "salzig": 3,
   "wuerzig": 3,
   "sauer": 1
  },
  "basis": [],
  "stil": [
   "alkoholfrei"
  ]
 },
 {
  "id": "ipanema",
  "name": "Ipanema",
  "kategorie": "alkoholfrei",
  "glas": "Tumbler (Doppel-Rocks)",
  "technik": "Bauen",
  "staerke": 0,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "frisch"
  ],
  "beschreibung": "Die alkoholfreie Schwester der Caipirinha: Limette, brauner Zucker, Maracuja und Ginger Ale auf crushed Eis.",
  "garnitur": "Limettenscheibe",
  "zutaten": [
   {
    "m": 0.5,
    "e": "Stk",
    "n": "Limette, in Achtel geschnitten",
    "v": 0,
    "ml": 15
   },
   {
    "m": 2,
    "e": "BL",
    "n": "Brauner Rohrzucker",
    "v": 0,
    "ml": 4
   },
   {
    "m": 40,
    "e": "ml",
    "n": "Maracujasaft",
    "v": 0
   },
   {
    "m": 100,
    "e": "ml",
    "n": "Ginger Ale",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Limettenachtel und Rohrzucker ins Glas geben.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Kräftig andrücken, bis der Saft austritt und sich der Zucker löst.",
    "z": []
   },
   {
    "t": "Glas mit crushed Eis füllen.",
    "z": []
   },
   {
    "t": "Maracujasaft eingießen.",
    "z": [
     2
    ]
   },
   {
    "t": "Mit Ginger Ale auffüllen und kurz umrühren.",
    "z": [
     3
    ]
   },
   {
    "t": "Mit einer Limettenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreie Variante nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/ipanema.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "sauer": 2,
   "suess": 2
  },
  "basis": [],
  "stil": [
   "alkoholfrei",
   "exotisch"
  ]
 },
 {
  "id": "cinderella",
  "name": "Cinderella",
  "kategorie": "alkoholfrei",
  "glas": "Hohes Glas",
  "technik": "Shaken",
  "staerke": 0,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "frisch"
  ],
  "beschreibung": "Orange, Ananas und Zitrone mit einem Hauch Grenadine und Soda: der klassische Fruchtcocktail ohne Alkohol.",
  "garnitur": "Orangenscheibe und Cocktailkirsche",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Orangensaft",
    "v": 0
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Ananassaft",
    "v": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   },
   {
    "m": null,
    "e": "",
    "n": "Sodawasser zum Auffüllen",
    "v": 0,
    "ml": 40
   }
  ],
  "schritte": [
   {
    "t": "Hohes Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Orangen-, Ananas- und Zitronensaft mit Grenadine in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas auf das Eis abseihen.",
    "z": []
   },
   {
    "t": "Mit Sodawasser auffüllen.",
    "z": [
     4
    ]
   },
   {
    "t": "Mit Orangenscheibe und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreier Klassiker nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/cinderella.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2,
   "sauer": 1
  },
  "basis": [],
  "stil": [
   "alkoholfrei"
  ]
 },
 {
  "id": "virgin-sunrise",
  "name": "Virgin Sunrise",
  "kategorie": "alkoholfrei",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 0,
  "zeit": 2,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Der Tequila Sunrise ohne Tequila: Orangensaft mit Grenadine, die wie ein Sonnenaufgang im Glas absinkt.",
  "garnitur": "Orangenscheibe und Cocktailkirsche",
  "zutaten": [
   {
    "m": 150,
    "e": "ml",
    "n": "Orangensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Orangensaft und Limettensaft eingießen und kurz umrühren.",
    "z": [
     0,
     1
    ]
   },
   {
    "t": "Grenadine langsam am Glasrand hineinlaufen lassen, damit sie nach unten sinkt.",
    "z": [
     2
    ]
   },
   {
    "t": "Nicht umrühren. Mit Orangenscheibe und Kirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreie Variante nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/virgin-sunrise.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2,
   "sauer": 1
  },
  "basis": [],
  "stil": [
   "alkoholfrei",
   "exotisch"
  ]
 },
 {
  "id": "virgin-sex-on-the-beach",
  "name": "Virgin Sex on the Beach",
  "kategorie": "alkoholfrei",
  "glas": "Highball",
  "technik": "Shaken",
  "staerke": 0,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Orange, Cranberry und Pfirsich ohne Alkohol: die fruchtige Strandvariante für alle, die fahren oder einfach keinen Alkohol wollen.",
  "garnitur": "Orangenscheibe",
  "zutaten": [
   {
    "m": 80,
    "e": "ml",
    "n": "Orangensaft",
    "v": 0
   },
   {
    "m": 80,
    "e": "ml",
    "n": "Cranberrysaft",
    "v": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Pfirsichsirup",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Orangensaft, Cranberrysaft, Pfirsichsirup und Grenadine in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kurz shaken.",
    "z": []
   },
   {
    "t": "Ins Glas auf das Eis abseihen.",
    "z": []
   },
   {
    "t": "Mit einer Orangenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreie Variante nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/virgin-sex-on-the-beach.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 3,
   "sauer": 1
  },
  "basis": [],
  "stil": [
   "alkoholfrei",
   "exotisch"
  ]
 },
 {
  "id": "virgin-mule",
  "name": "Virgin Mule",
  "kategorie": "alkoholfrei",
  "glas": "Kupferbecher",
  "technik": "Bauen",
  "staerke": 0,
  "zeit": 2,
  "geschmack": [
   "würzig",
   "frisch"
  ],
  "beschreibung": "Der Moscow Mule ohne Wodka: scharfes Ginger Beer, Limette und Minze im eiskalten Kupferbecher.",
  "garnitur": "Limettenscheibe und Minzzweig",
  "zutaten": [
   {
    "m": 20,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 150,
    "e": "ml",
    "n": "Ginger Beer",
    "v": 0
   },
   {
    "m": 4,
    "e": "Blätter",
    "n": "Frische Minze",
    "v": 0,
    "ml": 0
   }
  ],
  "schritte": [
   {
    "t": "Becher mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Limettensaft hineingeben.",
    "z": [
     0
    ]
   },
   {
    "t": "Mit Ginger Beer auffüllen.",
    "z": [
     1
    ]
   },
   {
    "t": "Minzblätter kurz zwischen den Händen klatschen und dazugeben.",
    "z": [
     2
    ]
   },
   {
    "t": "Kurz umrühren und mit Limettenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreie Variante nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/virgin-mule.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "sauer": 2,
   "suess": 1
  },
  "basis": [],
  "stil": [
   "alkoholfrei"
  ]
 },
 {
  "id": "roy-rogers",
  "name": "Roy Rogers",
  "kategorie": "alkoholfrei",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 0,
  "zeit": 1,
  "geschmack": [
   "süß",
   "fruchtig"
  ],
  "beschreibung": "Cola mit Grenadine und Kirsche: der alkoholfreie Klassiker, das Gegenstück zum Shirley Temple.",
  "garnitur": "Cocktailkirsche",
  "zutaten": [
   {
    "m": 200,
    "e": "ml",
    "n": "Cola",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Mit Cola auffüllen.",
    "z": [
     0
    ]
   },
   {
    "t": "Grenadine dazugeben und kurz umrühren.",
    "z": [
     1
    ]
   },
   {
    "t": "Mit einer Cocktailkirsche garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreier Klassiker nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/roy-rogers.svg",
  "credit": null,
  "profil": {
   "suess": 3,
   "fruchtig": 2
  },
  "basis": [],
  "stil": [
   "alkoholfrei"
  ]
 },
 {
  "id": "virgin-paloma",
  "name": "Virgin Paloma",
  "kategorie": "alkoholfrei",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 0,
  "zeit": 2,
  "geschmack": [
   "sauer",
   "salzig"
  ],
  "beschreibung": "Grapefruit-Limonade, Limette und eine Prise Salz am Rand: die mexikanische Paloma ohne Tequila, herb und erfrischend.",
  "garnitur": "Salzrand und Grapefruitspalte",
  "zutaten": [
   {
    "m": 1,
    "e": "Prise",
    "n": "Salz für den Rand",
    "v": 0,
    "ml": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 150,
    "e": "ml",
    "n": "Grapefruit-Limonade",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Glasrand mit Limette befeuchten und in Salz tauchen.",
    "z": [
     0
    ]
   },
   {
    "t": "Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Limettensaft hineingeben.",
    "z": [
     1
    ]
   },
   {
    "t": "Mit Grapefruit-Limonade auffüllen und kurz umrühren.",
    "z": [
     2
    ]
   },
   {
    "t": "Mit einer Grapefruitspalte garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreie Variante nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/virgin-paloma.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "salzig": 2,
   "fruchtig": 2,
   "herb": 1
  },
  "basis": [],
  "stil": [
   "alkoholfrei",
   "exotisch"
  ]
 },
 {
  "id": "coconut-kiss",
  "name": "Coconut Kiss",
  "kategorie": "alkoholfrei",
  "glas": "Hurricane-Glas",
  "technik": "Shaken",
  "staerke": 0,
  "zeit": 3,
  "geschmack": [
   "cremig",
   "fruchtig"
  ],
  "beschreibung": "Kokossirup, Sahne, Ananas- und Orangensaft mit Grenadine: cremig, süß und ein Klassiker auf jeder alkoholfreien Karte.",
  "garnitur": "Ananasstück und Cocktailkirsche",
  "zutaten": [
   {
    "m": 20,
    "e": "ml",
    "n": "Kokossirup",
    "v": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Sahne",
    "v": 0
   },
   {
    "m": 80,
    "e": "ml",
    "n": "Ananassaft",
    "v": 0
   },
   {
    "m": 40,
    "e": "ml",
    "n": "Orangensaft",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Grenadine",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Kokossirup, Sahne, Ananassaft und Orangensaft in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis füllen und kräftig shaken.",
    "z": []
   },
   {
    "t": "Ins Glas auf das Eis abseihen.",
    "z": []
   },
   {
    "t": "Grenadine langsam hineinlaufen lassen und mit Ananas und Kirsche garnieren.",
    "z": [
     4
    ]
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreier Klassiker nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/coconut-kiss.svg",
  "credit": null,
  "profil": {
   "cremig": 3,
   "fruchtig": 3,
   "suess": 3
  },
  "basis": [],
  "stil": [
   "alkoholfrei",
   "exotisch"
  ]
 },
 {
  "id": "kinderpunsch",
  "name": "Kinderpunsch",
  "kategorie": "alkoholfrei",
  "glas": "Glühweinbecher",
  "technik": "Bauen",
  "staerke": 0,
  "zeit": 10,
  "geschmack": [
   "fruchtig",
   "würzig"
  ],
  "beschreibung": "Früchtetee mit Orangen- und Apfelsaft, Zimt, Nelken und Sternanis heiß serviert: der alkoholfreie Weihnachtsmarkt-Klassiker.",
  "garnitur": "Orangenscheibe und Zimtstange",
  "zutaten": [
   {
    "m": 100,
    "e": "ml",
    "n": "Früchtetee (Hagebutte/Hibiskus), heiß",
    "v": 0
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Orangensaft",
    "v": 0
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Apfelsaft",
    "v": 0
   },
   {
    "m": 1,
    "e": "Stk",
    "n": "Zimtstange",
    "v": 0,
    "ml": 0
   },
   {
    "m": 2,
    "e": "Stk",
    "n": "Gewürznelken",
    "v": 0,
    "ml": 0
   },
   {
    "m": 1,
    "e": "Stk",
    "n": "Sternanis",
    "v": 0,
    "ml": 0
   },
   {
    "m": 1,
    "e": "TL",
    "n": "Honig",
    "v": 0,
    "ml": 0
   }
  ],
  "schritte": [
   {
    "t": "Früchtetee, Orangen- und Apfelsaft in einen Topf geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Zimt, Nelken, Sternanis und Honig dazugeben.",
    "z": [
     3,
     4,
     5,
     6
    ]
   },
   {
    "t": "Langsam erhitzen und etwa 10 Minuten ziehen lassen, nicht kochen.",
    "z": []
   },
   {
    "t": "In vorgewärmte Becher gießen und mit Orangenscheibe und Zimtstange servieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreies Traditionsrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/kinderpunsch.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "wuerzig": 2,
   "suess": 2,
   "sauer": 1
  },
  "basis": [],
  "stil": [
   "alkoholfrei"
  ]
 },
 {
  "id": "virgin-strawberry-daiquiri",
  "name": "Virgin Strawberry Daiquiri",
  "kategorie": "alkoholfrei",
  "glas": "Cocktailschale oder Margaritaglas",
  "technik": "Mixen",
  "staerke": 0,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "süß"
  ],
  "beschreibung": "Frische Erdbeeren, Limette und Zucker mit Eis püriert: fruchtig-kalt wie ein Sommertag, ganz ohne Alkohol.",
  "garnitur": "Erdbeere am Glasrand",
  "zutaten": [
   {
    "m": 6,
    "e": "Stk",
    "n": "Erdbeeren",
    "v": 0,
    "ml": 90
   },
   {
    "m": 25,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 20,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 1,
    "e": "Handvoll",
    "n": "Eiswürfel",
    "v": 0,
    "ml": 0
   }
  ],
  "schritte": [
   {
    "t": "Erdbeeren waschen und den Strunk entfernen.",
    "z": [
     0
    ]
   },
   {
    "t": "Erdbeeren, Limettensaft, Zuckersirup und Eis in den Mixer geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Fein pürieren, bis alles cremig ist.",
    "z": []
   },
   {
    "t": "Ins Glas füllen und mit einer Erdbeere garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreie Variante nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/virgin-strawberry-daiquiri.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2,
   "sauer": 2
  },
  "basis": [],
  "stil": [
   "alkoholfrei"
  ]
 },
 {
  "id": "virgin-bellini",
  "name": "Virgin Bellini",
  "kategorie": "alkoholfrei",
  "glas": "Sektflöte",
  "technik": "Rühren",
  "staerke": 0,
  "zeit": 2,
  "geschmack": [
   "fruchtig",
   "frisch"
  ],
  "beschreibung": "Weißes Pfirsichpüree mit alkoholfreiem Traubensekt: der venezianische Klassiker, prickelnd und ohne Alkohol.",
  "garnitur": "Pfirsichspalte (optional)",
  "zutaten": [
   {
    "m": 50,
    "e": "ml",
    "n": "Weißes Pfirsichpüree",
    "v": 0
   },
   {
    "m": 100,
    "e": "ml",
    "n": "Alkoholfreier Sekt oder weißer Traubensaft mit Soda",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Sektflöte kühlen.",
    "z": []
   },
   {
    "t": "Pfirsichpüree in ein Rührglas mit Eis geben.",
    "z": [
     0
    ]
   },
   {
    "t": "Alkoholfreien Sekt dazugießen und sanft umrühren.",
    "z": [
     1
    ]
   },
   {
    "t": "In die gekühlte Flöte gießen.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreie Variante nach gängigem Standardrezept, Mengen redaktionell festgelegt. Alkoholfreier Sekt kann Spuren von Alkohol enthalten.",
  "bild": "bilder/virgin-bellini.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2,
   "sauer": 1
  },
  "basis": [],
  "stil": [
   "alkoholfrei"
  ]
 },
 {
  "id": "arnold-palmer",
  "name": "Arnold Palmer",
  "kategorie": "alkoholfrei",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 0,
  "zeit": 2,
  "geschmack": [
   "frisch",
   "sauer"
  ],
  "beschreibung": "Halb Eistee, halb Zitronenlimonade auf Eis: der erfrischende amerikanische Klassiker ohne Alkohol.",
  "garnitur": "Zitronenscheibe",
  "zutaten": [
   {
    "m": 100,
    "e": "ml",
    "n": "Schwarzer Eistee, ungesüßt",
    "v": 0
   },
   {
    "m": 100,
    "e": "ml",
    "n": "Zitronenlimonade",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Eistee eingießen.",
    "z": [
     0
    ]
   },
   {
    "t": "Mit Zitronenlimonade auffüllen und kurz umrühren.",
    "z": [
     1
    ]
   },
   {
    "t": "Mit einer Zitronenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreier Klassiker nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/arnold-palmer.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "suess": 2,
   "herb": 1
  },
  "basis": [],
  "stil": [
   "alkoholfrei"
  ]
 },
 {
  "id": "pink-lemonade",
  "name": "Pink Lemonade",
  "kategorie": "alkoholfrei",
  "glas": "Highball",
  "technik": "Bauen",
  "staerke": 0,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "sauer"
  ],
  "beschreibung": "Frische Zitronen, ein Schuss Cranberry- oder Himbeersaft und Soda: rosa, spritzig und der Sommerklassiker ohne Alkohol.",
  "garnitur": "Zitronenscheibe und Himbeeren",
  "zutaten": [
   {
    "m": 40,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 25,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Cranberry- oder Himbeersaft",
    "v": 0
   },
   {
    "m": 100,
    "e": "ml",
    "n": "Sodawasser",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Highball-Glas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Zitronensaft, Zuckersirup und Cranberrysaft ins Glas geben und verrühren.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Sodawasser auffüllen.",
    "z": [
     3
    ]
   },
   {
    "t": "Kurz umrühren und mit Zitronenscheibe und Himbeeren garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreier Klassiker nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/pink-lemonade.svg",
  "credit": null,
  "profil": {
   "sauer": 2,
   "fruchtig": 3,
   "suess": 2
  },
  "basis": [],
  "stil": [
   "alkoholfrei"
  ]
 },
 {
  "id": "virgin-hugo",
  "name": "Virgin Hugo",
  "kategorie": "alkoholfrei",
  "glas": "Weinglas",
  "technik": "Bauen",
  "staerke": 0,
  "zeit": 2,
  "geschmack": [
   "fruchtig",
   "frisch"
  ],
  "beschreibung": "Holunderblütensirup, Minze und Limette mit Soda: der beliebte Sommer-Spritz ganz ohne Alkohol.",
  "garnitur": "Minzzweig und Limettenscheibe",
  "zutaten": [
   {
    "m": 25,
    "e": "ml",
    "n": "Holunderblütensirup",
    "v": 0
   },
   {
    "m": 4,
    "e": "Blätter",
    "n": "Frische Minze",
    "v": 0,
    "ml": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Limettensaft",
    "v": 0
   },
   {
    "m": 150,
    "e": "ml",
    "n": "Sodawasser",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Weinglas mit Eiswürfeln füllen.",
    "z": []
   },
   {
    "t": "Holunderblütensirup, Minze und Limettensaft ins Glas geben.",
    "z": [
     0,
     1,
     2
    ]
   },
   {
    "t": "Mit Sodawasser auffüllen und sanft umrühren.",
    "z": [
     3
    ]
   },
   {
    "t": "Mit Minzzweig und Limettenscheibe garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreie Variante nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/virgin-hugo.svg",
  "credit": null,
  "profil": {
   "fruchtig": 2,
   "suess": 2,
   "sauer": 1,
   "wuerzig": 1
  },
  "basis": [],
  "stil": [
   "alkoholfrei"
  ]
 },
 {
  "id": "alkoholfreier-gluehwein",
  "name": "Alkoholfreier Glühwein",
  "kategorie": "alkoholfrei",
  "glas": "Glühweinbecher",
  "technik": "Bauen",
  "staerke": 0,
  "zeit": 10,
  "geschmack": [
   "würzig",
   "fruchtig"
  ],
  "beschreibung": "Roter Traubensaft mit Orange, Zimt, Nelken und Sternanis heiß serviert: das Weihnachtsmarkt-Aroma ganz ohne Alkohol.",
  "garnitur": "Orangenscheibe und Zimtstange",
  "zutaten": [
   {
    "m": 200,
    "e": "ml",
    "n": "Roter Traubensaft",
    "v": 0
   },
   {
    "m": 1,
    "e": "Scheibe",
    "n": "Bio-Orange",
    "v": 0,
    "ml": 0
   },
   {
    "m": 1,
    "e": "Stk",
    "n": "Zimtstange",
    "v": 0,
    "ml": 0
   },
   {
    "m": 3,
    "e": "Stk",
    "n": "Gewürznelken",
    "v": 0,
    "ml": 0
   },
   {
    "m": 1,
    "e": "Stk",
    "n": "Sternanis",
    "v": 0,
    "ml": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Traubensaft und Zitronensaft in einen Topf geben.",
    "z": [
     0,
     5
    ]
   },
   {
    "t": "Orangenscheibe, Zimt, Nelken und Sternanis dazugeben.",
    "z": [
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Langsam erhitzen und etwa 10 Minuten ziehen lassen, nicht kochen.",
    "z": []
   },
   {
    "t": "In vorgewärmte Becher gießen und mit Orangenscheibe und Zimtstange servieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreie Variante nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/alkoholfreier-gluehwein.svg",
  "credit": null,
  "profil": {
   "wuerzig": 3,
   "fruchtig": 2,
   "suess": 2
  },
  "basis": [],
  "stil": [
   "alkoholfrei"
  ]
 },
 {
  "id": "bratapfelpunsch",
  "name": "Bratapfelpunsch",
  "kategorie": "alkoholfrei",
  "glas": "Glühweinbecher",
  "technik": "Bauen",
  "staerke": 0,
  "zeit": 10,
  "geschmack": [
   "fruchtig",
   "würzig"
  ],
  "beschreibung": "Naturtrüber Apfelsaft mit Vanille, Zimt und einem Hauch Mandel heiß serviert: schmeckt wie ein Bratapfel aus dem Ofen, ganz ohne Alkohol.",
  "garnitur": "Apfelscheibe und Zimtstange",
  "zutaten": [
   {
    "m": 200,
    "e": "ml",
    "n": "Naturtrüber Apfelsaft",
    "v": 0
   },
   {
    "m": 1,
    "e": "Stk",
    "n": "Zimtstange",
    "v": 0,
    "ml": 0
   },
   {
    "m": 0.5,
    "e": "Stk",
    "n": "Vanilleschote",
    "v": 0,
    "ml": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Mandelsirup",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Apfelsaft, Mandelsirup und Zitronensaft in einen Topf geben.",
    "z": [
     0,
     3,
     4
    ]
   },
   {
    "t": "Zimtstange und aufgeschnittene Vanilleschote dazugeben.",
    "z": [
     1,
     2
    ]
   },
   {
    "t": "Langsam erhitzen und etwa 10 Minuten ziehen lassen, nicht kochen.",
    "z": []
   },
   {
    "t": "In vorgewärmte Becher gießen und mit Apfelscheibe und Zimtstange servieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreies Winterrezept nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/bratapfelpunsch.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "wuerzig": 2,
   "suess": 2
  },
  "basis": [],
  "stil": [
   "alkoholfrei"
  ]
 },
 {
  "id": "alkoholfreier-eggnog",
  "name": "Alkoholfreier Eggnog",
  "kategorie": "alkoholfrei",
  "glas": "Tumbler",
  "technik": "Shaken",
  "staerke": 0,
  "zeit": 4,
  "geschmack": [
   "cremig",
   "würzig"
  ],
  "beschreibung": "Der Weihnachtsklassiker ohne Alkohol: Milch, Sahne und Ei mit Vanille, Zimt und Muskat, samtig geshakt.",
  "garnitur": "Frisch geriebene Muskatnuss und Zimtstange",
  "zutaten": [
   {
    "m": 1,
    "e": "Stk",
    "n": "Eigelb",
    "v": 0,
    "ml": 20
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 90,
    "e": "ml",
    "n": "Milch",
    "v": 0
   },
   {
    "m": 30,
    "e": "ml",
    "n": "Sahne",
    "v": 0
   },
   {
    "m": 1,
    "e": "Prise",
    "n": "Vanille, Zimt und Muskat",
    "v": 0,
    "ml": 0
   }
  ],
  "schritte": [
   {
    "t": "Eigelb, Zuckersirup, Milch, Sahne und Gewürze in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3,
     4
    ]
   },
   {
    "t": "Erst ohne Eis kräftig shaken, dann mit Eis noch einmal.",
    "z": []
   },
   {
    "t": "In den Tumbler abseihen.",
    "z": []
   },
   {
    "t": "Mit Muskatnuss und Zimtstange garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreie Variante nach gängigem Standardrezept, Mengen redaktionell festgelegt. Enthält rohes Ei.",
  "bild": "bilder/alkoholfreier-eggnog.svg",
  "credit": null,
  "profil": {
   "cremig": 3,
   "wuerzig": 2,
   "suess": 2
  },
  "basis": [],
  "stil": [
   "alkoholfrei"
  ]
 },
 {
  "id": "florida",
  "name": "Florida",
  "kategorie": "alkoholfrei",
  "glas": "Highball-Glas",
  "technik": "Shaken",
  "staerke": 0,
  "zeit": 3,
  "geschmack": [
   "fruchtig",
   "spritzig"
  ],
  "beschreibung": "Grapefruit, Orange und Zitrone mit etwas Zucker geshakt und mit Soda aufgefüllt: ein spritziger alkoholfreier Barklassiker.",
  "garnitur": "Orangenscheibe",
  "zutaten": [
   {
    "m": 60,
    "e": "ml",
    "n": "Grapefruitsaft",
    "v": 0
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Orangensaft",
    "v": 0
   },
   {
    "m": 15,
    "e": "ml",
    "n": "Frischer Zitronensaft",
    "v": 0
   },
   {
    "m": 10,
    "e": "ml",
    "n": "Zuckersirup",
    "v": 0
   },
   {
    "m": 60,
    "e": "ml",
    "n": "Sodawasser",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Grapefruit-, Orangen- und Zitronensaft mit Zuckersirup in den Shaker geben.",
    "z": [
     0,
     1,
     2,
     3
    ]
   },
   {
    "t": "Mit Eis kräftig shaken.",
    "z": []
   },
   {
    "t": "In ein Highball-Glas auf Eis abseihen.",
    "z": []
   },
   {
    "t": "Mit Sodawasser auffüllen und mit Orangenscheibe garnieren.",
    "z": [
     4
    ]
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Bekannter alkoholfreier Klassiker, Mengen nach gängiger Spezifikation.",
  "bild": "bilder/florida.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "sauer": 2,
   "herb": 1
  },
  "basis": [],
  "stil": [
   "alkoholfrei"
  ]
 },
 {
  "id": "alkoholfreier-kir-royal",
  "name": "Alkoholfreier Kir Royal",
  "kategorie": "alkoholfrei",
  "glas": "Sektflöte",
  "technik": "Bauen",
  "staerke": 0,
  "zeit": 2,
  "geschmack": [
   "fruchtig",
   "spritzig"
  ],
  "beschreibung": "Johannisbeersirup mit alkoholfreiem Sekt aufgefüllt: tiefrot, prickelnd und festlich, perfekt zum Anstoßen ohne Alkohol.",
  "garnitur": "Ein paar Johannisbeeren oder Brombeeren",
  "zutaten": [
   {
    "m": 15,
    "e": "ml",
    "n": "Johannisbeersirup",
    "v": 0
   },
   {
    "m": 120,
    "e": "ml",
    "n": "Alkoholfreier Sekt (gekühlt)",
    "v": 0
   }
  ],
  "schritte": [
   {
    "t": "Johannisbeersirup in die gekühlte Sektflöte geben.",
    "z": [
     0
    ]
   },
   {
    "t": "Langsam mit alkoholfreiem Sekt auffüllen.",
    "z": [
     1
    ]
   },
   {
    "t": "Mit Beeren garnieren.",
    "z": []
   }
  ],
  "quelle": "Standardrezept",
  "hinweis": "Alkoholfreie Variante nach gängigem Standardrezept, Mengen redaktionell festgelegt.",
  "bild": "bilder/alkoholfreier-kir-royal.svg",
  "credit": null,
  "profil": {
   "fruchtig": 3,
   "suess": 2
  },
  "basis": [],
  "stil": [
   "alkoholfrei"
  ]
 }
];

const THEMES=["Histoire","Géographie","Sciences","Arts et lettres","Sport","Cinéma et musique"];
const LEVELS=["Facile","Moyen","Difficile"];
/* Une ligne par question : question|réponse|précision|trois mauvais choix. 8 par niveau et par thème. */
const DATA=[
[ // Histoire
`En quelle année a commencé la Révolution française ?|1789|La Bastille est prise le 14 juillet.|1715;1804;1848
Qui fut le premier président des États-Unis ?|George Washington||Thomas Jefferson;Abraham Lincoln;Benjamin Franklin
En quelle année s'est terminée la Seconde Guerre mondiale ?|1945||1918;1940;1950
Quel peuple a construit les pyramides de Gizeh ?|Les Égyptiens||Les Romains;Les Perses;Les Grecs
Qui a atteint l'Amérique en 1492 en naviguant pour l'Espagne ?|Christophe Colomb||Vasco de Gama;Fernand de Magellan;Marco Polo
Quel mur, tombé en 1989, divisait une capitale allemande ?|Le mur de Berlin||Le mur d'Hadrien;La ligne Maginot;Le mur de l'Atlantique
Quel empereur français a été exilé à Sainte-Hélène ?|Napoléon Ier||Napoléon III;Charlemagne;Jules César
En quelle année l'Algérie est-elle devenue indépendante ?|1962||1954;1958;1970`,
`Quelle reine d'Égypte fut l'alliée de Jules César puis de Marc Antoine ?|Cléopâtre||Néfertiti;Hatchepsout;Zénobie
En quelle année Constantinople est-elle tombée aux mains des Ottomans ?|1453||1204;1492;1571
Qui fut le premier président noir d'Afrique du Sud ?|Nelson Mandela|Élu en 1994.|Desmond Tutu;Thabo Mbeki;Jacob Zuma
Quelle guerre a opposé la France et l'Angleterre de 1337 à 1453 ?|La guerre de Cent Ans||La guerre de Trente Ans;La guerre de Sept Ans;La guerre de Succession d'Espagne
Quel général carthaginois a traversé les Alpes avec des éléphants ?|Hannibal||Hamilcar;Scipion l'Africain;Alexandre le Grand
En quelle année a eu lieu la révolution russe qui a porté les bolcheviks au pouvoir ?|1917||1905;1914;1922
Quel roi de France était surnommé le Roi-Soleil ?|Louis XIV||Henri IV;François Ier;Louis XVI
Quelle civilisation a bâti le Machu Picchu ?|Les Incas||Les Mayas;Les Aztèques;Les Olmèques`,
`Quel traité de 1919 a mis fin à la guerre entre l'Allemagne et les Alliés ?|Le traité de Versailles||Le traité de Vienne;Le traité de Rome;Le traité de Westphalie
Qui a fondé l'Empire mongol ?|Gengis Khan||Kubilai Khan;Tamerlan;Attila
Quel émir a mené la résistance à la conquête française de l'Algérie à partir de 1832 ?|L'émir Abdelkader||Cheikh Bouamama;Cheikh El Mokrani;Messali Hadj
Comment s'appelait le royaume antique de Massinissa ?|La Numidie||La Maurétanie;L'Ifriqiya;La Cyrénaïque
En quelle année l'Empire romain d'Occident est-il tombé ?|476||376;1066;800
Qui a été la première femme à diriger un gouvernement au Royaume-Uni ?|Margaret Thatcher||Theresa May;Élisabeth II;Indira Gandhi
Quelle bataille de 1815 a été la dernière de Napoléon ?|Waterloo||Austerlitz;Leipzig;Iéna
Quel voyageur né à Tanger au XIVe siècle a parcouru une grande partie du monde connu ?|Ibn Battûta||Ibn Khaldoun;Al-Idrissi;Averroès`],
[ // Géographie
`Quelle est la capitale de l'Italie ?|Rome||Milan;Naples;Florence
Quel est le plus grand océan du monde ?|L'océan Pacifique||L'océan Atlantique;L'océan Indien;L'océan Arctique
Sur quel continent se trouve le Brésil ?|En Amérique du Sud||En Afrique;En Europe;En Amérique du Nord
Quelle est la capitale de l'Espagne ?|Madrid||Barcelone;Séville;Lisbonne
Quel est le plus grand pays d'Afrique par sa superficie ?|L'Algérie|Environ 2,38 millions de km².|Le Soudan;La Libye;La République démocratique du Congo
Quel fleuve traverse Paris ?|La Seine||Le Rhône;La Loire;La Garonne
Dans quel pays se trouve la ville de Marrakech ?|Au Maroc||En Tunisie;En Égypte;En Algérie
Quelle est la plus haute montagne du monde au-dessus du niveau de la mer ?|L'Everest||Le mont Blanc;Le K2;Le Kilimandjaro`,
`Quelle est la capitale du Canada ?|Ottawa|Ce n'est ni Toronto ni Montréal.|Toronto;Montréal;Vancouver
Quelle est la capitale de l'Australie ?|Canberra||Sydney;Melbourne;Perth
Quel détroit sépare l'Espagne du Maroc ?|Le détroit de Gibraltar||Le détroit du Bosphore;Le détroit d'Ormuz;Le détroit de Messine
Dans quel pays se trouve la cité antique de Pétra ?|En Jordanie||En Syrie;En Égypte;Au Liban
Quel est le plus petit État du monde ?|Le Vatican||Monaco;Saint-Marin;Le Liechtenstein
Quelle chaîne de montagnes sépare la France de l'Espagne ?|Les Pyrénées||Les Alpes;Les Carpates;Les Apennins
Quelle est la capitale de la Turquie ?|Ankara||Istanbul;Izmir;Antalya
Quel fleuve traverse Le Caire ?|Le Nil||L'Euphrate;Le Niger;Le Jourdain`,
`Quelle est la capitale de la Mongolie ?|Oulan-Bator||Astana;Bichkek;Tachkent
Quel est le lac le plus profond du monde ?|Le lac Baïkal|En Sibérie, plus de 1 600 m.|Le lac Victoria;Le lac Supérieur;Le lac Tanganyika
Quelle est la capitale de la Nouvelle-Zélande ?|Wellington||Auckland;Christchurch;Canberra
Quel pays compte le plus de fuseaux horaires, territoires d'outre-mer compris ?|La France||La Russie;Les États-Unis;Le Royaume-Uni
Dans quel pays se trouve le mont Kilimandjaro ?|En Tanzanie||Au Kenya;En Ouganda;En Éthiopie
Quelle est la capitale du Kazakhstan ?|Astana||Tachkent;Douchanbé;Bakou
Quel pays d'Afrique portait autrefois le nom d'Abyssinie ?|L'Éthiopie||Le Soudan;L'Érythrée;La Somalie
Quel est le point culminant de l'Algérie ?|Le mont Tahat|Dans le Hoggar.|Le Djebel Chélia;Le Lalla Khedidja;Le Djurdjura`],
[ // Sciences
`Quelle est la formule chimique de l'eau ?|H2O||CO2;NaCl;O2
Quelle planète est surnommée la planète rouge ?|Mars||Vénus;Jupiter;Saturne
Quel organe pompe le sang dans le corps ?|Le cœur||Le foie;Le poumon;Le rein
Combien de pattes a une araignée ?|Huit||Six;Dix;Douze
Quel gaz les plantes absorbent-elles pour la photosynthèse ?|Le dioxyde de carbone (CO2)||L'oxygène;L'azote;L'hydrogène
Autour de quel astre tourne la Terre ?|Le Soleil||La Lune;Mars;Jupiter
À quelle température l'eau bout-elle au niveau de la mer ?|100 °C||50 °C;90 °C;150 °C
Quel est le plus grand animal vivant ?|La baleine bleue||L'éléphant d'Afrique;Le requin-baleine;Le cachalot`,
`Quel est le symbole chimique de l'or ?|Au||Or;Ag;Fe
Quelle est la plus grande planète du système solaire ?|Jupiter||Saturne;Neptune;La Terre
Qui a formulé la théorie de la relativité ?|Albert Einstein||Isaac Newton;Galilée;Niels Bohr
Combien d'os compte environ le squelette d'un adulte ?|206|Accepter de 200 à 210.|106;306;412
Quel est le gaz le plus abondant dans l'air ?|L'azote|Environ 78 %.|L'oxygène;Le dioxyde de carbone;L'argon
Qui a mis au point le premier vaccin contre la rage appliqué à l'homme ?|Louis Pasteur||Robert Koch;Edward Jenner;Alexander Fleming
Quel est le plus grand organe du corps humain ?|La peau||Le foie;L'intestin;Le cerveau
Quel métal est liquide à température ambiante ?|Le mercure||Le plomb;Le zinc;L'étain`,
`Quel est le symbole chimique du potassium ?|K||P;Po;Pt
Quelle scientifique a reçu deux prix Nobel, en physique puis en chimie ?|Marie Curie||Rosalind Franklin;Lise Meitner;Ada Lovelace
Comment appelle-t-on le passage direct de l'état solide à l'état gazeux ?|La sublimation||La fusion;La condensation;La vaporisation
Quel est le nombre atomique du carbone ?|6||8;12;14
Quelle partie de la cellule est surnommée sa « centrale énergétique » ?|La mitochondrie||Le noyau;Le ribosome;La membrane
Quel savant du IXe siècle a donné son nom au mot « algorithme » ?|Al-Khwârizmî||Avicenne;Alhazen;Al-Kindi
Quelle est la planète la plus chaude du système solaire ?|Vénus|À cause de son effet de serre.|Mercure;Mars;Jupiter
En quelle unité mesure-t-on la résistance électrique ?|L'ohm||Le volt;Le watt;L'ampère`],
[ // Arts et lettres
`Qui a peint La Joconde ?|Léonard de Vinci||Michel-Ange;Raphaël;Le Caravage
Qui a écrit Les Misérables ?|Victor Hugo||Émile Zola;Honoré de Balzac;Gustave Flaubert
Dans quel musée parisien peut-on voir La Joconde ?|Au Louvre||Au musée d'Orsay;Au Centre Pompidou;Au musée Rodin
Qui a écrit Roméo et Juliette ?|William Shakespeare||Charles Dickens;Molière;Oscar Wilde
Quel petit personnage de Saint-Exupéry vient de l'astéroïde B 612 ?|Le Petit Prince||Le Petit Poucet;Le Petit Nicolas;Peter Pan
Qui a écrit les Fables où l'on trouve « Le Corbeau et le Renard » en français ?|Jean de La Fontaine||Charles Perrault;Molière;Jean Racine
Combien de couleurs primaires y a-t-il en peinture ?|Trois||Deux;Quatre;Sept
Dans quel recueil de contes trouve-t-on Shéhérazade ?|Les Mille et Une Nuits||Kalila et Dimna;Les Contes de Perrault;Le Décaméron`,
`Qui a peint La Nuit étoilée ?|Vincent van Gogh||Claude Monet;Paul Cézanne;Paul Gauguin
Qui a écrit L'Étranger ?|Albert Camus||Jean-Paul Sartre;André Gide;Kateb Yacine
Quel peintre espagnol a réalisé Guernica ?|Pablo Picasso||Salvador Dalí;Joan Miró;Francisco de Goya
Qui a écrit Le Comte de Monte-Cristo ?|Alexandre Dumas||Victor Hugo;Jules Verne;Eugène Sue
Qui a sculpté Le Penseur ?|Auguste Rodin||Camille Claudel;Michel-Ange;Constantin Brancusi
Quel chevalier de Cervantès combat des moulins à vent ?|Don Quichotte||Sancho Panza;Lancelot;D'Artagnan
Qui a écrit 1984 ?|George Orwell||Aldous Huxley;Ray Bradbury;H. G. Wells
Quelle romancière algérienne, élue à l'Académie française, a écrit L'Amour, la fantasia ?|Assia Djebar||Maïssa Bey;Leïla Sebbar;Malika Mokeddem`,
`Quel écrivain algérien a écrit Nedjma ?|Kateb Yacine||Mohammed Dib;Mouloud Mammeri;Rachid Boudjedra
Qui a peint La Jeune Fille à la perle ?|Johannes Vermeer||Rembrandt;Pierre Paul Rubens;Jan van Eyck
Qui a écrit Crime et Châtiment ?|Fiodor Dostoïevski||Léon Tolstoï;Anton Tchekhov;Nicolas Gogol
Quel écrivain égyptien a reçu le prix Nobel de littérature en 1988 ?|Naguib Mahfouz||Taha Hussein;Alaa al-Aswany;Tawfiq al-Hakim
Quel architecte catalan a conçu la Sagrada Família ?|Antoni Gaudí||Santiago Calatrava;Ricardo Bofill;Le Corbusier
Qui a écrit À la recherche du temps perdu ?|Marcel Proust||Émile Zola;André Gide;Stendhal
Quel peintre a réalisé La Persistance de la mémoire, avec ses montres molles ?|Salvador Dalí||René Magritte;Pablo Picasso;Max Ernst
Qui a écrit Le Fils du pauvre ?|Mouloud Feraoun||Mouloud Mammeri;Mohammed Dib;Tahar Djaout`],
[ // Sport
`Combien de joueurs une équipe de football aligne-t-elle sur le terrain ?|Onze|Gardien compris.|Neuf;Dix;Douze
Dans quel sport utilise-t-on une raquette et un volant ?|Le badminton||Le tennis;Le squash;Le padel
Tous les combien d'années ont lieu les Jeux olympiques d'été ?|Tous les quatre ans||Tous les deux ans;Tous les trois ans;Tous les cinq ans
Combien d'anneaux figurent sur le drapeau olympique ?|Cinq||Quatre;Six;Sept
Dans quel sport marque-t-on des paniers ?|Le basket-ball||Le handball;Le volley-ball;Le water-polo
Quelle course cycliste se termine traditionnellement à Paris ?|Le Tour de France|L'édition 2024 a fini à Nice.|Le Tour d'Italie;Le Tour d'Espagne;Le Tour de Suisse
Dans quel sport s'est illustré Mohamed Ali ?|La boxe||L'athlétisme;Le basket-ball;Le judo
Combien de temps dure un match de football, hors arrêts de jeu et prolongations ?|90 minutes||60 minutes;80 minutes;100 minutes`,
`Quel pays a remporté la Coupe du monde de football 2022 ?|L'Argentine||La France;La Croatie;Le Maroc
Quelle est la distance d'un marathon ?|42,195 km|Accepter 42 km.|40 km;45,5 km;50 km
Quel sprinteur jamaïcain détient le record du monde du 100 mètres ?|Usain Bolt|9 s 58 en 2009.|Yohan Blake;Carl Lewis;Asafa Powell
Sur quelle surface se joue le tournoi de Roland-Garros ?|La terre battue||Le gazon;Le ciment;La moquette
Combien de joueurs compte une équipe de volley-ball sur le terrain ?|Six||Cinq;Sept;Onze
Quelle athlète algérienne a été championne olympique du 1500 m en 1992 ?|Hassiba Boulmerka||Nouria Mérah-Benida;Souad Aït Salem;Salima Souakri
Quel pays a organisé la Coupe du monde de football 1998 ?|La France|Elle l'a aussi gagnée.|L'Italie;L'Allemagne;Le Brésil
Dans quel sport dit-on « échec et mat » ?|Les échecs||Les dames;Le go;Le backgammon`,
`En quelle année s'est tenue la première Coupe du monde de football ?|1930|En Uruguay.|1924;1938;1950
Qui a marqué le but de l'Algérie en finale de la Coupe d'Afrique 2019 ?|Baghdad Bounedjah||Riyad Mahrez;Youcef Belaïli;Sofiane Feghouli
Dans quelle ville ont eu lieu les premiers Jeux olympiques modernes, en 1896 ?|Athènes||Paris;Londres;Rome
Combien de joueurs compte une équipe de rugby à XV sur le terrain ?|Quinze||Onze;Treize;Dix-sept
Quelle Algérienne a été championne olympique du 1500 m en 2000 à Sydney ?|Nouria Mérah-Benida||Hassiba Boulmerka;Salima Souakri;Soraya Haddad
Quels sont les quatre tournois du Grand Chelem au tennis ?|Open d'Australie, Roland-Garros, Wimbledon, US Open||Roland-Garros, Wimbledon, Madrid, US Open;Open d'Australie, Rome, Wimbledon, US Open;Open d'Australie, Roland-Garros, Wimbledon, Miami
En quelle année l'Algérie a-t-elle battu l'Allemagne de l'Ouest en Coupe du monde ?|1982|Victoire 2 à 1.|1978;1986;1990
Combien de points vaut un essai au rugby à XV ?|Cinq||Trois;Quatre;Sept`],
[ // Cinéma et musique
`Comment s'appelle le lionceau héros du Roi Lion ?|Simba||Mufasa;Nala;Scar
Combien de cordes a une guitare classique ?|Six||Quatre;Cinq;Huit
Quel chanteur était surnommé le roi de la pop ?|Michael Jackson||Prince;Elvis Presley;Stevie Wonder
Dans quel film un paquebot heurte-t-il un iceberg, avec Jack et Rose à bord ?|Titanic||Poséidon;Pearl Harbor;Avatar
Quel est le nom du jeune sorcier à la cicatrice en forme d'éclair ?|Harry Potter||Ron Weasley;Percy Jackson;Frodon Sacquet
Quel instrument possède des touches noires et blanches ?|Le piano||L'accordéon diatonique;La harpe;Le violon
Quel genre musical algérien est associé à Khaled et Cheb Mami ?|Le raï||Le chaâbi;Le gnawa;Le malouf
Dans Toy Story, comment s'appelle le cow-boy ?|Woody||Buzz;Rex;Zigzag`,
`Qui a composé la Neuvième Symphonie avec l'Hymne à la joie ?|Ludwig van Beethoven||Mozart;Bach;Schubert
Quel groupe britannique comptait John, Paul, George et Ringo ?|Les Beatles||Les Rolling Stones;Queen;Pink Floyd
Qui a réalisé les films Jurassic Park et E.T. ?|Steven Spielberg||George Lucas;James Cameron;Ridley Scott
Quelle chanteuse française a interprété « La Vie en rose » ?|Édith Piaf||Juliette Gréco;Barbara;Dalida
Dans quelle ville française se tient un célèbre festival de cinéma en mai ?|Cannes||Deauville;Nice;Annecy
Qui a composé La Flûte enchantée ?|Wolfgang Amadeus Mozart||Ludwig van Beethoven;Joseph Haydn;Giuseppe Verdi
Quelle chanteuse égyptienne était surnommée « l'Astre de l'Orient » ?|Oum Kalthoum||Fairouz;Warda;Asmahan
Qui chante « Aïcha », écrite par Jean-Jacques Goldman ?|Khaled||Cheb Mami;Cheb Hasni;Rachid Taha`,
`Quel film algérien a remporté la Palme d'or en 1975 ?|Chronique des années de braise|De Mohammed Lakhdar-Hamina.|Omar Gatlato;Le Vent des Aurès;Le Charbonnier
Qui a réalisé La Bataille d'Alger ?|Gillo Pontecorvo||Costa-Gavras;Mohammed Lakhdar-Hamina;Youssef Chahine
Qui a composé Les Quatre Saisons ?|Antonio Vivaldi||Jean-Sébastien Bach;Georg Friedrich Haendel;Frédéric Chopin
Quel réalisateur japonais a signé Les Sept Samouraïs ?|Akira Kurosawa||Yasujirō Ozu;Hayao Miyazaki;Takeshi Kitano
Quel chanteur kabyle a rendu célèbre « A Vava Inouva » ?|Idir||Lounis Aït Menguellet;Matoub Lounès;Takfarinas
Qui a composé la musique du film Le Bon, la Brute et le Truand ?|Ennio Morricone||Nino Rota;Hans Zimmer;John Williams
Qui a réalisé Psychose ?|Alfred Hitchcock||Stanley Kubrick;Orson Welles;Brian De Palma
Combien de lignes compte une portée musicale ?|Cinq||Quatre;Six;Sept`]
];

const Q=[];
DATA.forEach((levels,t)=>levels.forEach((block,l)=>block.split("\n").forEach(line=>{
  const [q,a,n,w]=line.split("|");
  Q.push({id:t+"-"+l+"-"+Q.length,t,l,q,a,n:n||"",w:w.split(";")});
})));

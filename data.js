/*  GTA VI – Geheimnisse & 100%: Inhaltsdaten
    Neue Einträge: Objekt an "secrets", "checklist" oder "collectibles" anhängen.
    "unsure: true" markiert Angaben, die nur eine Quelle nennt oder bei denen Quellen sich widersprechen.  */

window.GTA_DATA = {
    updated: "2026-12-22",

    /*  Hinweistexte unter der jeweiligen Kategorie-Überschrift  */
    categoryInfo: {
        "Fremde & Freaks": [
            "Trophäe „Strangers & Freaks“ (Silber): 8 Questreihen abschließen. Das Spiel zeigt nicht an, welche zählen.",
            "Zählen sicher: Dr. Merle, Freddie, Kirk (Skunk Ape), Kyle McKittrick, Alvan West, Yago, Papa Audacity, Pilot Pete. „Dodos Rising“ ist umstritten.",
            "Eine Reihe zählt erst nach ihrer letzten Mission; nach der Story bleiben alle im Free Roam verfügbar."
        ]
    },

    secrets: [
        {
            id:       "russo-bunker",
            title:    "Präsident Russos Bunker",
            category: "Mysterien",
            region:   "Vice City · Sharktooth Island · North Mariana County",
            summary:  "Verschwörungs-Questline um das Attentat auf Präsident Joe S. Russo: zwei Bunker, ein Safe, ein Panzer und Projekt Rumba.",
            steps: [
                {
                    text: "José Bermúdez am Friends-of-Freedom-Denkmal (Gedenkmauer für Präsident Russo) in Downtown Vice City ansprechen – nur tagsüber (gesichtet ca. 9:45 Uhr). Dialog: „Was ist wirklich passiert?“ → „Russo?“. Er nennt seine Adresse."
                },
                {
                    text: "Josés Wohnung in Little Cuba: NW 4th Ave, lachsfarbenes Haus mit kubanischen Flaggen, Obergeschoss. Untersuchen: Bunker-Bauplan (Projektor), Foto „Sharktooth Island“, Tonband (Russos Geburtstag: 3. Januar 1917)."
                },
                {
                    text: "Bunker auf Sharktooth Island (Nordküste, am besten per Boot). Tor-Code = Geburtstag im Format MM-TT-JJ. Drinnen Strom am Schaltkasten einschalten.",
                    code: "010317"
                },
                {
                    text: "Präsidentenbüro: an den Schreibtisch setzen → Zigarre aus der rechten Schublade → rotes Telefon abheben → Piepen im Kontrollraum folgen → Tonbandgerät komplett abspielen (Zahl 5297) → Akte in der Schublade: „Protokoll 2“ = Reihenfolge 2-3-4-1."
                },
                {
                    text: "Safe neben dem Schreibtisch öffnen (5297 umsortiert nach 2-3-4-1). Inhalt: Russos Pistole 1922 + Foto mit „OBSESS“ auf der Rückseite.",
                    code: "2975"
                },
                {
                    text: "Bodenluke im Wald bei Big Pine (North Mariana County, Richtung Grassrivers). Tastenfeld am Baum. Code = „OBSESS“ als Digitalziffern (O=0, B=8, S=5, E=3).",
                    code: "085355"
                },
                {
                    text: "Im zweiten Bunker immer links halten, Strom einschalten. Im Büro Tonbandgerät/Kassettenrekorder anhören und das Dossier vom Schreibtisch mitnehmen. Durch die schmale Öffnung in den Kontrollraum kriechen."
                },
                {
                    text: "Roter Knopf im Kontrollraum öffnet den Hangar: Panzer „Hauners Ridgway“ und Sturmgewehr „Cold War 556“. Panzer lässt sich nicht als eigenes Fahrzeug registrieren, ist aber im Bunker neu abholbar."
                },
                {
                    text: "Zweiter roter Knopf öffnet einen Raum mit TV und Stuhl nahe dem Eingang. Hinsetzen startet Projekt Rumba.",
                    unsure: true
                },
                {
                    text: "Projekt Rumba: mit L2/LT zwischen Vergangenheit und Gegenwart wechseln (Wanduhr am Empfang). Tür rechts vom Empfang (Vergangenheit): Zahlen über den drei Betten. Am PC „Find The Source“, Foto per R2/RT heranzoomen bis es rot wird, dann „Break The Cycle“. Russo im roten Gang erschießen.",
                    code:   "090607",
                    unsure: true
                },
                {
                    text: "Dossier in Josés Wohnung abgeben, ca. 5 Spieltage warten, dann Biker-Bar „The Steel Drop“ (Nordosten Lummox County) → Epilog mit José.",
                    unsure: true
                }
            ],
            rewards: [
                "Russos Pistole 1922",
                "Sturmgewehr Cold War 556",
                "Panzer Hauners Ridgway",
                "Pistole 1922 „Gehirnwäsche“ + Tattoo-Design (Projekt Rumba)",
                "Dauerhafter Fokus-Boost"
            ],
            lore: "Projekt Rumba war ein geheimes IAA-Programm im Stil von MKULTRA: Gehirnwäsche-Experimente an Rumba-Musikern. José behauptet, Russo ermordet zu haben – die Aufnahmen im zweiten Bunker verbinden das Attentat mit diesen Experimenten. Die Rumba-Sequenz selbst ist eine Ego-Perspektive-Simulation in einer 1960er-Klinik mit Zeitschleife.",
            notes: [
                "Optionales geheimes Ende: Pool hinter dem Lampedusa Hotel (Washington Beach), auf die Russo-Gedenktafel stellen und das Attentatsvideo von @REALEONIDA ansehen. Gibt 3 Fahndungssterne.",
                "Laut einer Quelle öffnet der Safe auch ohne das Schreibtisch-Rätsel."
            ],
            sources: [
                { name: "GIGA",          url: "https://www.giga.de/games/gta-6-jose-bermudez-russo-mission-alle-bunker-codes-raetsel-projekt-rumba-geloest--01M9T1SZ6PBNDTESQXN9HM10GY" },
                { name: "VGC",           url: "https://www.videogameschronicle.com/guide/gta-6-presidents-bunker-questline-walkthrough-all-locations-codes-puzzles-and-rewards/" },
                { name: "allthings.how", url: "https://allthings.how/gta-6-presidential-bunker/" }
            ]
        },
        {
            id:       "ufo-alien-entfuehrung",
            title:    "UFO-Entführung & Alien-Rettung",
            category: "Mysterien",
            region:   "Port Gellhorn (Kelly County) · südlich von Hamlet (Grassrivers / Pelican Valley)",
            summary:  "Du wirst nachts von einem UFO entführt, siehst im Traum ein geheimes Labor und befreist dort ein gefangenes Alien.",
            steps: [
                { text: "Ab Kapitel 2 allein (ohne Partner in der Gruppe) nach 2:00 Uhr nachts zu den Feldwegen nordwestlich des „Starlet Motel“ in Port Gellhorn fahren. Achte auf ein verlassenes Auto mit offenen Türen und blinkenden Lichtern. Es erscheint nicht jede Nacht – sonst wegfahren und in einer anderen Nacht wiederkommen." },
                { text: "Der Kleiderspur bzw. den Scheinwerfern in den Wald zum blauen Licht folgen. Dort schwebt eine Frau im Strahl eines UFOs. Warten, bis das UFO sie fallen lässt, mit ihr sprechen und Hilfe anbieten – sie bittet dich, ihr Auto zu holen." },
                { text: "Zurück zum Auto gehen: Jetzt wirst du selbst entführt (Trophäe „The Truth Is Out There“). Du wachst einige Tage später tagsüber in der Gegend wieder auf." },
                { text: "Mit derselben Figur in einem Safehouse schlafen. Falls kein Traum kommt: weiterspielen und erneut schlafen, bis der Alien-Traum startet." },
                { text: "Traum: Im weißen Raum umdrehen und durch die dunkle Tür gehen. Im Eier-Raum sofort ducken, langsam am linken Rand entlang schleichen und vor reagierenden Eiern zurückweichen. Im Sonnensystem-Raum die Kugel drehen und die Erde untersuchen – sie zeigt ein eingezäuntes Gelände neben einem großen Funkturm." },
                { text: "Keypad-Tür im Traum: Die Lichtbalken in den vier Gruppen über dem Keypad von links nach rechts zählen – jede Gruppe ergibt eine Ziffer. Der vierstellige Code ist für jeden Spieler anders, also notieren!" },
                { text: "Kontrollpult: Alle vier Lichter einschalten (blau), dann den Hebel ziehen – drei Türen öffnen sich. Eine Quelle nennt für die Tasten 1 (ganz links) bis 4 (ganz rechts) nach Aktivieren der Haupttaste die Folge 4, 3, 4, 3, 1; andere sagen nur „ausprobieren, bis alle Lichter leuchten“.", code: "4-3-4-3-1", unsure: true },
                { text: "Linke Tür: Milchflasche vom Tisch nehmen. Mittlere Tür meiden (gefährliches Wesen). Rechte Tür: Milch in die Maschine stecken – du wachst im Safehouse auf." },
                { text: "Zum verlassenen, eingezäunten Gelände mit großem Funkturm fahren: südlich von Hamlet im Sumpf westlich der Straße Richtung „Southpoint Airfield“. Tor bzw. Zaun mit einem großen Fahrzeug überwinden, dann über die Doppeltür oder die Leiter rechts aufs Dach ins Gebäude. An der Sicherheitstür deinen Traum-Code eingeben und mit dem Aufzug ins Untergeschoss fahren." },
                { text: "Kontrollpult und Milch-Rätsel wie im Traum wiederholen. Wenn die Kammer aufgeht, das Alien aufheben. Bei Alarm/Gas sofort zum Aufzug und das Alien nach draußen tragen – das UFO holt es ab und zerstört die anrückenden Einsatzfahrzeuge." }
            ],
            rewards: [
                "Trophäe/Erfolg „The Truth Is Out There“ (bei der Entführung)",
                "Dauerhaft erhöhte maximale Gesundheit, Ausdauer und Fokus"
            ],
            lore:     "Eine Frau wird im Wald von einem UFO entführt – am Ende nehmen die Außerirdischen stattdessen dich mit. Im Traum zeigen sie dir, wo ein Artgenosse in einem geheimen unterirdischen Labor gefangen gehalten wird. Nach der Befreiung holt das UFO das Alien ab und bedankt sich.",
            notes: [
                "Keypad-Code ist individuell: Beispielcodes in Guides (3142, 3412) gelten nicht für dein Spiel.",
                "Uneinig: Ob die Stat-Boni nur für die Figur gelten, die die Quest abschließt, oder für Jason und Lucia gemeinsam. Laut VGC/Push Square (zitiert von Player.One) für beide.",
                "Ein Suchergebnis schreibt Dexerto einen festen Code 2314 zu – das ließ sich auf der Seite nicht überprüfen und widerspricht allen anderen Quellen.",
                "Vor dem Labor manuell speichern; die Flucht mit dem Alien ist zeitkritisch."
            ],
            sources: [
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-alien-dreams-walkthrough-ufo-abduction/" },
                { name: "AllThings.How", url: "https://allthings.how/gta-6-ufo-alien-easter-egg/" },
                { name: "AltChar", url: "https://www.altchar.com/guides/grand-theft-auto-6-how-to-complete-the-secret-alien-abduction-mission-aKSKI3T0Hkd3" },
                { name: "Player.One", url: "https://www.player.one/gta-6-secret-ufo-quest-unlocks-hidden-achievement-three-permanent-stat-upgrades-164781" }
            ]
        },
        {
            id:       "skunk-ape-kirk",
            title:    "Skunk Ape – Kirks Jagd auf Mr. Mangrove",
            category: "Fremde & Freaks",
            region:   "Pelican River · Pelican Valley · Gullet Marsh · Cottonmouth Lake (Mariana County)",
            summary:  "Dreiteilige Fremden-Quest mit dem Kryptiden-Jäger Kirk, der Leonidas Bigfoot „Mr. Mangrove“ fangen will.",
            steps: [
                { text: "Einen „Have You Seen Skunk Ape?“-Flyer lesen, z. B. am Schwarzen Brett der Bar „Rusty Anchor“ in Key Lento. Dadurch landet Kirk in deinen Kontakten.", code: "461-555-0139" },
                { text: "Kirk anrufen und nachts zum „Kk“-Marker an einem Feldweg nahe dem Pelican River fahren (Kirk steht an seinem Pickup). Die Missionen starten nur nachts – notfalls im Safehouse schlafen und „Nacht“ als Weckzeit wählen." },
                { text: "Mission „Hilf bei der Suche nach dem Skunk Ape“: Mit Kirk reden, hinten am Pickup mit dem Stock auf den Wagen schlagen, der Drohne zum Nest folgen. Im rosa Suchkreis Geräusche mit Fokus (L3 + R3) orten und Mr. Mangrove verfolgen." },
                { text: "Den geschnitzten Baum (Effigie) untersuchen, dann vor dem Wildschwein zurück zum Pickup fliehen – Kirk rettet dich. Belohnung je nach Quelle 500 $, 750 $ oder 1.000 $ (500 $, wenn dich das Wesen erwischt).", unsure: true },
                { text: "Mission „Suche nach Baumpuppen“: Nach Kirks Nachricht im Suchgebiet in den Sümpfen von Pelican Valley rund um Gullet Marsh (per Boot und zu Fuß) beliebige drei Baum-Effigien finden und mit L2/LT untersuchen. Es gibt mehr als drei; kein Geld, aber nötig für die Fortsetzung." },
                { text: "Mission „Hilf Kirk, Mr. Mangrove zu finden“: Einige Tage später nachts zum Kk-Marker südlich des Cottonmouth Lake. Im Helikopter bekommst du das Betäubungsgewehr „Mister Mangrove Laird 350“ – dem Suchscheinwerfer folgen und das Wesen mit Darts treffen." },
                { text: "Dem betäubten Wesen zu Fuß bis zur Hütte folgen. Nach einer Sporen-Vision kommt die Entscheidung am Helikopter." },
                { text: "Für das meiste Geld: Zuerst auf Kirk zielen (L2/LT) und ihn mit „Fragen“/„Drohen“ nach seinen Absichten (und dem Tattoo) ausquetschen, bis er dir einen Anteil anbietet – dann Mr. Mangrove betäuben. Ergebnis: 10.000 $ per BuckMe; Mr. Mangrove wacht beim Abflug auf und bringt den Helikopter zum Absturz." },
                { text: "Alternativen: Auf Kirk schießen – Mr. Mangrove trägt Kirk in den Sumpf, kein Geld. Niemanden beschießen – Mr. Mangrove tötet Kirk und verschwindet, kein Geld." }
            ],
            rewards: [
                "Betäubungs-Scharfschützengewehr „Mister Mangrove Laird 350“ (Sumpf-Tarnmuster) – bleibt bei jedem Ende",
                "10.000 $ bei Betäuben von Mr. Mangrove nach Verhandeln mit Kirk",
                "Geld für die erste Mission (Betrag laut Quellen uneinheitlich)"
            ],
            lore:     "Der Skunk Ape ist Leonidas Bigfoot nach dem Vorbild der Florida-Folklore. Kirk enthüllt, dass „Mr. Mangrove“ der vor zehn Jahren verschwundene Harry Sherrick ist, den Sumpf-Sporen verwandelt haben. Kirk will ihn als echten Bigfoot zu Geld machen und an Sherricks Vermögen kommen, für das dessen tätowierter Code der Schlüssel ist.",
            notes: [
                "Uneinig: Spielfigur/Kapitel – GIGA nennt Kapitel 1 mit Jason oder Kapitel 2 mit Jason oder Lucia; AllThings.How zeigt die erste Mission im Pausenmenü unter Kapitel 4. Beide Figuren sind für das Treffen belegt.",
                "Englische Missionsnamen: „Search for the Skunk Ape“ (auch „Skunk Apeology 101“), „Search for Tree Effigies“, „Help Kirk Find Mr. Mangrove“ („Advanced Skunk Apeonomics“).",
                "Laut GIGA/AllThings.How erscheint das Wesen auch im Freien südlich von Hamlet nahe dem Cottonmouth Lake: Knurren mit Fokus orten, zur Effigie folgen und sie untersuchen – du wirst ohnmächtig. Kugeln wirken nicht.",
                "Die Entscheidung am Ende hat laut GIGA und Sortiraparis keinen spürbaren Einfluss auf die Hauptstory."
            ],
            sources: [
                { name: "GIGA", url: "https://www.giga.de/games/gta-6-hilf-kirk-mr-mangrove-zu-finden-kirk-oder-harry-sherrick-toeten--01M81XQ5VXSRZNE48K6N3QGPXZ" },
                { name: "VGC", url: "https://www.videogameschronicle.com/guide/shoot-kirk-or-mr-mangrove-gta-6/" },
                { name: "AllThings.How", url: "https://allthings.how/gta-6-skunk-ape-effigies/" },
                { name: "Guided.news", url: "https://guided.news/en/guides/gta-6-skunk-ape-kirk-tree-effigies/" },
                { name: "Sortiraparis", url: "https://www.sortiraparis.com/en/what-to-do-in-paris/gaming/articles/359204-skunk-ape-in-gta-6-where-to-find-it-and-how-to-complete-all-of-kirk-s-missions" },
                { name: "Gfinity", url: "https://www.gfinityesports.com/article/gta-6-how-to-find-the-skunk-ape-bigfoot-easter-egg" }
            ]
        },
        {
            id:       "tommy-vercetti-vice-city-portal",
            title:    "Vice-City-Portal (Tommy Vercetti Easter Egg)",
            category: "Mysterien",
            region:   "Key Lento · Vice City · Hamlet · Kelly County · Mariana County · T.H. Power Station",
            summary:  "12 LPL-Umspannwerke in der Reihenfolge des Vice-City-Cheats „Life Is Passing Me By“ aktivieren und durch ein Portal in den Malibu Club von 2002 reisen.",
            steps: [
                { text: "Vorbereitung: Nur manuell reisen – kein RydeMe, kein Autopilot, nicht schlafen oder Zeit überspringen, nicht verhaften lassen. Reihenfolge strikt einhalten, sonst Neustart." },
                { text: "Funkturm in Key Lento: oben im Raum mit LPL-/JoySystem-Postern den Hebel am Stromkasten auf „on“ stellen, dann den Knopf am Schaltpult links vom TV drücken. Sound + „Malibu“-Neon = Easter Egg aktiv." },
                { text: "Prinzip: Jedes Umspannwerk trägt blaue Buchstaben, zusammen „Life Is Passing Me By“. Dort jeweils den Knopf/Hebel mit dem angegebenen Symbol drücken (D = Kreis, A = Quadrat, W = Dreieck, • = L1 des PS2-Cheats).", code: "D, D, •, A, •, A, A, A, •, W, D, W" },
                { text: "Umspannwerke 1–4: „L“ Downtown Vice City unter dem großen Autobahnkreuz (D) · „iF“ Balsero nahe Ron Gas (D) · „Ei“ Key Lento nördlich von Kenton's Tauchshop (•, Einbruch löst Alarm aus – schnell weg) · „S“ Penmarch Isle, Nordseite (A)." },
                { text: "Umspannwerke 5–8: „P“ Crosstown nordöstlich Tyrone unter der Hochstraße, Außenhebel statt Tür (•) · „A“ Port Gellhorn, zwei Blocks nördlich von Moses' Werkstatt (A) · „Ss“ Hamlet Ostrand hinter Big Shots (A) · „iN“ Gloriana Key, Wasseraufbereitung, Südost-Häuschen (A)." },
                { text: "Umspannwerke 9–12: „G“ Hamlet nördlich Boone Speedway, Hebel hinten (•) · „Me“ Kelly County bei Gellhorn Raceway, L-förmiges Gebäude (W) · „B“ Hamlet Südrand westlich Hamlet Thrift/Pawn (D) · „Y“ North Mariana County südlich Breakwater Quarry, Hebel unter dem „Y“ (W)." },
                { text: "Nach Nr. 12 kommt eine SMS von „Unknown“. Keine SMS = Fehler; zum Funkturm zurück und bei ausgeschaltetem TV neu starten.", code: "U-235 REACTOR2 19-06" },
                { text: "Allein zur T.H. Power Station zwischen 19:00 und 6:00 Uhr. Per Hubschrauber oder über den Zaun hinten Ost hinein, bei Reaktor 2 (Funken) den Hebel links vom großen Tor ziehen – das pinke Portal öffnet sich." },
                { text: "Im Malibu Club die markierten Stellen (Tanzfläche, Bar) abgehen und oben Kent Paul treffen. Ein zweites Portal bringt dich zurück ins Jahr 2026." }
            ],
            rewards: [
                "Tommy Vercettis blaues Hawaiihemd",
                "Motorrad „Malibu Zombie Bobber“ mit US-Flaggen-Lackierung (nach Pay 'n' Spray „Zombie Bobber“)",
                "Anruf von Kent Paul, der jetzt in Leonida ist"
            ],
            lore:     "Tommy Vercetti selbst tritt nicht auf – das Portal ist eine Hommage an GTA: Vice City (2002) und dessen Cheat-Codes. LPL (Leonida Power and Light) ist der Stromversorger, dessen Umspannwerke die Buchstaben tragen.",
            notes: [
                "Lage von Nr. 5 und Nr. 10 unterscheidet sich je nach Quelle (GamesHorizon: Nr. 5 „Vice City Bayside, West“, Nr. 10 „Port Gellhorn, ganz im Süden“).",
                "Ob Lucia das Portal öffnen kann, ist unklar – mit Jason bestätigt.",
                "Widerspruch: VGC sagt, Tod/Verhaftung kann den Fortschritt zurücksetzen; GamesHorizon sagt, Sterben setzt nicht zurück.",
                "Bekannter Bug: SMS bleibt aus – Spiel neu starten, ein paar Ingame-Tage warten oder Sequenz wiederholen."
            ],
            sources: [
                { name: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-vice-city-retro-easter-egg-walkthrough-rewards/" },
                { name: "GamesHorizon", url: "https://gameshorizon.com/guides/how-to-unlock-the-vice-city-easter-egg-in-gta-6/" },
                { name: "Kotaku", url: "https://kotaku.com/gta-6-contains-a-very-hidden-secret-that-teleports-you-back-in-time-to-vice-city-on-the-ps2-2000759500" }
            ]
        },
        {
            id:       "marbelle-hotel-silent-hill",
            title:    "Marbelle Hotel (Silent-Hill-Easter-Egg)",
            category: "Mysterien",
            region:   "Crosstown, Vice City",
            summary:  "Im verlassenen Marbelle Hotel ein Spuk-Event auslösen, Vice City in Nebel hüllen und mit dem gefundenen Code den Safe öffnen.",
            steps: [
                { text: "Zum verlassenen Marbelle Hotel im Süden von Crosstown (NW 8th Street, unter der Hochstraße). Vorne ist alles vernagelt – durch die Gasse seitlich zur grauen Stahltür hinten." },
                { text: "Im Erdgeschoss den Wandsafe bei der Treppe merken." },
                { text: "Nach oben: das Stahlrohr bei der Schaufensterpuppe nehmen und die Sammelkarte „Death of Swallow“ von der Kommode mit den Kerzen einsammeln." },
                { text: "Ins Treppenhaus Richtung Dach: Tür schließt sich, Licht geht aus, Flüstern, rote Schrift an den Wänden. Taschenlampe nutzen – an der linken Wand steht der Code." },
                { text: "Optional aufs Dach: dichter Nebel über der Stadt. Der Notizblock („Old Note“) am Boden enthält den Code ebenfalls." },
                { text: "Zurück ins Erdgeschoss und den Safe öffnen.", code: "955214" }
            ],
            rewards: [
                "Uhr „Crowex Ambassador 'Breakfast'“",
                "Bargeld (Angaben schwanken zwischen ca. 234 $ und 386 $)",
                "Stahlrohr (Nahkampfwaffe)",
                "Sammelkarte „Death of Swallow“ (Set „Legends of Ratface“)"
            ],
            lore:     "Reine Hommage an Silent Hill: Nebel, Stahlrohr (Harry Masons Waffe), flackerndes Licht, Flüstern und Symbole. Es gibt kein Monster und keinen Bosskampf.",
            notes: [
                "Keine Kapitel-, Uhrzeit- oder Wetter-Voraussetzung bekannt; Jason oder Lucia.",
                "Gfinity nennt den Code „9655214“ (7 Stellen, vermutlich Tippfehler); KeenGamer und GTABoom nennen 955214.",
                "Nebel verschwinden: laut KeenGamer durch Öffnen des Safes, laut Gfinity durch Entfernen vom Gebäude; GTABoom: Nebel blieb nach dem Safe bestehen."
            ],
            sources: [
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-how-to-find-the-silent-hill-easter-egg-at-the-marbelle-hotel/" },
                { name: "GTABoom", url: "https://www.gtaboom.com/how-to-trigger-the-gta-6-silent-hill-easter-egg-at-the-marbelle-hotel-4f21" },
                { name: "allthings.how", url: "https://allthings.how/gta-6-silent-hill-easter-egg/" },
                { name: "Gfinity", url: "https://www.gfinityesports.com/article/gta-6-how-to-find-the-silent-hill-easter-egg-marbelle-hotel-safe-code" }
            ]
        },
        {
            id:       "the-final-flush",
            title:    "Dr. Merle – The Final Flush (No Flushers)",
            category: "Fremde & Freaks",
            region:   "Corsair Key · Vice City · Gloriana Key · Frampton Islands",
            summary:  "Geheime Mission der Verschwörungsgruppe „No Flushers“, die die maximale Ausdauer dauerhaft erhöht.",
            steps: [
                { text: "Allein (Partner zu Hause lassen) zur öffentlichen Herrentoilette auf Corsair Key nördlich von Key Lento. Hinter der Toilette hängt das Poster „STOP! DON'T FLUSH“ mit QR-Code und #NOFLUSHERS." },
                { text: "QR-Code mit der WAiNK-App scannen (nicht mit der Kamera). Auf die Nachricht der Gruppe antworten:", code: "TRUTH" },
                { text: "Den No-Flusher-Code aus den Folgenachrichten notieren – meist 00-00-02, kann laut AltChar abweichen.", code: "00-00-02", unsure: true },
                { text: "Zu Frank's Waffles in Vice City: Dr. Merle sitzt in einer Nische (rechts, nahe der Herrentoilette). Code nennen und Zwischensequenz schauen. Ist er morgens nicht da, nachts wiederkommen." },
                { text: "In seinem Van ohne Wegpunkt seinen Ansagen folgen: geradeaus nach Süden, an der Kreuzung links nach Osten, dann immer geradeaus bis zur Kläranlage." },
                { text: "An der Kläranlage: den Arbeiter am Tor beschwichtigen und den beiden Arbeitern drinnen etwas vorlügen (oder Merle sich verstecken lassen). Durch die kleine Osttür ins Hauptgebäude." },
                { text: "Oben am Schaltpult alle drei Lichter auf Grün schalten und den kleinen Hebel ziehen – eine versteckte Treppe öffnet sich." },
                { text: "Im Kammerraum auf Merles Bitte den roten Knopf drücken („spülen“). Dann trotz Polizeiwarnung selbst in die Kammer steigen – du wachst am Safehouse auf." },
                { text: "Optionaler Epilog: Bunker auf den Frampton Islands (grüne Metalltür im Hang, NO-Küste) mit dem Code vom Whiteboard im geheimen Raum öffnen. Taschenlampe mitnehmen.", code: "3612" }
            ],
            rewards: [
                "Dauerhaft erhöhte maximale Ausdauer (nur für die gespielte Figur)",
                "Frampton-Bunker: keine Beute, nur Story-Szene"
            ],
            lore:     "Dr. Merle O'Shaughnessy führt die „No Flushers“ und glaubt, dass die Regierung (und Andrew Node) über die Kanalisation die DNA der Bevölkerung erntet. Im Frampton-Bunker liegen nach der Mission Leichen von Merle, deiner Figur und einer dritten Person – die Kammer war offenbar eine Klon-Anlage.",
            notes: [
                "Einmalig pro Figur – Jason und Lucia müssen sie jeweils selbst spielen; laut BeatCop nicht wiederholbar.",
                "Lage der Kläranlage: BeatCop und GameLeap nennen Gloriana Key, AltChar „Vice-Dale water and sewer facility“.",
                "Weitere Poster laut GameLeap: Watson Bay Campingplatz und Nine1Nine-Club.",
                "Tracker verloren = Mission gescheitert; Merle schreibt später erneut. Vorher speichern.",
                "Frampton-Bunker ohne absolvierte Mission: nur eine Leiche.",
                "Widerspruch: Laut VGC gilt der Ausdauer-Bonus nur für die Figur, mit der man die Mission spielt (vorher wählen); GIGA schreibt „für beide Charaktere“."
            ],
            sources: [
                { name: "AltChar", url: "https://www.altchar.com/guides/grand-theft-auto-6-how-to-permanently-boost-your-stamina-a4PE82k6cfLs" },
                { name: "BeatCop", url: "https://beatcopgame.com/gta-6-the-final-flush-mission/" },
                { name: "GameLeap", url: "https://www.gameleap.com/articles/gta-6-all-permanent-health-stamina-and-focus-upgrades" },
                { name: "VGC (Frampton-Bunker)", url: "https://videogameschronicle.com/guide/gta-6-frampton-islands-bunker-code" },
                { name: "GamesHorizon (Frampton-Bunker)", url: "https://gameshorizon.com/guides/how-to-find-the-frampton-island-bunker-code-in-gta-6/" },
                { name: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-the-final-flush-guide/" },
                { name: "Push Square", url: "https://www.pushsquare.com/guides/gta-6-the-final-flush-dr-merle-meet-at-franks-waffles-walkthrough" },
                { name: "GTA Boom", url: "https://www.gtaboom.com/gta-6-no-flusher-easter-egg-the-final-flush-walkthrough-7e6c" },
                { name: "OfZen and Computing (Trophäe)", url: "https://www.ofzenandcomputing.com/gta-6-strangers-and-freaks-side-missions/" },
                { name: "PowerPyx (Trophäe)", url: "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/" },
                { name: "Beebom (Trophäe)", url: "https://beebom.com/gta-6-strangers-and-freaks-side-missions/" },
                { name: "KeenGamer (Trophäe)", url: "https://www.keengamer.com/articles/guides/gta-6-all-strangers-and-freaks-missions-list/" },
                { name: "GIGA", url: "https://www.giga.de/games/gta-6-fremde-freaks-alle-nebenmissionen-verpassbares--01M825M3PA6008M6MM6Y1TM1SQ" }
            ]
        },
        {
            id:       "circles-of-hell-satan",
            title:    "Circles of Hell – Kampf gegen Satan",
            category: "Mysterien",
            region:   "Port Gellhorn · Kelly County",
            summary:  "Mit zwei Metalheads auf einen Trip in die Hölle und Satan besiegen – für dauerhaft mehr Gesundheit und eine einzigartige Schrotflinte.",
            steps: [
                { text: "Ab Kapitel 2, allein und nachts (sicher zwischen 0 und 4 Uhr), nicht per RydeMe anreisen. Ziel: Haus an der Gellhorn Avenue im Norden von Port Gellhorn mit „WELCOME TO THE HELLHOLE“ und offener, rot leuchtender Garage." },
                { text: "Beelzebub und Dave ansprechen („Having fun?“), mit ihnen ein Bier trinken und die Musik loben bzw. Satanismus bejahen." },
                { text: "Wenn der Van von Steve the Serpent kommt, einsteigen und mitfahren." },
                { text: "Am großen Lagerfeuer ins Feuer starren (L2/LT halten) – Zwischensequenz, du landest in der Hölle." },
                { text: "Mit der Schrotflinte (unendlich Munition) die Dämonen erledigen, auf Köpfe zielen. Dem offenen Weg durch die brennenden Bäume zur grün leuchtenden Felsöffnung folgen." },
                { text: "Satan („the Pretender“): Erst Ziegen und explodierende Diener töten, bis sein Lebensbalken von Schwarz auf Rot wechselt, dann auf ihn schießen. Wiederholen." },
                { text: "Bei Tod: am Lagerfeuer auf den Holzthron setzen und „Eat“ wählen – direkt zurück in die Hölle ohne Garagen-Dialog." },
                { text: "Nach dem Sieg (Erwachen am Morgen) die Hellspawn Comshot 12 neben dem Holzthron mitnehmen." }
            ],
            rewards: [
                "Dauerhaft erhöhte maximale Gesundheit",
                "Einzigartige Schrotflinte „Hellspawn Comshot 12“ (danach im Waffenschrank jeder Ammu-Nation)",
                "Oberteil „Circles of Hell“ für Jason und Lucia",
                "Dämonen-Tattoos im Tattoo-Studio"
            ],
            lore:     "Ein DOOM-artiger Drogentrip: Die Satanisten-Metalheads Beelzebub und Dave nehmen dich mit auf eine Waldparty, von der aus du in die Hölle „reist“. Laut Waffenbeschreibung ist die Schrotflinte ein Souvenir dieses Erlebnisses.",
            notes: [
                "Zeitfenster widersprüchlich: 22–4 Uhr (Beebom), 0–4 Uhr (allthings.how), 0–5 Uhr (PC Games).",
                "Garage zu? Eine Mission machen oder später wiederkommen. Zu zweit bleibt sie laut PC Games geschlossen.",
                "PC Games erwähnt zusätzlich, auf der Party psychedelische Pilze zu essen.",
                "Laut einer Quelle konnten manche Spieler es in Kapitel 3 nicht mehr starten – lieber in Kapitel 2 erledigen.",
                "Anzahl und Namen der Tattoos sind in den Quellen nicht einheitlich."
            ],
            sources: [
                { name: "Beebom", url: "https://beebom.com/gta-6-defeat-satan-circles-of-hell-side-mission/" },
                { name: "allthings.how", url: "https://allthings.how/gta-6-satan-easter-egg/" },
                { name: "PC Games", url: "https://www.pcgames.de/GTA-6-Spiel-55239/Tipps/Satan-Mission-1561705/" },
                { name: "Gfinity", url: "https://www.gfinityesports.com/article/gta-6-how-to-find-fight-satan" },
                { name: "Vandal", url: "https://vandal.elespanol.com/guias/guia-grand-theft-auto-vi-trucos-consejos-y-secretos/easter-eggs" }
            ]
        },
        {
            id:       "geisterschiff-verfluchtes-messer",
            title:    "Geister-Leuchtturm, Verfluchtes Messer & Geisterschiff",
            category: "Mysterien",
            region:   "Little Hardin Island · Leonard County",
            summary:  "Nachts am Leuchtturm einen Geisterstreit beobachten, das Tagebuch finden, das Verfluchte Messer aus einem Wrack bergen und das Geisterschiff sichten.",
            steps: [
                { text: "Ausrüstung: Boot, Fernglas, Metalldetektor und Tauchausrüstung. Ein Boot mit Tauchausrüstung liegt am Fischer-Dock im Norden von Little Hardin Island (Key Cloner optional); Anfahrt z. B. von den Docks hinter dem Pay 'n' Spray in Waning Sands." },
                { text: "Ab 22 Uhr (ggf. allein) zum St. Lucia Lighthouse am Nordende von Little Hardin Island: Zwei Geister streiten oben, einer stürzt über das Geländer." },
                { text: "Optional: altes Foto am Fuß der Treppe ansehen (Godfrey Asher & Frank Pudney, 1909).", unsure: true },
                { text: "Zur Ruine auf der kleinen Insel nordwestlich des Leuchtturms schwimmen, Tür aufbrechen, zum alten Kamin – das blaue Tagebuch fällt herunter. Lesen." },
                { text: "Mit dem Boot östlich vom Leuchtturm fahren (gegen 1:30 Uhr), bis Nebel und Sturm aufziehen und der Motor ausgeht." },
                { text: "Abtauchen, mit dem Metalldetektor das versunkene Boot finden und neben dem Skelett das grün leuchtende Verfluchte Messer (Cursed Knife) nehmen." },
                { text: "Nach 1 Uhr zurück auf die Leuchtturmspitze und mit dem Fernglas nach Nordosten schauen – das Geisterschiff erscheint kurz." }
            ],
            rewards: [
                "Einzigartige Nahkampfwaffe „Cursed Knife“ (Verfluchtes Messer)",
                "Kein Geld, keine Trophäe"
            ],
            lore:     "Die Geister sind zwei frühere Leuchtturmwärter. Laut Tagebuch hängt alles an einer aus dem Meer geborgenen Truhe, die Frank zurück ins Meer bringen wollte – das Skelett im Wrack ist vermutlich er. Das Geisterschiff erinnert an den Fliegenden Holländer.",
            notes: [
                "Namen, Jahreszahl und Tagebuchinhalt stammen nur von KeenGamer.",
                "Uhrzeiten leicht abweichend: VGC 22 Uhr / nach 1 Uhr, KeenGamer Mitternacht / 1:30 Uhr."
            ],
            sources: [
                { name: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-cursed-knife-ghost-ship-easter-egg-walkthrough/" },
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-ghost-ship-walkthrough-and-cursed-knife-location/" }
            ]
        },
        {
            id:       "evergreen-cabin-tallaloko-messer",
            title:    "Evergreen Cabin & Tallaloko-Messer",
            category: "Mysterien",
            region:   "Lake Tallaloko, East Lummox County · Watson Bay · Mile Zero Air Station",
            summary:  "Zwei versteckte E-Mails fotografieren, den Code aus vier Denkmälern ermitteln und den geheimen Kult-Raum der Evergreen Cabin öffnen.",
            steps: [
                { text: "Kapitel 2 abschließen – vorher lässt sich der Code nicht eingeben." },
                { text: "Unterwasser-Anlage BURG westlich der Mile Zero Air Station (gelbe Boje darüber, Tauchausrüstung nötig, z. B. Kentons Boot in Key Lento): am Computer die E-Mail von Zanda Burg mit dem Handy fotografieren – nur lesen reicht nicht." },
                { text: "Poppers Convenience in Watson Bay: durch „Employees Only“ ins Büro und die E-Mail von Marcus Fielding am Computer fotografieren." },
                { text: "Optional Code aus den vier Denkmälern ableiten: Blanco Memorial = 7 · Big Entrance (Dalton Island) = 3 · Glocke am Tallaloko Amphitheater = 0 · Monument of Leonidan Supremacy = 4.", unsure: true },
                { text: "Nachts zur Evergreen Cabin am Westufer des Lake Tallaloko (Tallaloko Lakeside Resort, nahe Amphitheater). Wachen rufen die Polizei – schleichen oder um die Mauer herumschwimmen." },
                { text: "Durch die offene Tür die Holztreppe hoch und am Keypad der verschlossenen Tür eingeben:", code: "7304" }
            ],
            rewards: [
                "Einzigartige Waffe „Tallaloko Knife“",
                "Schmuck im Wert von über 60.000 $ (Angaben bis 67.200 $)"
            ],
            lore:     "Hinter der Tür liegt ein geheimer Kult-Raum. Die E-Mails von Zanda Burg und Marcus Fielding führen über eine Art Amateur-Spionage zu den Symbolen, die die Denkmäler in Zahlen übersetzen.",
            notes: [
                "Code wird nicht akzeptiert? Kapitel 2 und beide E-Mails (fotografiert!) prüfen.",
                "Zuordnung der Denkmäler zu den Ziffern nur bei VGC gefunden; der Code 7304 selbst ist mehrfach bestätigt."
            ],
            sources: [
                { name: "VGC", url: "https://www.videogameschronicle.com/guide/how-to-open-the-evergreen-cabin-and-get-the-tallaloko-knife-in-gta-6/" },
                { name: "PC Games", url: "https://www.pcgames.de/GTA-6-Spiel-55239/Tipps/Evergreen-Cabin-Guide-Money-Tallaloko-Knife-Door-Code-1561496/" }
            ]
        },
        {
            id:       "gliding-man",
            title:    "Das Gliding-Man-Mysterium",
            category: "Mysterien",
            region:   "Mount Kalaga National Park · Lummox County",
            summary:  "Vier Feuerwachtürme am Mount Kalaga, Logbücher verschwundener Ranger und ein verschlossener Schuppen – bislang ungelöst.",
            steps: [
                { text: "Nachts zum Mount Kalaga National Park, Hubschrauber empfohlen. Tagsüber erscheint am Schuppen kein Keypad." },
                { text: "Switchback Tower (Ostseite des Mount Kalaga): orangenes Logbuch oben lesen – Ranger „SF“ und „KB“, „Who is the Gliding Man?“." },
                { text: "Kalaga Tower (nordöstlich, nördlich des Kalaga Reservoir): Logbuch, Bargeld und Sammelkarte mitnehmen." },
                { text: "Stone Hills Tower (westlich des Gipfels): oben den Code auf dem Zettel an der Pinnwand (Area-69-Schild) lesen, dann den Schuppen am Fuß des Turms öffnen.", code: "69185" },
                { text: "Im Schuppen: blaues Logbuch mit Zeichnungen des Gliding Man, Geldkassette und Tattoo-Designs zum Scannen." },
                { text: "Moreau Tower (nördlich, Waldbrandgebiet nahe Mac Alister Gold Mine): nachts oben ans Funkgerät – seltsame Geräusche ab ca. 22 Uhr, am stärksten gegen 2:40–3:00 Uhr." }
            ],
            rewards: [
                "Bargeld und Sammelkarte (Kalaga Tower)",
                "Geldkassette und Tattoo-Designs (Stone-Hills-Schuppen)",
                "Keine Trophäe, keine Spezialwaffe"
            ],
            lore:     "Die Logbücher erzählen von Funkstörungen, Lichtern am Himmel und einem Brand am Moreau Tower am 16. Juni um 3 Uhr, nach dem evakuiert wurde – die Ranger sind verschwunden. Wer oder was der Gliding Man ist, hat bisher niemand gelöst.",
            notes: [
                "Stand Dezember 2026 ungelöst – kein bekannter Abschluss, zählt nach aktuellem Wissen nicht zu 100 %.",
                "Code-Widerspruch: Gfinity nennt 6985; VGC und esports.ru nennen 69185."
            ],
            sources: [
                { name: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-gliding-man-mystery-all-fire-tower-locations-clues-and-shed-code-explained/" },
                { name: "Gfinity", url: "https://www.gfinityesports.com/article/gta-6-gliding-man-easter-egg-explained-all-clues-and-locations-so-far" },
                { name: "esports.ru", url: "https://esports.ru/gta-6/guides/gta-6-zagadka-gliding-man/" }
            ]
        },
        {
            id:       "freddie-bunker",
            title:    "Freddie – Doomsday-Prepper-Bunker",
            category: "Fremde & Freaks",
            region:   "North Leonard County (nördlich Lake Leonida)",
            summary:  "In das minen- und drohnengesicherte Gelände des Prepper Freddie einbrechen, zweimal – Belohnung: Geld, sein Dubsta und Hurrikan-Wetter.",
            steps: [
                { text: "Gelände an der SR-27 nördlich von Lake Leonida (Schild „Ripe Pick'ns Grove“) aufsuchen. Ohne Marker – Freddie verweigert über die Sprechanlage am Elektrozaun den Zutritt." },
                { text: "Erster Einbruch: Auf der Ostseite mit dem Baufahrzeug (Bulldozer/Radlader) den einzelnen orangefarbenen Container wegschieben – darunter führt eine Leiter in einen Tunnel ins Gelände." },
                { text: "Fast unsichtbaren Näherungsminen (rotes Licht, Piepen) ausweichen oder abschießen, Drohnen vom Bunkerdach abschießen. Fokus (L3 + R3) hilft. An der Bunker-Sprechanlage mit Freddie reden – er meldet sich wieder." },
                { text: "Nach 1–2 Ingame-Tagen schreibt Freddie: „Retest Freddie's Defenses“ startet. Der Tunnel ist jetzt zu – über den Turm an der Nordostecke klettern und über den Zaun springen. Automatikwaffe mitnehmen." },
                { text: "Minenfeld durchqueren, Drohnen (erst 2, dann 3) abschießen, mit der Bunkertür interagieren. Freddie führt dich herum." },
                { text: "Hurrikanwarnung: Wähle „Bleiben“ oder „Gehen“ – beides schließt die Mission ab." }
            ],
            rewards: [
                "10.000 $",
                "Hurrikans als neues Wetter in Leonida",
                "Freddies Benefactor Dubsta (zum Behalten bei Pay 'n' Spray für 6.250 $ registrieren)",
                "Nur Lucia + „Bleiben“: Cream Bunny Pajamas (Hasen-Pyjama)"
            ],
            lore:     "Freddie ist ein Weltuntergangs-Prepper, der seinen Bunker für unknackbar hält. Wer seine Verteidigung überwindet, darf den ersten Hurrikan mit ihm aussitzen – oder draußen erleben.",
            notes: [
                "Ab Kapitel 1 bzw. kapitelunabhängig, Jason oder Lucia. Zählt für die Trophäe „Strangers & Freaks“.",
                "„Bleiben“ belastet laut Push Square die Beziehung zum Partner; „Gehen“ zeigt den ersten Hurrikan. Der Pyjama ist verpassbar.",
                "Widerspruch bei der Belohnung: Eine Quelle nennt nur 5.000 $; PowerPyx, Push Square, Beebom und OfZen nennen 10.000 $. Dubsta und Pyjama nennt PowerPyx nicht.",
                "Kleine Abweichungen: Bulldozer (Push Square) vs. Radlader (PowerPyx); „Aussichtsturm“ vs. „Wasserturm“ an der Nordostecke."
            ],
            sources: [
                { name: "Push Square", url: "https://pushsquare.com/guides/gta-6-retest-freddies-defenses-walkthrough" },
                { name: "PowerPyx", url: "https://powerpyx.com/gta-6-retest-freddies-defenses-walkthrough" },
                { name: "Beebom", url: "https://beebom.com/gta-6-strangers-and-freaks-side-missions/" },
                { name: "OfZen and Computing", url: "https://www.ofzenandcomputing.com/gta-6-strangers-and-freaks-side-missions/" }
            ]
        },
        {
            id:       "kyle-mckittrick",
            title:    "Kyle McKittrick – Erdbeerfarmer & roter Mutant",
            category: "Fremde & Freaks",
            region:   "Port Gellhorn · Frogswater (Kelly County) · Leonard County",
            summary:  "Für Farmer Kyle Felder besprühen und Chemikalien beschaffen – bis seine Experimente ihn in einen riesigen roten Mutanten verwandeln.",
            steps: [
                { text: "„Pilot Wanted“-Flyer an der Außenwand neben der Rezeption des Starlet Motel (Port Gellhorn) lesen (ab Kapitel 2)." },
                { text: "„Check Out McKittrick Farm“: Zur Landebahn der Farm in Frogswater, mit Kyle reden, im Crop Duster starten. „Spray Chemicals“ über den Waffenrad wählen (L1/LB), mit R1/RB über die markierten Felder sprühen, landen. Lohn: 400 $." },
                { text: "„Collect Chemicals for Kyle“: Ca. 1 Ingame-Tag später per SMS. Im Biker-Gelände in Leonard County den weißen Van mit Chemikalien finden. Die Biker wollen 5.000 $ – zahlen oder kämpfen." },
                { text: "Van in die Scheune der McKittrick Farm fahren. Lohn: 1.000 $; Kyles Erdbeeren geben einen kurzen Stat-Boost." },
                { text: "„Buddy?“ (ab Kapitel 3, kann dauern): Polizei umstellt die Farm. Vorher speichern, wenn du beide Enden sehen willst." },
                { text: "Ende A (Kyle helfen): Außerhalb der Absperrung warten, bis Kyle herauskommt, mit ihm reden (Umarmung optional, kostet Gesundheit). Kein Geld." },
                { text: "Ende B (Mutandis-Agent): Polizei ansprechen („Kyle's Friend“ → „I'm fine“), Schutzanzug anziehen, in die Scheune; den ausbrechenden Kyle ausschalten, bevor er die Polizisten tötet. 5.000 $ per BuckMe." }
            ],
            rewards: [
                "400 $ + 1.000 $ + (nur Ende B) 5.000 $ – insgesamt 1.400 $ (retten) bzw. 6.400 $ (töten)",
                "Laut Beebom/OfZen bei einer Entscheidung dauerhafter Ausdauer-Bonus"
            ],
            lore:     "Kyle McKittrick experimentiert auf seiner Erdbeerfarm mit Chemikalien – bis er selbst zum roten Riesen mutiert und die Behörde „Mutandis“ anrückt.",
            notes: [
                "Ab Kapitel 2; „Buddy?“ erst ab Kapitel 3. Beide Enden zählen für die Trophäe „Strangers & Freaks“.",
                "Der Ausdauer-Bonus wird nur von Beebom und OfZen erwähnt, nicht in den Detail-Walkthroughs – unbestätigt.",
                "GIGA nennt Lucia als Figur für den Start; andere Quellen nennen keine Einschränkung."
            ],
            sources: [
                { name: "Final Boss", url: "https://finalboss.io/gta-6-kyle-questline" },
                { name: "MagicGameWorld", url: "https://www.magicgameworld.com/gta-6-kyle-walkthrough-collect-chemicals-and-choose-a-buddy-ending/" },
                { name: "GamesHorizon", url: "https://gameshorizon.com/guides/how-to-get-the-strangers-freaks-trophy-in-gta-6/" },
                { name: "Beebom", url: "https://beebom.com/gta-6-strangers-and-freaks-side-missions/" }
            ]
        },
        {
            id:       "alvan-west",
            title:    "Alvan West – Gellhorns vermisste Touristen",
            category: "Fremde & Freaks",
            region:   "Port Gellhorn · Kelly County · Lummox County",
            summary:  "Über Vermisstenplakate und „gruselige Fotos“ drei Leichen finden und den Serienmörder hinter der Tipline zur Strecke bringen.",
            steps: [
                { text: "Ab Kapitel 2 (Lucia freigeschaltet): Vermisstenplakat im Rezeptionsbüro des Starlet Motel in Port Gellhorn untersuchen. Alternativ Flyer vor dem Minimarkt 247. Die „Kelly County Tip Line“ landet in deinen Kontakten." },
                { text: "Zum verlassenen Lagerhaus gegenüber von Moses' Werkstatt. Rechts herum zur Rückseite gehen und durch das Loch unten in der Wand kriechen." },
                { text: "Im Trophäenraum hinter den Plastikvorhängen die drei Fotos in den Spinden fotografieren. Sie landen in der Galerie unter „Gruselige Fotos“ (Creepy Photos)." },
                { text: "Schrottplatz östlich vom Pay 'n' Spray: Kofferraum des pinken Oldtimers öffnen und die Leiche der Tipline melden.", code: "Kennzeichen PRTYGRL" },
                { text: "Trailerpark im Norden unter dem rostigen Wasserturm: im hellblauen Trailer die losen Dielen rechts untersuchen und Leiche melden." },
                { text: "Kleiner Teich/Sumpf westlich der Stadt bei Wild Hog Point: halb versunkenes Auto untersuchen und Leiche melden. Am besten tagsüber – Alligatoren!" },
                { text: "Nach der dritten Meldung ruft die Tipline zurück. Zurück ins Lagerhaus (Trophäenraum) – laut GIGA erst nach der Hauptmission „Kaffeepause“ verfügbar.", unsure: true },
                { text: "Mit Alvan West sprechen und den zusätzlichen Spind öffnen (Foto von Jason & Lucia) – er greift an. Kommst du zu zweit, erledigt der Partner ihn sofort; allein wirst du betäubt (empfohlen für die volle Story)." },
                { text: "Allein-Variante: Als Partner der Nachricht zur Mine folgen, Geröll an der markierten Stelle wegräumen und den Entführten aus dem Sarg befreien." },
                { text: "Alvan in den Stollen aufspüren (seine Stimme verrät die Richtung, Fokusmodus hilft) und erschießen. Danach dem Partner aus der Grube helfen." }
            ],
            rewards: [
                "Laut Beebom/OfZen: Island Poacher FF-50, Mahi Nipper .38, Mason and Keen Longshot (optionale Beute), Alvan Wests Brille",
                "Laut KeenGamer/Push Square: keine nennenswerte Belohnung"
            ],
            lore:     "Alvan West betreibt selbst die „Kelly County Tip Line“ und hängt die Vermisstenplakate auf – die vermissten Touristen sind seine Opfer. Er beobachtet die Ermittlungen von Jason und Lucia und macht sie zu seinen nächsten Zielen.",
            notes: [
                "Ab Kapitel 2. Für die komplette Quest müssen Jason und Lucia spielbar sein. Zählt für die Trophäe „Strangers & Freaks“.",
                "Start laut GIGA nach Hauptmission „Was ist in der Tasche“ (Kapitel 2); andere Quellen nennen nur Kapitel 2.",
                "Lage der Mine widersprüchlich: GIGA nennt Kalaga Reservoir (Lummox County), KeenGamer „nahe Dawson Dam“.",
                "Alvan stirbt in jeder Variante, eine Festnahme ist nicht möglich.",
                "Easter Egg (nur KeenGamer): 3–5 Ingame-Tage nach Alvans Tod zur Mine zurück und in die Grube schauen – sein Geist zieht dich hinab. Vorher speichern.",
                "Widerspruch bei den Belohnungen (siehe oben)."
            ],
            sources: [
                { name: "GIGA", url: "https://www.giga.de/games/gta-6-vermisste-touristen-personen-in-port-gellhorn-finden-loesung--01M8BRF36AJEWCEEZF5BWQC46D" },
                { name: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-serial-killer-missing-persons-locations/" },
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-all-missing-persons-locations-and-serial-killer-walkthrough/" },
                { name: "Push Square", url: "https://www.pushsquare.com/guides/gta-6-missing-person-alvan-return-to-the-trophy-room-walkthrough" },
                { name: "Beebom", url: "https://beebom.com/gta-6-strangers-and-freaks-side-missions/" },
                { name: "OfZen and Computing", url: "https://www.ofzenandcomputing.com/gta-6-strangers-and-freaks-side-missions/" }
            ]
        },
        {
            id:       "yago",
            title:    "Yago – Straßenrennen in Vice City",
            category: "Fremde & Freaks",
            region:   "Salton · Little Cuba (Vice City)",
            summary:  "Jason wird Mentor des jungen Straßenrennfahrers Yago – bis ein Drogendeal tödlich endet.",
            steps: [
                { text: "Nach der Story-Mission „Dealer's Choice“ (Kapitel 3) fügt Manuel Jason zum Chat „Hit 'n' Run VC“ hinzu." },
                { text: "„Join a Street Race“ (Salton): Mit Santiago reden, Rennen „Shoreline“ wählen, Auto mieten (600–900 $). Sieg bringt bis 3.000 $; Gewinnen ist nicht nötig." },
                { text: "„Bumper to Bumper“ (Little Cuba, nur Jason): Bei El Rincon Notorio treffen, in der Tuning-Werkstatt „Custom Street Racing Build“ und „Nitrous Boost“ einbauen (Yago zahlt), Rennen fahren, Fahndung abschütteln. 500 $. Schloss-Symbol am Marker? Bis Nachmittag/Abend schlafen." },
                { text: "„Race Against Yago“ (Salton, VERPASSBAR): Sanduhr-Symbol – sofort machen! Rennen „Freeway Run“ wählen. Sieg bis 3.800 $." },
                { text: "„Brother to Brother“ (Little Cuba, nur Jason): An der Hintertür von El Rincon Notorio klopfen, mit Yagos Elegy zum Tisha-Wocka-Flohmarkt, Deal der Guardia Brothers platzt – Tasche mit markierten Scheinen schnappen und zurückkämpfen." },
                { text: "Yago überschlägt sich auf der Flucht und gesteht, verdeckter Polizist zu sein. „Retten“ oder „Zurücklassen“ – Yago stirbt in jedem Fall. Zurücklassen gibt Jason den Vermerk „Ruthless“." }
            ],
            rewards: [
                "Bis zu 7.300 $ aus den Rennen (3.000 + 500 + 3.800, abzüglich Miete)",
                "Yagos getunte Annis Elegy (Registrierung bei Pay 'n' Spray 4.250 $, Verkauf bis 10.000 $)",
                "Markierte Scheine – bei Yasmani in Little Cuba für 9.000 $ eintauschen"
            ],
            lore:     "Der junge Yago träumt von der Straßenrennszene und sieht in Jason einen großen Bruder – doch er ist ein verdeckter Ermittler, und der Drogendeal kostet ihn das Leben.",
            notes: [
                "Ab Kapitel 3, Questreihe als Jason. Zählt für die Trophäe „Strangers & Freaks“.",
                "„Race Against Yago“ ist zeitkritisch und kann dauerhaft verschwinden – vorher manuell speichern. Laut PowerPyx zählen verpassbare Missionen nicht für 100 %.",
                "Der 9.000-$-Tausch bei Yasmani ist nur in KeenGamer und einer Suchzusammenfassung belegt."
            ],
            sources: [
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-all-yago-missions-walkthrough/" },
                { name: "Final Boss", url: "https://finalboss.io/gta-6-yago-questline" },
                { name: "GamesHorizon", url: "https://gameshorizon.com/guides/how-to-get-the-strangers-freaks-trophy-in-gta-6/" },
                { name: "PowerPyx", url: "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/" }
            ]
        },
        {
            id:       "papa-audacity",
            title:    "Papa Audacity – Stunts & DacityCoin",
            category: "Fremde & Freaks",
            region:   "Ocean Beach · La Perle · Peacock Bay · Sundown Airfield · Tequesta",
            summary:  "Sechs Stunt-Missionen für den Krypto-Stuntman Papa Audacity – und rechtzeitig die DacityCoins verkaufen, bevor der Coin crasht.",
            steps: [
                { text: "Flyer am Schwarzen Brett in der Lobby des Bayside-Apartments lesen (Kapitel 3), Marker „The Unknown Stuntman“ am Südende von Ocean Beach." },
                { text: "„The Unknown Stuntman“: Gaskanister an der Rampe anbringen, Lunte am Motorrad anzünden, beim Ingenieur „Give Details“ wählen." },
                { text: "„Trial by Tire“ (La Perle, gleiche Figur wie in Mission 1!): Drei Dirtbike-Prüfungen – Parkhaus-Parcours, Dach-Lauf bis x50-Multiplikator, Sprung vom Dach ins Wasser." },
                { text: "„Quit Your Job, Sell Your House“ (Peacock Bay Condominiums, Jason und Lucia zusammen): Heli-Sprung über Catalan Key, Fallschirm ins Stadion, verletzten Papa zum Truck tragen und ins Krankenhaus fahren, Polizei abhängen." },
                { text: "„AudaCity Stunts“: Sieben Promo-Stunts in Vice City (fünf Dirtbike-Sprünge, ein Fallschirm-Parcours Downtown, ein Sprung am Flughafen). Zählen nicht für „Cunning Stunts“." },
                { text: "„Catching a Whale“ (Sundown Airfield): Mit dem Flugzeug durch markierte Punkte fliegen, dann mit dem Fallschirm auf einer Yacht landen." },
                { text: "„The Audacity“ (Neo Paloma Apartments, Tequesta): Launch-Party. Deine 5.000 DCTY übers Handy VERKAUFEN, nachdem der Heli gelandet ist und BEVOR du aufs Motorrad steigst (ca. 5,05 $/Coin). Danach Sprung in den Pool, Schießerei, Fahndung loswerden, Papa anrufen." }
            ],
            rewards: [
                "AudaCity Sandking (Mission 3, Verkauf über 10.000 $)",
                "Ca. 25.000 $ aus dem DacityCoin-Verkauf (im Aufzug nur ca. 22.350 $, nach dem Stunt 0 $)"
            ],
            lore:     "Papa Audacity ist Stuntman und Krypto-Influencer, der für seine virtuelle Welt „AudaCity“ und den Coin DacityCoin (DCTY) wirbt. Der Launch entpuppt sich als Rug Pull.",
            notes: [
                "Ab Kapitel 3, Start als Jason oder Lucia. Zählt für die Trophäe „Strangers & Freaks“.",
                "Missionen 1–5 zahlen kein Bargeld. Wer nach dem letzten Stunt verkauft, bekommt nichts – der Coin bricht zusammen."
            ],
            sources: [
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-papa-audacity-missions-and-best-time-to-sell-dacitycoin/" },
                { name: "The Droid Guy", url: "https://thedroidguy.com/gta-6-papa-audacity-missions-1312677" },
                { name: "Beebom", url: "https://beebom.com/gta-6-strangers-and-freaks-side-missions/" },
                { name: "GamesHorizon", url: "https://gameshorizon.com/guides/how-to-get-the-strangers-freaks-trophy-in-gta-6/" }
            ]
        },
        {
            id:       "pilot-pete",
            title:    "Pilot Pete – The Last Mile (Schmuggelflüge)",
            category: "Fremde & Freaks",
            region:   "Sundown Private Airfield · Wild Hog Airfield · Southpoint Airfield · Kelly County · Leonard County",
            summary:  "Für Pilot Pete sein Flugzeug zurückholen und im Tiefflug Pakete über Leonida abwerfen – die lukrativste Fremden-Reihe.",
            steps: [
                { text: "Pete lernt Jason in der Story-Mission „Company Property“ kennen und ruft später an (Nachricht „Hangar 3“). Nur Jason." },
                { text: "„The Last Mile: Passing the Torch“ (Sundown Private Airfield): Im Hangar durch die rote Tür ins Hinterzimmer, KZ-59-Sturmgewehr vom Tisch nehmen, Petes Safe öffnen.", code: "3718" },
                { text: "Mit dem Flugzeug flüchten, TIEF fliegen (sonst Entdeckung), drei Pakete abwerfen: über Buckskin Swamp, über den Wasserwegen südlich von Big Pine, am Nordende von Belpoint Island. Auf der Piste südlich von Port Gellhorn landen. 12.000 $." },
                { text: "„The Last Mile: Backseat Pilot“ (ca. ½ Ingame-Tag später, Wild Hog Airfield): Wasserflugzeug neben dem Lieferanten auf dem Wasser landen, Paket holen, 7 Abwürfe in 2 Ingame-Stunden, rote Zonen meiden, Flugzeug zurück zum Hangar (sonst 3.000 $ Abzug). 20.000 $." },
                { text: "„Pete's Deliveries: Southpoint Airfield“ (Mariana County): Beim Lieferanten landen, Schießerei, Tasche holen, 7 Abwürfe bis 20:00 Uhr." },
                { text: "„Pete's Deliveries: Avery Allen & Co.“ (Kelly County): Auf dem Wasser beim Lieferanten landen, 7 Abwürfe bis 14:00 Uhr." },
                { text: "„Deliver Packages“ (Finale, Leonard County, nach Petes SMS): Im Feld beim Lieferanten landen, 7 Abwürfe bis 08:00 Uhr." }
            ],
            rewards: [
                "Insgesamt ca. 92.000 $ (12.000 $ + viermal je 20.000 $ bei pünktlichen Läufen)",
                "KZ-59 (Sturmgewehr aus dem Hangar) + Safe-Inhalt",
                "Petes Dodo (Wasserflugzeug) – laut Beebom/OfZen"
            ],
            lore:     "Der alternde Schmugglerpilot Pete will aussteigen und übergibt Jason seine offenen Drogenflüge – „The Last Mile“.",
            notes: [
                "Nur Jason. Zählt für die Trophäe „Strangers & Freaks“; laut einer Quelle für 100 % nötig.",
                "Widerspruch beim Start: Push Square sagt Ende Kapitel 3, games.gg/Final Boss/GamesHorizon sagen Anfang Kapitel 4 kurz nach „Pool Day“.",
                "Dass Pete am Ende seinen Dodo überlässt, nennen nur Beebom und OfZen; die Detail-Walkthroughs erwähnen es nicht."
            ],
            sources: [
                { name: "Final Boss", url: "https://finalboss.io/gta-6-pilot-pete-the-last-mile" },
                { name: "Push Square", url: "https://www.pushsquare.com/guides/gta-6-the-last-mile-passing-the-torch-pete-recover-petes-plane-walkthrough" },
                { name: "games.gg", url: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-the-last-mile-missions-pilot-pete-walkthrough/" },
                { name: "OfZen and Computing", url: "https://www.ofzenandcomputing.com/gta-6-strangers-and-freaks-side-missions/" },
                { name: "Beebom", url: "https://beebom.com/gta-6-strangers-and-freaks-side-missions/" }
            ]
        },
        {
            id:       "dodos-rising",
            title:    "Dodos Rising – Tierrechts-Aktivisten",
            category: "Fremde & Freaks",
            region:   "Southside/VCIA · Catalan Key · Watson Bay · Emerald Springs · Capri",
            summary:  "Vier Einsätze für radikale Tierschützer – Schimpanse befreien, Orca freilassen, Fracking stoppen, einen Dodo ausbrüten.",
            steps: [
                { text: "Start: Mit Noah (gelber Pavillon an der Schnellstraße südlich des Vice City International Airport) oder Rosebud (vor dem Vice City Oceanarium, Catalan Key) reden und Kontakte tauschen." },
                { text: "„Bring Out the Chimp“ (Noah, nachts): In das Tierheim beim Flughafen schleichen (nicht-tödlich), 7 Affenkäfige und die markierten Schimpansen fotografieren, Käfig mit Gabelstapler aufladen und zum Dock bringen." },
                { text: "„Sisters of the Sea“ (Rosebud, nachts; Reihenfolge mit Mission 1 egal): Über den Zaun, optional den Heilkristall im Seekuh-Becken holen, Orca-Truck stehlen und zum Ufer nordöstlich von Key Lento fahren. Der Orca tötet Rosebud – Polizei abschütteln." },
                { text: "„Twin Flames“ (Tyler & Steve, nach Mission 1+2): An der Tankstelle in Watson Bay mit Dixi-Klos zur Fracking-Anlage, Alarm auslösen, die zwei richtigen Ventile drehen (schwarzes Rohr mit rotem Streifen; zweites Ventil von links am unteren pinken Rohr), Bohrer am oberen Pult einfahren. Steve retten ist optional." },
                { text: "„Dodo, Rise!“ (unbekannte Nummer, Emerald Springs; Rüstung & Munition mitnehmen): Dodo-Ei aus dem Brutgebäude stehlen, per Sumpfboot zu Jeff, Küken am Obststand mit Sprunk füttern, Dieb jagen, Tierarzt in Capri, Mutandis-Agenten bekämpfen, Dodo oben auf dem Wachturm Yvonne übergeben." }
            ],
            rewards: [
                "5.000 $ – kommt erst nach Yvonnes Folge-SMS, nicht direkt nach dem Finale"
            ],
            lore:     "„Dodos Rising“ ist eine Aktivistengruppe, deren Rettungsaktionen jedes Mal katastrophal enden – am Ende wirft Yvonne den frisch geschlüpften Dodo vom Turm.",
            notes: [
                "Kein Kapitel angegeben (PowerPyx: kapitelunabhängig; GIGA: Kapitel 3). Finale laut games.gg als Lucia.",
                "Trophäen-Status umstritten: PowerPyx/Beebom zählen es als 9. Reihe für „Strangers & Freaks“, KeenGamer als Ersatzoption, OfZen sagt „zählt nicht“.",
                "Quellen nennen 4 bzw. 6 Missionen (GIGA/eine weitere Quelle zählen offenbar Teilaufgaben mit)."
            ],
            sources: [
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-dodos-rising-questline-walkthrough/" },
                { name: "games.gg", url: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-dodos-rising-questline-walkthrough/" },
                { name: "PowerPyx", url: "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/" }
            ]
        },
        {
            id:       "shirley",
            title:    "Shirley – Rum & Peggys Scooter (verpassbar)",
            category: "Fremde & Freaks",
            region:   "Key Lento",
            summary:  "Zwei kleine Gefälligkeiten für Jasons Nachbarin Shirley – nur in Kapitel 1 und danach weg.",
            steps: [
                { text: "Voraussetzung: „Gear Up“, „Lab Fees“, „Just a Scratch“ und „Unwanted Attention“ erledigt. Als Jason in Jasons Straße auf die rufende Shirley achten und ansprechen." },
                { text: "„Get Shirley's Rum“: Bei „Three Sheets Liquor“ südlich von Jasons Haus den Rum besorgen und zurückbringen. Optional nach den Vogelgeräuschen fragen – markiert die „Exotic Animals“-Tarnfirma als Raubziel." },
                { text: "„Steal the Scooter“ (ca. 1 Tag später): Peggys Elektromobil aus ihrer Einfahrt (hinter Shirleys Haus, über das Wasser) stehlen und durch Shirleys Haustür IN ihr Haus fahren." }
            ],
            rewards: [
                "Rum: Fokus-Erhöhung + höheres Profi-Verbrecher-Rating",
                "Scooter: nichts bzw. umstritten (Nutzung von Shirleys Penumbra laut einer Wiki)"
            ],
            lore:     "Shirley ist Jasons exzentrische Nachbarin in Key Lento, die sich mit ihrer Nachbarin Peggy einen Kleinkrieg liefert.",
            notes: [
                "VERPASSBAR: Beide Missionen verschwinden dauerhaft, sobald die Story-Mission „Tourist Trap“ (Mattias Angebot annehmen) startet.",
                "Nur Jason, nur Kapitel 1. Zählt nicht für „Strangers & Freaks“; ob für 100 % nötig, ist umstritten (KeenGamer/PowerPyx: nein)."
            ],
            sources: [
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-shirley-missions-how-to-complete-get-shirleys-rum-and-steal-the-scooter/" },
                { name: "Push Square", url: "https://www.pushsquare.com/guides/gta-6-steal-the-scooter-walkthrough" },
                { name: "PowerPyx", url: "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/" }
            ]
        },
        {
            id:       "cal-fishing",
            title:    "Cal – Catch a Bigger Fish (Angeln)",
            category: "Fremde & Freaks",
            region:   "Gambit Bay (Mariana County)",
            summary:  "Cal wettet, dass Jason keinen Papageifisch über 2 lbs fängt.",
            steps: [
                { text: "Nach „Feng Shui“ (Kapitel 1) schreibt Cal und fordert Jason zum Angel-Duell in Gambit Bay heraus." },
                { text: "Boot holen, zum markierten Spot fahren und über das Fahrzeugmenü ankern." },
                { text: "Angel mit „Small Saltwater Lure“ ausrüsten und einen Stoplight Parrotfish über 2 lbs fangen." },
                { text: "Fang fotografieren und an Cal schicken (X/A)." }
            ],
            rewards: [
                "Fokus-Erhöhung",
                "Fortschritt für die Trophäe „Baited My Tackle“"
            ],
            lore:     "Cal ist Jasons Kumpel und Angelfreund aus den Keys.",
            notes: [
                "Kapitel 1, Jason. Zählt nicht für „Strangers & Freaks“.",
                "Danach folgen weitere Angel-Herausforderungen (z. B. Atlantic Spadefish über 6 lbs); GIGA nennt 5 Cal-Missionen.",
                "Zusatzmission „Ring the Bell!“ (Cal in der Rusty Anchor betrunken nach Hause fahren) ist laut KeenGamer vor „Swamped“ verpassbar – gibt Rusty-Anchor-Shirt und -Cap."
            ],
            sources: [
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-all-side-missions-and-questlines-walkthrough/" },
                { name: "PowerPyx", url: "https://powerpyx.com/gta-6-catch-a-bigger-fish-walkthrough" },
                { name: "games.gg", url: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-catch-a-bigger-fish-cals-fishing-challenge/" }
            ]
        },
        {
            id:       "moses-vehicles",
            title:    "Moses – Fahrzeugdiebstähle",
            category: "Fremde & Freaks",
            region:   "Port Gellhorn · Kelly County · Lummox County",
            summary:  "Sechs Wunschfahrzeuge für Moses' Werkstatt stehlen – Belohnung: Moses' Sultan.",
            steps: [
                { text: "Kapitel 2: Nach „Girls' Trip“ mit Lucia zu Moses' Werkstatt in Port Gellhorn, „Daily Driver“ erledigen (weißen '82 Crawler finden)." },
                { text: "„Steal Vehicles for Moses“: Jeweils ein Ziel nach dem anderen ohne Tracker abliefern. Grundlohn: Yosemite 1500 1.850 $ · Futo 1.500 $ · Hellion 1.400 $ · Bandito 3.350 $ · Vamos 4.200 $ · Nightblade 6.310 $ (plus Zustandsbonus)." },
                { text: "Declasse Vamos: Verschlossener Schuppen am Rockledge Road östlich von Grayson – Tastenfeld-Code.", code: "2727" },
                { text: "„Collect Moses' Gift“: Nach dem letzten Auto auf Moses' SMS warten, die kleinere Garage neben der Werkstatt öffnen." }
            ],
            rewards: [
                "Moses' Sultan (getunter Street Racer, registrieren zum Behalten)",
                "Verkaufserlöse der Fahrzeuge"
            ],
            lore:     "Moses ist ein Hehler und Werkstattbesitzer in Port Gellhorn, der Lucia und Jason gestohlene Autos abkauft.",
            notes: [
                "Zählt nicht für „Strangers & Freaks“.",
                "Lohnbeträge stammen aus Final Boss; für den Vamos nennen andere Quellen 4.130 $ bzw. 4.135 $."
            ],
            sources: [
                { name: "Final Boss", url: "https://finalboss.io/gta-6-moses-vehicle-deliveries" },
                { name: "VGC (Vamos-Code)", url: "https://www.videogameschronicle.com/guide/gta-6-moses-declasse-vamos-door-code/" },
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-all-side-missions-and-questlines-walkthrough/" },
                { name: "PowerPyx", url: "https://www.powerpyx.com/gta-6-collect-moses-gift-walkthrough/" }
            ]
        },
        {
            id:       "bret-vogel-hunting",
            title:    "Bret Vogel – Jagd & Target Decks",
            category: "Fremde & Freaks",
            region:   "Mount Kalaga (Lummox County) · ganz Leonida",
            summary:  "Mit Veteran Bret jagen gehen und 15 Jagd-Aufträge erfüllen – inklusive drei einzigartiger Tiere.",
            steps: [
                { text: "Nach „Coffee Break“ (Kapitel 2) als Jason auf Brets SMS warten. Jason muss allein sein – mit Lucia startet die Mission nicht." },
                { text: "„Veteran Hunted“: Bei Killtelligence Provisions treffen, Fokus (L3 + R3) aktivieren, Fährte folgen, Hirsch studieren und mit der SM-69 in „Pristine“-Zustand erlegen, in den Truck laden und zur Hütte bringen." },
                { text: "„Bret's Target Decks“: 15 Aufträge kommen nacheinander per SMS – geforderte Tiere in Good/Pristine-Zustand abliefern. Fortschritt unter Fortschritt → Kontakte → Bret Vogel." },
                { text: "Einzigartige Tiere: Deck 13 – Panther auf Belpoint Island (SM-69); Deck 14 – goldbrauner Kojote im Farmland nördlich von Belville; Deck 15 – weißer Fuchs bei Howe Dairy, Emerald Springs (beide mit Hawk & Little Mediator)." }
            ],
            rewards: [
                "Veteran Hunted: 500 $ + Killtelligence SM-69",
                "Deck 1: Wortham W-22 · Deck 4: Camo-Jagdoutfit · Deck 9: SMS-01 + Killtelligence-Shirt",
                "Erstes einzigartiges Tier: Trophäe „Fair Game“",
                "Deck 15: Truck „Bret's Rebel“ und bis zu 18.250 $"
            ],
            lore:     "Bret Vogel ist ein Kriegsveteran mit Jagdhütte in den Bergen, der Jason in die Jagd einweist.",
            notes: [
                "Alle 15 Target Decks sind für 100 % nötig. Nur Jason. Zählt nicht für „Strangers & Freaks“.",
                "Deck-Belohnungen im Detail nur bei KeenGamer belegt."
            ],
            sources: [
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-all-bret-vogel-hunting-target-decks-missions-walkthrough/" },
                { name: "PowerPyx", url: "https://powerpyx.com/gta-6-veteran-hunted-meet-bret-walkthrough" },
                { name: "games.gg", url: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-veteran-hunted-mission-walkthrough-deer-hunt/" }
            ]
        },
        {
            id:       "billy-thrillbillies",
            title:    "Billy – Thrillbillies",
            category: "Fremde & Freaks",
            region:   "Thrillbilly Mud Club (Kelly County) · Port Gellhorn · Ocean Beach · Ambrosia",
            summary:  "Dirtbike-Rennen und Raubzüge mit Billys Biker-Truppe vom Thrillbilly Mud Club.",
            steps: [
                { text: "„Thrillbillies“ (Kapitel 2, nach „Coffee Break“): Am Merch-Stand Rennkleidung kaufen, anmelden, mindestens einen Fahrer schlagen. Platz 1: 2.500 $." },
                { text: "„Twist Wrist, Smash, Grab“: Billys Konvoi zum Geldtransporter vor Port Gellhorn folgen, Sprengladung an die Hecktüren, Tasche nehmen. 2.000 $." },
                { text: "„Mall Rats“ (Kapitel 3, allein): Hinter dem Malibu in Ocean Beach treffen, Juwelier-Safe in der Mall ausräumen, im Fluchtwagen entkommen. 12.000 $." },
                { text: "„The Impaler“: Den Polizei-Impaler aus dem Abschlepphof in Ambrosia stehlen und im Übergabetunnel abstellen." },
                { text: "„Hometown Heroes“ (Jason UND Lucia): Auf der Rennstrecke Gegner rammen, Büro-Safe plündern, Billy bei der Flucht schützen, durch die Zuckerfabrik kämpfen. 10.000 $." }
            ],
            rewards: [
                "Bis zu 26.500 $ insgesamt",
                "Bronze-Trophäe „The Lone Rider“"
            ],
            lore:     "Billy führt die „Thrillbillies“, eine Dirtbike-Gang aus dem Hinterland, die Schlammrennen mit Raubzügen verbindet.",
            notes: [
                "Zählt nicht für „Strangers & Freaks“.",
                "Belohnung für „The Impaler“ in keiner Quelle genannt."
            ],
            sources: [
                { name: "Final Boss", url: "https://finalboss.io/gta-6-billy-questline" },
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-all-side-missions-and-questlines-walkthrough/" },
                { name: "games.gg", url: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-hometown-heroes-mission-walkthrough/" }
            ]
        },
        {
            id:       "wyman-cars",
            title:    "Wyman – Klassiker-Wracks (Ultimate Edition)",
            category: "Fremde & Freaks",
            region:   "Watson Bay · Port Gellhorn · Mariana County · Kelly & Lummox County · Capri",
            summary:  "Wracks klassischer Autos mit WAiNK scannen, damit Wyman sie restauriert – nur in der Ultimate Edition.",
            steps: [
                { text: "Am Mud Club bietet Wyman per Gruppenchat seinen Dominator-Buggy als Vorschuss an – „Collect the Dominator Buggy“ in seiner Garage im Paradise RV Park (Watson Bay)." },
                { text: "„Find Cars for Wyman“ (Ende Kapitel 2): Zerstörte Autos in der Welt finden und mit der WAiNK-App scannen: '67 Transgressor (3 Scans, Port Gellhorn), '70 Riata (3, Mariana County), '64 Mamba GT (4, Kelly/Lummox County), Reynolds Kit Car (5, überall)." },
                { text: "Restaurierungsgebühren per BuckMe zahlen (Transgressor 1.500 $); der '72 Deviant braucht keine Scans, nur 1.000 $ Freischaltgebühr." }
            ],
            rewards: [
                "Restaurierte Klassiker auf Wymans Schrottplatz östlich von Capri (registrieren zum Behalten)",
                "„Born Free“ Deviant als Abschluss"
            ],
            lore:     "Wyman ist ein Schrauber aus dem Thrillbilly-Umfeld, der verfallene Klassiker wieder aufbaut.",
            notes: [
                "Nur Ultimate Edition. Jason oder Lucia.",
                "Laut PowerPyx kann die Quest verbuggen, wenn man sie erst spät (Kapitel 4) startet – früh erledigen.",
                "Zählt nicht für „Strangers & Freaks“."
            ],
            sources: [
                { name: "PowerPyx", url: "https://www.powerpyx.com/gta-6-find-cars-for-wyman-walkthrough/" },
                { name: "GIGA", url: "https://www.giga.de/games/gta-6-fremde-freaks-alle-nebenmissionen-verpassbares--01M825M3PA6008M6MM6Y1TM1SQ" },
                { name: "KeenGamer (Liste)", url: "https://www.keengamer.com/articles/guides/gta-6-all-strangers-and-freaks-missions-list/" }
            ]
        },
        {
            id:       "andy-cellerica",
            title:    "Andy – Cellerica (Vape-Pyramidensystem)",
            category: "Fremde & Freaks",
            region:   "Belville (Leonard County) · Vice City",
            summary:  "Lucia gerät über Andy in das Vape-Pyramidensystem „Cellerica“ und muss Andy am Ende vor Gründerin Cecilia retten.",
            steps: [
                { text: "Als Lucia in Kapitel 3 „Mami Knows Best“ und „Car Service“ abschließen – Andy ruft mit der neuen Adresse in Belville an." },
                { text: "„Climbing the Cellerichain“ (Teil 1–3): Drei Lieferungen von „Manifesticks“. Bei der 3. dem verdächtigen Mann das Paket verweigern, um eine Verfolgung zu vermeiden." },
                { text: "„Pay the Cellerica Fee“: 5.000 $ Aufnahmegebühr per BuckMe zahlen (gibt's am Ende zurück)." },
                { text: "„Peach!“: Aufnahmezeremonie im Belville-Gelände, dann Treffen mit Cecilia in ihrer Villa. Entscheidungen ändern nur Dialoge." },
                { text: "„Read the Label“: Gestohlenen Cellerica-Van im Norden von Vice City zurückholen. 1.800 $." },
                { text: "„Puff Puff Pass“: Andy im Paper-Boys-Lagerhaus beschützen, dann Cecilia in der Villa konfrontieren." }
            ],
            rewards: [
                "10.000 $ + Rückerstattung der 5.000 $",
                "Bronze-Trophäe „Road to Rehabilitation“",
                "Pure Manifestick + Cellerica-Cap",
                "Privatjet Buckingham Cellerica Shamal (Flugfeld nördlich von Belville)"
            ],
            lore:     "Die Manifesticks enthalten Crack – daher die Sucht der Kunden. Cecilia, selbst abhängig, versteckt sich hinter einem KI-Avatar; danach übernehmen Andy und Co. die Firma.",
            notes: [
                "Nur Lucia. Bleibt laut The Click auch nach der Story verfügbar.",
                "Ob Lucia Andy töten kann, ist widersprüchlich (KeenGamer: Lucia verweigert; eGamers: beide Optionen). Jet-Belohnung nur bei KeenGamer.",
                "Zählt nicht für „Strangers & Freaks“."
            ],
            sources: [
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-all-andys-cellerica-missions-walkthrough/" },
                { name: "Final Boss", url: "https://finalboss.io/gta-6-andy-cellerica" },
                { name: "The Click", url: "https://www.theclick.gg/?p=119753" }
            ]
        },
        {
            id:       "yasmani-jobs",
            title:    "Yasmani – Juwelier-, ATM- & Bankjobs",
            category: "Fremde & Freaks",
            region:   "Little Cuba · Ocean Beach · Downtown · Peacock Bay (Vice City)",
            summary:  "Raubzüge für den Hehler Yasmani – mit Safe-Codes für die drei Juweliere und der Snap Gun als Belohnung.",
            steps: [
                { text: "Nach der Story-Mission „Boobie Time“ (Kapitel 3) ruft Yasmani an; Jobs erscheinen unter „Story“. Jason oder Lucia." },
                { text: "Zuerst Casa de Empeño (Ocean Beach): Überwachungsvideo am Panel löschen, Safe öffnen, Buffalo Skull Chain nehmen.", code: "1680" },
                { text: "Kette zu Yasmani bringen – du bekommst die Snap Gun (öffnet verschlossene Türen ohne Alarm; Alarmanlage innen trotzdem entschärfen)." },
                { text: "Richardson Jewelry (Downtown): Hintereingang, Alarm am Panel neben der Tür zum Mittelraum aus, Aufnahme löschen, Diamond Ring aus dem Safe.", code: "6815" },
                { text: "Donovan Banks & Co. (Peacock Bay): Sicherheit im kleinen Büro hinten ausschalten, Amethyst Necklace aus dem Safe am Ende des Flurs. Führende Null mit eingeben!", code: "0104" },
                { text: "Weitere Jobs: ATM Jobs (Geldautomat mit Seilwinde herausreißen), Payday Loan Jobs, Steal the Gold Blammer, Bank Jobs, „That's Where the Money Is…“, „Tail the Security Van“ (Geldtransporter verfolgen, markierten Geldkoffer erbeuten)." }
            ],
            rewards: [
                "20.000 $ für die drei Schmuckstücke (6.300 $ + 9.000 $ + 4.700 $)",
                "Snap Gun",
                "Yasmani kauft markierte Scheine zum besten Kurs"
            ],
            lore:     "Yasmani ist Hehler in Little Cuba, der Jason und Lucia mit immer größeren Raubzielen versorgt.",
            notes: [
                "Die Codes stehen auch im Job-Briefing und in den Notizen. Sie öffnen nur die Safes dieser Jobs.",
                "Laut PowerPyx sind ATM Jobs, Steal the Gold Blammer und Bank Jobs überspringbar; „That's Where the Money Is…“ startet nach „VCIA Takedown“ (Kapitel 4).",
                "Zählt nicht für „Strangers & Freaks“."
            ],
            sources: [
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-yasmanis-jewelry-jobs-all-3-safe-codes-and-snap-gun-walkthrough/" },
                { name: "Final Boss", url: "https://finalboss.io/gta-6-yasmani-jobs" },
                { name: "PowerPyx", url: "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/" }
            ]
        },
        {
            id:       "randy-wish-list",
            title:    "Randy – Wunschliste (Luxusautos)",
            category: "Fremde & Freaks",
            region:   "Leonida Auto World (Balsero) · Vice City · Waxman Island · Dalton Island",
            summary:  "Mit dem Key Cloner Luxus- und Sportwagen für Randys Showroom stehlen – Finale ist ein Konvoi zum Export.",
            steps: [
                { text: "Kapitel 3: Nach „Crosstown Traffic“ bei Hathaway Apartments (Ocean Beach) den Key Cloner installieren und in „Clonin' Keys, Makin' Gs“ den Zorrusso liefern." },
                { text: "„Randy's Wish List“: Autos in den markierten Suchgebieten mit WAiNK scannen, unauffällig (Advanced Tracker) zum Showroom bringen und in die Liefergarage fahren. Zustand zählt (bis 10.000 $ Bonus)." },
                { text: "„Steal the Coquette D10“: Im Hafengebiet im Westen von Waxman Island holen." },
                { text: "„¡Dale Mamba!“: '64 Mamba GT aus der bewachten Villa in Leaf Links – mit der Snap Gun rein, Schlüssel aus der Schale hinter dem Sofa." },
                { text: "„Mansion Thrax“: Fähre nach Dalton Island, Truffade Thrax am Dalton Island Club stehlen." },
                { text: "„Delivery Day“: Konvoi mit den gestohlenen Autos gegen Gang-Angriffe verteidigen bis zum Hafen. Danach „Collect the Tempesta“ in Balsero." }
            ],
            rewards: [
                "Lieferlöhne von 3.150 $ (Banshee) bis 21.250 $ (Zorrusso)",
                "Delivery Day: 25.000 $",
                "Domestic Timbers Garage",
                "Raul's Tempesta (automatisch registriert)",
                "Bronze-Trophäe „Supply & Demand“ (nach Delivery Day)"
            ],
            lore:     "Randy betreibt den Autohändler Leonida Auto World – als Tarnung für einen Exportring gestohlener Luxuswagen.",
            notes: [
                "Anzahl der Autos widersprüchlich (16, 20 oder 22 – je nachdem, ob Story- und Folgemissionen mitzählen).",
                "Bonus-Trophäe „Capitol Offense“: Banshee bei Sunrise Premium Autos stehlen und durchs Schaufenster fahren (nur KeenGamer).",
                "Zählt nicht für „Strangers & Freaks“."
            ],
            sources: [
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-all-randys-wish-list-car-locations-and-rewards/" },
                { name: "Final Boss", url: "https://finalboss.io/gta-6-randy-wish-list" },
                { name: "PowerPyx", url: "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/" }
            ]
        },
        {
            id:       "tyrone-kitty-litter",
            title:    "Tyrone – Kitty-Litter-Labore & Spin On This",
            category: "Fremde & Freaks",
            region:   "La Perle · ganz Vice City · Motel bei Grayson",
            summary:  "Für Tyrone Drogenlabore der Synthetik-Droge „Kitty Litter“ zerstören und am Ende das Hauptlabor sprengen.",
            steps: [
                { text: "Kapitel 3: Als Jason „Here, Kitty Kitty“ abschließen, mit Tyrone in La Perle reden. Erstes Labor (Tutorial) im Trailerpark East La Perle." },
                { text: "„Take Out Kitty Litter“: Labore erkennen an blau-weißen „Spin On This“-Wäschereivans und pinkem Rauch. Eindringen (Snap Gun hilft), Wachen ausschalten, Labor zerstören – nur Zerstören wird bezahlt (2.000–2.500 $ pro Labor)." },
                { text: "Nach genug Laboren ruft Tyrone an (Final Boss: 15). Fehlt der Marker: Visitenkarte in Balsero, Rechnung in Salton, Quittung in Vice-Dale prüfen." },
                { text: "„Spin On This“ (abends, Rüstung + Langwaffe): Am Diner bei Grayson treffen, Motel von hinten betreten, Kellerschlüssel vom Angestellten (De-escalate) oder oben holen, Untergrundlabor räumen, Sprengstoff an den Tanks anbringen, durch den Tunnel fliehen und Rocky am Fluss stellen." },
                { text: "„Tyrone's Gift“: Folgebesuch bei Tyrone." }
            ],
            rewards: [
                "Spin On This: 10.000 $",
                "Bronze-Trophäe „Spin On This!“",
                "Tyrone's Gift: goldene W-10 SMG + bester Drogen-Ankaufkurs (nur Final Boss)"
            ],
            lore:     "„Kitty Litter“ ist eine neue Synthetikdroge, die Vice City überschwemmt; Tyrone will das Netzwerk hinter den „Spin On This“-Wäschereien zerschlagen.",
            notes: [
                "Anzahl der Labore widersprüchlich (12, 14, 19+1 oder 20) und ebenso die Schwelle fürs Finale (ca. 10 oder 15).",
                "Laut GTABase beide Missionen für 100 % nötig. Zählt nicht für „Strangers & Freaks“."
            ],
            sources: [
                { name: "Final Boss", url: "https://finalboss.io/gta-6-kitty-litter-labs" },
                { name: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-spin-on-this-walkthrough-tyrones-final-kitty-litter-mission/" },
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-all-side-missions-and-questlines-walkthrough/" }
            ]
        },
        {
            id:       "dunk-robbery-tips",
            title:    "Dunk – Robbery Tips",
            category: "Fremde & Freaks",
            region:   "Port Gellhorn · Emerald Springs",
            summary:  "Hehler Dunk liefert Tipps für kleine Drogen-Raubzüge in Trailerparks und Motels.",
            steps: [
                { text: "Nach der Story-Mission „Slam Dunk“ (Kapitel 2) wird Dunk Hehler; seine Tipps erscheinen auf der Karte unter Raubzüge (Geldsack-Symbol)." },
                { text: "Scattered Pines (Süd-Port Gellhorn, bei Avery Pawn): Trailer nach Crystal durchsuchen (Tische, Kühlschrank, hinten).", unsure: true },
                { text: "Lost Vista (Port Gellhorn, Ufer): Markierte Trailer nach Pillen durchsuchen (grüner Trailer: Couchtisch und Bett).", unsure: true },
                { text: "Starlet Motel, Zimmer 08: Zwei Pakete auf der Küchentheke, zwei im Bad.", unsure: true },
                { text: "247-Tankstelle (CR-62, nordöstlich von Emerald Springs): Personaleingang beim roten „NO ACCESS“-Schild, Lagerraum aufbrechen. Dealer drinnen.", unsure: true },
                { text: "Ware in den Kofferraum von Dunks Auto am Trailer in Port Gellhorn legen, Bezahlung per BuckMe." }
            ],
            rewards: [
                "Bezahlung durch Dunk (Höhe nicht belegt)"
            ],
            lore:     "Dunk ist ein Kleinkrimineller aus Port Gellhorn, der Lucia nach „Slam Dunk“ als Hehler und Tippgeber dient.",
            notes: [
                "Die einzelnen Orte stammen nur aus einer Quelle (MagicGameWorld); GIGA nennt 4 Überfallziele.",
                "Zählt nicht für „Strangers & Freaks“."
            ],
            sources: [
                { name: "MagicGameWorld", url: "https://www.magicgameworld.com/?p=151739" },
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-all-side-missions-and-questlines-walkthrough/" },
                { name: "GIGA", url: "https://www.giga.de/games/gta-6-fremde-freaks-alle-nebenmissionen-verpassbares--01M825M3PA6008M6MM6Y1TM1SQ" }
            ]
        },
        {
            id:       "eddie-acosta-party",
            title:    "Eddie Acosta – Krypto-Party (Falle!)",
            category: "Fremde & Freaks",
            region:   "Heathcliff Heights (Vice City)",
            summary:  "Ein Krypto-Fan lädt zur Dachparty ein und will dich um 50.000 $ erpressen – nicht zahlen.",
            steps: [
                { text: "Während der Story-Mission „Pool Day“ (Kapitel 4) spricht Eddie dich an der Bar an; Tage später kommt die Einladung nach Heathcliff Heights." },
                { text: "Allein hingehen (Partner darf nicht mit), Eddie am Aufzug in der Lobby treffen – er pitcht ein Krypto-Investment." },
                { text: "Auf dem Dach sperrt er dich aus und verlangt 50.000 $. Ablehnen! Die Tür ist kugelsicher." },
                { text: "Flucht: Über die Solarpanels mit dem Motorrad als Rampe aufs andere Dach (bzw. links hinten am Ballonbogen) und den zweiten Aufzug nehmen. Eddie in der Lobby optional einschüchtern." }
            ],
            rewards: [
                "Keine – wer zahlt, verliert 50.000 $ und bekommt ein wertloses NFT"
            ],
            lore:     "Eddie Acosta ist ein Krypto-Betrüger, der Gäste auf seiner Dachparty festsetzt und abzockt.",
            notes: [
                "Kapitel 4, Jason oder Lucia (solo). Zählt nicht für „Strangers & Freaks“ (nur eine Mission).",
                "Ob für 100 % nötig, ist widersprüchlich (GTABase: ja, GMTreks: nein)."
            ],
            sources: [
                { name: "PowerPyx", url: "https://powerpyx.com/gta-6-attend-eddie-acostas-party-walkthrough/" },
                { name: "The Droid Guy", url: "https://thedroidguy.com/gta-6-eddie-acostas-party-mission-1294322" },
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-all-side-missions-and-questlines-walkthrough/" }
            ]
        },
        {
            id:       "shayna-free-call",
            title:    "Shayna – This Is a Free Call From… (verpassbar)",
            category: "Fremde & Freaks",
            region:   "Hamlet (Vice-Dale County) · Southside",
            summary:  "Lucias Knast-Bekanntschaft Shayna abholen und zu ihrem Ex Raph fahren – zeitkritisch.",
            steps: [
                { text: "Nach „Lawyer Up“ (Kapitel 4) als Lucia durch oder nahe Hamlet fahren – Shayna bittet um Abholung am Gefängnis." },
                { text: "Shayna abholen und zu Raphs Haus in Southside fahren. Im Haus Bargeld und Schmuck (ca. 1.500 $) einsammeln – Küchentisch und Schlafzimmer rechts." },
                { text: "Shayna bedroht Raph: ausreden oder schießen lassen. Danach erscheinen drei Gangmitglieder und erschießen Raph." },
                { text: "Gangster ausreden (sie gehen, ca. 1.200 $ Drogen bleiben) oder alle drei erschießen (größerer Anteil). Drogentasche mit Shayna teilen und vor der Polizei verschwinden." }
            ],
            rewards: [
                "Max. ca. 6.500 $ an Wertgegenständen (Drogenanteil ca. 5.000 $ + Hausbeute)"
            ],
            lore:     "Shayna hat Lucia im Gefängnis kennengelernt und will nach ihrer Entlassung mit ihrem Freund Raph abrechnen.",
            notes: [
                "VERPASSBAR & zeitkritisch: sofort annehmen, sonst verfällt der Auftrag dauerhaft. Nur Lucia.",
                "Nicht nötig für Story, 100 % oder „Strangers & Freaks“.",
                "Beuteangaben nur bei VGC und KeenGamer."
            ],
            sources: [
                { name: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-this-is-a-free-call-from-walkthrough-how-to-pick-up-shayna" },
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-pick-up-shayna-walkthrough-this-is-a-free-call-from-choices-and-max-reward/" },
                { name: "PowerPyx", url: "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/" }
            ]
        },
        {
            id:       "scarlet-sun",
            title:    "Scarlet – Scarlet Sun (Aura-Lesung)",
            category: "Fremde & Freaks",
            region:   "Grayson",
            summary:  "Wahrsagerin Scarlet liest deine Aura – nach ein paar Tagen bittet sie zur zweiten Sitzung.",
            steps: [
                { text: "Scarlet an ihrem Straßenstand in Grayson besuchen und einer Aura-Lesung zustimmen (Jason oder Lucia)." },
                { text: "Nach einigen Ingame-Tagen schickt sie die Ergebnisse und schlägt eine zweite Lesung vor („Return to Scarlet“)." },
                { text: "Zurückkehren und auf dem Stuhl Platz nehmen – Quest abgeschlossen." }
            ],
            rewards: [
                "Keine"
            ],
            lore:     "Scarlet ist eine Esoterikerin mit Straßenstand im Hinterland, die Passanten die Aura liest.",
            notes: [
                "Kapitelunabhängig. Zählt nicht für „Strangers & Freaks“.",
                "Ablauf nur bei PowerPyx im Detail; GIGA bestätigt Ort und eine Mission."
            ],
            sources: [
                { name: "PowerPyx", url: "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/" },
                { name: "GIGA", url: "https://www.giga.de/games/gta-6-fremde-freaks-alle-nebenmissionen-verpassbares--01M825M3PA6008M6MM6Y1TM1SQ" }
            ]
        },
        {
            id:       "geheime-radiosender",
            title:    "Geheime Radiosender: The Vault & The Sniper of La Perle",
            category: "Radio & Musik",
            region:   "Downtown Vice City · La Perle · Crosstown",
            summary:  "Zwei versteckte Playlists, die du durch Scannen von Postern mit der WAiNK-App freischaltest – beide zählen für 100 %.",
            steps: [
                { text: "„The Vault Radio“: Geh in den Nachtclub „The Vault“ in Downtown Vice City (ein Block westlich vom „NINE1NINE“). Auf der ersten Treppe nahe Ticketschalter und ATM hängt das „The Vault“-Poster – mit der WAiNK-App scannen." },
                { text: "Scannen: Als Jason oder Lucia Steuerkreuz hoch halten (WAiNK-Scanner), dann R1 (PS5) bzw. RB (Xbox) drücken.", unsure: true },
                { text: "„The Sniper of La Perle“: Vier Poster scannen. Poster 1 – „Aunt Zola's Soul Food“ in La Perle (südwestlich von Tyrones Haus): drinnen links, an der Pinnwand neben dem ATM." },
                { text: "Poster 2 – „Twa Ponya Tattoo“ (Del Rio Boulevard, La Perle): rechts neben der Eingangstür auf einem kleinen Tisch am Fenster. Kein Tattoo-Kauf nötig." },
                { text: "Poster 3 – Klamottenladen „Drip Drops“ (La Perle): auf dem Kassentresen neben dem Computer." },
                { text: "Poster 4 – erst ab Kapitel 3: Strip-Club „Jack of Hearts“ in Crosstown. Im Obergeschoss ins Tonstudio (Aufnahmeraum) gehen, hinten liegt das Poster auf einem schwarzen Equipment-Case neben einem Ventilator." },
                { text: "Fortschritt prüfen: Pause › Fortschritt › Sammlungen › Erkundung › Unique Playlists – zeigt 2/2, wenn beide freigeschaltet sind." }
            ],
            rewards: [
                "Sender „The Vault Radio“ (Electronic/House, DJ Pretzel) im Radio-Rad",
                "Mixtape „The Sniper of La Perle“ (Kodak Black, haitianische Musik) unter „On Demand“",
                "Fortschritt für 100 % (Unique Playlists 2/2)"
            ],
            lore:     "„The Vault“ spielt die Clubmusik aus dem gleichnamigen Nachtclub; „The Sniper of La Perle“ ist ein On-Demand-Mixtape von Kodak Black.",
            notes: [
                "Tipp: Erst Kapitel 3 erreichen und dann alle vier Sniper-Poster in einer Tour holen.",
                "Es gibt keine In-Game-Checkliste für die einzelnen Poster – selbst mitzählen.",
                "Mit Kopfhörern von „Simply Sound“ kannst du die Playlists auch zu Fuß hören (laut KeenGamer)."
            ],
            sources: [
                { name: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-secret-radio-stations-unlock/" },
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-all-secret-radio-stations-and-how-to-unlock-them/" },
                { name: "Dexerto Wiki", url: "https://www.dexerto.com/wikis/gta-6/radio-stations/the-vault-radio/" }
            ]
        },
        {
            id:       "versteckte-radio-botschaft",
            title:    "Versteckte Radio-Botschaft in „Rhythm of the Night“",
            category: "Radio & Musik",
            region:   "Radio (überall)",
            summary:  "In Michael Bibis „Rhythm of the Night“ auf CircoLoco Records Radio steckt eine verzerrte Stimme – das Rätsel ist noch ungelöst.",
            steps: [
                { text: "Im Fahrzeug den Sender „CircoLoco Records Radio“ einstellen und warten, bis „Rhythm of the Night“ von Michael Bibi läuft (nicht der Corona-Hit)." },
                { text: "Ab ca. 1:48 im Song hörst du unter dem Beat knapp eine Minute lang eine verzerrte Stimme – mit Kopfhörern deutlich besser." }
            ],
            rewards: [
                "Keine bekannt (Stand Dezember 2026)"
            ],
            lore:     "Die Stimme beschreibt einen Weg hinter den Sümpfen bis zum Kartenrand zu „einer Stadt, die du nicht sehen solltest“, einen brennenden Leuchtturm und eine Stadt unter dem Gras. Fans vermuten Grassrivers oder das Hollow-Earth-Rätsel – bestätigt ist nichts.",
            notes: [
                "Bisher hat niemand einen Ort oder eine Belohnung gefunden; Rockstar hat sich nicht geäußert.",
                "Der Wortlaut ist eine Fan-Transkription, einzelne Wörter sind umstritten."
            ],
            sources: [
                { name: "TheClick", url: "https://www.theclick.gg/gta-6-hidden-radio-message/" },
                { name: "Cut.Pro", url: "https://cut.pro/en/blog/gta-6-hidden-message-circoloco-radio-song-2026" },
                { name: "games.gg", url: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-hidden-radio-message-clues-and-places-checked/" }
            ]
        },
        {
            id:       "kentons-schaetze",
            title:    "Kenton's Treasures – Schatztauchen an Wracks",
            category: "Aktivitäten",
            region:   "Key Lento · Mariana County (Leonida Keys)",
            summary:  "Tauche mit Kentons Ausrüstung zu sieben Tauchspots und suche dort mit dem Metalldetektor 41 Schätze, die Kenton dir abkauft.",
            steps: [
                { text: "Freischalten: Kapitel-1-Mission „Island Dreams“ (Jason) bei Kentons Laden „Island Dreams Boat Charters“ in Key Lento abschließen. Danach meldet sich Kenton Rees, ein grünes KR-Symbol erscheint in Key Lento." },
                { text: "Ausrüstung: Ein Tauchset liegt immer auf Kentons gelbem Boot (am Heck). Den Metalldetektor erhältst du in „Island Dreams“ – er liegt im Waffen-/Item-Rad." },
                { text: "Mit dem Boot in den lila Suchkreis eines Tauchspots fahren, Tauchausrüstung anlegen und abtauchen. Sauerstoffanzeige im Blick behalten und rechtzeitig auftauchen." },
                { text: "Metalldetektor knapp über dem Meeresboden schwenken: Rot = falsche Richtung, Grün mit schnellerem Piepen = näher dran." },
                { text: "Beim goldenen Marker den Schatz aufheben. Vergrabene Truhen ausgraben („Pull Out Chest“) und öffnen. Auch rund ums Wrack suchen, falls etwas fehlt." },
                { text: "Die 7 Sets: „La Noche“ (7), „Ética Laxa“ (5), „Cinco Torres“ (6), „Lujuriosa“ (6), „Santa Sierra“ (6), „Belpoint Strait“ (5, kein Wrack), „Bobcat Dive Site“ (6, kein Wrack) – zusammen 41 Schätze." },
                { text: "Die Spots schalten in Wellen frei: zuerst La Noche und Ética Laxa, nach „Check in With Kenton“ Cinco Torres, Lujuriosa und Santa Sierra, nach der Kapitel-3-Mission „Maritime Disputes“ Bobcat und Belpoint Strait.", unsure: true },
                { text: "Nach 3 Wracks: „Check in with Kenton“." },
                { text: "„Maritime Dispute“ (spätes Kapitel 2/Kapitel 3): In Kentons Laden steht Sir Todd Bancroft; in Gambit Bay zum Wrack tauchen, dann Kenton aus dem sinkenden Schiff retten (verklemmte Schotttür abwarten, zu Kenton an das Treibgut schwimmen)." },
                { text: "Danach Schätze des 2. Sets an Kenton verkaufen – die letzten 2 Tauchspots erscheinen." },
                { text: "Schätze in Kentons Laden verkaufen: Kenton anvisieren, L2/LT halten und „Treasures“ bzw. „Doubloons“ wählen." }
            ],
            rewards: [
                "200 $ pro Schatz",
                "Bonus für jedes komplette Set (Höhe in den Quellen nicht genannt)",
                "Trophäe „This Was No Boat Accident“ (für Kentons letzte Mission „Maritime Disputes“)",
                "Fortschritt für 100 % – 5 der 7 Sets reichen"
            ],
            lore:     "Kenton Rees betreibt in Key Lento einen Bootsverleih und schickt Jason zu versunkenen spanischen Galeonen vor den Keys.",
            notes: [
                "Fortschritt: Pause › Fortschritt › Sammlungen › Kenton's Treasures (Aufträge unter Fortschritt › Charaktere › Kenton Rees). Beim Überfahren eines lila Kartensymbols siehst du die bereits gefundenen Schätze.",
                "Nicht verwechseln: Das Wrack „Nuestra Señora del Ocio“ aus „Island Dreams“ (10 Golddublonen) zählt zu den 33 Underwater Discoveries, aber zu keinem Kenton-Set.",
                "Empfehlung zum Weglassen für 100 %: Bobcat und Belpoint Strait (am weitesten weg, ohne Wrack).",
                "Laut den Quellen ist nichts davon verpassbar.",
                "7 Kenton-Sets; für die 100-%-Checkliste mindestens 5 von 7 (das erste Story-Wrack zählt nicht). Nur Jason."
            ],
            sources: [
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-all-7-kentons-treasure-set-locations-and-rewards/" },
                { name: "Neon Lights Media", url: "https://www.neonlightsmedia.com/blog/gta-6-kentons-treasures" },
                { name: "PowerPyx", url: "https://www.powerpyx.com/gta-6-all-kenton-sets-locations-search-the-dive-sites/" },
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-all-side-missions-and-questlines-walkthrough/" },
                { name: "The Click", url: "https://www.theclick.gg/gta-6-maritime-dispute-walkthrough/" }
            ]
        },
        {
            id:       "scarface-easter-egg",
            title:    "Scarface: „Little Friend“, Tonys Auto & Hemd",
            category: "Easter Eggs",
            region:   "Ocean Beach (Vice City) · Waxman Island",
            summary:  "Löse mittags die Hotel-Szene aus „Scarface“ aus und hol dir die MP „Little Friend W-10“, Tony Montanas Cabrio und sein Hawaiihemd.",
            steps: [
                { text: "Allein (ohne Partner) als Jason oder Lucia zum Sunlite Motel über „Bobby Hurricane's“ Diner am Shore Drive, Ocean Beach – zwischen Atlantis und Cortez Hotel, gegenüber dem Fitnessplatz Muscle Sands." },
                { text: "Nur zwischen 12:00 und 13:00 Uhr Spielzeit ankommen. Vorher woanders warten – direkt vor Ort warten löst es oft nicht aus." },
                { text: "Über die hintere Metalltreppe (Gasse, linke Gebäudeseite) hoch, an der ersten Tür vorbei. Im oberen Gang die erste Tür rechts (andersfarbiger Knauf) ist verschlossen – einmal dagegenlaufen." },
                { text: "Über die Hintertreppe wieder runter Richtung Straße/Diner: Eine Zwischensequenz startet, eine Schießerei – ein rotes Cabrio fährt davon." },
                { text: "Sofort wieder hoch: Die Tür ist jetzt offen. „Little Friend W-10“ neben der Leiche aufheben, Bargeld und Drogenpäckchen mitnehmen, ins Bad schauen. Schnell weg, die Polizei kommt." },
                { text: "Direkt danach nach Waxman Island fahren: Am Steg südlich von „The Savannah Restaurant & Bar“ steht der rote Albany Cereza Manana (Blut auf dem Fahrersitz)." },
                { text: "Kofferraum öffnen: Darin liegt Tonys rotes Hawaiihemd. Das Auto bei Pay 'n' Spray registrieren oder verkaufen." }
            ],
            rewards: [
                "„Little Friend W-10“ (Micro-MP mit Schalldämpfer)",
                "Bargeld und Drogenpäckchen aus dem Zimmer",
                "Albany Cereza Manana (Tonys rotes Cabrio)",
                "Rotes Hawaiihemd mit Tiger-Print (für Jason und Lucia)"
            ],
            lore:     "Nachstellung der Motel-Szene mit der Kettensäge aus „Scarface“ (1983); der Waffenname spielt auf Tonys „Say hello to my little friend“ an.",
            notes: [
                "Zeitfenster: Die meisten Quellen nennen 12–13 Uhr, einzelne bis 14 Uhr.",
                "Klappt es nicht: wegfahren (Bereich neu laden), über die Gasse zurückkommen oder an einem anderen Tag erneut versuchen. NPCs oder geparkte Autos können den Trigger blockieren.",
                "Laut VGC ist dies die einzige Möglichkeit, die Waffe zu bekommen.",
                "Laut GIGA: Registrierung 4.900 $, Verkauf nur 1.550 $; die Drogen bringen bei Tyrone ca. 1.600 $. Das Auto erschien dort nicht bei Anreise per RydeMe oder am Folgetag."
            ],
            sources: [
                { name: "GIGA", url: "https://www.giga.de/games/gta-6-scarface-easter-egg-waffe-auto-hemd-von-tony-montana-finden--01M9J91NBQEKZX25ZCNC2HFPB4" },
                { name: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-scarface-easter-eggs-references" },
                { name: "Allthings.how", url: "https://allthings.how/gta-6-scarface-easter-egg/" }
            ]
        },
        {
            id:       "cool-dog-jetski",
            title:    "Cool Dog – der Jetski-Hund",
            category: "Easter Eggs",
            region:   "Offenes Meer (z. B. Gambit Bay, Leonida Bay)",
            summary:  "Treib weit draußen im Meer, lass dich vom Hund mit Sonnenbrille retten und hol dir auf seiner Hundeinsel Geld und seine Sonnenbrille.",
            steps: [
                { text: "Mit Boot, Jetski oder Hubschrauber weit aufs offene Meer – weg von Land, anderen Booten und Inseln (z. B. Gambit Bay westlich von Key Lento)." },
                { text: "Ins Wasser springen und weiter vom Fahrzeug weg Richtung offenes Meer schwimmen. Nach einigen Minuten (ca. 5) hörst du Bellen und einen Jetski." },
                { text: "L2/LT halten, um den Hund anzusprechen, dann aufsteigen. Während der Fahrt sitzen bleiben – nicht abspringen." },
                { text: "Auf der Hundeinsel Frisbee oder Mini-Football aufheben und werfen, Hunde loben und streicheln." },
                { text: "Ein Hund gräbt eine Geldbörse aus – mit Dreieck/Y einsammeln." },
                { text: "Die Kiste beim umgedrehten Kanu am Strand öffnen: Darin liegt die Sonnenbrille des Hundes." }
            ],
            rewards: [
                "Geldbörse mit ca. 1.218 $",
                "Sonnenbrille „Sports Wrap Shades“",
                "Streicheln der Hunde erhöht deinen Focus-Wert"
            ],
            lore:     "Der Hund ist vermutlich Loosy nachempfunden, einem echten Jetski-Hund aus Fort Lauderdale – offiziell bestätigt ist das nicht.",
            notes: [
                "Die Insel liegt jedes Mal woanders und lässt sich nicht auf der Karte markieren – für einen neuen Besuch das Ereignis erneut auslösen.",
                "Der Hund kommt nicht garantiert; sonst Position wechseln und erneut warten."
            ],
            sources: [
                { name: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-cool-dog-jet-ski-rewards/" },
                { name: "Beebom", url: "https://beebom.com/gta-6-jet-ski-dog/" },
                { name: "Of Zen and Computing", url: "https://www.ofzenandcomputing.com/how-to-find-the-jet-ski-dog-in-gta-6/" }
            ]
        },
        {
            id:       "riesenkrabbe-pelican-valley",
            title:    "Riesenkrabbe „Karkinos“ im Pelican Valley Outpost",
            category: "Easter Eggs",
            region:   "Pelican Valley Outpost · Gullet Marsh (Mariana County)",
            summary:  "Knacke mit drei Codes eine verlassene Forschungsstation, überlebe die Riesenkrabbe und hol dir die MP „Crabshack VF5“, Geld und einen Jetski.",
            steps: [
                { text: "Per Boot zur Insel mit dem Pelican Valley Outpost (verlassene Forschungsstation südwestlich von Gullet Marsh, nördlich der Leonida Keys). Nicht schwimmen – Alligatoren. Am kurzen Ost-Steg anlegen." },
                { text: "Am grauen Sicherungskasten an der Hauswand (nahe den blauen Krabbenkäfigen) den Strom einschalten." },
                { text: "Im Schlafzimmer das Loch in den Dielen neben dem Bett untersuchen: Das einzige nicht durchgestrichene Wort ist das Computer-Passwort.", code: "CLEAVES" },
                { text: "Am Computer einloggen und das Tagebuch lesen. Haftnotiz: „Safe Code = Double Success“ – das erfolgreiche Specimen 0036 verdoppeln.", code: "0072" },
                { text: "Sobald du den Computer verlässt, fällt Karkinos von der Decke und hält dich fest: Button-Prompt hämmern, bis du frei bist. Die Krabbe kann nicht getötet werden." },
                { text: "Den Safe (TITANVAULT) neben dem Schreibtisch öffnen: Bargeld und die Notiz „EMERGENCY GO PROTOCOL 0212“." },
                { text: "Über den Holzsteg durch die Mangroven zum verschlossenen Bootshaus und den Code ins Keypad eingeben.", code: "0212" },
                { text: "Drinnen die „Crabshack VF5“ neben einer Leiche und die Tasche mit markierten Scheinen nehmen. Rolltor per Schalter öffnen und mit dem Jetski abfahren." }
            ],
            rewards: [
                "„Crabshack VF5“ (einzigartige Maschinenpistole)",
                "Ca. 1.000–1.100 $ aus dem Safe",
                "Tasche mit markierten Scheinen (Wert laut Quellen bis ca. 10.000 $, je nach Abnehmer)",
                "Jetski aus dem Bootshaus"
            ],
            lore:     "Karkinos ist das Ergebnis gescheiterter Experimente eines Forschers, dessen Tagebuch du am Computer liest.",
            notes: [
                "Im orangen „SCOOP“-Container im Südhof liegt ein Adrenalin-Pickup (laut Allthings.how).",
                "Eine Übersichtsseite ordnet die Waffe „Little Friend W-10“ fälschlich diesem Easter Egg zu – die gehört zu Scarface."
            ],
            sources: [
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-giant-crab-location-and-safe-code/" },
                { name: "Allthings.how", url: "https://allthings.how/gta-6-giant-crab-pelican-valley-outpost/" },
                { name: "AOEAH", url: "https://www.aoeah.com/news/4948--top-30-gta-6-best-easter-eggs--secrets-location--loot" }
            ]
        },
        {
            id:       "super-mario-block",
            title:    "Super-Mario-Block: J- und L-Caps",
            category: "Easter Eggs",
            region:   "Lawton Co. Paper Mill · Moreau (Lummox County)",
            summary:  "Schlag in den Ruinen einer alten Papiermühle einen fast unsichtbaren Block von unten an und erhalte Mario- und Luigi-Caps für Jason und Lucia.",
            steps: [
                { text: "Zu den Ruinen der Lawton Co. Paper Mill im Süden von Moreau, Lummox County (an einem Fluss, nördlich des Mount Kalaga National Park). Orientierung: Tankstelle „247 West Kalaga“, von dort Richtung Fluss." },
                { text: "Im unteren Bereich die Bong auf der blau-lila Plane bei der Graffiti-Wand benutzen – im Rausch wird der fast durchsichtige Block über einem Ziegelpfeiler sichtbar.", unsure: true },
                { text: "Über die kaputte Mauer und Holzbretter auf den erhöhten Ziegelvorsprung beim Wasserfall klettern und dich direkt unter den Block stellen." },
                { text: "Von unten gegen den Block springen – klappt das nicht, den Block einfach anschießen." },
                { text: "Beide Caps aufheben (eine Figur kann beide holen). Im Kleiderschrank eines Safehouses unter „Hüte“ ausrüsten." }
            ],
            rewards: [
                "Rote „J“-Cap für Jason",
                "Grüne „L“-Cap für Lucia"
            ],
            lore:     "Anspielung auf Mario und Luigi; eine offizielle Nintendo-Kooperation ist nicht bestätigt.",
            notes: [
                "Widerspruch: KeenGamer sagt, der Block erscheint nur mit der Bong-Halluzination; bei Kotaku wurde er schon durch Hochklettern sichtbar.",
                "Bei Nacht oder Bewölkung ist der Block besser zu sehen.",
                "Laut KeenGamer liegt neben der Bong eine Lockbox mit 400 $."
            ],
            sources: [
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-how-to-get-the-mario-and-luigi-hats/" },
                { name: "Kotaku", url: "https://kotaku.com/gta-6-includes-a-mario-and-luigi-easter-egg-2000759536" },
                { name: "Playday", url: "https://playday.one/2026/12/01/gta-6-easter-eggs-secrets-hidden-quests/" }
            ]
        },
        {
            id:       "sprechender-papagei",
            title:    "Sprechender Papagei: Geldversteck",
            category: "Easter Eggs",
            region:   "Three Sheets Liquor · Key Lento",
            summary:  "Frag in einem illegalen Tierhandel-Versteck den roten Papagei nach dem Geld – er verrät das Versteck am Generator.",
            steps: [
                { text: "Hinter dem Laden „Three Sheets Liquor“ in Key Lento (neben dem Pay 'n' Spray, nahe Donnies Trailer) liegt die illegale Operation „Strange Noises“ (Exotic Animals Front). Sie taucht u. a. bei Shirleys Rum-Auftrag auf, du kannst aber auch direkt hin." },
                { text: "Durch die Gasse links vom Laden über den Maschendrahtzaun klettern. Waffe bereithalten – die Wachen schießen sofort." },
                { text: "Die Wachen im Hof ausschalten oder umgehen (Schüsse locken Polizei an)." },
                { text: "Den roten Papagei im Holzkäfig ansprechen (L2/LT) und nach dem Geld fragen („Cash?“ › „Where's the cash?“). Notfalls mehrmals fragen, bis er den Generator nennt." },
                { text: "Den schwarz-gelben Generator in der Ecke links vom Käfig suchen und das kleine Lüftungsgitter daneben öffnen – darin liegt das Geld." },
                { text: "Safe und Geldzählmaschine im Gebäude mitnehmen, dann über den Zaun zurück und die Polizei abschütteln." }
            ],
            rewards: [
                "Über 1.000 $ im Lüftungsgitter (Angaben schwanken zwischen ca. 1.000 und 1.400 $)",
                "Weiteres Geld aus Safe und Zählmaschine – insgesamt über 2.000 $ möglich"
            ],
            notes: [
                "Besonders früh in Kapitel 1 lohnend, wenn Geld knapp ist.",
                "Laut einer Quelle vor der Mission „Recalibration“ (Ende Kapitel 1) erledigen, da danach einiges nicht mehr verfügbar ist – nicht gegengeprüft."
            ],
            sources: [
                { name: "Allthings.how", url: "https://allthings.how/gta-6-exotic-animals-front-robbery/" },
                { name: "GameRiv", url: "https://gameriv.com/gta-6-how-to-find-the-secret-money-stash-revealed-by-a-talking-parrot/" },
                { name: "Playday", url: "https://playday.one/2026/12/01/gta-6-easter-eggs-secrets-hidden-quests/" }
            ]
        },
        {
            id:       "arthur-morgan-hut",
            title:    "Arthur Morgans Hut",
            category: "Easter Eggs",
            region:   "Port Gellhorn (Kelly County)",
            summary:  "Kauf auf einem Flohmarkt in Port Gellhorn den Cowboyhut von Arthur Morgan aus „Red Dead Redemption 2“.",
            steps: [
                { text: "Ab Kapitel 2 tagsüber zum Flohmarkt (Yard Sale) an einem blauen Haus am Südrand von Port Gellhorn, kurz südlich von Moses' Chop Shop." },
                { text: "Bei der Couch nachsehen: Der Hut liegt auf einem Gitarrenkoffer hinten im Flohmarkt." },
                { text: "Für 35 $ kaufen – danach liegt er im Kleiderschrank." }
            ],
            rewards: [
                "„Genuine Cowboy Hat“ (für Jason und Lucia)"
            ],
            lore:     "Nachbildung von Arthur Morgans Hut aus „Red Dead Redemption 2“.",
            notes: [
                "Vor Kapitel 2 ist der Flohmarkt leer.",
                "Kaufst du ihn früh in Kapitel 2, kann ihn zunächst nur Lucia tragen; Jason ab der Mitte des Kapitels (laut Gfinity).",
                "Einzelne Quellen nennen 5 $ oder einen Fundort auf einem Minigolfplatz – nicht bestätigt."
            ],
            sources: [
                { name: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-arthur-morgan-hat-location/" },
                { name: "Gfinity", url: "https://www.gfinityesports.com/article/gta-6-how-to-find-arthur-morgans-hat-red-dead-redemption-2-easter-egg" },
                { name: "Gamertag Mythras", url: "https://gamertagmythras.com/blog/gta-6/gta-6-easter-eggs-secrets" }
            ]
        },
        {
            id:       "fast-and-furious-autos",
            title:    "Fast & Furious: Brians Eclipse & Doms Charger",
            category: "Easter Eggs",
            region:   "Vespucci Island (Vice City) · Grayson (Lummox County)",
            summary:  "Zwei versteckte Filmautos, die du gratis mitnehmen und behalten kannst.",
            steps: [
                { text: "Brians Eclipse: Auf Vespucci Island (Inselgruppe vor Vice Beach) zur großen Villa in der Inselmitte. Über die Hecke klettern oder durch das manchmal offene Tor." },
                { text: "Die Tür zur Garage aufbrechen, die Alarmanlage deaktivieren und das Rolltor per Wandschalter öffnen." },
                { text: "Den grünen Wagen aufbrechen oder mit dem Slim Jim (ab Kapitel 2) knacken und wegfahren. Zum Behalten bei Pay 'n' Spray registrieren – laut GamerGuides für 6.750 $.", unsure: true },
                { text: "Doms Charger: Hinter Sid Thompsons Holzhaus in Grayson (Lummox County), nordöstlich des Ortsschilds an den Bahngleisen an der San Malo Bay, steht ein rostiger blauer Muscle-Car mit Kompressor aus der Haube." },
                { text: "Einsteigen und gratis wegfahren, dann bei Pay 'n' Spray schwarz lackieren." },
                { text: "Registrieren bei Moses (Watkins Auto Parts, Port Gellhorn) – möglich ab der Kapitel-2-Mission „Moses“; die erste Registrierung ist gratis.", unsure: true }
            ],
            rewards: [
                "Maibatsu Penumbra FF (Brian O'Conners grüner 1995er Mitsubishi Eclipse)",
                "Bravado Gauntlet „DriveShaft“ (Dom Torettos 1970er Dodge Charger R/T)"
            ],
            lore:     "Hommage an „The Fast and the Furious“ und Paul Walker. Ein Spiel-Hinweis oder eine Mission dazu gibt es nicht.",
            notes: [
                "Der Eclipse erscheint manchmal erst beim zweiten Besuch.",
                "Ohne Registrierung ist ein gestohlenes Auto bei der Polizei gemeldet – wirst du erwischt, verlierst du es.",
                "Laut Vandal gibt es insgesamt sechs F&F-Autos (u. a. Doms Chevelle, Charger Daytona und Challenger, Brians Skyline) – nicht gegengeprüft."
            ],
            sources: [
                { name: "GamerGuides", url: "https://www.gamerguides.com/grand-theft-auto-vi/guide/vehicles/introduction/paul-walker-s-1995-mitsubishi-eclipse-location" },
                { name: "Jalopnik", url: "https://www.jalopnik.com/2322396/gta-6-grand-theft-auto-paul-walker-fast-and-furious-toyota-supra-turbo-tribute/" },
                { name: "Beebom", url: "https://beebom.com/gta-6-doms-charger-location/" },
                { name: "Gfinity", url: "https://www.gfinityesports.com/article/gta-6-how-to-find-dominic-torettos-dodge-charger" },
                { name: "Vandal", url: "https://vandal.elespanol.com/guias/guia-grand-theft-auto-vi-trucos-consejos-y-secretos/easter-eggs" }
            ]
        },
        {
            id:       "osterei-funkturm",
            title:    "Das echte Osterei auf dem Funkturm",
            category: "Easter Eggs",
            region:   "Funkturm nördlich von Hamlet (South Vice-Dale County)",
            summary:  "Kletter auf den höchsten Turm Leonidas, wirf ein Osterei aus dem Vogelnest und sieh zu, wo es landet.",
            steps: [
                { text: "Zum riesigen Funkturm auf einer Farm nördlich von Hamlet (South Vice-Dale County), Zaun überspringen." },
                { text: "Die Leitern hochklettern – dauert 6–7 Minuten (mit Sprint ca. 5). Auf einer Zwischenplattform steht eine gelbe Kiste mit einer Sammelkarte." },
                { text: "Oben im großen Vogelnest bemalte Ostereier: beim Prompt „Easter Egg“ eines aufnehmen und kräftig vom Turm werfen." },
                { text: "Zwischensequenz: Das Ei klatscht auf die Windschutzscheibe eines telefonierenden Cabriofahrers." },
                { text: "Ganz oben beim Influencer den Fallschirm nehmen und springen – das startet einen der 25 Base Jumps." }
            ],
            rewards: [
                "Geheime Zwischensequenz",
                "Sammelkarte aus der gelben Kiste",
                "Fallschirm und Base Jump"
            ],
            lore:     "Ein wörtliches „Easter Egg“ – Rockstar versteckt ein echtes Osterei.",
            notes: [
                "Der Kartenname unterscheidet sich je nach Quelle („Delights Dancer“ bzw. „Danny McLean“ aus Backyard Wrestling).",
                "Ein Ei reicht, du musst nicht alle werfen."
            ],
            sources: [
                { name: "Gfinity", url: "https://www.gfinityesports.com/article/gta-6-how-to-find-the-easter-egg-on-the-tv-tower" },
                { name: "Prodigy Gamers", url: "https://prodigygamers.com/2026/11/19/gta-6-tv-tower-easter-egg-bird-nest-cutscene-wrestling-card-base-jump-guide/" },
                { name: "Gamertag Mythras", url: "https://gamertagmythras.com/blog/gta-6/gta-6-easter-eggs-secrets" }
            ]
        },
        {
            id:       "ninja-turtles",
            title:    "Teenage Mutant Ninja Turtles im Abwasserkanal",
            category: "Easter Eggs",
            region:   "Südlich des Lake Tallaloko · East Lummox County",
            summary:  "Beobachte nachts die vier Turtles und Splinter bei Pizza und scanne den grünen Schleim mit der WAiNK-App.",
            steps: [
                { text: "Zum Abwasserkanal südlich des Lake Tallaloko, nördlich von Millport, unterhalb der Illegal Operation „M7 Weed Grow“ (East Lummox County)." },
                { text: "Nach 22:00 Uhr Spielzeit hingehen – tagsüber liegen nur leere Pizzakartons da." },
                { text: "Über die Leitplanke und die Böschung hinunter zur Öffnung mit grünem Wasser. Auf der Ostseite sitzen vier Turtles und eine Ratte (Splinter)." },
                { text: "Abstand halten (Kamera-Zoom oder Fernglas) – kommst du zu nah, springt Splinter ins Wasser und die Turtles ziehen sich in ihre Panzer zurück." },
                { text: "Über der Gruppe tritt aus einem Riss in der Wand grüner Schleim aus: mit der WAiNK-App scannen (zählt als WAiNK-Kuriosität)." },
                { text: "Laut Gfinity liegen in der Nähe zwei Sammelkarten: „Ratster“ oben an der Leitplanke und „Side Effect“ am „Closed“-Schild des Diners bei der Tankstelle oben am Hügel.", unsure: true }
            ],
            rewards: [
                "WAiNK-Scan für die Sammlung",
                "Ggf. zwei Sammelkarten in der Nähe (nicht bestätigt)"
            ],
            lore:     "Hommage an die Teenage Mutant Ninja Turtles samt Meister Splinter und Pizza.",
            notes: [
                "Der Name des Scan-Eintrags unterscheidet sich je nach Quelle („Mysterious Ooze“ bzw. „Intriguing Substance“)."
            ],
            sources: [
                { name: "Gfinity", url: "https://www.gfinityesports.com/article/gta-6-how-to-find-the-teenage-mutant-ninja-turtles-easter-egg-hidden-cards" },
                { name: "VICE", url: "https://www.vice.com/en/article/gta-6-tmnt-easter-egg-location/" },
                { name: "games.gg", url: "https://games.gg/grand-theft-auto-vi/guides/where-to-find-teenage-mutant-ninja-turtles-easter-egg/" }
            ]
        },
        {
            id:       "saw-hyde-island",
            title:    "Saw-Falle auf Hyde Island",
            category: "Easter Eggs",
            region:   "Hyde Island (Lummox County) · Vice City",
            summary:  "Wach mit einem Sprengstoff-Halsband in einem Container auf, überlebe die Menschenjagd und erbeute das Scharfschützengewehr des Jägers.",
            steps: [
                { text: "Allein mit dem Boot von den Docks am Moreau River nach Hyde Island (äußerster Norden/Nordosten der Karte) und über die Wiesen laufen, bis dich ein Betäubungspfeil trifft." },
                { text: "Alternativ: In Vice City einer Frau helfen, ein Sofa auf einen Pickup zu laden – auch das führt zur Entführung." },
                { text: "Du wachst ohne Ausrüstung mit Sprengstoff-Halsband in einem Schiffscontainer auf. Ein Video erklärt die Regeln. Die Insel nicht verlassen – sonst explodiert das Halsband." },
                { text: "Die Pistole aus der Kiste direkt vor dem Container nehmen und in beleuchteten Außenposten Munition, Schrotflinte und Heilung sammeln." },
                { text: "Zuerst den Hund des Jägers ausschalten, dann Bäume als Deckung nutzen. Mit Focus den Jäger (blaues Licht am Nachtsichthelm) orten und auf den Kopf zielen." },
                { text: "Vom toten Jäger Messer und „Island Poacher FF-50“ nehmen." },
                { text: "Über das Bootshaus an der Westseite flüchten – dort bekommst du deine Ausrüstung zurück und das Geld." }
            ],
            rewards: [
                "„Island Poacher FF-50“ (einzigartiges Scharfschützengewehr)",
                "Messer des Jägers",
                "Geldbelohnung (Angaben schwanken zwischen 10.000 und 30.000 $, meist 20.000 $)"
            ],
            lore:     "Hommage an die „Saw“-Filme (Jigsaw-artige Videobotschaft) und an Rockstars eigenes Spiel „Manhunt“.",
            notes: [
                "Nicht um den Inselzaun herumschwimmen, um den Kampf zu überspringen – das Halsband explodiert."
            ],
            sources: [
                { name: "Gfinity", url: "https://www.gfinityesports.com/article/gta-6-how-to-find-beat-the-saw-easter-egg-hyde-island-guide" },
                { name: "FinalBoss", url: "https://finalboss.io/grand-theft-auto-vi-how-to-find-and-beat-the-hyde-island-saw-easter-egg" },
                { name: "Vandal", url: "https://vandal.elespanol.com/guias/guia-grand-theft-auto-vi-trucos-consejos-y-secretos/easter-eggs" }
            ]
        },
        {
            id:       "dexter-apartment",
            title:    "Dexters Apartment, Kill-Kit & Boot",
            category: "Easter Eggs",
            region:   "Trinity Apartments, Washington Island (Vice Beach) · South Key Lento",
            summary:  "Besuch Dexter Morgans Wohnung, find sein Kill-Kit auf dem Dach und klau sein Boot.",
            steps: [
                { text: "Zu den Trinity Apartments am Nordrand von Washington Island (Vice Beach), zwischen Pay 'n' Spray und „Vice Beach Top Fun Drones“. Dexters Wohnung ist die Eckwohnung im 1. OG zum Wasser (blaue Tür, nicht betretbar) – über die Wendeltreppe an der Südseite." },
                { text: "Über die Metallleiter aufs Dach klettern: Dort liegt das Kill-Kit (Spritze, Messer, Seil, Klebeband) und eine Werkzeugkiste mit Bargeld." },
                { text: "Am Steg an der Westseite des Gebäudes: Das erste Boot in der Reihe ist die „Lure Predator“ (wie Dexters „Slice of Life“) – einsteigen und mitnehmen." },
                { text: "Bonus: Kill Room in einem Haus am Surfside Drive in South Key Lento – die Garage mit einem Wasserball am Boden aufbrechen.", unsure: true }
            ],
            rewards: [
                "Bargeld aus der Werkzeugkiste auf dem Dach",
                "Boot „Lure Predator“"
            ],
            lore:     "Anspielung auf die TV-Serie „Dexter“ – im Klimagerät neben der Tür versteckte Dexter in der Serie seine Blut-Trophäen. Rockstar hat das Easter Egg nicht offiziell bestätigt.",
            notes: [
                "Ab dem Ende des Prologs zugänglich.",
                "Wirst du beim Bootsklau gesehen, auf dem Wasser die Sichtlinie brechen."
            ],
            sources: [
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/gta-6-dexter-easter-egg-apartment-location-and-clues/" },
                { name: "Beebom", url: "https://beebom.com/gta-6-dexter-easter-eggs/" },
                { name: "Gamertag Mythras", url: "https://gamertagmythras.com/blog/gta-6/gta-6-easter-eggs-secrets" }
            ]
        },
        {
            id:       "kleine-easter-eggs",
            title:    "Kleine Easter Eggs (ohne Belohnung)",
            category: "Easter Eggs",
            region:   "Ganz Leonida",
            summary:  "Kurze Anspielungen und Gags ohne echte Belohnung – nur zum Anschauen.",
            steps: [
                { text: "Pennywise im Aufzug: Im Haymarket Building (Portside Lane, West Ocean Beach) zwischen 22:00 und 2:00 Uhr. Links ist ein Aufzug „Out of Order“ mit rotem Ballon – den rechten, mit Ballons gefüllten Aufzug nehmen. Ein Clown mit Messer erscheint; danach liegt ein Witz-Ticket für „eine saubere Unterhose“ am Boden." },
                { text: "Michaels Boot aus GTA V: Vor Jasons Haus in Key Lento liegt die „Marquis“ – an Bord gehen und das GPS am Steuer heranzoomen: Es zeigt die Karte von Los Santos." },
                { text: "SpongeBobs Ananas: Eine Bushaltestelle in Form von SpongeBobs Ananas-Haus an der Cicada Avenue nahe Bluegrass – reingehen und auf die Bank setzen." },
                { text: "GTA-V-Podcast: Im Auto den True-Crime-Podcast (On Demand) hören – es geht um Floyd und Debra und um Wade Hebert aus GTA V." },
                { text: "Liberty-City-Memoiren: In Jasons Haus in Key Lento liegt in Kapitel 1 ein Buch, die Memoiren eines Liberty-City-Gangsters (laut AOEAH „Lethal by Design“), das auf GTA IV anspielt." },
                { text: "Spoiler – Niko Bellic: Der GTA-IV-Held hat in der Kapitel-5-Mission „Taking Liberties“ einen Cameo-Auftritt, älter und mit grauen Haaren." }
            ],
            rewards: [
                "Keine"
            ],
            lore:     "Der Clown ist laut Gfinity ein Schauspieler der Versteckte-Kamera-Show „Scared Shit!“.",
            sources: [
                { name: "Gfinity (Pennywise)", url: "https://www.gfinityesports.com/article/gta-6-how-to-find-the-killer-clown-easter-egg" },
                { name: "Dread Central", url: "https://www.dreadcentral.com/gaming/598700/gta-6-pennywise-clown-elevator/" },
                { name: "KeenGamer", url: "https://www.keengamer.com/articles/guides/11-biggest-gta-series-easter-eggs-in-gta-6-from-michaels-boat-to-vice-city/" },
                { name: "Gamertag Mythras", url: "https://gamertagmythras.com/blog/gta-6/gta-6-easter-eggs-secrets" },
                { name: "AOEAH", url: "https://www.aoeah.com/news/4948--top-30-gta-6-best-easter-eggs--secrets-location--loot" }
            ]
        }
    ],

    /*  100%-Checkliste (Pause > Fortschritt > Statistiken), Gewichtung laut GTABase  */
    checklist: [
        {
            group: "Story & Aufgaben",
            items: [
                { id: "story",        name: "Story abgeschlossen",                 need: "Story",      weight: 50 },
                { id: "optional",     name: "Optionale Aufgaben",                  need: "100",        weight: 6 },
                { id: "gang-ops",     name: "Gang-Operationen",                    need: "39 / 39",    weight: 3 },
                { id: "bank-jobs",    name: "Bank-Jobs komplett",                  need: "22 / 22",    weight: 2 },
                { id: "payday",       name: "Payday-Loan-Jobs komplett",           need: "7 / 7",      weight: 2 },
                { id: "smash",        name: "Smash 'N' Grabs komplett",            need: "34 / 35",    weight: 2 },
                { id: "stickups",     name: "Stick Ups komplett",                  need: "50 / 91",    weight: 2 },
                { id: "fence-drugs",  name: "Drogen verkauft (Hehler)",            need: "$100.000",   weight: 2 },
                { id: "fence-jewel",  name: "Schmuck verkauft (Hehler)",           need: "$100.000",   weight: 2 },
                { id: "fence-bills",  name: "Markierte Scheine verkauft",          need: "$250.000",   weight: 2, note: "Benötigt Dye Pack Jammer aus der Mission „Credit Check“." },
                { id: "vaults",       name: "Tresore ausgeraubt",                  need: "8 / 8",      weight: 2, note: "Freigeschaltet nach der optionalen Kapitel-4-Mission „That's Where the Money Is“." },
                { id: "fence-cars",   name: "Fahrzeuge verkauft (Hehler)",         need: "$200.000",   weight: 2 }
            ]
        },
        {
            group: "Erkundung & Aktivitäten",
            items: [
                { id: "kenton",       name: "Kenton-Sets (Unterwasser)",           need: "5 / 7",      weight: 1 },
                { id: "cards",        name: "Sammelkarten-Sets",                   need: "15 / 18",    weight: 1, note: "480 Karten insgesamt." },
                { id: "waink",        name: "WAiNK-Orte gescannt",                 need: "100",        weight: 1 },
                { id: "underwater",   name: "Unterwasser-Entdeckungen",            need: "33 / 33",    weight: 1 },
                { id: "magazines",    name: "Magazine, Bücher & Comics",           need: "30 / 34",    weight: 1 },
                { id: "meditation",   name: "Meditationsorte",                     need: "15 / 18",    weight: 1, note: "Balkon-Meditation bei Jason ist nur in Kapitel 1 verfügbar." },
                { id: "flamingos",    name: "Kokain-Flamingos zerstört",           need: "100 / 125",  weight: 1 },
                { id: "playlists",    name: "Einzigartige Playlists",              need: "2 / 2",      weight: 1, note: "„The Sniper of La Perle“ (Poster bei Aunt Zola's Soul Food), „The Vault Radio“ (Poster im Club The Vault)." },
                { id: "styles",       name: "Entdeckte Styles",                    need: "70 / 79",    weight: 1 },
                { id: "races",        name: "Einzigartige Rennen gewonnen",        need: "30 / 40",    weight: 1 },
                { id: "race-gold",    name: "Renn-Challenges Gold",                need: "10 / 13",    weight: 1 },
                { id: "range-gold",   name: "Schießstand Gold",                    need: "42 / 42",    weight: 1 },
                { id: "videogames",   name: "Videospiele gespielt",                need: "4 / 4",      weight: 1 },
                { id: "pool",         name: "Billard-Gegner besiegt",              need: "5 / 7",      weight: 1 },
                { id: "minigolf",     name: "Minigolf-Plätze gespielt",            need: "2 / 3",      weight: 1 },
                { id: "hoops",        name: "Basketballkörbe",                     need: "90 / 100",   weight: 1 },
                { id: "drone",        name: "Drohnen-Zeitrennen",                  need: "42 / 42",    weight: 1 },
                { id: "stunts",       name: "Stunts",                              need: "300 / 397",  weight: 1 },
                { id: "challenges",   name: "Challenges",                          need: "70 / 80",    weight: 1 },
                { id: "bret",         name: "Brets Zielscheiben-Decks",            need: "15 / 15",    weight: 1, note: "Nur mit Jason." }
            ]
        },
        {
            group: "Entdeckungen",
            items: [
                { id: "vehicles",     name: "Basis-Fahrzeuge gescannt",            need: "200 / 277",  weight: 1 },
                { id: "weapons",      name: "Standardwaffen gefunden",             need: "50 / 66",    weight: 1 },
                { id: "animals",      name: "Tiere studiert",                      need: "100 / 255",  weight: 1 }
            ]
        }
    ],

    collectibles: [
        { id: "c-cards",      name: "Sammelkarten",                total: "480 (18 Sets)",  need: "15 Sets",   reward: "Trophäe „Don't Touch My Deck“ (3 Sets)" },
        { id: "c-flamingos",  name: "Kokain-Flamingos",            total: "125",            need: "100",       note: "Nur pinke Flamingos mit schwarz-weißem Schnabel zählen." },
        { id: "c-waink",      name: "WAiNK-Orte",                  total: "100+",           need: "100",       unsure: true, note: "Quellen nennen 91 bzw. „über 100“." },
        { id: "c-magazines",  name: "Magazine, Bücher & Comics",   total: "34 (27 + 7 Buchtausch)", need: "30" },
        { id: "c-styles",     name: "Styles (Tattoos & Uhren)",    total: "79",             need: "70",        note: "13 Jason-Tattoos, 15 Lucia-Tattoos, 17 Tattoo-Magazine, 34 Luxusuhren." },
        { id: "c-meditation", name: "Meditationsorte",             total: "10 Orte / 18 Wertungen", need: "15", reward: "Trophäe „Positive Mental Attitude“ (alle)" },
        { id: "c-kenton",     name: "Kentons Unterwasser-Funde",   total: "33 (7 Wrack-Sets)", need: "alle 33 + 5 Sets", note: "Kenton Rees (grünes KR-Symbol, Key Lento) meldet sich nach „Island Dreams“." },
        { id: "c-vehicles",   name: "Basis-Fahrzeuge (Scan)",      total: "277",            need: "200",       note: "„Standout“-Fahrzeuge zählen nicht." },
        { id: "c-weapons",    name: "Standardwaffen",              total: "66",             need: "50",        note: "53 Schusswaffen, 9 Nahkampf, 4 Sprengstoffe." },
        { id: "c-animals",    name: "Tiere",                       total: "255",            need: "100",       note: "Hunde-/Katzenrassen und Fische zählen einzeln." },
        { id: "c-stunts",     name: "Stunts",                      total: "397",            need: "300",       note: "130 Stunt Jumps, 25 Base Jumps, 40 Knife Flights, 202 Under the Bridge." },
        { id: "c-hoops",      name: "Basketballkörbe",             total: "100",            need: "90" },
        { id: "c-drone",      name: "Drohnen-Zeitrennen",          total: "42 (14 × 3)",    need: "42" }
    ],

    checklistSources: [
        { name: "Stealthy Gaming", url: "https://stealthygaming.com/?p=38675" },
        { name: "FinalBoss",       url: "https://finalboss.io/gta-6-100-percent-completion" },
        { name: "GameLeap",        url: "https://www.gameleap.com/articles/gta-6-all-collectibles-and-what-you-need-for-100-completion" },
        { name: "allthings.how",   url: "https://allthings.how/gta-6-100-completion-checklist/" }
    ]
};

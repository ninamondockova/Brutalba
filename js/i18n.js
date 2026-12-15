/* =========================================================
   BRUTALBA - LANGUAGE (EN / SK) + DARK MODE
   The pages are written in English. In Slovak mode every
   English text (also texts made later by the other scripts)
   is swapped for its Slovak version from the list below.
   Choice of language and theme is remembered.
   ========================================================= */
(() => {
  const SK = {
    /* ---- header, navigation, common ---- */
    "Sundial.": "Hodiny.", "Medená.": "Medená.", "Vents.": "Výduchy.", "Map.": "Mapa.", "Archive.": "Archív.",
    "Main": "Hlavné menu", "Open menu": "Otvoriť menu", "Sound: off": "Zvuk: vyp.", "Sound: on": "Zvuk: zap.",
    "Hidden in concrete.": "Skryté v betóne.", "Three places, one city.": "Tri miesta, jedno mesto.", "A different perspective.": "Iný pohľad.",
    "explore": "objavuj", "explore →": "objavuj →",
    "The three hidden places": "Tri skryté miesta", "Open": "Otvoriť", "Open place →": "Otvoriť miesto →",
    "← All hidden places": "← Všetky skryté miesta", "← Previous": "← Predchádzajúce", "Next →": "Ďalšie →", "Other hidden places": "Ďalšie skryté miesta",
    "Hidden place 01 / 03": "Skryté miesto 01 / 03", "Hidden place 02 / 03": "Skryté miesto 02 / 03", "Hidden place 03 / 03": "Skryté miesto 03 / 03",
    "Title": "Názov", "Facts and story": "Fakty a príbeh", "Tools for your visit": "Nástroje pre návštevu",
    "▶ Listen.": "▶ Počúvať (EN).", "■ Stop.": "■ Stop.", "Share.": "Zdieľať.", "Link copied.": "Odkaz skopírovaný.",
    "Blueprint mode": "Režim výkresu", "Photo mode": "Režim fotky",

    /* ---- titles of the pages ---- */
    "Brutalba. - Hidden places of concrete Bratislava": "Brutalba. - Skryté miesta betónovej Bratislavy",
    "The Sundial, Petržalka - Brutalba.": "Slnečné hodiny, Petržalka - Brutalba.",
    "Residential building on Medená street - Brutalba.": "Obytný dom na Medenej ulici - Brutalba.",
    "The Vents behind Prior, Kamenné námestie - Brutalba.": "Výduchy za Priorom, Kamenné námestie - Brutalba.",

    /* ---- the three places ---- */
    "The Sundial.": "Slnečné hodiny.", "The Sundial": "Slnečné hodiny",
    "The Block on Medená.": "Dom na Medenej.", "The Block on Medená": "Dom na Medenej",
    "The Vents.": "Výduchy.", "The Vents": "Výduchy",
    "A giant concrete sundial by the road next to Prístavný most - often called the largest in Slovakia. It still tells the time, if the sun is out.":
      "Obrovské betónové slnečné hodiny pri ceste vedľa Prístavného mosta - často sa o nich hovorí, že sú najväčšie na Slovensku. Stále ukazujú čas, ak svieti slnko.",
    "A stepped residential building with hanging gardens from 1969 - 1974, squeezed into a narrow Old Town street - by an architect of the upside-down pyramid.":
      "Terasovitý obytný dom so závesnými záhradami z rokov 1969 - 1974, vtesnaný do úzkej ulice Starého Mesta - od architekta obrátenej pyramídy.",
    "Monumental concrete air vents in the car park behind the old Prior department store. Pure function that looks like sculpture.":
      "Monumentálne betónové výduchy na parkovisku za starým obchodným domom Prior. Čistá funkcia, ktorá vyzerá ako socha.",
    "Dolnozemská cesta, Petržalka": "Dolnozemská cesta, Petržalka", "Medená ulica, Old Town": "Medená ulica, Staré Mesto",
    "Behind Prior, Kamenné námestie": "Za Priorom, Kamenné námestie", "Medená 21 - 29, Old Town": "Medená 21 - 29, Staré Mesto",
    "Kamenné námestie, Old Town": "Kamenné námestie, Staré Mesto",
    "Photo: Matej Hakár, 2024, umeniemesta.sk": "Foto: Matej Hakár, 2024, umeniemesta.sk", "Photo: Matej Hakár, 2024,": "Foto: Matej Hakár, 2024,",
    "The concrete sundial by Štefan Prokop on Dolnozemská cesta, Petržalka": "Betónové slnečné hodiny od Štefana Prokopa na Dolnozemskej ceste v Petržalke",
    "The stepped residential building on Medená street with terraces, fins and yellow pillars": "Terasovitý obytný dom na Medenej ulici s terasami, rebrami a žltými stĺpmi",
    "Three vents with T-shaped heads in front of the travertine wall of the former Prior": "Tri výduchy s hlavicami v tvare T pred travertínovou stenou bývalého Prioru",

    /* ---- map ---- */
    "The map.": "Mapa.", "Three hidden places, one walk.": "Tri skryté miesta, jedna prechádzka.", "On the map.": "Na mape.",
    "Where am I?": "Kde som?", "Directions ↗": "Navigovať ↗", "Archive works": "Diela z archívu", "Archive": "Archív",
    "Interactive map of the three hidden places": "Interaktívna mapa troch skrytých miest", "Interactive map": "Interaktívna mapa",
    "Click the map to zoom with the scroll wheel": "Klikni na mapu a približuj kolieskom myši",
    "Zoom in": "Priblížiť", "Zoom out": "Oddialiť", "Close popup": "Zavrieť okno", "You are here": "Tu si",
    "Your walk.": "Tvoja prechádzka.", "Plan your walk": "Naplánuj si prechádzku",
    "Press": "Stlač", "next to a place, or on any point on the map.": "pri mieste alebo na hociktorom bode na mape.",
    "Add the 3 places": "Pridať 3 miesta", "Shortest order": "Najkratšie poradie", "Clear": "Vymazať", "Google Maps ↗": "Google Mapy ↗",
    "+ Add to my walk": "+ Pridať do prechádzky", "✓ In your walk": "✓ V prechádzke",
    "Looking for you": "Hľadám ťa", "Location is not available - allow it in the browser (needs https or localhost).": "Poloha nie je dostupná - povoľ ju v prehliadači (potrebuje https alebo localhost).",
    "The live map needs an internet connection - showing a drawn map instead.": "Živá mapa potrebuje internet - zobrazujem nakreslenú mapu.",
    "Medená 21 - 29, a few minutes' walk from the Slovak Radio pyramid.": "Medená 21 - 29, pár minút pešo od pyramídy Slovenského rozhlasu.",
    "Dolnozemská cesta, by Prístavný most - on the Petržalka side of the Danube.": "Dolnozemská cesta, pri Prístavnom moste - na petržalskej strane Dunaja.",
    "The car park behind the triangular Prior building, Kamenné námestie.": "Parkovisko za trojuholníkovou budovou Prioru, Kamenné námestie.",

    /* ---- archive ---- */
    "The archive.": "Archív.", "The bigger concrete picture - smaller works of socialist-era public art around the three hidden places. Click a row to read more.":
      "Širší betónový obraz - menšie diela socialistického umenia vo verejnom priestore okolo troch skrytých miest. Klikni na riadok a dozvieš sa viac.",
    "Search the archive": "Hľadať v archíve", "Search a building, architect or year": "Hľadaj dielo, autora alebo rok",
    "Filter archive": "Filtrovať archív", "All.": "Všetko.", "Public art.": "Umenie vo verejnom priestore.",
    "Nothing found. Try another word.": "Nič sa nenašlo. Skús iné slovo.", "Source ↗": "Zdroj ↗",
    "Year": "Rok", "Author": "Autor", "Material": "Materiál", "Size": "Rozmery", "Where": "Kde", "State": "Stav",
    "Drinking Doves.": "Pijúce holubice.", "Drinking Doves": "Pijúce holubice", "Columbarium.": "Kolumbárium.", "Columbarium": "Kolumbárium",
    "Clock with Chimes.": "Hodiny so zvonkohrou.", "Clock with Chimes": "Hodiny so zvonkohrou",
    "Set of four reliefs.": "Súbor štyroch reliéfov.", "Set of four reliefs": "Súbor štyroch reliéfov",
    "Earth.": "Zem.", "Earth": "Zem", "Family.": "Rodina.", "Family": "Rodina", "Fountain.": "Fontána.", "Fountain": "Fontána",
    "Springs.": "Pramene.", "Springs": "Pramene", "Geometric reliefs.": "Geometrické reliéfy.", "Geometric reliefs": "Geometrické reliéfy",
    "Author unknown": "Autor neznámy", "Late 1970s": "Koniec 70. rokov", "Late 1970s - Author unknown": "Koniec 70. rokov - autor neznámy",
    "Not documented": "Nezdokumentované", "Concrete": "Betón",
    "Hydronalium, concrete, white concrete, travertine": "Hydronálium, betón, biely betón, travertín",
    "Concrete, cast and masonry": "Betón, liaty a murovaný", "Spiš travertine, copper sheet": "Spišský travertín, medený plech",
    "White concrete (artificial stone), cast": "Biely betón (umelý kameň), liaty", "Hydronalium, stainless steel, concrete": "Hydronálium, nehrdzavejúca oceľ, betón",
    "Travertine, carved": "Travertín, tesaný", "Travertine, andesite, metal": "Travertín, andezit, kov", "Black syenite, cut and polished": "Čierny syenit, rezaný a leštený",
    "Basin 14.9 m wide, sculpture 3 m high": "Nádrž široká 14,9 m, socha vysoká 3 m", "12 bells in 3 rows of 4": "12 zvonov v 3 radoch po 4",
    "1 × 200 × 390 cm, 3 × 200 × 200 cm": "1 × 200 × 390 cm, 3 × 200 × 200 cm", "Over 5 m high, the sphere weighs about 1.3 t": "Vyše 5 m, guľa váži asi 1,3 t",
    "191 × 286 × 158 cm, on a 60 cm pedestal": "191 × 286 × 158 cm, na 60 cm podstavci", "2 stelae of 3 stone segments": "2 stély z 3 kamenných častí",
    "Sad Janka Kráľa, south-east corner, Krasovského ulica, Petržalka": "Sad Janka Kráľa, juhovýchodný roh, Krasovského ulica, Petržalka",
    "Hodonínska 44, meadow below the Urn Grove at the Crematorium": "Hodonínska 44, lúka pod Urnovým hájom pri krematóriu",
    "Former Prior department store (today Tesco), Dunajská 3, Old Town": "Bývalý obchodný dom Prior (dnes Tesco), Dunajská 3, Staré Mesto",
    "Main Railway Station, Námestie Franza Liszta, Old Town": "Hlavná stanica, Námestie Franza Liszta, Staré Mesto",
    "Slovak Academy of Sciences, Dúbravská cesta 9, opposite the main entrance": "Slovenská akadémia vied, Dúbravská cesta 9, oproti hlavnému vchodu",
    "Jur Hronec dormitory, Bernolákova 1, Old Town": "Internát Jura Hronca, Bernolákova 1, Staré Mesto",
    "Park of the former House of the Socialist Youth Union, Majakovského 9": "Park bývalého Domu Socialistického zväzu mládeže, Majakovského 9",
    "Garden of the Bôrik hotel, Bôrik 15": "Záhrada hotela Bôrik, Bôrik 15", "Bulíkova 27, Petržalka": "Bulíkova 27, Petržalka",
    "Preserved, but the fountain no longer runs. Sprayed with graffiti.": "Zachovaná, ale fontána už nefunguje. Posprejovaná.",
    "Intact, needs an expert assessment. National cultural monument.": "Zachované, potrebuje odborné posúdenie. Národná kultúrna pamiatka.",
    "Preserved, good condition. The copper hands were painted later.": "Zachované, v dobrom stave. Medené ručičky boli neskôr natreté.",
    "Restored and cleaned, good condition.": "Zreštaurované a vyčistené, v dobrom stave.", "Preserved.": "Zachované.",
    "Preserved, the stone is weathered and dirty.": "Zachovaná, kameň je zvetraný a znečistený.",
    "Working. Renovated in 2021, runs every summer.": "Funguje. Obnovená v roku 2021, beží každé leto.",
    "Good condition, the water system probably does not work.": "V dobrom stave, vodný systém asi nefunguje.",
    "Three stylised doves drink from a chalice in the middle of a round basin. The water once shot up to 5 m and ran down a white concrete relief on the bottom of the pool. Made during the 1977 - 1983 renovation of the oldest public park in Central Europe.":
      "Tri štylizované holubice pijú z čaše uprostred okrúhlej nádrže. Voda kedysi striekala do výšky 5 m a stekala po bielom betónovom reliéfe na dne. Vznikla počas obnovy najstaršieho verejného parku v strednej Európe v rokoch 1977 - 1983.",
    "A long concrete wave where landscape, architecture and sculpture meet. It was planned for the urns of state officials and for memorial ceremonies, but it was never used that way. Milučký shaped it after the terrain and the forest instead of the other way round.":
      "Dlhá betónová vlna, kde sa stretáva krajina, architektúra a socha. Bola určená pre urny štátnych predstaviteľov a smútočné obrady, no takto sa nikdy nepoužívala. Milučký ju tvaroval podľa terénu a lesa, nie naopak.",
    "Twelve bells hang above a clock face made of a circle inside a square, set in polished and rough travertine. The chimes were finished in January 1969 and bring sound into the strict modernist facade of Prior. Right next to our third hidden place, the Vents.":
      "Dvanásť zvonov visí nad ciferníkom - kruhom vo štvorci - zasadeným do lešteného a hrubého travertínu. Zvonkohra bola hotová v januári 1969 a vnáša zvuk do prísnej modernistickej fasády Prioru. Hneď vedľa nášho tretieho skrytého miesta, výduchov.",
    "Four abstract reliefs placed in an irregular rhythm along a concrete wall. Their patterns look like labyrinths or insect tunnels, half strict geometry, half chance. They also lead the way towards the post office building.":
      "Štyri abstraktné reliéfy v nepravidelnom rytme pozdĺž betónovej steny. Ich vzory pripomínajú labyrinty alebo chodbičky hmyzu - napoly prísna geometria, napoly náhoda. Zároveň vedú k budove pošty.",
    "A perforated metal sphere with relief details on a slim steel and concrete column. It came out of a competition for the 20th anniversary of the liberation of Czechoslovakia. At first it was meant to stand in a pond.":
      "Perforovaná kovová guľa s reliéfnymi detailmi na štíhlom oceľovo-betónovom stĺpe. Vzišla zo súťaže k 20. výročiu oslobodenia Československa. Pôvodne mala stáť v jazierku.",
    "Three cube-like, almost abstract shapes on a travertine pedestal, next to the bust of Jur Hronec. Since the car park grew, the sculpture stands on a small island between parked cars and is hard to see. (The source also gives 1976 as the year.)":
      "Tri kubické, takmer abstraktné tvary na travertínovom podstavci vedľa busty Jura Hronca. Odkedy sa rozrástlo parkovisko, socha stojí na malom ostrovčeku medzi autami a je ťažko viditeľná. (Zdroj uvádza aj rok 1976.)",
    "A travertine sphere, a symbol of the Earth and the cosmos, sits on an andesite platform above a rectangular pool. The emblem of the Socialist Youth Union was taken off the sphere in the 1990s, only its frame is left.":
      "Travertínová guľa, symbol Zeme a vesmíru, leží na andezitovej plošine nad obdĺžnikovou nádržou. Znak Socialistického zväzu mládeže z gule v 90. rokoch odstránili, ostal len jeho rám.",
    "Two polished stone stelae with a gap between them, like a riverbed or the mouth of a cave. Reliefs of intertwined streams run over the surface. Bôrik was the hotel of party officials during socialism, today it is used by the government.":
      "Dve leštené kamenné stély so štrbinou medzi nimi, ako koryto rieky alebo ústie jaskyne. Po povrchu sa vinú reliéfy prepletených prúdov. Bôrik bol za socializmu hotelom straníckych funkcionárov, dnes ho využíva vláda.",
    "Four concrete panels with geometric patterns on the housing estate. Typical decoration of Petržalka in the late 1970s, when plain panel buildings got their own small details. Not signed.":
      "Štyri betónové panely s geometrickými vzormi na sídlisku. Typická výzdoba Petržalky z konca 70. rokov, keď jednoduché panelové domy dostávali vlastné drobné detaily. Nesignované.",

    /* ---- place pages: facts ---- */
    "Type": "Typ", "Author & year": "Autor a rok", "Context": "Kontext", "Years": "Roky", "Architects": "Architekti", "Address": "Adresa",
    "Part of": "Súčasť", "Completed": "Dokončené", "Author of the vents": "Autor výduchov", "Condition": "Stav",
    "Sculpture, Petržalka, Standing": "Socha, Petržalka, stojí", "Housing, Old Town, In use": "Bývanie, Staré Mesto, užíva sa", "Technical object, Old Town, Standing": "Technický objekt, Staré Mesto, stojí",
    "(01) - Petržalka": "(01) - Petržalka",
    "Monumental equatorial sundial - sculpture in public space": "Monumentálne rovníkové slnečné hodiny - socha vo verejnom priestore",
    "Dolnozemská cesta, by the Prístavný most bridge, Petržalka": "Dolnozemská cesta, pri Prístavnom moste, Petržalka",
    "Štefan Prokop with L. Beisetzer, J. Šimek, J. Jakubík, 1988 (modified 2015), as an art addition to Prístavný most": "Štefan Prokop s L. Beisetzerom, J. Šimekom, J. Jakubíkom, 1988 (upravené 2015), ako umelecké dotvorenie Prístavného mosta",
    "One of around 150 artworks in Petržalka, most of them made while the estate was built (until 1990)": "Jedno z asi 150 diel v Petržalke, väčšina vznikla počas výstavby sídliska (do roku 1990)",
    "Štefan Svetko, Julián Hauskrecht": "Štefan Svetko, Julián Hauskrecht", "Medená ulica, Old Town (Staré Mesto)": "Medená ulica, Staré Mesto",
    "Residential building, private, view from the street": "Obytný dom, súkromný, pohľad z ulice",
    "Car park behind the former Prior department store (today Tesco), Kamenné námestie": "Parkovisko za bývalým obchodným domom Prior (dnes Tesco), Kamenné námestie",
    "Prior department store & Hotel Kyjev complex - Ivan Matušík, competition 1960": "Komplex obchodného domu Prior a hotela Kyjev - Ivan Matušík, súťaž 1960",
    "Department store 1968, hotel 1973": "Obchodný dom 1968, hotel 1973", "Ivan Matušík, designed 1994, built 1994 - 1999": "Ivan Matušík, návrh 1994, realizácia 1994 - 1999",
    "Preserved but neglected - graffiti, advertising banners and rust (umeniemesta.sk, 2025)": "Zachované, ale zanedbané - grafity, reklamné plachty a hrdza (umeniemesta.sk, 2025)",

    /* ---- place pages: stories ---- */
    "A giant concrete sundial standing by the road next to the Prístavný bridge. Thousands of drivers pass it every day. Almost nobody stops to read the time.":
      "Obrovské betónové slnečné hodiny stoja pri ceste vedľa Prístavného mosta. Denne okolo nich prejdú tisíce vodičov. Takmer nikto nezastaví, aby si prečítal čas.",
    "Petržalka is known as Slovakia's largest panel housing estate - grey, endless, repetitive. But while the blocks were being built, artists were commissioned to add sculptures, fountains, mosaics and reliefs between them. Local guide Martin Kleibl counts around 150 artworks in Petržalka, and most of them were made during the construction of the estate.":
      "Petržalku poznáme ako najväčšie panelové sídlisko na Slovensku - sivé, nekonečné, rovnaké. Počas výstavby však umelci dostali zákazky na sochy, fontány, mozaiky a reliéfy medzi domami. Miestny sprievodca Martin Kleibl ich v Petržalke napočítal asi 150 a väčšina vznikla práve počas výstavby sídliska.",
    "“A clock that only works when the sun is out - next to the busiest road in the city.”": "„Hodiny, ktoré fungujú len keď svieti slnko - vedľa najrušnejšej cesty v meste.“",
    "The sundial on Dolnozemská cesta is probably the most visible of them - and still one of the most overlooked. It is often called the largest sundial in Slovakia. Its curved concrete dial and the long gnomon turn the sun's movement into a shadow you can read as time.":
      "Slnečné hodiny na Dolnozemskej ceste sú asi najviditeľnejšie z nich - a predsa jedny z najprehliadanejších. Často sa o nich hovorí ako o najväčších slnečných hodinách na Slovensku. Zakrivený betónový ciferník a dlhý gnómon menia pohyb slnka na tieň, z ktorého sa dá čítať čas.",
    "It is a monument to something very un-socialist: slowness. A clock that only works when the sun is out, standing next to one of the busiest roads of the city.":
      "Je to pomník niečoho veľmi nesocialistického: pomalosti. Hodiny, ktoré fungujú len keď svieti slnko, stoja vedľa jednej z najrušnejších ciest v meste.",
    "Sources: TASR - Ulicami Bratislavy podcast (Petržalka, M. Kleibl); visitbratislava.com - The Petržalka Loop; umeniemesta.sk - Sundial.": "Zdroje: TASR - podcast Ulicami Bratislavy (Petržalka, M. Kleibl); visitbratislava.com - The Petržalka Loop; umeniemesta.sk - Slnečné hodiny.",
    "A stepped residential building with hanging gardens, squeezed into a narrow Old Town street, built 1969-1974. Same architect as the upside-down pyramid.":
      "Terasovitý obytný dom so závesnými záhradami, vtesnaný do úzkej ulice Starého Mesta, postavený v rokoch 1969-1974. Rovnaký architekt ako obrátená pyramída.",
    "Everyone in Bratislava knows the inverted pyramid of the Slovak Radio. Far fewer people know that one of its architects, Štefan Svetko, also designed - together with Julián Hauskrecht - a residential building on Medená street, a few minutes' walk away.":
      "Obrátenú pyramídu Slovenského rozhlasu pozná v Bratislave každý. Oveľa menej ľudí vie, že jeden z jej architektov, Štefan Svetko, navrhol - spolu s Juliánom Hauskrechtom - aj obytný dom na Medenej ulici, pár minút pešo odtiaľ.",
    "“Not a landmark - a home. You only see it when you stop and look up.”": "„Nie dominanta - domov. Uvidíš ho, až keď zastavíš a pozrieš hore.“",
    "Built between 1969 and 1974, the block shows the same era of Slovak architecture at a human scale: not a landmark, but a home. It sits in a narrow street among older houses, so you only see it properly when you stop and look up.":
      "Dom postavený v rokoch 1969 až 1974 ukazuje to isté obdobie slovenskej architektúry v ľudskej mierke: nie dominantu, ale domov. Stojí v úzkej ulici medzi staršími domami, takže ho poriadne uvidíš, až keď zastavíš a pozrieš hore.",
    "Look up and the building starts to move. On one side, terraces full of plants step back floor by floor like a giant staircase. Deep concrete fins cut the facade into vertical stripes, yellow panels sit between the windows, balconies hang out as heavy concrete boxes - and the whole block stands on tall yellow pillars.":
      "Pozri hore a dom sa začne hýbať. Na jednej strane ustupujú terasy plné rastlín poschodie po poschodí ako obrovské schodisko. Hlboké betónové rebrá delia fasádu na zvislé pásy, medzi oknami sú žlté panely, balkóny visia ako ťažké betónové boxy - a celý dom stojí na vysokých žltých stĺpoch.",
    "That is exactly what makes it a hidden place. It is not on postcards, it has no observation deck - just concrete, rhythm, plants and windows, lived in every day.":
      "Práve to z neho robí skryté miesto. Nie je na pohľadniciach, nemá vyhliadku - len betón, rytmus, rastliny a okná, v ktorých sa každý deň žije.",
    "Sources: Architectuul / Kathmandu & Beyond - Residential Building (Medená Street); register-architektury.sk.": "Zdroje: Architectuul / Kathmandu & Beyond - Residential Building (Medená Street); register-architektury.sk.",
    "Monumental concrete vents in a car park behind the former Prior department store. Pure function - and yet they look like sculptures.":
      "Monumentálne betónové výduchy na parkovisku za bývalým obchodným domom Prior. Čistá funkcia - a predsa vyzerajú ako sochy.",
    "Kamenné námestie is one of the busiest places in Bratislava: trams, shoppers, the hotel Kyjev slab above everything. The whole complex came out of an architecture competition in 1960. The department store was finished in 1968 and the hotel in 1973, held together by a cladding of Spiš travertine.":
      "Kamenné námestie je jedno z najrušnejších miest v Bratislave: električky, nakupujúci a nad všetkým doska hotela Kyjev. Celý komplex vzišiel z architektonickej súťaže v roku 1960. Obchodný dom bol hotový v roku 1968, hotel v roku 1973 a spája ich obklad zo spišského travertínu.",
    "“Pure function, poured in concrete - and it looks like sculpture.”": "„Čistá funkcia, odliata do betónu - a vyzerá ako socha.“",
    "Behind the department store, in the car park, stand the vents - massive concrete forms that let the underground garage below breathe. They were added in the 1990s, designed by Ivan Matušík himself - the same architect who created Prior 30 years earlier. Most people walking to their car never look at them. Seen with fresh eyes, they are some of the most sculptural objects in the city centre.":
      "Za obchodným domom, na parkovisku, stoja výduchy - masívne betónové tvary, cez ktoré dýcha podzemná garáž. Pribudli v 90. rokoch a navrhol ich sám Ivan Matušík - ten istý architekt, ktorý o 30 rokov skôr vytvoril Prior. Väčšina ľudí, čo idú k autu, sa na ne ani nepozrie. Novými očami sú to jedny z najsochárskejších objektov v centre.",
    "The area around Kamenné námestie is planned to change, including an underground car park. Objects like these are easy to lose in a renovation - which is exactly why they are worth seeing now.":
      "Okolie Kamenného námestia sa má meniť, aj s podzemným parkoviskom. Takéto objekty sa pri prestavbe ľahko stratia - a práve preto stojí za to vidieť ich teraz.",
    "Sources: Web umenia / SNG - Obchodný dom Prior; Urbanita (2021) - Živé námestie; umeniemesta.sk - Vents.": "Zdroje: Web umenia / SNG - Obchodný dom Prior; Urbanita (2021) - Živé námestie; umeniemesta.sk - Výduchy.",

    /* ---- gallery ---- */
    "Photos.": "Fotky.", "Previous photo": "Predchádzajúca fotka", "Next photo": "Ďalšia fotka", "Full screen ⤢": "Celá obrazovka ⤢",
    "Photo gallery, full screen": "Galéria cez celú obrazovku", "Close": "Zavrieť",
    "The concrete half-ring of the sundial among the trees": "Betónový polkruh hodín medzi stromami",
    "The sundial seen from the other side, with the climbing holds": "Hodiny z druhej strany s lezeckými chytmi",
    "The round relief in the middle of the dial and the three-rod stylus": "Okrúhly reliéf v strede ciferníka a trojprútový stylus",
    "The whole sundial from the side": "Celé hodiny z boku",
    "The finned facade with yellow panels and the balcony box over the entrance": "Fasáda s rebrami, žltými panelmi a balkónovým boxom nad vchodom",
    "The terraces stepping back floor by floor, full of plants": "Terasy plné rastlín ustupujúce poschodie po poschodí",
    "Archive photo of the stepped block soon after it was finished": "Archívna fotka domu krátko po dokončení",
    "The three vents in the car park behind Prior": "Tri výduchy na parkovisku za Priorom",
    "The vents with their T-shaped heads in front of the travertine wall": "Výduchy s hlavicami v tvare T pred travertínovou stenou",
    "The vents lit by the street lamps at night": "Výduchy v noci pod pouličnými lampami",
    "The vents in the rain, the hotel Kyjev and a crane behind them": "Výduchy v daždi, za nimi hotel Kyjev a žeriav",
    "Wide view of the wet car park with the vents and the graffiti wall": "Široký pohľad na mokré parkovisko s výduchmi a stenou s grafitmi",
    "The curved concrete dial and steel gnomon of the Petržalka sundial": "Zakrivený betónový ciferník a oceľový gnómon petržalských hodín",
    "The stepped residential building on Medená street: terraces with plants, deep concrete fins, yellow panels and tall yellow pillars": "Terasovitý dom na Medenej: terasy s rastlinami, hlboké betónové rebrá, žlté panely a vysoké žlté stĺpy",
    "The three vents by Ivan Matušík behind the former Prior, with graffiti and parked cars": "Tri výduchy od Ivana Matušíka za bývalým Priorom, s grafitmi a autami",
    "Terraces with plants step back floor by floor on the side of the building": "Terasy s rastlinami ustupujú na boku domu poschodie po poschodí",
    "Archive photo of the new building on Medená with its terraces and balconies": "Archívna fotka novostavby na Medenej s terasami a balkónmi",
    "Archive photo, soon after completion.": "Archívna fotka, krátko po dokončení.",

    /* ---- live sundial ---- */
    "Live sundial, solar time in Bratislava": "Živé slnečné hodiny, slnečný čas v Bratislave",
    "Sundial showing the current solar time in Bratislava": "Slnečné hodiny s aktuálnym slnečným časom v Bratislave",
    "The sun is down - the real sundial is asleep. Come back in daylight.": "Slnko zapadlo - skutočné hodiny spia. Príď cez deň.",
    "This is the time the concrete sundial in Petržalka shows right now - if the sky is clear.": "Toto je čas, ktorý práve teraz ukazujú betónové hodiny v Petržalke - ak je jasno.",
    "Solar time is not your phone's clock: it depends on longitude (17.11° E) and on the season. The shadow moves 15° every hour.": "Slnečný čas nie je čas v mobile: závisí od zemepisnej dĺžky (17,11° v. d.) a od ročného obdobia. Tieň sa posunie o 15° každú hodinu.",

    /* ---- go there / can I go there ---- */
    "Go there.": "Choď tam.", "How to get there": "Ako sa tam dostať", "Best time": "Najlepší čas", "Photo tip": "Tip na fotku", "Nearby": "V okolí",
    "Respect": "Rešpekt", "Map": "Mapa", "Open in Google Maps": "Otvoriť v Google Mapách",
    "From the Old Town cross the Danube over Starý most and follow the dam path east, or cycle the Petržalka Loop. The sundial stands right by Prístavný most.":
      "Zo Starého Mesta prejdi cez Dunaj po Starom moste a choď po hrádzi na východ, alebo na bicykli po okruhu Petržalka Loop. Hodiny stoja hneď pri Prístavnom moste.",
    "A clear day between 10:00 and 15:00 - the shadow is sharp and you can check the dial against your phone. Late afternoon gives long dramatic shadows for photos.":
      "Jasný deň medzi 10:00 a 15:00 - tieň je ostrý a čas si môžeš porovnať s mobilom. Neskoré popoludnie dáva dlhé dramatické tiene na fotky.",
    "Shoot low, from the side of the dial, with the bridge in the background - concrete against concrete.": "Foť nízko, z boku ciferníka, s mostom v pozadí - betón proti betónu.",
    "Sad Janka Kráľa with the Drinking Doves fountain and the Danube dam.": "Sad Janka Kráľa s fontánou Pijúce holubice a dunajská hrádza.",
    "A short walk from the Slovak Radio building and from Námestie SNP. Combine both Svetko buildings in one walk.": "Kúsok pešo od budovy Slovenského rozhlasu a od Námestia SNP. Spoj obe Svetkove stavby do jednej prechádzky.",
    "Morning light from the street side. Weekends are calm - no delivery vans in the narrow street.": "Ranné svetlo z ulice. Cez víkend je pokoj - v úzkej ulici nestoja dodávky.",
    "People live here. Photograph from the public street, do not enter the building or courtyards.": "Žijú tu ľudia. Foť z verejnej ulice, nevchádzaj do domu ani do dvorov.",
    "Slovak Radio (inverted pyramid) on Mýtna street - same architect, completely different scale.": "Slovenský rozhlas (obrátená pyramída) na Mýtnej - ten istý architekt, úplne iná mierka.",
    "Tram stop Kamenné námestie, then walk around the Prior / Tesco building to the car park at the back.": "Zastávka električky Kamenné námestie, potom obíď budovu Prior / Tesco k parkovisku vzadu.",
    "Sunday morning, when the car park is almost empty and the forms stand free.": "Nedeľné ráno, keď je parkovisko takmer prázdne a tvary stoja voľne.",
    "Frame the vents against the hotel Kyjev slab - two generations of the same concrete idea.": "Zarámuj výduchy oproti doske hotela Kyjev - dve generácie tej istej betónovej myšlienky.",
    "Hotel Kyjev, Prior department store and Námestie SNP.": "Hotel Kyjev, obchodný dom Prior a Námestie SNP.",
    "Can I go there?": "Môžem tam ísť?", "Public?": "Verejné?", "When": "Kedy", "Where exactly": "Kde presne", "On site": "Na mieste", "Protection": "Ochrana",
    "Please": "Prosím", "Use": "Využitie", "Careful": "Pozor",
    "Publicly accessible": "Verejne prístupné", "24/7, free": "Nonstop, zadarmo", "Needs sun to work": "Funguje len so slnkom",
    "Private building": "Súkromná budova", "View from the street 24/7": "Pohľad z ulice nonstop", "Free": "Zadarmo", "Car park - be careful": "Parkovisko - pozor",
    "Yes - open public space, free": "Áno - otvorený verejný priestor, zadarmo",
    "Any time, the dial works on sunny days 7:00 - 17:00": "Kedykoľvek, za slnečných dní hodiny fungujú 7:00 - 17:00",
    "Sosnová 41 / Dolnozemská cesta - edge of the University of Economics campus, by Prístavný most, Petržalka side of the Danube": "Sosnová 41 / Dolnozemská cesta - okraj areálu Ekonomickej univerzity, pri Prístavnom moste, petržalská strana Dunaja",
    "Gravel square, benches nearby, a spot for climbing and slackline": "Štrková plocha, lavičky neďaleko, miesto na lezenie a slackline",
    "Listed landmark (pamätihodnosť) of Petržalka and of Bratislava, owner: Národná diaľničná spoločnosť": "Pamätihodnosť Petržalky a Bratislavy, vlastník: Národná diaľničná spoločnosť",
    "Only from the outside - it is a private residential building": "Len zvonka - je to súkromný obytný dom",
    "Any time, from the street pavement, free": "Kedykoľvek, z chodníka, zadarmo",
    "Medená 21 - 29, Old Town - 5 min walk from the Slovak Radio pyramid": "Medená 21 - 29, Staré Mesto - 5 minút pešo od pyramídy Slovenského rozhlasu",
    "Don't enter stairwells or courtyards and don't photograph people in their windows": "Nevchádzaj na schodiská ani do dvorov a nefoť ľudí v oknách",
    "Flats with terraces, ground floor on pillars": "Byty s terasami, prízemie na stĺpoch",
    "Yes - open car park behind the former Prior I (today Tesco)": "Áno - otvorené parkovisko za bývalým Priorom I (dnes Tesco)",
    "Any time, free": "Kedykoľvek, zadarmo",
    "Kamenné námestie, next to the ramp to the underground, tram stop Kamenné námestie": "Kamenné námestie, pri rampe do podzemia, zastávka električky Kamenné námestie",
    "It is a working car park - watch out for cars": "Je to fungujúce parkovisko - daj pozor na autá",
    "Preserved but neglected: graffiti, banners, rust (umeniemesta.sk, 2025)": "Zachované, ale zanedbané: grafity, plachty, hrdza (umeniemesta.sk, 2025)",

    /* ---- history ---- */
    "History.": "História.", "Design idea": "Idea návrhu", "Today": "Dnes",
    "The motorway and railway bridge is built. Until 1993 it is called Most hrdinov Dukly, today Prístavný most.": "Stavia sa diaľničný a železničný most. Do roku 1993 sa volá Most hrdinov Dukly, dnes Prístavný most.",
    "Sculptor Štefan Prokop - with architects Ladislav Beisetzer, Juraj Šimek and Juraj Jakubík - creates a monumental equatorial sundial as the art addition to the bridge. 11 × 13.45 m, concrete and metal.":
      "Sochár Štefan Prokop - s architektmi Ladislavom Beisetzerom, Jurajom Šimekom a Jurajom Jakubíkom - vytvára monumentálne rovníkové slnečné hodiny ako umelecké dotvorenie mosta. 11 × 13,45 m, betón a kov.",
    "The half-ring dial lies parallel to the equator, the three-rod stylus parallel to the Earth's axis. Roman numerals split the dial into twelve parts; ten round discs show the sun rising and setting; a relief of a standing figure sits in the middle.":
      "Polkruhový ciferník leží rovnobežne s rovníkom, trojprútový stylus rovnobežne so zemskou osou. Rímske číslice delia ciferník na dvanásť častí, desať okrúhlych diskov ukazuje stúpanie a klesanie slnka a v strede je reliéf stojacej postavy.",
    "Volunteers from OZ Na hrane clean the site. A place for climbing, slackline and sport appears - climbing holds now cover the back side.": "Dobrovoľníci z OZ Na hrane vyčistia okolie. Vzniká miesto na lezenie, slackline a šport - zadnú stranu dnes pokrývajú lezecké chyty.",
    "In good condition after repairs, with some graffiti and algae. Still the largest sundial in Slovakia - and it still works.": "Po opravách v dobrom stave, s trochou grafitov a rias. Stále najväčšie slnečné hodiny na Slovensku - a stále fungujú.",
    "Construction of the residential block on Medená starts, designed by Štefan Svetko and Julián Hauskrecht - squeezed between older houses of the Old Town.": "Začína sa stavba obytného domu na Medenej podľa návrhu Štefana Svetka a Juliána Hauskrechta - vtesnaného medzi staršie domy Starého Mesta.",
    "A stepped silhouette: terraces with gardens step back towards the top, deep vertical concrete fins and yellow panels on the facade, heavy cantilevered balcony boxes, and a ground floor lifted on tall pillars.":
      "Terasovitá silueta: terasy so záhradami ustupujú smerom hore, na fasáde hlboké zvislé betónové rebrá a žlté panely, ťažké vykonzolované balkónové boxy a prízemie zdvihnuté na vysoké stĺpy.",
    "The building is finished and people move in.": "Dom je dokončený a ľudia sa sťahujú.",
    "Archive photo, soon after completion": "Archívna fotka, krátko po dokončení",
    "Still lived in every day - a quiet, human-scale side of the same era as the pyramid.": "Dodnes sa v ňom každý deň žije - tichá, ľudská tvár toho istého obdobia ako pyramída.",
    "Young architect Ivan Matušík wins the competition for Kamenné námestie.": "Mladý architekt Ivan Matušík vyhráva súťaž na Kamenné námestie.",
    "The Prior department store opens in 1968, Hotel Kyjev in 1973 - both clad in Spiš travertine.": "Obchodný dom Prior sa otvára v roku 1968, hotel Kyjev v roku 1973 - oba obložené spišským travertínom.",
    "K-Mart moves into the building and rebuilds the air systems. The original round vent openings are to disappear.": "Do budovy prichádza K-Mart a prestavuje vzduchotechniku. Pôvodné okrúhle vetracie otvory majú zmiznúť.",
    "Matušík himself designs three tower-like vents in their place: round shafts on low rings, each topped by a T-shaped pipe with two flared mouths looking in opposite directions. Massive granite benches around them were planned but never built.":
      "Matušík sám navrhuje na ich mieste tri vežovité výduchy: okrúhle drieky na nízkych prstencoch, každý zakončený rúrou v tvare T s dvoma rozšírenými ústiami do opačných strán. Masívne žulové lavice okolo nich boli naplánované, no nikdy nevznikli.",
    "The Prior + Kyjev complex is a National Cultural Monument. The vents still work - but are covered in graffiti and rust.": "Komplex Prior + Kyjev je národná kultúrna pamiatka. Výduchy stále fungujú - ale pokrývajú ich grafity a hrdza.",
    "1990s": "90. roky",
    "Štefan Svetko, with Štefan Ďurkovič and Barnabáš Kissling, starts work on the Slovak Radio building - the upside-down pyramid (finished 1983).": "Štefan Svetko so Štefanom Ďurkovičom a Barnabášom Kisslingom začína pracovať na budove Slovenského rozhlasu - obrátenej pyramíde (dokončená 1983).",

    /* ---- sketch to 3D ---- */
    "From sketch to 3D.": "Od skice k 3D.", "(01) First sketch": "(01) Prvá skica", "(02) Drawing": "(02) Výkres", "(03) 3D model, drag to rotate": "(03) 3D model, otáčaj ťahaním",
    "Quick hand sketch of the main shape.": "Rýchla skica hlavného tvaru.", "Elevation with the main dimensions.": "Pohľad s hlavnými rozmermi.",
    "Sketch of the place": "Skica miesta", "Technical drawing of the place": "Technický výkres miesta", "Interactive 3D model": "Interaktívny 3D model",
    "Spin.": "Otáčať.", "Wireframe.": "Drôtený model.", "Reset.": "Späť.",
    "Sketch, drawing and 3D model: my own simplified reconstruction based on photos and published dimensions - not the original architects' plans. Original documentation:": "Skica, výkres a 3D model: moja zjednodušená rekonštrukcia podľa fotiek a zverejnených rozmerov - nie pôvodné plány architektov. Pôvodná dokumentácia:",
    "Sketch, drawing and 3D model: my own simplified reconstruction based on photos and published dimensions - not the original architects' plans. More about the building:": "Skica, výkres a 3D model: moja zjednodušená rekonštrukcia podľa fotiek a zverejnených rozmerov - nie pôvodné plány architektov. Viac o budove:",
    "Sketch, drawing and 3D model: my own simplified reconstruction based on photos and published dimensions - not the original architects' plans. Matušík's archive drawings and photos of Prior:": "Skica, výkres a 3D model: moja zjednodušená rekonštrukcia podľa fotiek a zverejnených rozmerov - nie pôvodné plány architektov. Matušíkove archívne výkresy a fotky Prioru:",
    "terraces step up to the right": "terasy stúpajú doprava", "deep fins, yellow panels": "hlboké rebrá, žlté panely", "9 floors + pillars": "9 podlaží + stĺpy",
    "ground floor on tall yellow pillars": "prízemie na vysokých žltých stĺpoch", "balcony box over the entrance": "balkónový box nad vchodom",
    "stylus ∥ Earth's axis": "stylus ∥ zemská os", "(tilted 48° - Bratislava)": "(sklon 48° - Bratislava)",
    "FRONT": "PREDOK", "SIDE": "BOK", "two flared mouths,": "dve rozšírené ústia,", "opposite directions": "do opačných strán", "grilles, travertine rings": "mriežky, travertínové prstence"
  };

  // texts with numbers or names inside
  const PATTERNS = [
    [/^(\d+:\d+) min, narrated audio guide$/, "$1 min, nahovorený sprievodca (EN)"],
    [/^Photo (\d+): (.+)$/, (m, n, t) => `Fotka ${n}: ${tr(t)}`],
    [/^Add (.+) to my walk$/, (m, t) => `Pridať ${tr(t)} do prechádzky`],
    [/^Remove (.+)$/, (m, t) => `Odstrániť ${tr(t)}`],
    [/^You are ([\d.]+) km from (.+)$/, (m, k, t) => `Si ${k} km od miesta ${tr(t)}`],
    [/^Closest to you: (.+) \(([\d.]+) km\)$/, (m, t, k) => `Najbližšie: ${tr(t)} (${k} km)`],
    [/^(\d{4}( - \d{4})?|Late 1970s) - (.+)$/, (m, y, _, a) => `${tr(y)} - ${tr(a)}`]
  ];

  function tr(t) {
    if (SK[t] !== undefined) return SK[t];
    for (const [re, to] of PATTERNS) if (re.test(t)) return t.replace(re, to);
    return t;
  }

  /* ---- swapping texts ---- */
  const KEY_LANG = "brutalba-lang", KEY_THEME = "brutalba-theme";
  let lang = "en";
  try { lang = localStorage.getItem(KEY_LANG) || "en"; } catch (e) {}
  const original = new WeakMap();          // text node -> its English text
  const ATTRS = ["alt", "aria-label", "placeholder", "title", "data-alt"];
  const SKIP = "script, style, .leaflet-control-attribution, .lang-switch";

  function doText(node) {
    const p = node.parentElement;
    if (!p || p.closest(SKIP)) return;
    let en = original.get(node);
    const now = node.nodeValue;
    // the page changed this text itself: the new text is the English one
    if (en === undefined || (now !== en && now !== swap(en))) { en = now; original.set(node, en); }
    const want = lang === "sk" ? swap(en) : en;
    if (now !== want) node.nodeValue = want;
  }
  function swap(en) {
    const core = en.replace(/\s+/g, " ").trim();
    if (!core || !/[A-Za-z]/.test(core)) return en;
    const sk = tr(core);
    if (sk === core) return en;
    const lead = en.match(/^\s*/)[0], tail = en.match(/\s*$/)[0];
    return lead + sk + tail;
  }
  function doAttrs(el) {
    if (el.closest && el.closest(SKIP)) return;
    ATTRS.forEach(a => {
      if (!el.hasAttribute(a)) return;
      const key = "i18n" + a.replace(/-./g, s => s[1].toUpperCase());
      const now = el.getAttribute(a);
      let en = el.dataset[key];
      if (en === undefined || (now !== en && now !== swap(en))) { en = now; el.dataset[key] = en; }
      const want = lang === "sk" ? swap(en) : en;
      if (now !== want) el.setAttribute(a, want);
    });
  }
  function walk(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1) return;
    doAttrs(root);
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = tw.nextNode())) n.nodeType === 3 ? doText(n) : doAttrs(n);
  }
  let titleEn = document.title;
  function apply() {
    busy = true;
    document.documentElement.lang = lang;
    walk(document.body);
    if (document.title !== titleEn && document.title !== swap(titleEn)) titleEn = document.title;
    document.title = lang === "sk" ? swap(titleEn) : titleEn;
    document.querySelectorAll(".lang-switch button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
    busy = false;
  }

  // texts made later by the other scripts (popups, archive rows, the walk...)
  let busy = false;
  new MutationObserver(list => {
    if (busy) return;
    busy = true;
    list.forEach(m => {
      if (m.type === "childList") m.addedNodes.forEach(walk);
      else if (m.type === "characterData") doText(m.target);
      else if (m.type === "attributes") doAttrs(m.target);
    });
    busy = false;
  }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });

  /* ---- switches in the header: EN / SK and light / dark ---- */
  const top = document.querySelector(".top");
  const box = document.createElement("div");
  box.className = "site-switches";
  box.innerHTML = `
    <div class="lang-switch" role="group" aria-label="Language / Jazyk">
      <button type="button" data-lang="en" lang="en">EN</button><button type="button" data-lang="sk" lang="sk">SK</button>
    </div>
    <button type="button" class="theme-switch" aria-label="Dark mode" aria-pressed="false"><span class="ts-dot" aria-hidden="true"></span></button>`;
  if (top) {
    const logo = top.querySelector(".logo");
    top.insertBefore(box, logo ? logo.nextSibling : top.firstChild);
    // sound button and "hidden place 0x / 03" join the same group (place pages)
    const sound = top.querySelector(".sound-btn"), count = top.querySelector(".count");
    if (sound) box.insertBefore(sound, box.firstChild);
    if (count) box.appendChild(count);
  }
  box.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => {
    lang = b.dataset.lang;
    try { localStorage.setItem(KEY_LANG, lang); } catch (e) {}
    apply();
  }));

  const themeBtn = box.querySelector(".theme-switch");
  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    themeBtn.setAttribute("aria-pressed", t === "dark");
    themeBtn.title = t === "dark" ? (lang === "sk" ? "Svetlý režim" : "Light mode") : (lang === "sk" ? "Tmavý režim" : "Dark mode");
  }
  let theme = "light";
  try { theme = localStorage.getItem(KEY_THEME) || "light"; } catch (e) {}
  setTheme(theme);
  themeBtn.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    try { localStorage.setItem(KEY_THEME, theme); } catch (e) {}
    setTheme(theme);
  });

  apply();
})();

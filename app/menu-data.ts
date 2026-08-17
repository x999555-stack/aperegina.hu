export type Dish = {
  name: string;
  en: string;
  price: number;
  descHu: string;
  descEn: string;
  facts: string[];
  note?: string;
  noteEn?: string;
};

export type MenuSection = {
  id: string;
  hu: string;
  en: string;
  icon: string;
  items: Dish[];
};

const d = (
  name: string,
  en: string,
  price: number,
  descHu: string,
  descEn: string,
  facts: string[],
  note?: string,
  noteEn?: string,
): Dish => ({ name, en, price, descHu, descEn, facts, note, noteEn });

export const menu: MenuSection[] = [
  {
    id: "starter", hu: "Előételek", en: "Starters", icon: "◇", items: [
      d("Focaccia", "Focaccia", 2790,
        "Frissen sült, ropogós olasz lepénykenyér három mártogatóssal: fokhagymás olívaolajjal, bazsalikomos paradicsomszósszal és oregánós krémsajttal. Választható változatok: fokhagymás-oregánós, fokhagymás-parmezános, tengeri sós-szezámos.",
        "Freshly baked, crispy Italian flatbread with three dips: garlic olive oil, basil tomato sauce and oregano cream cheese. Optional versions: garlic-oregano, garlic-parmesan, or sea salt and sesame.",
        ["freshly baked", "Italian flatbread", "garlic olive oil", "basil tomato sauce", "oregano cream cheese"]),
      d("Olívabogyó válogatás", "Selection of Olives", 2490,
        "Különböző töltött óriás zöld olívabogyók.", "A selection of stuffed giant green olives.",
        ["stuffed green olives"]),
      d("Caprese di mozzarella", "Mozzarella Caprese", 3490,
        "Friss bivalymozzarella érett paradicsommal, színes koktélparadicsommal, salátával és házi pestóval.",
        "Fresh buffalo mozzarella and ripe tomatoes with colourful cherry tomatoes, salad and homemade pesto.",
        ["buffalo mozzarella", "ripe tomatoes", "cherry tomatoes", "fresh salad", "homemade pesto"]),
      d("Burrata saláta", "Burrata Salad", 3690,
        "Krémes olasz burrata koktélparadicsom-raguval, érlelt crudo sonkával, ropogós zöldekkel és pirított fenyőmaggal.",
        "Creamy Italian burrata with cherry tomato ragout, dry-cured crudo ham, crunchy greens and roasted pine nuts.",
        ["burrata", "cherry tomato ragout", "crudo ham", "fresh salad", "pine nuts"]),
      d("Avokádós bruschetta", "Avocado Bruschetta", 2990,
        "Három frissen pirított kenyérszelet selymes, aszalt paradicsommal gazdagított avokádókrémmel és friss paradicsommal.",
        "Three freshly toasted slices with silky avocado cream enriched with sun-dried tomatoes and topped with fresh tomato.",
        ["toasted bread", "avocado cream", "sun-dried tomatoes", "fresh tomato"]),
      d("Bruschetta ízelítő", "Bruschetta Selection", 2990,
        "Három frissen pirított kenyérszelet pestóval, parmezánforgáccsal, érlelt füstölt olasz sonkával és friss mozzarellával.",
        "Three freshly toasted slices with pesto, parmesan shavings, aged smoked Italian ham and fresh mozzarella.",
        ["toasted bread", "homemade pesto", "parmesan", "smoked ham", "fresh mozzarella"]),
      d("Vörös tonhal tatár bruschetta", "Bluefin Tuna Tartare Bruschetta", 3990,
        "Három frissen pirított kenyérszelet pikáns vöröstonhal-tatárral.",
        "Three freshly toasted slices topped with spicy bluefin tuna tartare.",
        ["toasted bread", "bluefin tuna tartare", "spicy"]),
      d("Mini kenyér válogatás", "Mini Bread Selection", 1490,
        "Háromféle frissen sült kenyér habosított vajjal.",
        "Three kinds of freshly baked bread served with whipped butter.",
        ["freshly baked", "bread selection", "whipped butter"]),
      d("Marha hátszín carpaccio", "Beef Sirloin Carpaccio", 4990,
        "Papírvékony nyers marhahátszín parmezánnal, koktélparadicsommal, rukkolával, fügés balzsamecettel, szarvasgombás majonézzel és ropogós pirítóssal.",
        "Paper-thin raw beef sirloin with parmesan, cherry tomatoes, rocket, fig balsamic glaze, truffle mayonnaise and crispy toast.",
        ["beef sirloin", "parmesan", "cherry tomatoes", "rocket", "truffle mayonnaise", "crispy toast"]),
      d("Tatár beefsteak", "Beefsteak Tartare", 4990,
        "Érlelt marhahátszín az Ape Regina fűszerezésével, friss zöldségekkel, krémes vajjal és ropogós pirítóssal.",
        "Aged beef sirloin seasoned in Ape Regina style, with fresh vegetables, creamy butter and crispy toast.",
        ["aged beef", "fresh vegetables", "butter", "crispy toast"]),
      d("Vegyes olasz ízelítő", "Italian Tasting Platter for Two", 9990,
        "Négyféle olasz érlelt hús, négyféle sajt, olívabogyó, háromféle krém és frissen sült mini kenyér.",
        "Four Italian cured meats, four cheeses, olives, three spreads and freshly baked mini breads.",
        ["Italian cured meats", "cheese selection", "olives", "three spreads", "freshly baked bread"], "2 személyre", "for two"),
      d("Feketekagyló friss kenyérrel", "Mussels with Your Choice of Sauce", 4990,
        "Friss feketekagyló ropogós kenyérrel és választható paradicsomos-boros, fokhagymás-vajas fehérboros, tejszínes vagy sültpaprikás-pisztáciás szósszal.",
        "Fresh mussels with crispy bread and your choice of tomato-wine, garlic butter and white wine, cream, or roasted pepper and pistachio sauce.",
        ["mussels", "crispy bread", "choice of sauce"]),
      d("Garnélarák friss kenyérrel", "Shrimp in Garlic White Wine Butter Sauce", 4990,
        "Garnélarák fokhagymás-fehérboros chilis vajmártásban, koktélparadicsommal, parmezánnal és ropogós kenyérrel.",
        "Shrimp in garlic white wine chilli butter sauce with cherry tomatoes, parmesan and crispy bread.",
        ["shrimp", "garlic white wine sauce", "chilli butter", "cherry tomatoes", "parmesan", "crispy bread"]),
      d("Tengeri antipasti válogatás", "Seafood Antipasti Platter for Two", 10990,
        "Füstölt makréla, lazac, tonhaltatár, fokhagymás garnéla, vajas zöldkagyló, tonhalkrém, szardella, Caesar saláta, kapribogyó és friss kenyér.",
        "Smoked mackerel, salmon, tuna tartare, garlic shrimp, buttered green mussels, tuna mousse, anchovies, Caesar salad, caper berries and fresh bread.",
        ["smoked fish", "tuna tartare", "garlic shrimp", "mussels", "Caesar salad", "fresh bread"], "2 főre", "for two"),
    ],
  },
  {
    id: "soup", hu: "Levesek", en: "Soups", icon: "◡", items: [
      d("Olasz paradicsomleves", "Italian Tomato Soup", 2890, "Krémes bazsalikomos paradicsomleves bivalymozzarellával, pestóval és ropogós kenyérrel.", "Creamy basil tomato soup with buffalo mozzarella, pesto and crispy bread.", ["creamy tomato soup", "basil", "buffalo mozzarella", "homemade pesto", "crispy bread"]),
      d("Minestrone leves", "Minestrone Soup", 2890, "Friss zöldségekkel és parmezánforgáccsal készült olasz leves.", "Italian soup with fresh vegetables and parmesan shavings.", ["fresh vegetables", "parmesan"]),
      d("A séf napi krémlevese", "Chef’s Daily Cream Soup", 2890, "Naponta változó krémleves; az aktuális ajánlatról kérdezze kollégáinkat.", "Our cream soup changes daily; please ask our team for today’s selection.", ["daily selection", "ask our team"]),
      d("Marha gulyásleves", "Beef Goulash Soup", 3990, "Tartalmas magyar gulyásleves omlós marhahússal, burgonyával és zöldségekkel.", "Hearty Hungarian goulash soup with tender beef, potatoes and vegetables.", ["Hungarian goulash", "tender beef", "potatoes", "fresh vegetables"]),
    ],
  },
  {
    id: "salad", hu: "Saláták", en: "Salads", icon: "✣", items: [
      d("Friss kevert saláta", "Fresh Mixed Salad", 2290, "Friss salátakeverék koktélparadicsommal, választható olívaolajos, citrusos vagy balzsamecetes öntettel.", "Fresh mixed leaves with cherry tomatoes and your choice of olive oil, citrus or balsamic dressing.", ["fresh salad", "cherry tomatoes", "choice of dressing"]),
      d("Rukkola saláta", "Rocket Salad", 3290, "Rukkola aszalt és koktélparadicsommal, parmezánforgáccsal és olívaolajos-balzsamecetes öntettel.", "Rocket with sun-dried and cherry tomatoes, parmesan shavings and olive oil-balsamic dressing.", ["rocket", "sun-dried tomatoes", "cherry tomatoes", "parmesan", "balsamic dressing"]),
      d("Caesar saláta", "Caesar Salad", 2690, "Római és vegyes saláta Caesar-öntettel, parmezánnal és ropogós krutonnal. Kérhető grillezett csirkével, garnélával, tonhallal, füstölt makrélával vagy grillsajttal.", "Romaine and mixed leaves with Caesar dressing, parmesan and crisp croutons. Optional toppings: grilled chicken, shrimp, tuna, smoked mackerel or grilled cheese.", ["romaine lettuce", "Caesar dressing", "parmesan", "croutons", "optional toppings"]),
      d("Grillezett marha bélszín saláta", "Grilled Beef Tenderloin Salad", 5890, "Grillezett bélszíncsíkok salátával, koktélparadicsommal, avokádókrémmel, paprikával és gorgonzolaöntettel.", "Grilled beef tenderloin strips with salad, cherry tomatoes, avocado cream, bell pepper and gorgonzola dressing.", ["grilled beef", "fresh salad", "cherry tomatoes", "avocado cream", "gorgonzola dressing"]),
      d("Grillezett kecskesajt saláta", "Grilled Goat Cheese Salad", 4990, "Grillezett kecskesajt friss salátával, mangóval, áfonyával, koktélparadicsommal, pisztáciával és citrusos-mézes öntettel.", "Grilled goat cheese with fresh salad, mango, blueberries, cherry tomatoes, pistachios and citrus-honey dressing.", ["grilled goat cheese", "fresh salad", "mango", "blueberries", "pistachio", "citrus honey dressing"]),
    ],
  },
  {
    id: "main", hu: "Főételek", en: "Main courses", icon: "◉", items: [
      d("Csirkemell steak", "Chicken Breast Steak", 4990, "Sous vide csirkemellsteak kakukkfüves, mézes-karamellizált paradicsomszósszal.", "Sous vide grilled chicken breast steak with thyme, honey and caramelised tomato sauce.", ["sous vide chicken", "grilled", "thyme", "honey", "tomato sauce"]),
      d("Parmigiana csirkemell", "Chicken Parmigiana", 5690, "Sous vide csirkemell ropogós bundában, bazsalikomos paradicsomszósszal, parmezánnal és mozzarellával kemencében sütve.", "Crispy breaded sous vide chicken breast with basil tomato sauce, parmesan and mozzarella, finished in the oven.", ["breaded chicken", "basil tomato sauce", "parmesan", "mozzarella", "oven-baked"]),
      d("Rozé kacsamell steak", "Pink Duck Breast Steak", 6290, "Rozéra sült sous vide kacsamell vörösboros, tonkababos meggyraguval.", "Sous vide duck breast served pink with red wine, tonka bean and sour cherry ragout.", ["duck breast", "red wine", "sour cherry ragout"]),
      d("Bárány szűzpecsenye", "Lamb Tenderloin", 7990, "Grillezett bárány szűzpecsenye olasz füstölt szalonnás-paradicsomos babraguval és fűszeres joghurttal.", "Grilled lamb tenderloin with Italian smoked bacon and tomato bean ragout, served with herb yoghurt.", ["grilled lamb", "smoked bacon", "tomato bean ragout", "herb yoghurt"]),
      d("Rántott sertés szűzpecsenye", "Breaded Pork Tenderloin", 5690, "Sertésszűz fenyőmagos-parmezános ropogós bundában, szarvasgombás majonézzel.", "Pork tenderloin in a crisp pine nut and parmesan crust with truffle mayonnaise.", ["pork tenderloin", "pine nuts", "parmesan", "crispy", "truffle mayonnaise"]),
      d("Borjú saltimbocca", "Veal Saltimbocca", 8990, "Serpenyőben sült borjúkaraj zsályával és olasz crudo sonkával, paradicsomraguval.", "Pan-seared veal chop with sage and Italian crudo ham, served with tomato ragout.", ["veal", "sage", "crudo ham", "tomato ragout"]),
      d("Omlós marha hátszín", "Tender Beef Sirloin", 6490, "Sous vide marhahátszín zöldséges borsmártással és friss póréhagymával.", "Sous vide beef sirloin with vegetable pepper sauce and fresh leeks.", ["beef sirloin", "pepper sauce", "fresh leeks"]),
      d("Kemencében sült marha bélszín nyárs", "Beef Tenderloin Skewer", 10490, "Marhabélszín-nyárs paradicsomos babraguval, friss salátával és gorgonzolaöntettel.", "Beef tenderloin skewer with tomato bean ragout, fresh salad and gorgonzola dressing.", ["beef tenderloin", "tomato bean ragout", "fresh salad", "gorgonzola dressing"]),
      d("Érlelt marha bélszín steak", "Aged Beef Tenderloin Steak", 15490, "200 g érlelt marhabélszín kívánt sütési fokon, tejszínes szarvasgombás borsmártással.", "200 g aged beef tenderloin cooked to order, served with creamy truffle and pepper sauce.", ["aged beef", "cooked to order", "truffle pepper sauce"]),
      d("Surf and Turf", "Surf and Turf", 17990, "200 g érlelt marhabélszín kívánt sütési fokon, fűszeres vajmártásban készült óriás királyrákkal.", "200 g aged beef tenderloin cooked to order with giant king prawns in spicy butter sauce.", ["aged beef", "king prawns", "spicy butter sauce"]),
      d("Roston lazac steak", "Grilled Salmon Steak", 8390, "Grillezett lazacsteak parmezános hollandi mártással.", "Grilled salmon steak with parmesan hollandaise sauce.", ["grilled salmon", "parmesan hollandaise"]),
      d("Roston branzino", "Grilled Branzino", 7990, "Grillezett tengeri sügérfilé vajas fésűkagylóraguval.", "Grilled sea bass fillet with buttered scallop ragout.", ["grilled sea bass", "scallop ragout", "butter"]),
      d("Rántott branzino", "Breaded Branzino", 7990, "Pesto rossóval ízesített tengeri sügér ropogós morzsában, Caesar-mártással.", "Sea bass with pesto rosso in a crispy crumb, served with Caesar dip.", ["sea bass", "pesto rosso", "crispy", "Caesar dressing"]),
      d("Óriás királyrák arrabbiatta mártással", "Giant King Prawns with Arrabbiata Sauce", 7990, "Óriás királyrák pikáns chilis paradicsommártással, fokhagymás focacciával, friss salátával és lime-mal.", "Giant king prawns with spicy chilli tomato sauce, garlic focaccia, fresh salad and lime.", ["king prawns", "spicy tomato sauce", "garlic focaccia", "fresh salad", "lime"]),
    ],
  },
  {
    id: "side", hu: "Köretek", en: "Side dishes", icon: "＋", items: [
      d("Friss saláta", "Fresh Salad", 1990, "Friss salátakeverék érett paradicsommal, pestós olívaolajjal és parmezánforgáccsal.", "Fresh mixed leaves with ripe tomatoes, pesto olive oil and parmesan shavings.", ["fresh salad", "ripe tomatoes", "pesto olive oil", "parmesan"]),
      d("Grill zöldség", "Grilled Vegetables", 1990, "Grillezett zöldbab, cukkini, padlizsán, kaliforniai paprika, koktélparadicsom, sárgarépa és bébispenót pestóval.", "Grilled green beans, zucchini, aubergine, bell pepper, cherry tomatoes, carrots and baby spinach with pesto.", ["grilled vegetables", "green beans", "zucchini", "aubergine", "bell pepper", "baby spinach", "homemade pesto"]),
      d("Párolt jázmin rizs", "Steamed Jasmine Rice", 1490, "Illatos párolt jázminrizs.", "Fragrant steamed jasmine rice.", ["steamed jasmine rice"]),
      d("Spaghetti aglio e olio peperoncino", "Spaghetti Aglio e Olio Peperoncino", 1990, "Spagetti pikáns fokhagymás-petrezselymes, chilis olívaolajszószban.", "Spaghetti in spicy garlic, parsley and chilli olive oil sauce.", ["spaghetti", "garlic", "parsley", "chilli", "olive oil"]),
      d("Gluténmentes tészta", "Gluten-free Pasta", 890, "Gluténmentes tészta felár ellenében; az elérhető fajtákról kérdezze kollégáinkat.", "Gluten-free pasta is available for a supplement; please ask our team about the current selection.", ["gluten-free pasta", "ask our team"]),
      d("Sült gnocchi", "Crispy Gnocchi", 1790, "Kívül aranybarna és ropogós, belül puha gnocchi.", "Gnocchi that is golden and crisp outside, soft inside.", ["gnocchi", "crispy", "soft inside"]),
      d("Burgonyapüré", "Mashed Potatoes", 1790, "Könnyű, vajas burgonyapüré.", "Light mashed potatoes with butter.", ["mashed potatoes", "butter"]),
      d("Szarvasgombás burgonyapüré", "Truffle Mashed Potatoes", 2190, "Könnyű, vajas burgonyapüré szarvasgombával.", "Light buttery mashed potatoes with truffle.", ["mashed potatoes", "butter", "truffle"]),
      d("Hasábburgonya házi fűszerrel", "French Fries", 1790, "Extra ropogós hasábburgonya házi fűszerezéssel.", "Extra-crispy French fries with house seasoning.", ["French fries", "crispy", "house seasoning"]),
      d("Hasábburgonya reszelt parmezánnal", "French Fries with Parmesan", 1990, "Ropogós hasábburgonya házi fűszerezéssel, reszelt parmezánnal és szarvasgombás majonézzel.", "Crispy fries with house seasoning, grated parmesan and truffle mayonnaise.", ["French fries", "parmesan", "truffle mayonnaise"]),
      d("Kemencében sült burgonya", "Oven-roasted Potatoes", 1990, "Kemencében sült burgonya kecskesajttal, zöldborsóval és rozmaringgal.", "Oven-roasted potatoes with goat cheese, green peas and rosemary.", ["oven-roasted potatoes", "goat cheese", "green peas", "rosemary"]),
      d("Sáfrányos gombás rizottó", "Saffron Mushroom Risotto", 2290, "Krémes sáfrányos rizottó pirított erdei gombákkal.", "Creamy saffron risotto with sautéed wild mushrooms.", ["creamy risotto", "saffron", "wild mushrooms"]),
    ],
  },
  {
    id: "risotto", hu: "Rizottó", en: "Risotto", icon: "◌", items: [
      d("Risotto al tartufo", "Risotto al Tartufo", 5190, "Krémes fehérboros rizottó szarvasgombával, pirított erdei gombával, spenóttal és parmezánnal.", "Creamy white-wine risotto with truffle, sautéed wild mushrooms, spinach and parmesan.", ["creamy risotto", "white wine", "truffle", "wild mushrooms", "spinach", "parmesan"]),
      d("Risotto al pollo", "Risotto al Pollo", 6690, "Grillezett sous vide csirkemell mézes-pisztáciás mázzal és kecskesajtos rizottóval.", "Grilled sous vide chicken breast with honey-pistachio glaze and goat cheese risotto.", ["sous vide chicken", "honey pistachio glaze", "goat cheese", "creamy risotto"]),
      d("Risotto alla pescatora", "Risotto alla Pescatora", 5990, "Krémes rizottó óriás királyrákkal, zöldkagylóval, fésűkagylóval, tintahallal és parmezánnal.", "Creamy risotto with king prawns, green mussels, scallops, squid and parmesan.", ["creamy risotto", "king prawns", "mussels", "scallops", "squid", "parmesan"]),
      d("Risotto al salmone", "Risotto al Salmone", 6590, "Füstölt lazacszeletek krémes pestós rizottóval és parmezánnal.", "Smoked salmon with creamy pesto risotto and parmesan.", ["smoked salmon", "creamy risotto", "homemade pesto", "parmesan"]),
    ],
  },
  {
    id: "pasta", hu: "Tészták", en: "Pasta", icon: "≈", items: [
      d("Ape Regina", "Ape Regina", 5390, "Pisztáciás, füstölt paprikás, tejszínes-paradicsomos mártás Pecorino Romanóval.", "Pistachio, smoked paprika and creamy tomato sauce with Pecorino Romano.", ["pasta", "pistachio", "smoked paprika", "creamy tomato sauce", "Pecorino Romano"]),
      d("Pomodorini", "Pomodorini", 3990, "Házi bazsalikomos paradicsomszósz koktélparadicsommal és parmezánnal.", "Homemade basil tomato sauce with cherry tomatoes and parmesan.", ["pasta", "basil tomato sauce", "cherry tomatoes", "parmesan"]),
      d("Arrabbiata", "Arrabbiata", 4090, "Házi bazsalikomos paradicsomszósz chilivel, fokhagymával, petrezselyemmel és parmezánnal.", "Homemade basil tomato sauce with chilli, garlic, parsley and parmesan.", ["pasta", "basil tomato sauce", "chilli", "garlic", "parsley", "parmesan"]),
      d("Pesto", "Pesto", 4990, "Házi bazsalikompesto fenyőmaggal és parmezánnal.", "Homemade basil pesto with pine nuts and parmesan.", ["pasta", "homemade pesto", "pine nuts", "parmesan"]),
      d("Aglio e olio peperoncino", "Aglio e Olio Peperoncino", 3290, "Pikáns fokhagymás-chilis olívaolajszósz petrezselyemmel és parmezánnal.", "Spicy garlic and chilli olive oil sauce with parsley and parmesan.", ["pasta", "garlic", "chilli", "olive oil", "parsley", "parmesan"]),
      d("Alfredo", "Alfredo", 3990, "Fokhagymás-petrezselymes tejszínes mártás parmezánnal.", "Garlic and parsley cream sauce with parmesan.", ["pasta", "cream sauce", "garlic", "parsley", "parmesan"]),
      d("Ai funghi di bosco", "Ai Funghi di Bosco", 4890, "Tejszínes mártás pirított erdei gombákkal, petrezselyemmel és parmezánnal.", "Cream sauce with sautéed wild mushrooms, parsley and parmesan.", ["pasta", "cream sauce", "wild mushrooms", "parsley", "parmesan"]),
      d("Al tartufo e basilico", "Al Tartufo e Basilico", 5490, "Tejszínes házi bazsalikomszósz fenyőmaggal, szarvasgombával és parmezánnal.", "Creamy homemade basil sauce with pine nuts, truffle and parmesan.", ["pasta", "cream sauce", "basil", "pine nuts", "truffle", "parmesan"]),
      d("Frutti di mare", "Frutti di Mare", 6290, "Házi fokhagymás paradicsomszósz királyrákkal, zöldkagylóval, fésűkagylóval és tintahallal.", "Homemade garlic tomato sauce with king prawns, green mussels, scallops and squid.", ["pasta", "garlic tomato sauce", "king prawns", "mussels", "scallops", "squid"]),
      d("Bolognese", "Bolognese", 4990, "Klasszikus bolognai ragu sertés- és marhahússal, paradicsomszósszal és parmezánnal.", "Classic Bolognese ragù with pork and beef, tomato sauce and parmesan.", ["pasta", "Bolognese ragout", "pork", "beef", "tomato sauce", "parmesan"]),
      d("Carbonara spaghetti", "Spaghetti Carbonara", 4990, "Pirított érlelt toszkán tokaszalonna, tojás, fekete bors, parmezán és Pecorino Romano.", "Crisp aged Tuscan pork jowl, egg, black pepper, parmesan and Pecorino Romano.", ["spaghetti", "Tuscan pork jowl", "egg", "black pepper", "parmesan", "Pecorino Romano"]),
    ],
  },
  {
    id: "filled-pasta", hu: "Töltött tészták", en: "Filled pasta", icon: "▱", items: [
      d("Tortelloni con ricotta e spinaci", "Tortelloni con Ricotta e Spinaci", 4890, "Spenóttal és ricottával töltött tortelloni selymes tejszínes-parmezános mártásban, rukkolával és aszalt paradicsommal.", "Spinach and ricotta tortelloni in silky cream and parmesan sauce with rocket and sun-dried tomatoes.", ["tortelloni", "ricotta", "spinach", "cream sauce", "parmesan", "rocket", "sun-dried tomatoes"]),
      d("Conchiglioni ripieni al forno", "Conchiglioni Ripieni al Forno", 5190, "Csirkével, spenóttal és ricottával töltött óriás kagylótészta krémes rosé mártásban, parmezánnal kemencében sütve.", "Giant pasta shells filled with chicken, spinach and ricotta, baked in creamy rosé sauce with parmesan.", ["stuffed pasta", "chicken", "spinach", "ricotta", "cream sauce", "parmesan", "oven-baked"]),
      d("Tortelloni con formaggio di capra e prosciutto", "Tortelloni con Formaggio di Capra e Prosciutto", 5490, "Érlelt olasz sonkával töltött tortelloni kakukkfüves paradicsommártásban, krémes kecskesajttal.", "Tortelloni filled with aged Italian ham in thyme tomato sauce, finished with creamy goat cheese.", ["tortelloni", "Italian ham", "thyme tomato sauce", "goat cheese"]),
      d("Tortelloni al manzo", "Tortelloni al Manzo", 5490, "Vörösboros marhahússal töltött tortelloni paprikás-paradicsomos, pisztáciás mártásban, Pecorino Romanóval.", "Tortelloni filled with red-wine braised beef in paprika-tomato and pistachio sauce with Pecorino Romano.", ["tortelloni", "braised beef", "red wine", "paprika tomato sauce", "pistachio", "Pecorino Romano"]),
      d("Szezonális töltött tészta", "Seasonal Stuffed Pasta", 5490, "Szezonálisan változó töltött tészta; az aktuális ajánlatról kérdezze kollégáinkat.", "Seasonal stuffed pasta; please ask our team about today’s selection.", ["stuffed pasta", "daily selection", "ask our team"]),
      d("Lasagna bolognese", "Lasagna Bolognese", 5390, "Marha- és sertéshúsos bolognai raguval és krémes besamellel rétegzett lasagne, kemencében sütve, bazsalikomos paradicsomszósszal.", "Oven-baked lasagna layered with beef and pork Bolognese ragù and creamy béchamel, served with basil tomato sauce.", ["lasagna", "Bolognese ragout", "beef", "pork", "béchamel", "basil tomato sauce", "oven-baked"]),
    ],
  },
  {
    id: "burger", hu: "Burgerek", en: "Burgers", icon: "≋", items: [
      d("Ape Regina cheeseburger", "Ape Regina Cheeseburger", 6690, "120 g szaftos marhahúspogácsa négyféle sajttal, baconnel, friss zöldségekkel, ropogós sajtkarikával, hasábburgonyával és Ape Regina majonézzel.", "120 g juicy beef patty with four cheeses, bacon, fresh vegetables, crisp cheese rings, French fries and Ape Regina mayonnaise.", ["beef burger", "four cheeses", "bacon", "fresh vegetables", "French fries", "mayonnaise"]),
      d("Burger di pollo", "Burger di Pollo", 6690, "150 g grillezett sous vide csirkemell négyféle sajttal, baconnel, friss zöldségekkel, ropogós sajtkarikával, hasábburgonyával és Ape Regina majonézzel.", "150 g grilled sous vide chicken breast with four cheeses, bacon, fresh vegetables, crisp cheese rings, French fries and Ape Regina mayonnaise.", ["chicken burger", "four cheeses", "bacon", "fresh vegetables", "French fries", "mayonnaise"]),
      d("Vegan burger", "Vegan Burger", 6690, "120 g növényi pogácsa vegán cheddarral, pirított cukkinivel, friss zöldségekkel, ropogós hasábburgonyával és aszalt paradicsomos ketchuppal.", "120 g plant-based patty with vegan cheddar, roasted zucchini, fresh vegetables, crisp fries and sun-dried tomato ketchup.", ["plant-based burger", "vegan cheddar", "zucchini", "fresh vegetables", "French fries", "sun-dried tomato ketchup"]),
    ],
  },
  {
    id: "pizza", hu: "Pizzák", en: "Pizza", icon: "△", items: [
      d("Margherita", "Margherita", 3890, "Paradicsomszósz, mozzarella és friss bazsalikom.", "Tomato sauce, mozzarella and fresh basil.", ["tomato sauce", "mozzarella", "basil"]),
      d("Quattro formaggi", "Quattro Formaggi", 4790, "Paradicsomszósz, gorgonzola, scamorza, parmezán és mozzarella.", "Tomato sauce, gorgonzola, scamorza, parmesan and mozzarella.", ["tomato sauce", "gorgonzola", "scamorza", "parmesan", "mozzarella"]),
      d("Caprese", "Caprese", 4990, "Paradicsomszósz, mozzarella, koktélparadicsom, bazsalikom és friss mozzarella.", "Tomato sauce, mozzarella, cherry tomatoes, basil and fresh mozzarella.", ["tomato sauce", "mozzarella", "cherry tomatoes", "basil"]),
      d("Vegetariana", "Vegetariana", 4490, "Paradicsomszósz, mozzarella, grillezett zöldségek, bébispenót és pesto.", "Tomato sauce, mozzarella, grilled vegetables, baby spinach and pesto.", ["tomato sauce", "mozzarella", "grilled vegetables", "baby spinach", "homemade pesto"]),
      d("Prosciutto", "Prosciutto", 4490, "Paradicsomszósz, mozzarella és olasz cotto sonka.", "Tomato sauce, mozzarella and Italian prosciutto cotto.", ["tomato sauce", "mozzarella", "Italian ham"]),
      d("Prosciutto, mais e funghi", "Prosciutto, Mais e Funghi", 4890, "Paradicsomszósz, mozzarella, olasz cotto sonka, gomba és kukorica.", "Tomato sauce, mozzarella, Italian prosciutto cotto, mushrooms and sweetcorn.", ["tomato sauce", "mozzarella", "Italian ham", "mushrooms", "sweetcorn"]),
      d("Quattro stagioni", "Quattro Stagioni", 4890, "Paradicsomszósz, mozzarella, olasz cotto sonka, olívabogyó, gomba és articsóka.", "Tomato sauce, mozzarella, Italian prosciutto cotto, olives, mushrooms and artichokes.", ["tomato sauce", "mozzarella", "Italian ham", "olives", "mushrooms", "artichokes"]),
      d("Crema di spinaci", "Crema di Spinaci", 4890, "Tejszínes spenótszósz, mozzarella, füstölt sajt és bacon.", "Creamy spinach sauce, mozzarella, smoked cheese and bacon.", ["cream sauce", "spinach", "mozzarella", "smoked cheese", "bacon"]),
      d("Al pesto e pollo", "Al Pesto e Pollo", 5290, "Tejszínes pestoszósz, mozzarella, feta, csirkemell, rukkola és koktélparadicsom.", "Creamy pesto sauce, mozzarella, feta, chicken breast, rocket and cherry tomatoes.", ["cream sauce", "homemade pesto", "mozzarella", "feta", "chicken", "rocket", "cherry tomatoes"]),
      d("Prosciutto crudo e rucola", "Prosciutto Crudo e Rucola", 5290, "Paradicsomszósz, mozzarella, érlelt olasz crudo sonka, rukkola és parmezánforgács.", "Tomato sauce, mozzarella, aged Italian crudo ham, rocket and parmesan shavings.", ["tomato sauce", "mozzarella", "crudo ham", "rocket", "parmesan"]),
      d("Salame toscano al tartufo", "Salame Toscano al Tartufo", 5290, "Paradicsomszósz, mozzarella, szarvasgombapép, bébispenót, borsos toszkán szalámi és parmezán.", "Tomato sauce, mozzarella, truffle paste, baby spinach, peppery Tuscan salami and parmesan.", ["tomato sauce", "mozzarella", "truffle", "baby spinach", "Tuscan salami", "parmesan"]),
      d("Dello chef", "Dello Chef", 5590, "Tejszínes szósz, mozzarella, gorgonzola, spenót, aszalt paradicsom, lilahagyma és érlelt bresaola.", "Cream sauce, mozzarella, gorgonzola, spinach, sun-dried tomatoes, red onion and aged beef bresaola.", ["cream sauce", "mozzarella", "gorgonzola", "spinach", "sun-dried tomatoes", "red onion", "bresaola"]),
      d("Cervo", "Cervo", 5590, "Rozmaringos tejszínes szósz, mozzarella, szarvaskolbász, pirított erdei gomba és füstölt sajt.", "Rosemary cream sauce, mozzarella, venison sausage, sautéed wild mushrooms and smoked cheese.", ["cream sauce", "rosemary", "mozzarella", "venison sausage", "wild mushrooms", "smoked cheese"]),
      d("Pastrami", "Pastrami", 4990, "Tejszínes szósz, mozzarella, érlelt marhaszegy, koktélparadicsom és cheddar.", "Cream sauce, mozzarella, aged beef brisket, cherry tomatoes and cheddar.", ["cream sauce", "mozzarella", "beef brisket", "cherry tomatoes", "cheddar"]),
      d("Diavola", "Diavola", 5490, "Paradicsomszósz, mozzarella, olasz csípős szalámi és jalapeño.", "Tomato sauce, mozzarella, spicy Italian salami and jalapeño.", ["tomato sauce", "mozzarella", "spicy salami", "jalapeño"]),
      d("Salame", "Salame", 4990, "Tejszínes paradicsomszósz, mozzarella és szalámi.", "Creamy tomato sauce, mozzarella and salami.", ["creamy tomato sauce", "mozzarella", "salami"]),
      d("Bolognese", "Bolognese", 4990, "Paradicsomszósz, mozzarella, bolognai ragu és parmezán.", "Tomato sauce, mozzarella, Bolognese ragù and parmesan.", ["tomato sauce", "mozzarella", "Bolognese ragout", "parmesan"]),
      d("Carne con carne", "Carne con Carne", 5990, "Paradicsomszósz, mozzarella, bolognai ragu, bacon, borsos toszkán szalámi és olasz cotto sonka.", "Tomato sauce, mozzarella, Bolognese ragù, bacon, peppery Tuscan salami and Italian prosciutto cotto.", ["tomato sauce", "mozzarella", "Bolognese ragout", "bacon", "Tuscan salami", "Italian ham"]),
      d("Tonno", "Tonno", 4890, "Paradicsomszósz, mozzarella, tonhal, kapribogyó, kukorica és lilahagyma.", "Tomato sauce, mozzarella, tuna, capers, sweetcorn and red onion.", ["tomato sauce", "mozzarella", "tuna", "capers", "sweetcorn", "red onion"]),
      d("Regina gamberetti", "Regina Gamberetti", 5990, "Fokhagymás-petrezselymes tejszínszósz, mozzarella, garnéla, koktélparadicsom és chili.", "Garlic and parsley cream sauce, mozzarella, shrimp, cherry tomatoes and chilli.", ["cream sauce", "garlic", "parsley", "mozzarella", "shrimp", "cherry tomatoes", "chilli"]),
      d("Pescatore", "Pescatore", 5990, "Paradicsomszósz, mozzarella és válogatott tenger gyümölcsei.", "Tomato sauce, mozzarella and a selection of seafood.", ["tomato sauce", "mozzarella", "seafood selection"]),
    ],
  },
  {
    id: "calzone", hu: "Töltött pizza", en: "Stuffed pizza", icon: "◒", items: [
      d("Calzone di prosciutto cotto", "Calzone di Prosciutto Cotto", 5590, "Tejszínes szósz, mozzarella, prosciutto, bébispenót, fokhagyma, kukorica és parmezán.", "Cream sauce, mozzarella, prosciutto, baby spinach, garlic, sweetcorn and parmesan.", ["cream sauce", "mozzarella", "Italian ham", "baby spinach", "garlic", "sweetcorn", "parmesan"]),
    ],
  },
  {
    id: "piadina", hu: "Piadina", en: "Piadina", icon: "◐", items: [
      d("Piadina al mortadella", "Piadina alla Mortadella", 4490, "Kemencében sült olasz lepénykenyér mortadellával, friss burratával, pisztáciával, paradicsommal és rukkolával.", "Oven-baked Italian flatbread with mortadella, fresh burrata, pistachios, tomatoes and rocket.", ["Italian flatbread", "mortadella", "burrata", "pistachio", "fresh tomato", "rocket"]),
      d("Piadina al crudo", "Piadina al Crudo", 4490, "Kemencében sült olasz lepénykenyér érlelt crudo sonkával, friss burratával, pisztáciával, paradicsommal és rukkolával.", "Oven-baked Italian flatbread with aged crudo ham, fresh burrata, pistachios, tomatoes and rocket.", ["Italian flatbread", "crudo ham", "burrata", "pistachio", "fresh tomato", "rocket"]),
    ],
  },
  {
    id: "dessert", hu: "Desszertek", en: "Desserts", icon: "✦", items: [
      d("Aperamisu", "Aperamisu", 3190, "Az Ape Regina saját tiramisuja.", "Ape Regina’s own tiramisu.", ["tiramisu", "house speciality"]),
      d("Hideg ricotta gombóc", "Cold Ricotta Dumpling", 3090, "Óriás hideg ricottagombóc mascarponehabbal, mézes málnaraguval és kekszmorzsával.", "Giant cold ricotta dumpling with mascarpone mousse, honey-raspberry ragout and biscuit crumbs.", ["ricotta", "mascarpone", "raspberry", "honey", "biscuit crumbs"]),
      d("Sóskaramellás panna cotta", "Salted Caramel Panna Cotta", 2990, "Gőzölt tejszínkrém sós karamellel, pirított mogyoróval, csokoládébrownie-val és friss gyümölccsel.", "Steamed cream with salted caramel, roasted hazelnuts, chocolate brownie and fresh fruit.", ["panna cotta", "salted caramel", "hazelnuts", "chocolate brownie", "fresh fruit"]),
      d("Étcsokoládé szuflé", "Dark Chocolate Soufflé", 3290, "Étcsokoládé-szuflé vaníliafagylalttal és mangóraguval.", "Dark chocolate soufflé with vanilla ice cream and mango ragout.", ["dark chocolate", "soufflé", "vanilla ice cream", "mango"]),
      d("Fehércsokoládés pisztácia szuflé", "White Chocolate and Pistachio Soufflé", 3290, "Pisztácia-szuflé málna-sorbet-val.", "Pistachio soufflé with raspberry sorbet.", ["pistachio", "soufflé", "raspberry sorbet"]),
      d("Aranygaluska", "Golden Walnut Dumplings", 3090, "Kemencében sült diós aranygaluska selymes vaníliasodóval és baracklekvárral.", "Golden-baked sweet walnut dumplings with silky vanilla custard and apricot jam.", ["sweet dumplings", "walnuts", "vanilla custard", "apricot jam"]),
      d("Gluténmentes palacsinta", "Gluten-free Pancakes", 3190, "Gluténmentes palacsinta fagylalttal és áfonyaraguval.", "Gluten-free pancakes with ice cream and blueberry ragout.", ["gluten-free pancakes", "ice cream", "blueberries"]),
      d("Változó vegán desszert", "Seasonal Vegan Dessert", 3190, "Szezonálisan változó vegán desszert; az aktuális ajánlatról kérdezze kollégáinkat.", "Seasonal vegan dessert; please ask our team about today’s selection.", ["vegan dessert", "daily selection", "ask our team"]),
    ],
  },
  {
    id: "extra", hu: "Extrák", en: "Extras", icon: "＋", items: [
      d("Kenyér", "Bread", 490, "Friss kenyér.", "Fresh bread.", ["fresh bread"]),
      d("Gluténmentes kenyér", "Gluten-free Bread", 890, "Gluténmentes kenyér.", "Gluten-free bread.", ["gluten-free bread"]),
      d("Extra parmezán", "Extra Parmesan", 490, "Egy adag extra parmezán.", "An extra portion of parmesan.", ["parmesan"]),
      d("Paradicsomszósz", "Tomato Sauce", 390, "Egy adag házi paradicsomszósz.", "A portion of house tomato sauce.", ["tomato sauce"]),
      d("Fokhagymás olívaolaj", "Garlic Olive Oil", 390, "Egy adag fokhagymás olívaolaj.", "A portion of garlic-infused olive oil.", ["garlic olive oil"]),
      d("Ketchup", "Ketchup", 390, "Egy adag ketchup.", "A portion of ketchup.", ["ketchup"]),
      d("Majonéz", "Mayonnaise", 390, "Egy adag majonéz.", "A portion of mayonnaise.", ["mayonnaise"]),
      d("Mustár", "Mustard", 390, "Egy adag mustár.", "A portion of mustard.", ["mustard"]),
      d("Tortaszervíz tortánként", "Cake Service per Cake", 5000, "Saját torta felszolgálási díja tortánként.", "Service charge for serving a guest’s own cake.", ["cake service"]),
      d("Csomagolási díj tételenként", "Packaging Fee per Item", 250, "Elviteles csomagolási díj tételenként.", "Takeaway packaging fee per item.", ["takeaway packaging"]),
    ],
  },
  {
    id: "snack", hu: "Rágcsálnivalók", en: "Snacks", icon: "·", items: [
      d("Sós pörkölt földimogyoró", "Salted Roasted Peanuts", 1490, "Sós pörkölt földimogyoró kis vagy nagy adagban.", "Salted roasted peanuts, available in a small or large portion.", ["salted roasted peanuts"], "kis adag · nagy adag 2990 Ft", "small portion · large portion 2990 Ft"),
      d("Sós pörkölt pisztácia", "Salted Roasted Pistachios", 1990, "Sós pörkölt pisztácia kis vagy nagy adagban.", "Salted roasted pistachios, available in a small or large portion.", ["salted roasted pistachios"], "kis adag · nagy adag 3990 Ft", "small portion · large portion 3990 Ft"),
      d("Sós pörkölt kesudió", "Salted Roasted Cashews", 1990, "Sós pörkölt kesudió kis vagy nagy adagban.", "Salted roasted cashews, available in a small or large portion.", ["salted roasted cashews"], "kis adag · nagy adag 3990 Ft", "small portion · large portion 3990 Ft"),
      d("Olívabogyó válogatás", "Selection of Olives", 2490, "Különböző töltött óriás zöld olívabogyók.", "A selection of stuffed giant green olives.", ["stuffed green olives"]),
      d("Ropogós arancini", "Crispy Arancini", 1690, "Paradicsomos-mozzarellás arancini sajtszósszal.", "Tomato and mozzarella arancini with cheese sauce.", ["arancini", "tomato sauce", "mozzarella", "cheese sauce"], "8 darab · 16 darab 3290 Ft", "8 pieces · 16 pieces 3290 Ft"),
    ],
  },
];

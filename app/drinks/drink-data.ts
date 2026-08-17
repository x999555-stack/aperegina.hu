export type Drink = { name: string; variants: string };
export type DrinkSection = { id: string; hu: string; en: string; items: Drink[] };

export const drinkSections: DrinkSection[] = [
  { id: "water", hu: "Ásványvíz", en: "Mineral water", items: [
    { name: "San Pellegrino", variants: "0,25 l · 1 090 Ft  /  0,75 l · 1 690 Ft" },
    { name: "Acqua Panna", variants: "0,25 l · 1 090 Ft  /  0,75 l · 1 690 Ft" },
    { name: "Acqua di casa", variants: "1 l · 1 090 Ft · filtered sparkling or still water" },
  ]},
  { id: "soft", hu: "Üdítők", en: "Soft drinks", items: [
    { name: "Coca-Cola / Coca-Cola Zero", variants: "0,25 l · 1 090 Ft" },
    { name: "Kinley Ginger / Kinley Tonic", variants: "0,25 l · 1 090 Ft" },
    { name: "Fanta / Sprite", variants: "0,25 l · 1 090 Ft" },
    { name: "Fuzetea Lemon / Peach", variants: "0,25 l · 1 090 Ft" },
    { name: "MoleCola / MoleCola Senza Zucchero", variants: "0,33 l · 1 490 Ft" },
    { name: "San Pellegrino Aranciata", variants: "0,33 l · 1 490 Ft" },
    { name: "San Pellegrino Limonata", variants: "0,33 l · 1 490 Ft" },
  ]},
  { id: "juice", hu: "Gyümölcslevek", en: "Juices", items: [
    { name: "Cappy Apple", variants: "0,25 l · 1 090 Ft" }, { name: "Cappy Orange", variants: "0,25 l · 1 090 Ft" },
    { name: "Cappy Pineapple", variants: "0,25 l · 1 090 Ft" }, { name: "Cappy Peach", variants: "0,25 l · 1 090 Ft" },
    { name: "Cappy Strawberry", variants: "0,25 l · 1 090 Ft" }, { name: "Zuegg Blueberry", variants: "0,2 l · 1 490 Ft" },
    { name: "Zuegg Pomegranate", variants: "0,2 l · 1 490 Ft" }, { name: "Zuegg Tomato", variants: "0,2 l · 1 490 Ft" },
    { name: "Freshly squeezed orange juice", variants: "1 dl · 490 Ft" },
  ]},
  { id: "lemonade", hu: "Limonádé", en: "Lemonade", items: [
    { name: "House lemonade · ask our team about today’s flavours", variants: "0,45 l · 1 790 Ft" },
  ]},
  { id: "nonalc", hu: "Alkoholmentes ízesített sör", en: "Non-alcoholic flavoured beer", items: [
    { name: "Dreher 24 Lemon", variants: "0,33 l · 1 050 Ft" },
    { name: "Dreher 24 Sour Cherry–Blackberry", variants: "0,33 l · 1 050 Ft" },
  ]},
  { id: "draft", hu: "Csapolt sör", en: "Draft beer", items: [
    { name: "Dreher Gold", variants: "0,3 l · 1 290 Ft  /  0,5 l · 1 590 Ft" },
    { name: "Peroni Nastro Azzurro", variants: "0,3 l · 1 590 Ft  /  0,5 l · 1 990 Ft" },
  ]},
  { id: "bottled", hu: "Üveges sör", en: "Bottled beer", items: [
    { name: "Dreher Bak", variants: "0,5 l · 1 590 Ft" }, { name: "Hofbräu Wheat", variants: "0,5 l · 1 490 Ft" },
    { name: "Birra Moretti", variants: "0,33 l · 1 590 Ft" }, { name: "Mort Subite", variants: "0,33 l · 1 690 Ft" },
    { name: "Dreher 24", variants: "0,33 l · 1 290 Ft" }, { name: "Peroni Nastro Azzurro 0.0%", variants: "0,33 l · 1 590 Ft" },
  ]},
  { id: "cider", hu: "Cider", en: "Cider", items: [
    { name: "Somersby Apple Sweet", variants: "0,33 l · 1 590 Ft" },
    { name: "Somersby Raspberry–Lime", variants: "0,33 l · 1 590 Ft" },
  ]},
  { id: "palinka", hu: "Pálinka", en: "Hungarian pálinka", items: [
    { name: "Árpád Prémium Lepotica Szilva · Plum", variants: "4 cl · 2 590 Ft" },
    { name: "Árpád Prémium Cigánymeggy · Sour cherry", variants: "4 cl · 2 590 Ft" },
    { name: "Árpád Prémium Irsai Olivér Szőlő · Grape", variants: "4 cl · 2 590 Ft" },
    { name: "Árpád Prémium Magyar Kajszibarack · Apricot", variants: "4 cl · 2 790 Ft" },
    { name: "Árpád Prémium Piros Vilmos · Williams pear", variants: "4 cl · 2 790 Ft" },
    { name: "Árpád Prémium Kökény · Sloe", variants: "4 cl · 2 790 Ft" },
    { name: "Patinás Mezőtúri Birs · Quince", variants: "4 cl · 2 790 Ft" },
    { name: "Patinás Pörköltmagos Fekete Cseresznye · Black cherry", variants: "4 cl · 2 790 Ft" },
    { name: "Árpád Dupla Ágyas Feketecseresznye", variants: "4 cl · 2 590 Ft" },
    { name: "Árpád Dupla Ágyas Barack 40%", variants: "4 cl · 2 690 Ft" },
    { name: "Árpád Dupla Ágyas Kajszibarack 60%", variants: "4 cl · 2 690 Ft" },
    { name: "Árpád Prémium Gyömbér párlat · Ginger", variants: "4 cl · 2 790 Ft" },
    { name: "Árpád Prémium Mandarin párlat", variants: "4 cl · 2 790 Ft" },
    { name: "Patinás Egzotikus Banán párlat", variants: "4 cl · 2 790 Ft" },
    { name: "Patinás Pink Szőlő párlat", variants: "4 cl · 2 790 Ft" },
  ]},
  { id: "grappa", hu: "Grappa", en: "Grappa", items: [
    { name: "Fior di Vite", variants: "4 cl · 2 190 Ft" }, { name: "Sibona Grappa Monovitigno Moscato", variants: "4 cl · 2 490 Ft" },
    { name: "Sibona Grappa Riserva in botti da Rum", variants: "4 cl · 3 290 Ft" },
    { name: "Sibona Grappa Riserva in botti da Tennessee Whiskey", variants: "4 cl · 3 290 Ft" },
  ]},
  { id: "vodka", hu: "Vodka", en: "Vodka", items: [
    { name: "Absolut", variants: "4 cl · 1 790 Ft" }, { name: "Russian Standard", variants: "4 cl · 1 790 Ft" },
    { name: "Ciroc", variants: "4 cl · 2 490 Ft" }, { name: "Beluga", variants: "4 cl · 2 490 Ft" },
    { name: "Grey Goose", variants: "4 cl · 2 490 Ft" },
  ]},
  { id: "whisky", hu: "Whisky és whiskey", en: "Whisky & whiskey", items: [
    { name: "Buffalo Trace", variants: "4 cl · 2 090 Ft" }, { name: "Jameson", variants: "4 cl · 2 090 Ft" },
    { name: "Jack Daniel’s", variants: "4 cl · 2 090 Ft" }, { name: "Johnnie Walker Black", variants: "4 cl · 2 590 Ft" },
    { name: "Glenfiddich", variants: "4 cl · 3 290 Ft" }, { name: "Four Roses Small Batch", variants: "4 cl · 2 990 Ft" },
    { name: "Maker’s Mark", variants: "4 cl · 2 490 Ft" }, { name: "Caol Ila 12 yrs", variants: "4 cl · 3 490 Ft" },
    { name: "Nikka Coffey Grain", variants: "4 cl · 3 590 Ft" },
  ]},
  { id: "rum", hu: "Rum", en: "Rum", items: [
    { name: "Bacardi Carta Blanca", variants: "4 cl · 1 790 Ft" }, { name: "Sailor Jerry", variants: "4 cl · 1 990 Ft" },
    { name: "Captain Morgan Gold", variants: "4 cl · 1 990 Ft" }, { name: "Diplomatico Planas", variants: "4 cl · 2 490 Ft" },
    { name: "Diplomatico Riserva 12 yrs", variants: "4 cl · 2 990 Ft" },
  ]},
  { id: "cognac", hu: "Cognac", en: "Cognac", items: [
    { name: "Hennessy VS", variants: "4 cl · 3 190 Ft" }, { name: "Remy Martin VSOP", variants: "4 cl · 3 290 Ft" },
  ]},
  { id: "tequila", hu: "Tequila", en: "Tequila", items: [
    { name: "Jose Cuervo Silver", variants: "4 cl · 1 890 Ft" }, { name: "Jose Cuervo Reposado", variants: "4 cl · 1 890 Ft" },
  ]},
  { id: "gin", hu: "Gin", en: "Gin", items: [
    { name: "Bombay", variants: "4 cl · 1 890 Ft" }, { name: "Malfy Arancia", variants: "4 cl · 2 290 Ft" },
    { name: "Caorunn", variants: "4 cl · 2 490 Ft" }, { name: "Hendrick’s", variants: "4 cl · 2 790 Ft" },
    { name: "Gin Mare", variants: "4 cl · 2 890 Ft" }, { name: "Monkey 47", variants: "4 cl · 3 590 Ft" },
  ]},
  { id: "bitter", hu: "Keserű", en: "Bitter", items: [
    { name: "Jägermeister", variants: "4 cl · 1 890 Ft" }, { name: "Unicum", variants: "4 cl · 1 890 Ft" },
    { name: "Unicum Szilva", variants: "4 cl · 1 890 Ft" }, { name: "Averna Amaro", variants: "4 cl · 1 790 Ft" },
    { name: "Campari", variants: "4 cl · 1 790 Ft" }, { name: "Aperol", variants: "4 cl · 1 790 Ft" },
  ]},
  { id: "vermouth", hu: "Vermut", en: "Vermouth", items: [
    { name: "Martini Bianco", variants: "6 cl · 1 490 Ft" }, { name: "Martini Extra Dry", variants: "6 cl · 1 490 Ft" },
    { name: "Martini Riserva Rubino", variants: "6 cl · 1 590 Ft" }, { name: "Martini Riserva Ambrato", variants: "6 cl · 1 590 Ft" },
    { name: "Martini Fiero", variants: "6 cl · 1 590 Ft" },
  ]},
  { id: "liqueur", hu: "Likőr", en: "Liqueur", items: [
    { name: "Strega Sambuca", variants: "4 cl · 1 490 Ft" }, { name: "Bottega Chocolate Liqueur", variants: "4 cl · 1 490 Ft" },
    { name: "Bottega White Chocolate Liqueur", variants: "4 cl · 1 490 Ft" }, { name: "Bottega Pistachio Liqueur", variants: "4 cl · 1 490 Ft" },
    { name: "Bottega Limoncello", variants: "4 cl · 1 790 Ft" }, { name: "Frangelico", variants: "4 cl · 1 590 Ft" },
    { name: "Disaronno Amaretto", variants: "4 cl · 1 790 Ft" }, { name: "Baileys", variants: "4 cl · 1 790 Ft" },
  ]},
  { id: "coffee", hu: "Kávé", en: "Coffee", items: [
    { name: "Ristretto", variants: "1 290 Ft" }, { name: "Espresso", variants: "1 290 Ft" },
    { name: "Lungo", variants: "1 290 Ft" }, { name: "Espresso Macchiato", variants: "1 390 Ft" },
    { name: "Cappuccino", variants: "1 490 Ft" }, { name: "Caffè Latte", variants: "1 690 Ft" },
    { name: "Latte Macchiato", variants: "1 690 Ft" }, { name: "Mélange", variants: "1 790 Ft" },
  ]},
  { id: "tea", hu: "Tea", en: "Tea", items: [
    { name: "Dilmah tea selection", variants: "1 490 Ft" }, { name: "Fresh mint tea", variants: "1 490 Ft" },
  ]},
  { id: "hotChocolate", hu: "Forró csokoládé", en: "Hot chocolate", items: [
    { name: "Hot chocolate", variants: "1 690 Ft" },
  ]},
  { id: "plantMilk", hu: "Növényi tej", en: "Plant milk", items: [
    { name: "Plant milk · ask our team about current availability", variants: "1 dl · 200 Ft" },
  ]},
];


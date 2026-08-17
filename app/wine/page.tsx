"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import LanguagePicker, { type LanguageCode } from "../LanguagePicker";
import ScrollToTop from "../ScrollToTop";

type Country = "hu" | "it";
type Color = "white" | "rose" | "red";
type Sweetness = "dry" | "sweet";
type Pairing = "fish" | "meat" | "pasta" | "dessert";
type Body = "light" | "full";
type Lang = LanguageCode;
type Wine = { name: string; country: Country; color: Color; sweetness: Sweetness; glass?: number; bottle: number; style?: "sparkling" | "dessert"; bio?: boolean; image?: string; thumbImage?: string; labelPosition?: string };

const wineAssetSlug = (wine: Pick<Wine,"name"|"color">) => {
  const base = wine.name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return wine.name === "Konyári Loliense" ? `${base}-${wine.color}` : base;
};

const wines: Wine[] = [
  { name:"Etyeki Kúria Irsai Olivér", country:"hu", color:"white", sweetness:"dry", glass:1190, bottle:6990, image:"/wines/etyeki-kuria-irsai-oliver.webp", thumbImage:"/wines/etyeki-kuria-irsai-oliver-horizontal.png" },
  { name:"Kristinus Oliver", country:"hu", color:"white", sweetness:"dry", glass:1590, bottle:8990, image:"/wines/kristinus-oliver.jpg", thumbImage:"/wines/kristinus-oliver-horizontal.png", labelPosition:"75%" },
  { name:"Bolyki Királyleányka", country:"hu", color:"white", sweetness:"dry", glass:1290, bottle:7490, image:"/wines/bolyki-kiralyleanyka.webp", thumbImage:"/wines/bolyki-kiralyleanyka-horizontal.png", labelPosition:"79%" },
  { name:"Béla és Bandi Pinot Gris", country:"hu", color:"white", sweetness:"dry", glass:1390, bottle:7990, image:"/wines/bela-es-bandi-pinot-gris.webp", thumbImage:"/wines/bela-es-bandi-pinot-gris-horizontal.png", labelPosition:"80%" },
  { name:"Kreinbacher Nagy-Somlói Hárslevelű", country:"hu", color:"white", sweetness:"dry", glass:1490, bottle:8490 },
  { name:"Gróf Degenfeld Furmint Bio", country:"hu", color:"white", sweetness:"dry", glass:1490, bottle:8490, bio:true },
  { name:"Pannonhalmi Főapátság Prior Rajnai Rizling", country:"hu", color:"white", sweetness:"dry", glass:2190, bottle:12990 },
  { name:"Dobosi Pincészet Juhfark Bio", country:"hu", color:"white", sweetness:"dry", glass:1490, bottle:8490, bio:true },
  { name:"Tűzkő Birtok Grüner Veltliner", country:"hu", color:"white", sweetness:"dry", glass:1190, bottle:6990 },
  { name:"Figula Sóskút Olaszrizling", country:"hu", color:"white", sweetness:"dry", glass:1590, bottle:8990 },
  { name:"Laposa Apukám Világa", country:"hu", color:"white", sweetness:"dry", glass:2490, bottle:15990 },
  { name:"Pannonhalmi Főapátság Sauvignon Blanc", country:"hu", color:"white", sweetness:"dry", glass:1690, bottle:10990 },
  { name:"Szászi Kéknyelű Bio", country:"hu", color:"white", sweetness:"dry", glass:1690, bottle:10990, bio:true },
  { name:"Kreinbacher Öreg Tőkék Bora", country:"hu", color:"white", sweetness:"dry", glass:1690, bottle:10990 },
  { name:"Konyári Loliense", country:"hu", color:"white", sweetness:"dry", glass:1490, bottle:8490 },
  { name:"St. Andrea Boldogságos", country:"hu", color:"white", sweetness:"dry", glass:1790, bottle:11490 },
  { name:"Gróf Buttler Superior Chardonnay", country:"hu", color:"white", sweetness:"dry", glass:1590, bottle:8990 },
  { name:"Thummerer Chardonnay Battonage", country:"hu", color:"white", sweetness:"dry", glass:1590, bottle:8990 },
  { name:"Pátzay Prémium Rosé", country:"hu", color:"rose", sweetness:"dry", glass:1390, bottle:7990 },
  { name:"A. Gere Rosé Cuvée", country:"hu", color:"rose", sweetness:"dry", glass:1190, bottle:6990 },
  { name:"Pannonhalmi Főapátság Tricollis Rosé", country:"hu", color:"rose", sweetness:"dry", glass:1490, bottle:8490 },
  { name:"Kristinus Róka Bio", country:"hu", color:"rose", sweetness:"dry", glass:1690, bottle:10990, bio:true },
  { name:"Sauska Siller", country:"hu", color:"red", sweetness:"dry", glass:1390, bottle:7990 },
  { name:"A. Gere Portugieser", country:"hu", color:"red", sweetness:"dry", glass:1390, bottle:7990 },
  { name:"Takler Örökség", country:"hu", color:"red", sweetness:"dry", glass:1490, bottle:8490 },
  { name:"Ikon Evangelista", country:"hu", color:"red", sweetness:"dry", glass:2190, bottle:12990 },
  { name:"Heimann Merlot", country:"hu", color:"red", sweetness:"dry", glass:1390, bottle:7990 },
  { name:"Pannonhalmi Főapátság Pinot Noir", country:"hu", color:"red", sweetness:"dry", glass:2190, bottle:12990 },
  { name:"St. Andrea Csakegyszóval", country:"hu", color:"red", sweetness:"dry", glass:1690, bottle:10990 },
  { name:"Sauska Cabernet Sauvignon", country:"hu", color:"red", sweetness:"dry", glass:1890, bottle:11690 },
  { name:"Kiss Gábor Signal", country:"hu", color:"red", sweetness:"dry", glass:2690, bottle:19990 },
  { name:"Mészáros Grandiózus Malbec", country:"hu", color:"red", sweetness:"dry", glass:2190, bottle:12990 },
  { name:"Konyári Loliense", country:"hu", color:"red", sweetness:"dry", glass:1990, bottle:11990 },
  { name:"Bock Ermitage", country:"hu", color:"red", sweetness:"dry", glass:1890, bottle:11690 },
  { name:"Balla Géza Sziklabor Feketeleányka", country:"hu", color:"red", sweetness:"dry", glass:2790, bottle:20490 },
  { name:"Ikon Fekete Tulipán", country:"hu", color:"red", sweetness:"dry", glass:2290, bottle:13990 },
  { name:"Gál Tibor Egri Bikavér Superior", country:"hu", color:"red", sweetness:"dry", glass:1690, bottle:10990 },
  { name:"Lajvér Kadarka", country:"hu", color:"red", sweetness:"dry", glass:1690, bottle:10990 },
  { name:"Bottega Pinot Grigio", country:"it", color:"white", sweetness:"dry", glass:1690, bottle:10990 },
  { name:"Terrecarsiche Classici Verdeca Valle d’Itria", country:"it", color:"white", sweetness:"dry", glass:1690, bottle:10990 },
  { name:"Santa Cristina Campogrande Orvieto Classico", country:"it", color:"white", sweetness:"dry", glass:1790, bottle:11490 },
  { name:"Alessandro di Camporeale Kaid Sauvignon Blanc Bio", country:"it", color:"white", sweetness:"dry", glass:1990, bottle:11990, bio:true },
  { name:"Antinori Villa Antinori Bianco", country:"it", color:"white", sweetness:"dry", glass:1990, bottle:11990 },
  { name:"Tormaresca Chardonnay", country:"it", color:"white", sweetness:"dry", glass:1890, bottle:11690 },
  { name:"Antinori Castello della Sala San Giovanni della Sala", country:"it", color:"white", sweetness:"dry", glass:2390, bottle:14990 },
  { name:"Tormaresca Calafuria Rosé", country:"it", color:"rose", sweetness:"dry", glass:2390, bottle:14990 },
  { name:"Terrecarsiche Classici Rosato Murgia", country:"it", color:"rose", sweetness:"dry", glass:1490, bottle:8490 },
  { name:"Terrecarsiche Classici Primitivo", country:"it", color:"red", sweetness:"dry", glass:1690, bottle:10990 },
  { name:"Tormaresca Torcicoda Primitivo", country:"it", color:"red", sweetness:"dry", glass:2590, bottle:17990 },
  { name:"Antinori Pèppoli Chianti Classico", country:"it", color:"red", sweetness:"dry", glass:2490, bottle:15990 },
  { name:"Alessandro di Camporeale Donnatà Bio", country:"it", color:"red", sweetness:"dry", glass:1790, bottle:11490, bio:true },
  { name:"Bottega Barolo", country:"it", color:"red", sweetness:"dry", bottle:29990 },
  { name:"Bottega Cabernet Sauvignon", country:"it", color:"red", sweetness:"dry", glass:1590, bottle:8990 },
  { name:"Antinori Villa Antinori Rosso", country:"it", color:"red", sweetness:"dry", glass:2590, bottle:17990 },
  { name:"Santa Cristina Le Maestrelle", country:"it", color:"red", sweetness:"dry", glass:1890, bottle:11690 },
  { name:"Castello di Verrazzano Toscana Rosso Bio", country:"it", color:"red", sweetness:"dry", glass:1690, bottle:10990, bio:true },
  { name:"Fanti Sant’Antimo Rosso Bio", country:"it", color:"red", sweetness:"dry", glass:1990, bottle:12990, bio:true },
  { name:"Poliziano Rosso di Montepulciano", country:"it", color:"red", sweetness:"dry", glass:1990, bottle:12990 },
  { name:"Etyeki Kúria Pláne Frizzante White", country:"hu", color:"white", sweetness:"dry", glass:1390, bottle:7990, style:"sparkling" },
  { name:"A. Gere Rosé Frici Gyöngyözőbor", country:"hu", color:"rose", sweetness:"dry", glass:1390, bottle:7990, style:"sparkling" },
  { name:"Bottega Millesimato Spumante Brut", country:"it", color:"white", sweetness:"dry", glass:1790, bottle:11490, style:"sparkling" },
  { name:"Furlan Prosecco Superiore", country:"it", color:"white", sweetness:"dry", glass:2190, bottle:15490, style:"sparkling" },
  { name:"Martini Asti", country:"it", color:"white", sweetness:"sweet", glass:1790, bottle:11490, style:"sparkling" },
  { name:"Kvassinger Bűvös Késői Szüret", country:"hu", color:"white", sweetness:"sweet", glass:1890, bottle:8990, style:"dessert" },
  { name:"Oremus Szamorodni", country:"hu", color:"white", sweetness:"sweet", glass:2090, bottle:9990, style:"dessert" },
  { name:"Tóth Zoltán Tokaji Aszú 3 Puttonyos", country:"hu", color:"white", sweetness:"sweet", glass:2390, bottle:11490, style:"dessert" },
  { name:"Gróf Degenfeld Tokaji Aszú 6 Puttonyos", country:"hu", color:"white", sweetness:"sweet", glass:4990, bottle:23990, style:"dessert" },
].map(wine => {
  const slug = wineAssetSlug(wine);
  return {
    ...wine,
    image: `/wines/all/${slug}.jpg`,
    thumbImage: `/wines/all/${slug}-horizontal.jpg`,
  };
});

const regionFor = (w:Wine) => {
  const n=w.name.toLowerCase();
  if(/aszú|szamorodni|kvassinger|degenfeld|sauska/.test(n)) return "Tokaj";
  if(/gere|bock|signal/.test(n)) return "Villány";
  if(/chianti|antinori|verrazzano|poliziano|fanti/.test(n)) return "Toscana";
  if(/camporeale/.test(n)) return "Sicilia";
  if(/bottega|prosecco|furlan/.test(n)) return "Veneto";
  if(/primitivo|tormaresca|terrecarsiche/.test(n)) return "Puglia";
  if(/pannonhalmi/.test(n)) return "Pannonhalma";
  if(/kreinbacher|juhfark/.test(n)) return "Somló";
  if(/st\. andrea|bolyki|buttler|thummerer|bikavér/.test(n)) return "Eger";
  if(/laposa|szászi|pátzay|figula|béla és bandi/.test(n)) return "Balaton";
  return w.country==="hu"?"Magyarország":"Italia";
};
const grapeFor = (w:Wine) => {
  const n=w.name.toLowerCase();
  const rules:[RegExp,string][]=[[/irsai/,"Irsai Olivér"],[/királyleányka/,"Királyleányka"],[/pinot gris|pinot grigio/,"Pinot Grigio"],[/furmint|szamorodni|aszú/,"Furmint"],[/rizling|olaszrizling|apukám/,"Riesling"],[/sauvignon/,"Sauvignon Blanc"],[/chardonnay|san giovanni/,"Chardonnay"],[/hárslevelű/,"Hárslevelű"],[/juhfark/,"Juhfark"],[/kéknyelű/,"Kéknyelű"],[/portugieser/,"Portugieser"],[/kadarka/,"Kadarka"],[/pinot noir/,"Pinot Noir"],[/merlot/,"Merlot"],[/cabernet/,"Cabernet"],[/malbec/,"Malbec"],[/primitivo/,"Primitivo"],[/chianti/,"Sangiovese"],[/barolo/,"Nebbiolo"],[/prosecco|spumante/,"Glera"],[/asti/,"Moscato"],[/vermentino/,"Vermentino"],[/verdeca/,"Verdeca"]];
  return rules.find(([r])=>r.test(n))?.[1] || (w.color==="red"?"Cuvée vörös":"Cuvée fehér");
};
const bodyFor=(w:Wine):Body => w.style==="sparkling" || w.color!=="red" || /pinot noir|kadarka|portugieser|siller|rosé/.test(w.name.toLowerCase()) ? "light":"full";
const pairingsFor=(w:Wine):Pairing[] => {
  if(w.sweetness==="sweet" || w.style==="dessert") return ["dessert"];
  if(w.style==="sparkling") return ["fish","pasta"];
  if(w.color==="red") return /pinot noir|kadarka|portugieser/.test(w.name.toLowerCase())?["meat","pasta"]:["meat"];
  return bodyFor(w)==="full"?["fish","pasta"]:["fish"];
};

const labels = {
  hu: { filters:"Borkereső", showFilters:"Szűrők megnyitása", hideFilters:"Szűrők bezárása", country:"Ország", color:"Szín", sweetness:"Ízvilág", serving:"Kiszerelés", byGlass:"Pohárral kérhető", price:"Palack ára", type:"Típus", still:"Csendes", grape:"Szőlőfajta", region:"Régió", pairing:"Ételpárosítás", body:"Test", light:"Könnyű", full:"Testes", fish:"Hal", meat:"Hús", pasta:"Tészta", all:"Mind", hungary:"Magyarország", italy:"Olaszország", white:"Fehér", rose:"Rosé", red:"Vörös", dry:"Száraz", sweet:"Édes", results:"bor", glass:"1 dl", bottle:"üveg", food:"Étel", drinks:"Ital", wine:"Bor", clear:"Szűrők törlése", sparkling:"Pezsgő", dessert:"Desszert", bio:"Bio" },
  en: { filters:"Find a wine", showFilters:"Open filters", hideFilters:"Close filters", country:"Country", color:"Colour", sweetness:"Taste", serving:"Serving", byGlass:"Available by glass", price:"Bottle price", type:"Type", still:"Still", grape:"Grape variety", region:"Region", pairing:"Food pairing", body:"Body", light:"Light", full:"Full-bodied", fish:"Fish", meat:"Meat", pasta:"Pasta", all:"All", hungary:"Hungary", italy:"Italy", white:"White", rose:"Rosé", red:"Red", dry:"Dry", sweet:"Sweet", results:"wines", glass:"1 dl", bottle:"bottle", food:"Food", drinks:"Drinks", wine:"Wine", clear:"Clear filters", sparkling:"Sparkling", dessert:"Dessert", bio:"Organic" },
  de: { filters:"Wein finden", showFilters:"Filter öffnen", hideFilters:"Filter schließen", country:"Land", color:"Farbe", sweetness:"Geschmack", serving:"Ausschank", byGlass:"Offen im Glas", price:"Flaschenpreis", type:"Art", still:"Stillwein", grape:"Rebsorte", region:"Anbaugebiet", pairing:"Passt zu", body:"Körper", light:"Leicht", full:"Kräftig", fish:"Fisch", meat:"Fleisch", pasta:"Pasta", all:"Alle", hungary:"Ungarn", italy:"Italien", white:"Weiß", rose:"Rosé", red:"Rot", dry:"Trocken", sweet:"Süß", results:"Weine", glass:"Glas", bottle:"Flasche", food:"Speisen", drinks:"Getränke", wine:"Wein", clear:"Filter löschen", sparkling:"Schaumwein", dessert:"Dessert", bio:"Bio" },
  it: { filters:"Trova il vino", showFilters:"Apri i filtri", hideFilters:"Chiudi i filtri", country:"Paese", color:"Colore", sweetness:"Gusto", serving:"Servizio", byGlass:"Disponibile al calice", price:"Prezzo bottiglia", type:"Tipologia", still:"Vino fermo", grape:"Vitigno", region:"Regione", pairing:"Abbinamento", body:"Corpo", light:"Leggero", full:"Corposo", fish:"Pesce", meat:"Carne", pasta:"Pasta", all:"Tutti", hungary:"Ungheria", italy:"Italia", white:"Bianco", rose:"Rosato", red:"Rosso", dry:"Secco", sweet:"Dolce", results:"vini", glass:"Calice", bottle:"Bottiglia", food:"Piatti", drinks:"Bevande", wine:"Vini", clear:"Cancella filtri", sparkling:"Spumante", dessert:"Dolce", bio:"Biologico" },
  es: { filters:"Encuentra tu vino", showFilters:"Abrir filtros", hideFilters:"Cerrar filtros", country:"País", color:"Color", sweetness:"Sabor", serving:"Servicio", byGlass:"Disponible por copa", price:"Precio de botella", type:"Tipo", still:"Vino tranquilo", grape:"Variedad de uva", region:"Región", pairing:"Maridaje", body:"Cuerpo", light:"Ligero", full:"Con cuerpo", fish:"Pescado", meat:"Carne", pasta:"Pasta", all:"Todos", hungary:"Hungría", italy:"Italia", white:"Blanco", rose:"Rosado", red:"Tinto", dry:"Seco", sweet:"Dulce", results:"vinos", glass:"Copa", bottle:"Botella", food:"Comida", drinks:"Bebidas", wine:"Vinos", clear:"Borrar filtros", sparkling:"Espumoso", dessert:"Postre", bio:"Ecológico" },
  he: { filters:"בחירת יין", showFilters:"פתיחת מסננים", hideFilters:"סגירת מסננים", country:"מדינה", color:"צבע", sweetness:"טעם", serving:"הגשה", byGlass:"זמין בכוס", price:"מחיר בקבוק", type:"סוג", still:"יין שקט", grape:"זן ענבים", region:"אזור", pairing:"התאמה לאוכל", body:"גוף", light:"קל", full:"מלא", fish:"דגים", meat:"בשר", pasta:"פסטה", all:"הכול", hungary:"הונגריה", italy:"איטליה", white:"לבן", rose:"רוזה", red:"אדום", dry:"יבש", sweet:"מתוק", results:"יינות", glass:"כוס", bottle:"בקבוק", food:"אוכל", drinks:"משקאות", wine:"יין", clear:"ניקוי מסננים", sparkling:"מבעבע", dessert:"קינוח", bio:"אורגני" },
  fr: { filters:"Trouver un vin", showFilters:"Ouvrir les filtres", hideFilters:"Fermer les filtres", country:"Pays", color:"Couleur", sweetness:"Goût", serving:"Service", byGlass:"Disponible au verre", price:"Prix de la bouteille", type:"Type", still:"Vin tranquille", grape:"Cépage", region:"Région", pairing:"Accord mets-vins", body:"Corps", light:"Léger", full:"Corsé", fish:"Poisson", meat:"Viande", pasta:"Pâtes", all:"Tous", hungary:"Hongrie", italy:"Italie", white:"Blanc", rose:"Rosé", red:"Rouge", dry:"Sec", sweet:"Doux", results:"vins", glass:"Verre", bottle:"Bouteille", food:"Cuisine", drinks:"Boissons", wine:"Vins", clear:"Effacer les filtres", sparkling:"Effervescent", dessert:"Dessert", bio:"Bio" },
  el: { filters:"Βρείτε κρασί", showFilters:"Άνοιγμα φίλτρων", hideFilters:"Κλείσιμο φίλτρων", country:"Χώρα", color:"Χρώμα", sweetness:"Γεύση", serving:"Σερβίρισμα", byGlass:"Διατίθεται σε ποτήρι", price:"Τιμή φιάλης", type:"Τύπος", still:"Ήσυχο κρασί", grape:"Ποικιλία", region:"Περιοχή", pairing:"Συνδυασμός", body:"Σώμα", light:"Ελαφρύ", full:"Γεμάτο", fish:"Ψάρι", meat:"Κρέας", pasta:"Ζυμαρικά", all:"Όλα", hungary:"Ουγγαρία", italy:"Ιταλία", white:"Λευκό", rose:"Ροζέ", red:"Ερυθρό", dry:"Ξηρό", sweet:"Γλυκό", results:"κρασιά", glass:"Ποτήρι", bottle:"Φιάλη", food:"Φαγητό", drinks:"Ποτά", wine:"Κρασί", clear:"Καθαρισμός φίλτρων", sparkling:"Αφρώδες", dessert:"Επιδόρπιο", bio:"Βιολογικό" },
  ar: { filters:"اختيار النبيذ", showFilters:"فتح الفلاتر", hideFilters:"إغلاق الفلاتر", country:"البلد", color:"اللون", sweetness:"المذاق", serving:"التقديم", byGlass:"متوفر بالكأس", price:"سعر الزجاجة", type:"النوع", still:"نبيذ هادئ", grape:"نوع العنب", region:"المنطقة", pairing:"يناسب", body:"القوام", light:"خفيف", full:"ممتلئ", fish:"السمك", meat:"اللحم", pasta:"الباستا", all:"الكل", hungary:"المجر", italy:"إيطاليا", white:"أبيض", rose:"وردي", red:"أحمر", dry:"جاف", sweet:"حلو", results:"أنواع نبيذ", glass:"كأس", bottle:"زجاجة", food:"الطعام", drinks:"المشروبات", wine:"النبيذ", clear:"مسح الفلاتر", sparkling:"فوار", dessert:"حلوى", bio:"عضوي" },
  ru: { filters:"Подобрать вино", showFilters:"Открыть фильтры", hideFilters:"Закрыть фильтры", country:"Страна", color:"Цвет", sweetness:"Вкус", serving:"Подача", byGlass:"Можно заказать по бокалам", price:"Цена бутылки", type:"Тип", still:"Тихое", grape:"Сорт винограда", region:"Регион", pairing:"Сочетание с блюдами", body:"Насыщенность", light:"Лёгкое", full:"Насыщенное", fish:"Рыба", meat:"Мясо", pasta:"Паста", all:"Все", hungary:"Венгрия", italy:"Италия", white:"Белое", rose:"Розовое", red:"Красное", dry:"Сухое", sweet:"Сладкое", results:"вин", glass:"Бокал", bottle:"Бутылка", food:"Блюда", drinks:"Напитки", wine:"Вино", clear:"Сбросить фильтры", sparkling:"Игристое", dessert:"Десерт", bio:"Органическое" },
  uk: { filters:"Підібрати вино",showFilters:"Відкрити фільтри",hideFilters:"Закрити фільтри",country:"Країна",color:"Колір",sweetness:"Смак",serving:"Подача",byGlass:"Можна замовити келих",price:"Ціна пляшки",type:"Тип",still:"Тихе",grape:"Сорт винограду",region:"Регіон",pairing:"Поєднання зі стравами",body:"Насиченість",light:"Легке",full:"Насичене",fish:"Риба",meat:"М’ясо",pasta:"Паста",all:"Усі",hungary:"Угорщина",italy:"Італія",white:"Біле",rose:"Рожеве",red:"Червоне",dry:"Сухе",sweet:"Солодке",results:"вин",glass:"Келих",bottle:"Пляшка",food:"Страви",drinks:"Напої",wine:"Вино",clear:"Скинути фільтри",sparkling:"Ігристе",dessert:"Десерт",bio:"Органічне" },
  hr: { filters:"Pronađite vino",showFilters:"Otvori filtre",hideFilters:"Zatvori filtre",country:"Država",color:"Boja",sweetness:"Okus",serving:"Posluživanje",byGlass:"Dostupno na čaše",price:"Cijena boce",type:"Vrsta",still:"Mirno",grape:"Sorta grožđa",region:"Regija",pairing:"Sljubljivanje s hranom",body:"Tijelo",light:"Lagano",full:"Puno",fish:"Riba",meat:"Meso",pasta:"Tjestenina",all:"Sve",hungary:"Mađarska",italy:"Italija",white:"Bijelo",rose:"Rosé",red:"Crveno",dry:"Suho",sweet:"Slatko",results:"vina",glass:"Čaša",bottle:"Boca",food:"Jela",drinks:"Pića",wine:"Vino",clear:"Poništi filtre",sparkling:"Pjenušavo",dessert:"Desert",bio:"Organsko" },
  cs: { filters:"Vybrat víno",showFilters:"Otevřít filtry",hideFilters:"Zavřít filtry",country:"Země",color:"Barva",sweetness:"Chuť",serving:"Podávání",byGlass:"K dispozici po skleničce",price:"Cena lahve",type:"Typ",still:"Tiché",grape:"Odrůda",region:"Oblast",pairing:"Párování s jídlem",body:"Tělo",light:"Lehké",full:"Plné",fish:"Ryby",meat:"Maso",pasta:"Těstoviny",all:"Vše",hungary:"Maďarsko",italy:"Itálie",white:"Bílé",rose:"Růžové",red:"Červené",dry:"Suché",sweet:"Sladké",results:"vín",glass:"Sklenka",bottle:"Láhev",food:"Jídlo",drinks:"Nápoje",wine:"Víno",clear:"Zrušit filtry",sparkling:"Šumivé",dessert:"Dezert",bio:"Bio" },
  ro: { filters:"Alege vinul",showFilters:"Deschide filtrele",hideFilters:"Închide filtrele",country:"Țara",color:"Culoare",sweetness:"Gust",serving:"Servire",byGlass:"Disponibil la pahar",price:"Preț sticlă",type:"Tip",still:"Liniștit",grape:"Soi de struguri",region:"Regiune",pairing:"Asociere culinară",body:"Corp",light:"Lejer",full:"Corpolent",fish:"Pește",meat:"Carne",pasta:"Paste",all:"Toate",hungary:"Ungaria",italy:"Italia",white:"Alb",rose:"Rosé",red:"Roșu",dry:"Sec",sweet:"Dulce",results:"vinuri",glass:"Pahar",bottle:"Sticlă",food:"Mâncare",drinks:"Băuturi",wine:"Vin",clear:"Șterge filtrele",sparkling:"Spumant",dessert:"Desert",bio:"Ecologic" },
  pl: { filters:"Dobierz wino",showFilters:"Otwórz filtry",hideFilters:"Zamknij filtry",country:"Kraj",color:"Kolor",sweetness:"Smak",serving:"Podawanie",byGlass:"Dostępne na kieliszki",price:"Cena butelki",type:"Typ",still:"Spokojne",grape:"Szczep",region:"Region",pairing:"Dobór do potraw",body:"Budowa",light:"Lekkie",full:"Pełne",fish:"Ryby",meat:"Mięso",pasta:"Makaron",all:"Wszystkie",hungary:"Węgry",italy:"Włochy",white:"Białe",rose:"Różowe",red:"Czerwone",dry:"Wytrawne",sweet:"Słodkie",results:"win",glass:"Kieliszek",bottle:"Butelka",food:"Dania",drinks:"Napoje",wine:"Wino",clear:"Wyczyść filtry",sparkling:"Musujące",dessert:"Deser",bio:"Ekologiczne" },
  pt: { filters:"Escolher vinho",showFilters:"Abrir filtros",hideFilters:"Fechar filtros",country:"País",color:"Cor",sweetness:"Sabor",serving:"Serviço",byGlass:"Disponível a copo",price:"Preço da garrafa",type:"Tipo",still:"Tranquilo",grape:"Casta",region:"Região",pairing:"Harmonização",body:"Corpo",light:"Leve",full:"Encorpado",fish:"Peixe",meat:"Carne",pasta:"Massa",all:"Todos",hungary:"Hungria",italy:"Itália",white:"Branco",rose:"Rosé",red:"Tinto",dry:"Seco",sweet:"Doce",results:"vinhos",glass:"Copo",bottle:"Garrafa",food:"Pratos",drinks:"Bebidas",wine:"Vinhos",clear:"Limpar filtros",sparkling:"Espumante",dessert:"Sobremesa",bio:"Biológico" },
  sk: { filters:"Vybrať víno",showFilters:"Otvoriť filtre",hideFilters:"Zavrieť filtre",country:"Krajina",color:"Farba",sweetness:"Chuť",serving:"Podávanie",byGlass:"Dostupné na pohár",price:"Cena fľaše",type:"Typ",still:"Tiché",grape:"Odroda",region:"Región",pairing:"Párovanie s jedlom",body:"Telo",light:"Ľahké",full:"Plné",fish:"Ryby",meat:"Mäso",pasta:"Cestoviny",all:"Všetko",hungary:"Maďarsko",italy:"Taliansko",white:"Biele",rose:"Ružové",red:"Červené",dry:"Suché",sweet:"Sladké",results:"vín",glass:"Pohár",bottle:"Fľaša",food:"Jedlá",drinks:"Nápoje",wine:"Víno",clear:"Zrušiť filtre",sparkling:"Šumivé",dessert:"Dezert",bio:"Bio" },
  zh: { filters:"选择葡萄酒",showFilters:"打开筛选",hideFilters:"关闭筛选",country:"国家",color:"颜色",sweetness:"甜度",serving:"供应方式",byGlass:"可按杯点",price:"瓶装价格",type:"类型",still:"静止酒",grape:"葡萄品种",region:"产区",pairing:"餐酒搭配",body:"酒体",light:"轻盈",full:"饱满",fish:"鱼类",meat:"肉类",pasta:"意面",all:"全部",hungary:"匈牙利",italy:"意大利",white:"白葡萄酒",rose:"桃红葡萄酒",red:"红葡萄酒",dry:"干型",sweet:"甜型",results:"款葡萄酒",glass:"杯",bottle:"瓶",food:"菜品",drinks:"饮品",wine:"葡萄酒",clear:"清除筛选",sparkling:"起泡酒",dessert:"甜点",bio:"有机" },
  tr: { filters:"Şarap seç",showFilters:"Filtreleri aç",hideFilters:"Filtreleri kapat",country:"Ülke",color:"Renk",sweetness:"Tat",serving:"Servis",byGlass:"Kadehle sunulur",price:"Şişe fiyatı",type:"Tür",still:"Durgun",grape:"Üzüm çeşidi",region:"Bölge",pairing:"Yemek eşleşmesi",body:"Gövde",light:"Hafif",full:"Dolgun",fish:"Balık",meat:"Et",pasta:"Makarna",all:"Tümü",hungary:"Macaristan",italy:"İtalya",white:"Beyaz",rose:"Roze",red:"Kırmızı",dry:"Sek",sweet:"Tatlı",results:"şarap",glass:"Kadeh",bottle:"Şişe",food:"Yemekler",drinks:"İçecekler",wine:"Şarap",clear:"Filtreleri temizle",sparkling:"Köpüklü",dessert:"Tatlı",bio:"Organik" },
};

const WineGlassIcon=()=> <svg className="price-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12l-1 7a5 5 0 0 1-4 4v5h4v2H7v-2h4v-5a5 5 0 0 1-4-4L6 3Z"/><path d="M7.3 8h9.4"/></svg>;
const BottleIcon=()=> <svg className="price-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6v4l2 3v11H7V10l2-3V3Z"/><path d="M9 7h6M9 12h6"/></svg>;
const pairingIcons:Record<Pairing,string>={fish:"🐟",meat:"🥩",pasta:"🍝",dessert:"🍰"};
const wineModalCopy:Record<Lang,{previous:string;next:string;close:string}>={
  hu:{previous:"Előző bor",next:"Következő bor",close:"Bezárás"},
  en:{previous:"Previous wine",next:"Next wine",close:"Close"},
  de:{previous:"Vorheriger Wein",next:"Nächster Wein",close:"Schließen"},
  it:{previous:"Vino precedente",next:"Vino successivo",close:"Chiudi"},
  es:{previous:"Vino anterior",next:"Vino siguiente",close:"Cerrar"},
  he:{previous:"היין הקודם",next:"היין הבא",close:"סגירה"},
  fr:{previous:"Vin précédent",next:"Vin suivant",close:"Fermer"},
  el:{previous:"Προηγούμενο κρασί",next:"Επόμενο κρασί",close:"Κλείσιμο"},
  ar:{previous:"النبيذ السابق",next:"النبيذ التالي",close:"إغلاق"},
  ru:{previous:"Предыдущее вино",next:"Следующее вино",close:"Закрыть"}
  ,uk:{previous:"Попереднє вино",next:"Наступне вино",close:"Закрити"}
  ,hr:{previous:"Prethodno vino",next:"Sljedeće vino",close:"Zatvori"}
  ,cs:{previous:"Předchozí víno",next:"Další víno",close:"Zavřít"}
  ,ro:{previous:"Vinul anterior",next:"Vinul următor",close:"Închide"}
  ,pl:{previous:"Poprzednie wino",next:"Następne wino",close:"Zamknij"}
  ,pt:{previous:"Vinho anterior",next:"Vinho seguinte",close:"Fechar"}
  ,sk:{previous:"Predchádzajúce víno",next:"Ďalšie víno",close:"Zavrieť"}
  ,zh:{previous:"上一款葡萄酒",next:"下一款葡萄酒",close:"关闭"}
  ,tr:{previous:"Önceki şarap",next:"Sonraki şarap",close:"Kapat"}
};

export default function WinePage() {
  const [lang,setLang] = useState<Lang>("hu");
  const [country,setCountry] = useState<Country|null>(null);
  const [color,setColor] = useState<Color|null>(null);
  const [sweetness,setSweetness] = useState<Sweetness|null>(null);
  const [filtersOpen,setFiltersOpen] = useState(false);
  const [byGlass,setByGlass] = useState(false);
  const [priceBand,setPriceBand] = useState<"under10"|"10to15"|"over15"|null>(null);
  const [wineType,setWineType] = useState<"still"|"sparkling"|null>(null);
  const [grape,setGrape] = useState("");
  const [region,setRegion] = useState("");
  const [pairing,setPairing] = useState<Pairing|null>(null);
  const [body,setBody] = useState<Body|null>(null);
  const [selectedIndex,setSelectedIndex] = useState<number|null>(null);
  const touchStart = useRef<{x:number;y:number}|null>(null);
  const t = labels[lang];
  const modalText=wineModalCopy[lang];
  const localizeRegion=(value:string)=>value==="Magyarország"?t.hungary:value==="Italia"?t.italy:value;
  const localizeGrape=(value:string)=>value==="Cuvée fehér"?t.white:value==="Cuvée vörös"?t.red:value;
  useEffect(()=>{
    const allowed:Lang[]=["hu","en","de","it","es","he","fr","el","ar","ru","uk","hr","cs","ro","pl","pt","sk","zh","tr"];
    const fromUrl=new URLSearchParams(window.location.search).get("lang") as Lang|null;
    const saved=window.localStorage.getItem("ape-regina-language") as Lang|null;
    const preferred=fromUrl&&allowed.includes(fromUrl)?fromUrl:saved&&allowed.includes(saved)?saved:null;
    if(preferred) setLang(preferred);
  },[]);
  const changeLanguage=(next:Lang)=>{ setLang(next); window.localStorage.setItem("ape-regina-language",next); };
  const grapes=useMemo(()=>[...new Set(wines.map(grapeFor))].sort(),[]);
  const regions=useMemo(()=>[...new Set(wines.filter(wine=>!grape || grapeFor(wine)===grape).map(regionFor))].sort(),[grape]);
  const chooseGrape=(next:string)=>{
    setGrape(next);
    if(region && next && !wines.some(wine=>grapeFor(wine)===next && regionFor(wine)===region)) setRegion("");
  };
  const filtered = useMemo(() => wines.filter(wine => (!country || wine.country===country) && (!color || wine.color===color) && (!sweetness || wine.sweetness===sweetness) && (!byGlass || Boolean(wine.glass)) && (!priceBand || (priceBand==="under10"?wine.bottle<10000:priceBand==="10to15"?wine.bottle>=10000&&wine.bottle<=15000:wine.bottle>15000)) && (!wineType || (wineType==="sparkling"?wine.style==="sparkling":wine.style!=="sparkling")) && (!grape || grapeFor(wine)===grape) && (!region || regionFor(wine)===region) && (!pairing || pairingsFor(wine).includes(pairing)) && (!body || bodyFor(wine)===body)),[country,color,sweetness,byGlass,priceBand,wineType,grape,region,pairing,body]);
  const selected=selectedIndex===null?null:filtered[selectedIndex];
  const price = (value:number) => new Intl.NumberFormat("hu-HU").format(value);
  const activeCount=[country,color,sweetness,byGlass,priceBand,wineType,grape,region,pairing,body].filter(Boolean).length;
  const filtersActive = activeCount>0;
  const reset=()=>{setCountry(null);setColor(null);setSweetness(null);setByGlass(false);setPriceBand(null);setWineType(null);setGrape("");setRegion("");setPairing(null);setBody(null)};
  const pill = (selected:boolean,onClick:()=>void,label:string) => <button className={selected?"active":""} onClick={onClick} aria-pressed={selected}>{label}</button>;

  useEffect(()=>{
    if(selectedIndex===null) return;
    const onKeyDown=(event:KeyboardEvent)=>{
      if(event.key==="Escape") setSelectedIndex(null);
      if(event.key==="ArrowLeft") setSelectedIndex(current=>current!==null&&current>0?current-1:current);
      if(event.key==="ArrowRight") setSelectedIndex(current=>current!==null&&current<filtered.length-1?current+1:current);
    };
    document.body.classList.add("modal-open");
    window.addEventListener("keydown",onKeyDown);
    return()=>{document.body.classList.remove("modal-open");window.removeEventListener("keydown",onKeyDown)};
  },[selectedIndex,filtered.length]);
  useEffect(()=>{setSelectedIndex(null)},[country,color,sweetness,byGlass,priceBand,wineType,grape,region,pairing,body]);
  const handleTouchStart=(event:React.TouchEvent)=>{const touch=event.touches[0];touchStart.current={x:touch.clientX,y:touch.clientY}};
  const handleTouchEnd=(event:React.TouchEvent)=>{
    if(!touchStart.current||selectedIndex===null) return;
    const touch=event.changedTouches[0];
    const deltaX=touch.clientX-touchStart.current.x;
    const deltaY=touch.clientY-touchStart.current.y;
    touchStart.current=null;
    if(Math.abs(deltaX)<55||Math.abs(deltaX)<Math.abs(deltaY)*1.25) return;
    if(deltaX<0&&selectedIndex<filtered.length-1) setSelectedIndex(selectedIndex+1);
    if(deltaX>0&&selectedIndex>0) setSelectedIndex(selectedIndex-1);
  };

  const rtl=lang==="he"||lang==="ar";
  return <main className={`wine-page ${rtl?"rtl":""}`} dir={rtl?"rtl":"ltr"} lang={lang}>
    <header className="topbar">
      <a className="brand" href={`/?lang=${lang}`} aria-label="Ape Regina"><span className="bee">AR</span><span>APE REGINA</span></a>
      <LanguagePicker value={lang} onChange={changeLanguage}/>
    </header>
    <section className="hero wine-hero">
      <p>Ape Regina · Podmaniczky</p>
      <div className="menu-tabs" role="navigation" aria-label="Menu type">
        <a href={`/?lang=${lang}`}>{t.food}</a><a href={`/drinks?lang=${lang}`}>{t.drinks}</a><button className="active">{t.wine}</button>
      </div>
    </section>
    <section className="wine-shell">
      <button className="wine-filter-toggle" onClick={()=>setFiltersOpen(!filtersOpen)} aria-expanded={filtersOpen}><span><b>⌁</b>{t.filters}{activeCount>0&&<em>{activeCount}</em>}</span><span>{filtersOpen?"−":"+"}</span></button>
      {filtersOpen&&<div className="wine-filter-panel">
        <div className="wine-filter-row"><strong>{t.country}</strong><div>{pill(country===null,()=>setCountry(null),t.all)}{pill(country==="hu",()=>setCountry("hu"),t.hungary)}{pill(country==="it",()=>setCountry("it"),t.italy)}</div></div>
        <div className="wine-filter-row"><strong>{t.color}</strong><div>{pill(color===null,()=>setColor(null),t.all)}{pill(color==="white",()=>setColor("white"),t.white)}{pill(color==="rose",()=>setColor("rose"),t.rose)}{pill(color==="red",()=>setColor("red"),t.red)}</div></div>
        <div className="wine-filter-row"><strong>{t.sweetness}</strong><div>{pill(sweetness===null,()=>setSweetness(null),t.all)}{pill(sweetness==="dry",()=>setSweetness("dry"),t.dry)}{pill(sweetness==="sweet",()=>setSweetness("sweet"),t.sweet)}</div></div>
        <div className="wine-filter-row"><strong>{t.serving}</strong><div>{pill(byGlass,()=>setByGlass(!byGlass),t.byGlass)}</div></div>
        <div className="wine-filter-row"><strong>{t.price}</strong><div>{pill(priceBand==="under10",()=>setPriceBand(priceBand==="under10"?null:"under10"),"< 10 000 Ft")}{pill(priceBand==="10to15",()=>setPriceBand(priceBand==="10to15"?null:"10to15"),"10–15 000 Ft")}{pill(priceBand==="over15",()=>setPriceBand(priceBand==="over15"?null:"over15"),"> 15 000 Ft")}</div></div>
        <div className="wine-filter-row"><strong>{t.type}</strong><div>{pill(wineType==="still",()=>setWineType(wineType==="still"?null:"still"),t.still)}{pill(wineType==="sparkling",()=>setWineType(wineType==="sparkling"?null:"sparkling"),t.sparkling)}</div></div>
        <div className="wine-filter-row wine-select-row"><strong>{t.grape}</strong><select value={grape} onChange={e=>chooseGrape(e.target.value)}><option value="">{t.all}</option>{grapes.map(x=><option key={x} value={x}>{localizeGrape(x)}</option>)}</select></div>
        <div className="wine-filter-row wine-select-row"><strong>{t.region}</strong><select value={region} onChange={e=>setRegion(e.target.value)}><option value="">{t.all}</option>{regions.map(x=><option key={x} value={x}>{localizeRegion(x)}</option>)}</select></div>
        <div className="wine-filter-row"><strong>{t.pairing}</strong><div className="pairing-filter">{(["fish","meat","pasta","dessert"] as Pairing[]).map(item=><button key={item} className={pairing===item?"active pairing-filter-button":"pairing-filter-button"} onClick={()=>setPairing(pairing===item?null:item)} aria-pressed={pairing===item} aria-label={t[item]} title={t[item]}><span aria-hidden="true">{pairingIcons[item]}</span></button>)}</div></div>
        <div className="wine-filter-row"><strong>{t.body}</strong><div>{pill(body==="light",()=>setBody(body==="light"?null:"light"),t.light)}{pill(body==="full",()=>setBody(body==="full"?null:"full"),t.full)}</div></div>
      </div>}
      <div className="wine-results-head"><p><b>{filtered.length}</b> {t.results}</p>{filtersActive&&<button onClick={reset}>{t.clear}</button>}</div>
      <div className="wine-list">
        {filtered.map((wine,index)=><article className="wine-card" key={`${wine.name}-${wine.color}`}>
          <button className="wine-card-main" onClick={()=>setSelectedIndex(index)} aria-label={`${wine.name}. ${localizeRegion(regionFor(wine))}. ${localizeGrape(grapeFor(wine))}`}>
            <div className={`wine-color-dot ${wine.color}`} aria-hidden="true" />
            <div className="wine-info"><div className="wine-title-line"><h2>{wine.name}</h2></div><div className="wine-tags"><span>{localizeRegion(regionFor(wine))}</span><span>{localizeGrape(grapeFor(wine))}</span><span>{t[bodyFor(wine)]}</span>{wine.style&&<span>{t[wine.style]}</span>}{wine.bio&&<span>{t.bio}</span>}</div></div>
            <div className="wine-prices">{wine.glass&&<span aria-label={t.glass}><WineGlassIcon/><b>{price(wine.glass)} Ft</b></span>}<span aria-label={t.bottle}><BottleIcon/><b>{price(wine.bottle)} Ft</b></span></div>
            <span className="wine-expand" aria-hidden="true">+</span>
          </button>
        </article>)}
      </div>
    </section>
    {selected&&<div className="modal-backdrop" role="presentation" onMouseDown={event=>{if(event.target===event.currentTarget)setSelectedIndex(null)}}>
      <section className="wine-modal" role="dialog" aria-modal="true" aria-label={selected.name} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <button className="modal-close" onClick={()=>setSelectedIndex(null)} aria-label={modalText.close}>×</button>
        <div className={`wine-modal-photo ${selected.color}`}>
          {selected.image?<img src={selected.image} alt={`${selected.name} bottle`}/>:<div className="wine-bottle-placeholder" aria-hidden="true"><span/><b/></div>}
          <span>{localizeRegion(regionFor(selected))}</span>
        </div>
        <div className="wine-modal-content">
          <p className="modal-kicker">{t.wine}</p>
          <div className="wine-modal-title"><h2>{selected.name}</h2></div>
          <div className="wine-modal-tags"><span>{localizeRegion(regionFor(selected))}</span><span>{localizeGrape(grapeFor(selected))}</span><span>{t[selected.color]}</span><span>{t[selected.sweetness]}</span><span>{t[bodyFor(selected)]}</span>{selected.style&&<span>{t[selected.style]}</span>}{selected.bio&&<span>{t.bio}</span>}</div>
          <div className="wine-modal-description"><p><b>{t.region}:</b> {localizeRegion(regionFor(selected))}. <b>{t.grape}:</b> {localizeGrape(grapeFor(selected))}.</p><div className="pairing-display"><b>{t.pairing}:</b>{pairingsFor(selected).map(item=><span key={item} className="pairing-icon" role="img" aria-label={t[item]} title={t[item]}>{pairingIcons[item]}</span>)}</div></div>
          <div className="wine-modal-prices">{selected.glass&&<span><WineGlassIcon/><small>{t.glass}</small><b>{price(selected.glass)} Ft</b></span>}<span><BottleIcon/><small>{t.bottle}</small><b>{price(selected.bottle)} Ft</b></span></div>
          <div className="modal-nav wine-modal-nav">
            <button disabled={selectedIndex===0} onClick={()=>setSelectedIndex(current=>current!==null?current-1:current)}><b>←</b><span><small>{modalText.previous}</small>{selectedIndex!==null&&selectedIndex>0?filtered[selectedIndex-1].name:""}</span></button>
            <button disabled={selectedIndex===filtered.length-1} onClick={()=>setSelectedIndex(current=>current!==null?current+1:current)}><span><small>{modalText.next}</small>{selectedIndex!==null&&selectedIndex<filtered.length-1?filtered[selectedIndex+1].name:""}</span><b>→</b></button>
          </div>
        </div>
      </section>
    </div>}
    <ScrollToTop language={lang}/>
  </main>;
}

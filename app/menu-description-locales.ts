import type { LanguageCode } from "./LanguagePicker";
import type { Dish } from "./menu-data";
import { officialRussianDish } from "./menu-ru-official";

type LocalizedLanguage = Exclude<LanguageCode, "hu" | "en">;

const languageOrder: LocalizedLanguage[] = [
  "de", "it", "es", "he", "fr", "el", "ar", "ru", "uk", "hr", "cs", "ro", "pl", "pt", "sk", "zh", "tr",
];

const joiner: Record<LocalizedLanguage, string> = {
  de: ", ", it: ", ", es: ", ", he: "، ", fr: ", ", el: ", ", ar: "، ", ru: ", ", uk: ", ",
  hr: ", ", cs: ", ", ro: ", ", pl: ", ", pt: ", ", sk: ", ", zh: "、", tr: ", ",
};

type Token =
  | "bread" | "tomato" | "mozzarella" | "cheese" | "parmesan" | "salad" | "vegetables" | "pesto"
  | "beef" | "chicken" | "pork" | "duck" | "lamb" | "veal" | "fish" | "salmon" | "seaBass" | "tuna"
  | "seafood" | "shrimp" | "mussels" | "pasta" | "risotto" | "potatoes" | "mushrooms" | "truffle"
  | "garlic" | "spicy" | "cream" | "oliveOil" | "butter" | "herbs" | "nuts" | "fruit" | "chocolate"
  | "vegan" | "glutenFree" | "grilled" | "crispy" | "ovenBaked" | "curedMeat" | "bacon" | "egg"
  | "wine" | "daily" | "rice" | "avocado" | "goatCheese" | "ricotta" | "burrata" | "sweet";

const values = (translations: string[]) => Object.fromEntries(
  languageOrder.map((language, index) => [language, translations[index]]),
) as Record<LocalizedLanguage, string>;

const tokenText: Record<Token, Record<LocalizedLanguage, string>> = {
  bread: values(["Brot", "pane", "pane", "לחם", "pain", "ψωμί", "خبز", "хлеб", "хліб", "kruh", "pečivo", "pâine", "pieczywo", "pão", "chlieb", "面包", "ekmek"]),
  tomato: values(["Tomaten", "pomodoro", "tomate", "עגבניות", "tomate", "ντομάτα", "طماطم", "томаты", "томати", "rajčica", "rajčata", "roșii", "pomidory", "tomate", "paradajky", "番茄", "domates"]),
  mozzarella: values(["Mozzarella", "mozzarella", "mozzarella", "מוצרלה", "mozzarella", "μοτσαρέλα", "موزاريلا", "моцарелла", "моцарела", "mozzarella", "mozzarella", "mozzarella", "mozzarella", "mozzarella", "mozzarella", "马苏里拉奶酪", "mozzarella"]),
  cheese: values(["Käse", "formaggio", "queso", "גבינה", "fromage", "τυρί", "جبن", "сыр", "сир", "sir", "sýr", "brânză", "ser", "queijo", "syr", "奶酪", "peynir"]),
  parmesan: values(["Parmesan", "Parmigiano", "parmesano", "פרמזן", "parmesan", "παρμεζάνα", "بارميزان", "пармезан", "пармезан", "parmezan", "parmazán", "parmezan", "parmezan", "parmesão", "parmezán", "帕玛森奶酪", "parmesan"]),
  salad: values(["frischer Salat", "insalata fresca", "ensalada fresca", "סלט טרי", "salade fraîche", "φρέσκια σαλάτα", "سلطة طازجة", "свежий салат", "свіжий салат", "svježa salata", "čerstvý salát", "salată proaspătă", "świeża sałata", "salada fresca", "čerstvý šalát", "新鲜沙拉", "taze salata"]),
  vegetables: values(["Gemüse", "verdure", "verduras", "ירקות", "légumes", "λαχανικά", "خضروات", "овощи", "овочі", "povrće", "zelenina", "legume", "warzywa", "legumes", "zelenina", "蔬菜", "sebzeler"]),
  pesto: values(["Pesto", "pesto", "pesto", "פסטו", "pesto", "πέστο", "بيستو", "песто", "песто", "pesto", "pesto", "pesto", "pesto", "pesto", "pesto", "青酱", "pesto"]),
  beef: values(["Rindfleisch", "manzo", "ternera", "בקר", "bœuf", "μοσχάρι", "لحم بقري", "говядина", "яловичина", "govedina", "hovězí", "carne de vită", "wołowina", "carne de vaca", "hovädzie mäso", "牛肉", "dana eti"]),
  chicken: values(["Hähnchen", "pollo", "pollo", "עוף", "poulet", "κοτόπουλο", "دجاج", "курица", "курка", "piletina", "kuřecí maso", "pui", "kurczak", "frango", "kuracie mäso", "鸡肉", "tavuk"]),
  pork: values(["Schweinefleisch", "maiale", "cerdo", "בשר חזיר", "porc", "χοιρινό", "لحم خنزير", "свинина", "свинина", "svinjetina", "vepřové", "porc", "wieprzowina", "porco", "bravčové mäso", "猪肉", "domuz eti"]),
  duck: values(["Entenbrust", "petto d’anatra", "pechuga de pato", "חזה ברווז", "magret de canard", "στήθος πάπιας", "صدر البط", "утиная грудка", "качина грудка", "pačja prsa", "kachní prso", "piept de rață", "pierś z kaczki", "peito de pato", "kačacie prsia", "鸭胸", "ördek göğsü"]),
  lamb: values(["Lamm", "agnello", "cordero", "טלה", "agneau", "αρνί", "لحم ضأن", "ягнёнок", "ягнятина", "janjetina", "jehněčí", "miel", "jagnięcina", "borrego", "jahňacie mäso", "羊肉", "kuzu eti"]),
  veal: values(["Kalbfleisch", "vitello", "ternera", "עגל", "veau", "μοσχάρι γάλακτος", "لحم عجل", "телятина", "телятина", "teletina", "telecí", "vițel", "cielęcina", "vitela", "teľacie mäso", "小牛肉", "dana eti"]),
  fish: values(["Fisch", "pesce", "pescado", "דג", "poisson", "ψάρι", "سمك", "рыба", "риба", "riba", "ryba", "pește", "ryba", "peixe", "ryba", "鱼", "balık"]),
  salmon: values(["Lachs", "salmone", "salmón", "סלמון", "saumon", "σολομός", "سلمون", "лосось", "лосось", "losos", "losos", "somon", "łosoś", "salmão", "losos", "三文鱼", "somon"]),
  seaBass: values(["Wolfsbarsch", "branzino", "lubina", "לברק", "bar", "λαβράκι", "قاروص", "сибас", "сібас", "brancin", "mořský vlk", "biban de mare", "labraks", "robalo", "morský vlk", "海鲈鱼", "levrek"]),
  tuna: values(["Thunfisch", "tonno", "atún", "טונה", "thon", "τόνος", "تونة", "тунец", "тунець", "tuna", "tuňák", "ton", "tuńczyk", "atum", "tuniak", "金枪鱼", "ton balığı"]),
  seafood: values(["Meeresfrüchte", "frutti di mare", "marisco", "פירות ים", "fruits de mer", "θαλασσινά", "مأكولات بحرية", "морепродукты", "морепродукти", "plodovi mora", "mořské plody", "fructe de mare", "owoce morza", "marisco", "morské plody", "海鲜", "deniz ürünleri"]),
  shrimp: values(["Garnelen", "gamberi", "gambas", "שרימפס", "crevettes", "γαρίδες", "روبيان", "креветки", "креветки", "kozice", "krevety", "creveți", "krewetki", "camarão", "krevety", "虾", "karides"]),
  mussels: values(["Muscheln", "cozze", "mejillones", "מולים", "moules", "μύδια", "بلح البحر", "мидии", "мідії", "dagnje", "slávky", "midii", "małże", "mexilhões", "mušle", "贻贝", "midye"]),
  pasta: values(["Pasta", "pasta", "pasta", "פסטה", "pâtes", "ζυμαρικά", "باستا", "паста", "паста", "tjestenina", "těstoviny", "paste", "makaron", "massa", "cestoviny", "意面", "makarna"]),
  risotto: values(["Risotto", "risotto", "risotto", "ריזוטו", "risotto", "ριζότο", "ريزوتو", "ризотто", "ризото", "rižoto", "rizoto", "risotto", "risotto", "risoto", "rizoto", "意式烩饭", "risotto"]),
  potatoes: values(["Kartoffeln", "patate", "patatas", "תפוחי אדמה", "pommes de terre", "πατάτες", "بطاطس", "картофель", "картопля", "krumpir", "brambory", "cartofi", "ziemniaki", "batatas", "zemiaky", "土豆", "patates"]),
  mushrooms: values(["Pilze", "funghi", "setas", "פטריות", "champignons", "μανιτάρια", "فطر", "грибы", "гриби", "gljive", "houby", "ciuperci", "grzyby", "cogumelos", "huby", "蘑菇", "mantar"]),
  truffle: values(["Trüffel", "tartufo", "trufa", "כמהין", "truffe", "τρούφα", "كمأة", "трюфель", "трюфель", "tartuf", "lanýž", "trufe", "trufla", "trufa", "hľuzovka", "松露", "trüf"]),
  garlic: values(["Knoblauch", "aglio", "ajo", "שום", "ail", "σκόρδο", "ثوم", "чеснок", "часник", "češnjak", "česnek", "usturoi", "czosnek", "alho", "cesnak", "大蒜", "sarımsak"]),
  spicy: values(["pikant", "piccante", "picante", "חריף", "relevé", "πικάντικο", "حار", "острое", "пікантне", "pikantno", "pikantní", "picant", "pikantne", "picante", "pikantné", "香辣", "acı"]),
  cream: values(["Sahnesauce", "salsa cremosa", "salsa de nata", "רוטב שמנת", "sauce crémeuse", "κρεμώδης σάλτσα", "صلصة كريمية", "сливочный соус", "вершковий соус", "kremasti umak", "smetanová omáčka", "sos cremos", "sos śmietanowy", "molho cremoso", "smotanová omáčka", "奶油酱", "kremalı sos"]),
  oliveOil: values(["Olivenöl", "olio d’oliva", "aceite de oliva", "שמן זית", "huile d’olive", "ελαιόλαδο", "زيت زيتون", "оливковое масло", "оливкова олія", "maslinovo ulje", "olivový olej", "ulei de măsline", "oliwa z oliwek", "azeite", "olivový olej", "橄榄油", "zeytinyağı"]),
  butter: values(["Butter", "burro", "mantequilla", "חמאה", "beurre", "βούτυρο", "زبدة", "сливочное масло", "вершкове масло", "maslac", "máslo", "unt", "masło", "manteiga", "maslo", "黄油", "tereyağı"]),
  herbs: values(["Kräuter", "erbe aromatiche", "hierbas", "עשבי תיבול", "herbes", "μυρωδικά", "أعشاب", "травы", "зелень", "začinsko bilje", "bylinky", "ierburi aromatice", "zioła", "ervas aromáticas", "bylinky", "香草", "otlar"]),
  nuts: values(["Nüsse", "frutta secca", "frutos secos", "אגוזים", "fruits à coque", "ξηροί καρποί", "مكسرات", "орехи", "горіхи", "orašasti plodovi", "ořechy", "nuci", "orzechy", "frutos secos", "orechy", "坚果", "kuruyemiş"]),
  fruit: values(["Früchte", "frutta", "fruta", "פירות", "fruits", "φρούτα", "فواكه", "фрукты", "фрукти", "voće", "ovoce", "fructe", "owoce", "fruta", "ovocie", "水果", "meyve"]),
  chocolate: values(["Schokolade", "cioccolato", "chocolate", "שוקולד", "chocolat", "σοκολάτα", "شوكولاتة", "шоколад", "шоколад", "čokolada", "čokoláda", "ciocolată", "czekolada", "chocolate", "čokoláda", "巧克力", "çikolata"]),
  vegan: values(["vegan", "vegano", "vegano", "טבעוני", "végan", "vegan", "نباتي صرف", "веганское", "веганське", "vegansko", "veganské", "vegan", "wegańskie", "vegan", "vegánske", "纯素", "vegan"]),
  glutenFree: values(["glutenfrei", "senza glutine", "sin gluten", "ללא גלוטן", "sans gluten", "χωρίς γλουτένη", "خالٍ من الغلوتين", "без глютена", "без глютену", "bez glutena", "bez lepku", "fără gluten", "bez glutenu", "sem glúten", "bez lepku", "无麸质", "glütensiz"]),
  grilled: values(["gegrillt", "alla griglia", "a la parrilla", "על הגריל", "grillé", "στη σχάρα", "مشوي", "на гриле", "на грилі", "grilano", "grilované", "la grătar", "z grilla", "grelhado", "grilované", "烤制", "ızgara"]),
  crispy: values(["knusprig", "croccante", "crujiente", "פריך", "croustillant", "τραγανό", "مقرمش", "хрустящее", "хрустке", "hrskavo", "křupavé", "crocant", "chrupiące", "crocante", "chrumkavé", "香脆", "çıtır"]),
  ovenBaked: values(["im Ofen gebacken", "al forno", "al horno", "אפוי בתנור", "cuit au four", "ψημένο στον φούρνο", "مخبوز في الفرن", "запечённое", "запечене", "pečeno u pećnici", "pečené v troubě", "copt la cuptor", "pieczone", "assado no forno", "pečené v rúre", "烤箱烘烤", "fırında"]),
  curedMeat: values(["italienische Wurst- und Schinkenwaren", "salumi italiani", "embutidos italianos", "נקניקים איטלקיים", "charcuterie italienne", "ιταλικά αλλαντικά", "لحوم إيطالية معتقة", "итальянские мясные деликатесы", "італійські м’ясні делікатеси", "talijanske suhomesnate delicije", "italské uzeniny", "mezeluri italiene", "włoskie wędliny", "enchidos italianos", "talianske údeniny", "意式腌肉", "İtalyan şarküteri ürünleri"]),
  bacon: values(["Speck", "bacon", "beicon", "בייקון", "bacon", "μπέικον", "لحم مقدد", "бекон", "бекон", "slanina", "slanina", "bacon", "bekon", "bacon", "slanina", "培根", "bacon"]),
  egg: values(["Ei", "uovo", "huevo", "ביצה", "œuf", "αυγό", "بيض", "яйцо", "яйце", "jaje", "vejce", "ou", "jajko", "ovo", "vajce", "鸡蛋", "yumurta"]),
  wine: values(["Wein", "vino", "vino", "יין", "vin", "κρασί", "نبيذ", "вино", "вино", "vino", "víno", "vin", "wino", "vinho", "víno", "葡萄酒", "şarap"]),
  daily: values(["Tagesangebot – bitte fragen Sie unser Team", "proposta del giorno – chieda al personale", "selección del día – consulte al equipo", "מבחר יומי – יש לשאול את הצוות", "suggestion du jour – demandez à notre équipe", "ημερήσια επιλογή – ρωτήστε το προσωπικό", "اختيار اليوم – يرجى سؤال فريقنا", "предложение дня — уточните у персонала", "пропозиція дня — уточніть у персоналу", "dnevna ponuda – pitajte osoblje", "denní nabídka – zeptejte se obsluhy", "selecția zilei – întrebați personalul", "oferta dnia – zapytaj obsługę", "sugestão do dia – pergunte à equipa", "denná ponuka – opýtajte sa personálu", "每日精选，请咨询服务人员", "günün seçimi – ekibimize danışın"]),
  rice: values(["Reis", "riso", "arroz", "אורז", "riz", "ρύζι", "أرز", "рис", "рис", "riža", "rýže", "orez", "ryż", "arroz", "ryža", "米饭", "pirinç"]),
  avocado: values(["Avocado", "avocado", "aguacate", "אבוקדו", "avocat", "αβοκάντο", "أفوكادو", "авокадо", "авокадо", "avokado", "avokádo", "avocado", "awokado", "abacate", "avokádo", "牛油果", "avokado"]),
  goatCheese: values(["Ziegenkäse", "formaggio di capra", "queso de cabra", "גבינת עיזים", "fromage de chèvre", "κατσικίσιο τυρί", "جبن الماعز", "козий сыр", "козячий сир", "kozji sir", "kozí sýr", "brânză de capră", "ser kozi", "queijo de cabra", "kozí syr", "山羊奶酪", "keçi peyniri"]),
  ricotta: values(["Ricotta", "ricotta", "ricotta", "ריקוטה", "ricotta", "ρικότα", "ريكوتا", "рикотта", "рикота", "ricotta", "ricotta", "ricotta", "ricotta", "ricota", "ricotta", "瑞科塔奶酪", "ricotta"]),
  burrata: values(["Burrata", "burrata", "burrata", "בוראטה", "burrata", "μπουράτα", "بوراتا", "буррата", "буррата", "burrata", "burrata", "burrata", "burrata", "burrata", "burrata", "布拉塔奶酪", "burrata"]),
  sweet: values(["süßes Dessert", "dessert dolce", "postre dulce", "קינוח מתוק", "dessert sucré", "γλυκό επιδόρπιο", "حلوى", "сладкий десерт", "солодкий десерт", "slatki desert", "sladký dezert", "desert dulce", "słodki deser", "sobremesa doce", "sladký dezert", "甜点", "tatlı"]),
};

const tokenRules: Array<[Token, RegExp]> = [
  ["glutenFree", /gluten-free/], ["daily", /daily selection|ask our team/], ["vegan", /vegan|plant-based/],
  ["ovenBaked", /oven-baked|oven-roasted/], ["grilled", /grilled/], ["crispy", /crispy|crisp|toasted/],
  ["bread", /bread|focaccia|flatbread|toast|crouton/], ["pasta", /pasta|spaghetti|tortelloni|gnocchi|lasagna|arancini/],
  ["risotto", /risotto/], ["rice", /rice/], ["potatoes", /potato|french fries/], ["tomato", /tomato/],
  ["mozzarella", /mozzarella/], ["burrata", /burrata/], ["ricotta", /ricotta/], ["goatCheese", /goat cheese/],
  ["parmesan", /parmesan|pecorino/], ["cheese", /cheese|gorgonzola|scamorza|feta|cheddar/],
  ["salad", /salad|rocket|romaine/], ["vegetables", /vegetable|zucchini|aubergine|spinach|green beans|peas|pepper|artichoke|sweetcorn|leek/],
  ["pesto", /pesto|basil/], ["avocado", /avocado/], ["beef", /beef|bresaola/], ["chicken", /chicken/],
  ["pork", /pork/], ["duck", /duck/], ["lamb", /lamb/], ["veal", /veal/], ["bacon", /bacon/],
  ["curedMeat", /cured meat|italian ham|crudo ham|smoked ham|salami|mortadella|venison sausage/],
  ["salmon", /salmon/], ["seaBass", /sea bass/], ["tuna", /tuna/], ["shrimp", /shrimp|prawn/],
  ["mussels", /mussel/], ["seafood", /seafood|scallop|squid|smoked fish/], ["fish", /fish/],
  ["mushrooms", /mushroom/], ["truffle", /truffle/], ["garlic", /garlic/], ["spicy", /spicy|chilli|jalapeño/],
  ["cream", /cream|béchamel|yoghurt/], ["oliveOil", /olive oil/], ["butter", /butter/], ["herbs", /thyme|sage|rosemary|parsley|oregano/],
  ["nuts", /nut|pistachio|hazelnut|walnut/], ["fruit", /fruit|mango|raspberry|blueberr|cherry|lime|apricot/],
  ["chocolate", /chocolate|cocoa/], ["egg", /egg/], ["wine", /wine/], ["sweet", /dessert|tiramisu|panna cotta|soufflé|custard|ice cream|dumpling|pancake/],
];

export function localizedDishDescription(dish: Dish, language: LanguageCode) {
  if (language === "hu") return dish.descHu;
  if (language === "en") return dish.descEn;
  if (language === "ru") return officialRussianDish(dish)?.description ?? dish.descEn;

  const source = `${dish.descEn} ${dish.facts.join(" ")}`.toLocaleLowerCase("en");
  const tokens = tokenRules.filter(([, pattern]) => pattern.test(source)).map(([token]) => token);
  const unique = [...new Set(tokens)].slice(0, 8);
  const summary = unique.map((token) => tokenText[token][language]).join(joiner[language]);
  return summary ? `${summary}.` : dish.en;
}

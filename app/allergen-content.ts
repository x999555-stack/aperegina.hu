import type { LanguageCode } from "./LanguagePicker";
import type { OfficialAllergenId } from "./menu-allergens-official";

type LegendCopy = {
  title: string;
  intro: string;
  contains: string;
  warning: string;
  products: string;
  gluten: string;
  nuts: string;
  sulphites: string;
};

export const allergenLegendCopy: Record<LanguageCode, LegendCopy> = {
  hu: {
    title: "Allergén jelölések",
    intro: "Az étlapon az alábbi hivatalos jelöléseket használjuk.",
    contains: "Allergének",
    warning: "A jelölések a nyomtatott étlap adatai alapján készültek. Konyhánkban a keresztszennyeződés nem zárható ki; súlyos allergia esetén rendelés előtt feltétlenül egyeztess kollégáinkkal.",
    products: "és a belőle készült termékek",
    gluten: "Glutént tartalmazó gabonafélék, azaz búza, rozs, árpa, zab, illetve hibridizált fajtáik, valamint a belőlük készült termékek.",
    nuts: "Diófélék: mandula, mogyoró, dió, kesudió, pekándió, brazil dió, pisztácia, makadámia- vagy queenslandi dió, valamint a belőlük készült termékek.",
    sulphites: "Kén-dioxid és szulfitok, SO₂-ben kifejezve, 10 mg/kg vagy 10 mg/liter összkoncentrációt meghaladó mennyiségben.",
  },
  en: {
    title: "Allergen marks",
    intro: "The official marks below are used throughout the menu.",
    contains: "Allergens",
    warning: "The marks follow the printed menu. Cross-contact cannot be excluded in our kitchen; if you have a severe allergy, please speak to our team before ordering.",
    products: "and products thereof",
    gluten: "Cereals containing gluten, i.e. wheat, rye, barley, oats and their hybridised varieties, and products derived from them.",
    nuts: "Nuts: almonds, hazelnuts, walnuts, cashews, pecans, Brazil nuts, pistachios, macadamia or Queensland nuts, and products derived from them.",
    sulphites: "Sulphur dioxide and sulphites, expressed as SO₂, in concentrations above 10 mg/kg or 10 mg/litre.",
  },
  de: {
    title: "Allergenkennzeichnung",
    intro: "Im Menü werden die folgenden offiziellen Symbole verwendet.",
    contains: "Allergene",
    warning: "Die Kennzeichnung entspricht der gedruckten Speisekarte. Kreuzkontakt kann in unserer Küche nicht ausgeschlossen werden; bei schweren Allergien sprechen Sie bitte vor der Bestellung mit unserem Team.",
    products: "und daraus gewonnene Erzeugnisse",
    gluten: "Glutenhaltiges Getreide, nämlich Weizen, Roggen, Gerste, Hafer und deren Hybridstämme, sowie daraus gewonnene Erzeugnisse.",
    nuts: "Schalenfrüchte: Mandeln, Haselnüsse, Walnüsse, Kaschunüsse, Pekannüsse, Paranüsse, Pistazien, Macadamia- oder Queenslandnüsse sowie daraus gewonnene Erzeugnisse.",
    sulphites: "Schwefeldioxid und Sulfite, ausgedrückt als SO₂, in Konzentrationen von mehr als 10 mg/kg oder 10 mg/Liter.",
  },
  it: {
    title: "Indicazione degli allergeni",
    intro: "Nel menù utilizziamo i seguenti simboli ufficiali.",
    contains: "Allergeni",
    warning: "Le indicazioni corrispondono al menù stampato. Non è possibile escludere contaminazioni crociate; in caso di allergia grave, informi il personale prima di ordinare.",
    products: "e prodotti derivati",
    gluten: "Cereali contenenti glutine, cioè grano, segale, orzo, avena e i loro ceppi ibridati, nonché prodotti derivati.",
    nuts: "Frutta a guscio: mandorle, nocciole, noci, anacardi, noci pecan, noci del Brasile, pistacchi, noci macadamia o del Queensland e prodotti derivati.",
    sulphites: "Anidride solforosa e solfiti, espressi come SO₂, in concentrazioni superiori a 10 mg/kg o 10 mg/litro.",
  },
  es: {
    title: "Identificación de alérgenos",
    intro: "En el menú se utilizan los siguientes símbolos oficiales.",
    contains: "Alérgenos",
    warning: "La información corresponde a la carta impresa. No se puede excluir el contacto cruzado; en caso de alergia grave, informe al personal antes de pedir.",
    products: "y productos derivados",
    gluten: "Cereales con gluten: trigo, centeno, cebada, avena y sus variedades híbridas, así como productos derivados.",
    nuts: "Frutos de cáscara: almendras, avellanas, nueces, anacardos, pacanas, nueces de Brasil, pistachos, macadamias o nueces de Queensland y productos derivados.",
    sulphites: "Dióxido de azufre y sulfitos, expresados como SO₂, en concentraciones superiores a 10 mg/kg o 10 mg/litro.",
  },
  he: {
    title: "סימון אלרגנים",
    intro: "בתפריט מופיעים הסמלים הרשמיים הבאים.",
    contains: "אלרגנים",
    warning: "הסימונים תואמים לתפריט המודפס. לא ניתן לשלול מגע צולב במטבח; במקרה של אלרגיה חמורה יש לעדכן את הצוות לפני ההזמנה.",
    products: "ומוצרים המופקים מהם",
    gluten: "דגנים המכילים גלוטן: חיטה, שיפון, שעורה, שיבולת שועל והזנים המוכלאים שלהם, ומוצרים המופקים מהם.",
    nuts: "אגוזים: שקדים, אגוזי לוז, אגוזי מלך, קשיו, פקאן, אגוזי ברזיל, פיסטוקים, מקדמיה או אגוזי קווינסלנד, ומוצרים המופקים מהם.",
    sulphites: "גופרית דו־חמצנית וסולפיטים, מבוטאים כ־SO₂, בריכוז העולה על 10 מ״ג/ק״ג או 10 מ״ג/ליטר.",
  },
  fr: {
    title: "Indication des allergènes",
    intro: "Les pictogrammes officiels suivants sont utilisés sur la carte.",
    contains: "Allergènes",
    warning: "Les indications suivent la carte imprimée. Les contaminations croisées ne peuvent être exclues ; en cas d’allergie sévère, prévenez notre équipe avant de commander.",
    products: "et produits dérivés",
    gluten: "Céréales contenant du gluten : blé, seigle, orge, avoine et leurs souches hybridées, ainsi que les produits dérivés.",
    nuts: "Fruits à coque : amandes, noisettes, noix, noix de cajou, noix de pécan, noix du Brésil, pistaches, noix de macadamia ou du Queensland et produits dérivés.",
    sulphites: "Anhydride sulfureux et sulfites, exprimés en SO₂, à des concentrations supérieures à 10 mg/kg ou 10 mg/litre.",
  },
  el: {
    title: "Σήμανση αλλεργιογόνων",
    intro: "Στο μενού χρησιμοποιούνται τα ακόλουθα επίσημα σύμβολα.",
    contains: "Αλλεργιογόνα",
    warning: "Η σήμανση ακολουθεί το έντυπο μενού. Δεν μπορεί να αποκλειστεί η διασταυρούμενη επαφή· σε σοβαρή αλλεργία ενημερώστε το προσωπικό πριν παραγγείλετε.",
    products: "και προϊόντα τους",
    gluten: "Δημητριακά που περιέχουν γλουτένη: σιτάρι, σίκαλη, κριθάρι, βρώμη και υβριδικές ποικιλίες τους, καθώς και προϊόντα τους.",
    nuts: "Ξηροί καρποί: αμύγδαλα, φουντούκια, καρύδια, κάσιους, πεκάν, βραζιλιάνικα φιστίκια, φιστίκια Αιγίνης, μακαντάμια ή Queensland και προϊόντα τους.",
    sulphites: "Διοξείδιο του θείου και θειώδη, εκφρασμένα ως SO₂, σε συγκεντρώσεις άνω των 10 mg/kg ή 10 mg/λίτρο.",
  },
  ar: {
    title: "رموز مسببات الحساسية",
    intro: "تُستخدم الرموز الرسمية التالية في القائمة.",
    contains: "مسببات الحساسية",
    warning: "تتبع الرموز القائمة المطبوعة. لا يمكن استبعاد التلامس العرضي في المطبخ؛ في حال الحساسية الشديدة يرجى إبلاغ فريقنا قبل الطلب.",
    products: "والمنتجات المشتقة منها",
    gluten: "حبوب تحتوي على الغلوتين: القمح والجاودار والشعير والشوفان وسلالاتها المهجنة، والمنتجات المشتقة منها.",
    nuts: "المكسرات: اللوز والبندق والجوز والكاجو والبيكان والجوز البرازيلي والفستق والمكاديميا أو جوز كوينزلاند، والمنتجات المشتقة منها.",
    sulphites: "ثاني أكسيد الكبريت والكبريتيت، محسوبة بصيغة SO₂، بتركيز يزيد على 10 ملغ/كغ أو 10 ملغ/لتر.",
  },
  ru: {
    title: "Обозначения аллергенов",
    intro: "В меню используются следующие официальные значки.",
    contains: "Аллергены",
    warning: "Маркировка соответствует печатному меню. На кухне нельзя полностью исключить перекрёстный контакт; при тяжёлой аллергии обязательно предупредите сотрудника до заказа.",
    products: "и продукты их переработки",
    gluten: "Злаки, содержащие глютен: пшеница, рожь, ячмень, овёс и их гибридные сорта, а также продукты их переработки.",
    nuts: "Орехи: миндаль, фундук, грецкий орех, кешью, пекан, бразильский орех, фисташки, макадамия или квинслендский орех и продукты их переработки.",
    sulphites: "Диоксид серы и сульфиты в пересчёте на SO₂ в концентрации свыше 10 мг/кг или 10 мг/л.",
  },
  uk: {
    title: "Позначення алергенів",
    intro: "У меню використовуються такі офіційні значки.",
    contains: "Алергени",
    warning: "Маркування відповідає друкованому меню. На кухні неможливо повністю виключити перехресний контакт; у разі тяжкої алергії обов’язково попередьте персонал до замовлення.",
    products: "і продукти їх переробки",
    gluten: "Злаки, що містять глютен: пшениця, жито, ячмінь, овес та їхні гібридні сорти, а також продукти їх переробки.",
    nuts: "Горіхи: мигдаль, фундук, волоський горіх, кеш’ю, пекан, бразильський горіх, фісташки, макадамія або квінслендський горіх і продукти їх переробки.",
    sulphites: "Діоксид сірки та сульфіти в перерахунку на SO₂ у концентрації понад 10 мг/кг або 10 мг/л.",
  },
  hr: {
    title: "Oznake alergena",
    intro: "U jelovniku se koriste sljedeći službeni simboli.",
    contains: "Alergeni",
    warning: "Oznake odgovaraju tiskanom jelovniku. Križni kontakt u kuhinji ne može se isključiti; kod teške alergije obavijestite osoblje prije naručivanja.",
    products: "i proizvodi od njih",
    gluten: "Žitarice koje sadrže gluten: pšenica, raž, ječam, zob i njihovi hibridi te proizvodi od njih.",
    nuts: "Orašasti plodovi: bademi, lješnjaci, orasi, indijski oraščići, pekan orasi, brazilski orasi, pistacije, makadamija ili Queensland orasi i proizvodi od njih.",
    sulphites: "Sumporov dioksid i sulfiti, izraženi kao SO₂, u koncentraciji većoj od 10 mg/kg ili 10 mg/l.",
  },
  cs: {
    title: "Označení alergenů",
    intro: "V jídelním lístku používáme následující oficiální symboly.",
    contains: "Alergeny",
    warning: "Označení odpovídá tištěnému menu. Křížový kontakt v kuchyni nelze vyloučit; při závažné alergii informujte personál před objednáním.",
    products: "a výrobky z nich",
    gluten: "Obiloviny obsahující lepek: pšenice, žito, ječmen, oves a jejich hybridní odrůdy a výrobky z nich.",
    nuts: "Skořápkové plody: mandle, lískové ořechy, vlašské ořechy, kešu, pekany, para ořechy, pistácie, makadamové nebo queenslandské ořechy a výrobky z nich.",
    sulphites: "Oxid siřičitý a siřičitany, vyjádřené jako SO₂, v koncentraci vyšší než 10 mg/kg nebo 10 mg/l.",
  },
  ro: {
    title: "Marcarea alergenilor",
    intro: "În meniu folosim următoarele simboluri oficiale.",
    contains: "Alergeni",
    warning: "Marcajele corespund meniului tipărit. Contactul încrucișat nu poate fi exclus; în caz de alergie severă, informați personalul înainte de comandă.",
    products: "și produse derivate",
    gluten: "Cereale care conțin gluten: grâu, secară, orz, ovăz și soiurile lor hibridizate, precum și produse derivate.",
    nuts: "Fructe cu coajă: migdale, alune de pădure, nuci, caju, nuci pecan, nuci braziliene, fistic, nuci de macadamia sau Queensland și produse derivate.",
    sulphites: "Dioxid de sulf și sulfiți, exprimați ca SO₂, în concentrații de peste 10 mg/kg sau 10 mg/litru.",
  },
  pl: {
    title: "Oznaczenia alergenów",
    intro: "W menu stosujemy następujące oficjalne symbole.",
    contains: "Alergeny",
    warning: "Oznaczenia są zgodne z drukowanym menu. Nie można wykluczyć kontaktu krzyżowego; przy silnej alergii poinformuj personel przed złożeniem zamówienia.",
    products: "i produkty pochodne",
    gluten: "Zboża zawierające gluten: pszenica, żyto, jęczmień, owies i ich odmiany hybrydowe oraz produkty pochodne.",
    nuts: "Orzechy: migdały, orzechy laskowe, włoskie, nerkowce, pekany, brazylijskie, pistacje, makadamia lub Queensland oraz produkty pochodne.",
    sulphites: "Dwutlenek siarki i siarczyny, wyrażone jako SO₂, w stężeniu powyżej 10 mg/kg lub 10 mg/l.",
  },
  pt: {
    title: "Identificação de alergénios",
    intro: "No menu utilizamos os seguintes símbolos oficiais.",
    contains: "Alergénios",
    warning: "A identificação corresponde ao menu impresso. Não é possível excluir contacto cruzado; em caso de alergia grave, informe a equipa antes de pedir.",
    products: "e produtos derivados",
    gluten: "Cereais com glúten: trigo, centeio, cevada, aveia e respetivas variedades híbridas, bem como produtos derivados.",
    nuts: "Frutos de casca rija: amêndoas, avelãs, nozes, cajus, nozes-pecã, castanhas-do-brasil, pistácios, macadâmias ou nozes de Queensland e produtos derivados.",
    sulphites: "Dióxido de enxofre e sulfitos, expressos em SO₂, em concentrações superiores a 10 mg/kg ou 10 mg/litro.",
  },
  sk: {
    title: "Označenie alergénov",
    intro: "V jedálnom lístku používame nasledujúce oficiálne symboly.",
    contains: "Alergény",
    warning: "Označenie zodpovedá tlačenému menu. Krížový kontakt v kuchyni nemožno vylúčiť; pri závažnej alergii informujte personál pred objednaním.",
    products: "a výrobky z nich",
    gluten: "Obilniny obsahujúce lepok: pšenica, raž, jačmeň, ovos a ich hybridné odrody a výrobky z nich.",
    nuts: "Orechy: mandle, lieskové orechy, vlašské orechy, kešu, pekanové orechy, para orechy, pistácie, makadamové alebo queenslandské orechy a výrobky z nich.",
    sulphites: "Oxid siričitý a siričitany, vyjadrené ako SO₂, v koncentrácii vyššej ako 10 mg/kg alebo 10 mg/l.",
  },
  zh: {
    title: "过敏原标识",
    intro: "菜单中使用以下官方图标。",
    contains: "过敏原",
    warning: "标识依据印刷版菜单。厨房内无法完全避免交叉接触；如有严重过敏，请在点餐前告知工作人员。",
    products: "及其制品",
    gluten: "含麸质谷物：小麦、黑麦、大麦、燕麦及其杂交品种，以及由其制成的产品。",
    nuts: "坚果：杏仁、榛子、核桃、腰果、碧根果、巴西坚果、开心果、夏威夷果或昆士兰坚果及其制品。",
    sulphites: "二氧化硫和亚硫酸盐（以 SO₂ 计），浓度超过 10 毫克/千克或 10 毫克/升。",
  },
  tr: {
    title: "Alerjen işaretleri",
    intro: "Menüde aşağıdaki resmî simgeler kullanılır.",
    contains: "Alerjenler",
    warning: "İşaretler basılı menüye uygundur. Mutfağımızda çapraz temas tamamen önlenemez; ciddi alerjiniz varsa sipariş vermeden önce ekibimizi bilgilendirin.",
    products: "ve bunlardan elde edilen ürünler",
    gluten: "Glüten içeren tahıllar: buğday, çavdar, arpa, yulaf ve bunların melez türleri ile bunlardan elde edilen ürünler.",
    nuts: "Sert kabuklu yemişler: badem, fındık, ceviz, kaju, pekan, Brezilya cevizi, Antep fıstığı, makademya veya Queensland cevizi ve bunlardan elde edilen ürünler.",
    sulphites: "SO₂ olarak ifade edilen kükürt dioksit ve sülfitler; 10 mg/kg veya 10 mg/litrenin üzerindeki konsantrasyonlarda.",
  },
};

export function allergenDescription(id: OfficialAllergenId, language: LanguageCode, label: string): string {
  const copy = allergenLegendCopy[language];
  if (id === "gluten") return copy.gluten;
  if (id === "nuts") return copy.nuts;
  if (id === "sulphites") return copy.sulphites;
  return `${label} ${copy.products}.`;
}

export const allergenIconPath = (id: OfficialAllergenId) => `/allergens/${id}.png`;

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { workbookDishTranslations } from "./menu-name-translations";
import { extraDishTranslations } from "./menu-extra-translations";
import { ukrainianDishTranslations } from "./menu-uk-translations";
import { latestDishTranslations } from "./menu-latest-translations";
import LanguagePicker, { type LanguageCode } from "./LanguagePicker";
import { menu, type Dish, type MenuSection } from "./menu-data";
import { localizedDishDescription } from "./menu-description-locales";
import { regionalDishTranslations } from "./menu-regional-translations";
import { officialRussianDish } from "./menu-ru-official";
import ScrollToTop from "./ScrollToTop";
import { allergenDescription, allergenIconPath, allergenLegendCopy } from "./allergen-content";
import { officialDishAllergens, type OfficialAllergenId } from "./menu-allergens-official";

type Lang = LanguageCode;

const copy = {
  hu: { title: "À la carte", eyebrow: "Ape Regina · Podmaniczky", search: "Mit ennél? Keresés az étlapon…", all: "Minden", food: "Étel", drinks: "Ital", wine: "Bor", result: "találat", empty: "Nincs a feltételeknek megfelelő étel", service: "A feltüntetett árakhoz 15% szervízdíjat számítunk fel.", booking: "Asztalfoglalás", hours: "Ma 12:00–24:00", clear: "Szűrés törlése", close: "Bezárás", previous: "Előző étel", next: "Következő étel", details: "Étel részletei", allergen: "Az összetevőkről és allergénekről mindig kérdezd kollégáinkat.", allergenToggle: "Ételallergia vagy érzékenység?", allergenToggleHint: "Szűrd az étlapot", avoid: "Mit szeretnél elkerülni?", avoidHint: "Válassz egy vagy több érzékenységet", draftWarning: "Előzetes szűrés tipikus receptek alapján. Konyhánkban a keresztszennyeződés nem zárható ki. Súlyos allergia esetén fogyasztás előtt feltétlenül egyeztess kollégánkkal.", reset: "Összes törlése", contains: "Jellemző allergének" },
  en: { title: "À la carte", eyebrow: "Ape Regina · Podmaniczky", search: "What would you like? Search the menu…", all: "All", food: "Food", drinks: "Drinks", wine: "Wine", result: "results", empty: "No dishes match your filters", service: "A 15% service charge will be added to the listed prices.", booking: "Book a table", hours: "Today 12:00–24:00", clear: "Clear filters", close: "Close", previous: "Previous dish", next: "Next dish", details: "Dish details", allergen: "Always ask our team about ingredients and allergens.", allergenToggle: "Food allergy or sensitivity?", allergenToggleHint: "Filter the menu", avoid: "What would you like to avoid?", avoidHint: "Choose one or more sensitivities", draftWarning: "Preliminary filtering based on typical recipes. Cross-contact cannot be excluded in our kitchen. If you have a severe allergy, always speak to our team before eating.", reset: "Clear all", contains: "Typical allergens" },
  de: { title: "Speisekarte", eyebrow: "Ape Regina · Podmaniczky", search: "Wonach suchen Sie?", all: "Alle", food: "Speisen", drinks: "Getränke", wine: "Wein", result: "Gerichte", empty: "Keine passenden Gerichte gefunden", service: "Auf die angegebenen Preise berechnen wir 15 % Servicegebühr.", booking: "Tisch reservieren", hours: "Heute 12:00–24:00", clear: "Filter löschen", close: "Schließen", previous: "Vorheriges Gericht", next: "Nächstes Gericht", details: "Details zum Gericht", allergen: "Bitte fragen Sie unser Team stets nach Zutaten und Allergenen.", allergenToggle: "Allergie oder Unverträglichkeit?", allergenToggleHint: "Speisekarte filtern", avoid: "Was möchten Sie vermeiden?", avoidHint: "Eine oder mehrere Unverträglichkeiten wählen", draftWarning: "Vorläufige Filterung nach üblichen Rezepturen. Kreuzkontakt kann in unserer Küche nicht ausgeschlossen werden. Bei schweren Allergien sprechen Sie bitte vor der Bestellung mit unserem Team.", reset: "Alles löschen", contains: "Typische Allergene" },
  it: { title: "Menù", eyebrow: "Ape Regina · Podmaniczky", search: "Cosa desidera? Cerca nel menù…", all: "Tutti", food: "Piatti", drinks: "Bevande", wine: "Vini", result: "piatti", empty: "Nessun piatto corrisponde ai filtri", service: "Ai prezzi indicati viene aggiunto il 15% di servizio.", booking: "Prenota un tavolo", hours: "Oggi 12:00–24:00", clear: "Cancella filtri", close: "Chiudi", previous: "Piatto precedente", next: "Piatto successivo", details: "Dettagli del piatto", allergen: "Per ingredienti e allergeni chieda sempre al nostro personale.", allergenToggle: "Allergie o intolleranze?", allergenToggleHint: "Filtra il menù", avoid: "Cosa desidera evitare?", avoidHint: "Selezioni una o più intolleranze", draftWarning: "Filtro preliminare basato sulle ricette abituali. Non possiamo escludere contaminazioni crociate. In caso di allergia grave, informi sempre il personale prima di ordinare.", reset: "Cancella tutto", contains: "Allergeni principali" },
  es: { title:"Menú", eyebrow:"Ape Regina · Podmaniczky", search:"¿Qué le apetece? Buscar en el menú…", all:"Todo", food:"Comida", drinks:"Bebidas", wine:"Vinos", result:"platos", empty:"No hay platos que coincidan con los filtros", service:"A los precios indicados se añade un 15% de servicio.", booking:"Reservar mesa", hours:"Hoy 12:00–24:00", clear:"Borrar filtros", close:"Cerrar", previous:"Plato anterior", next:"Plato siguiente", details:"Detalles del plato", allergen:"Consulte siempre a nuestro equipo sobre ingredientes y alérgenos.", allergenToggle:"¿Alergia o intolerancia?", allergenToggleHint:"Filtrar el menú", avoid:"¿Qué desea evitar?", avoidHint:"Seleccione una o varias intolerancias", draftWarning:"Filtro orientativo basado en recetas habituales. No podemos excluir la contaminación cruzada. En caso de alergia grave, informe al equipo antes de pedir.", reset:"Borrar todo", contains:"Alérgenos habituales" },
  he: { title:"תפריט", eyebrow:"Ape Regina · Podmaniczky", search:"מה תרצו לאכול? חיפוש בתפריט…", all:"הכול", food:"אוכל", drinks:"משקאות", wine:"יין", result:"מנות", empty:"לא נמצאו מנות מתאימות", service:"למחירים המוצגים תתווסף עמלת שירות של 15%.", booking:"הזמנת שולחן", hours:"היום 12:00–24:00", clear:"ניקוי מסננים", close:"סגירה", previous:"המנה הקודמת", next:"המנה הבאה", details:"פרטי המנה", allergen:"למידע על מרכיבים ואלרגנים יש לפנות תמיד לצוות שלנו.", allergenToggle:"אלרגיה או רגישות למזון?", allergenToggleHint:"סינון התפריט", avoid:"ממה תרצו להימנע?", avoidHint:"בחרו רגישות אחת או יותר", draftWarning:"הסינון מבוסס על מתכונים מקובלים בלבד. לא ניתן לשלול מגע צולב במטבח. במקרה של אלרגיה חמורה יש לעדכן את הצוות לפני ההזמנה.", reset:"ניקוי הכול", contains:"אלרגנים עיקריים" },
  fr: { title:"La carte", eyebrow:"Ape Regina · Podmaniczky", search:"Que désirez-vous ? Rechercher…", all:"Tout", food:"Cuisine", drinks:"Boissons", wine:"Vins", result:"plats", empty:"Aucun plat ne correspond aux filtres", service:"Un service de 15 % sera ajouté aux prix indiqués.", booking:"Réserver une table", hours:"Aujourd’hui 12:00–24:00", clear:"Effacer les filtres", close:"Fermer", previous:"Plat précédent", next:"Plat suivant", details:"Détails du plat", allergen:"Pour les ingrédients et allergènes, demandez toujours conseil à notre équipe.", allergenToggle:"Allergie ou intolérance ?", allergenToggleHint:"Filtrer la carte", avoid:"Que souhaitez-vous éviter ?", avoidHint:"Choisissez une ou plusieurs intolérances", draftWarning:"Filtrage indicatif fondé sur les recettes habituelles. Les contaminations croisées ne peuvent être exclues. En cas d’allergie sévère, prévenez notre équipe avant de commander.", reset:"Tout effacer", contains:"Allergènes courants" },
  el: { title:"Μενού", eyebrow:"Ape Regina · Podmaniczky", search:"Τι θα θέλατε; Αναζήτηση στο μενού…", all:"Όλα", food:"Φαγητό", drinks:"Ποτά", wine:"Κρασί", result:"πιάτα", empty:"Δεν βρέθηκαν πιάτα με αυτά τα φίλτρα", service:"Στις αναγραφόμενες τιμές προστίθεται 15% χρέωση εξυπηρέτησης.", booking:"Κράτηση τραπεζιού", hours:"Σήμερα 12:00–24:00", clear:"Καθαρισμός φίλτρων", close:"Κλείσιμο", previous:"Προηγούμενο πιάτο", next:"Επόμενο πιάτο", details:"Λεπτομέρειες πιάτου", allergen:"Για συστατικά και αλλεργιογόνα ρωτήστε πάντα την ομάδα μας.", allergenToggle:"Αλλεργία ή δυσανεξία;", allergenToggleHint:"Φιλτράρισμα μενού", avoid:"Τι θέλετε να αποφύγετε;", avoidHint:"Επιλέξτε μία ή περισσότερες ευαισθησίες", draftWarning:"Ενδεικτικό φιλτράρισμα βάσει συνήθων συνταγών. Δεν μπορεί να αποκλειστεί η διασταυρούμενη επαφή. Σε σοβαρή αλλεργία ενημερώστε την ομάδα πριν παραγγείλετε.", reset:"Καθαρισμός όλων", contains:"Συνήθη αλλεργιογόνα" },
  ar: { title:"القائمة", eyebrow:"Ape Regina · Podmaniczky", search:"ماذا ترغبون؟ ابحثوا في القائمة…", all:"الكل", food:"الطعام", drinks:"المشروبات", wine:"النبيذ", result:"أطباق", empty:"لا توجد أطباق مطابقة للفلاتر", service:"تضاف رسوم خدمة بنسبة 15% إلى الأسعار الموضحة.", booking:"حجز طاولة", hours:"اليوم 12:00–24:00", clear:"مسح الفلاتر", close:"إغلاق", previous:"الطبق السابق", next:"الطبق التالي", details:"تفاصيل الطبق", allergen:"يرجى سؤال فريقنا دائماً عن المكونات ومسببات الحساسية.", allergenToggle:"حساسية أو عدم تحمّل؟", allergenToggleHint:"تصفية القائمة", avoid:"ما الذي ترغبون في تجنبه؟", avoidHint:"اختاروا حساسية واحدة أو أكثر", draftWarning:"التصفية إرشادية وتعتمد على الوصفات المعتادة. لا يمكن استبعاد التلامس العرضي في مطبخنا. عند وجود حساسية شديدة يرجى إبلاغ الفريق قبل الطلب.", reset:"مسح الكل", contains:"مسببات الحساسية الشائعة" },
  ru: { title:"Меню", eyebrow:"Ape Regina · Podmaniczky", search:"Что бы вы хотели? Поиск по меню…", all:"Все", food:"Блюда", drinks:"Напитки", wine:"Вино", result:"блюд", empty:"По выбранным фильтрам блюд нет", service:"К указанным ценам добавляется сервисный сбор 15%.", booking:"Заказать стол", hours:"Сегодня 12:00–24:00", clear:"Сбросить фильтры", close:"Закрыть", previous:"Предыдущее блюдо", next:"Следующее блюдо", details:"О блюде", allergen:"Всегда уточняйте состав и аллергены у наших сотрудников.", allergenToggle:"Есть аллергия или непереносимость?", allergenToggleHint:"Отфильтровать меню", avoid:"Что вы хотите исключить?", avoidHint:"Выберите один или несколько вариантов", draftWarning:"Предварительная фильтрация основана на типичных рецептах. На кухне нельзя полностью исключить перекрёстный контакт. При тяжёлой аллергии обязательно предупредите сотрудника до заказа.", reset:"Очистить всё", contains:"Основные аллергены" },
  uk: { title:"Меню", eyebrow:"Ape Regina · Podmaniczky", search:"Що бажаєте? Пошук у меню…", all:"Усе", food:"Страви", drinks:"Напої", wine:"Вино", result:"страв", empty:"За вибраними фільтрами страв немає", service:"До вказаних цін додається 15% за обслуговування.", booking:"Забронювати стіл", hours:"Сьогодні 12:00–24:00", clear:"Скинути фільтри", close:"Закрити", previous:"Попередня страва", next:"Наступна страва", details:"Про страву", allergen:"Завжди уточнюйте склад та алергени у нашої команди.", allergenToggle:"Маєте алергію або непереносимість?", allergenToggleHint:"Відфільтрувати меню", avoid:"Чого ви хочете уникнути?", avoidHint:"Оберіть один або кілька алергенів", draftWarning:"Попередня фільтрація базується на типових рецептах. Перехресний контакт на кухні не можна повністю виключити. У разі сильної алергії обов’язково попередьте персонал до замовлення.", reset:"Очистити все", contains:"Основні алергени" },
  hr: { title:"Jelovnik", eyebrow:"Ape Regina · Podmaniczky", search:"Što želite? Pretražite jelovnik…", all:"Sve", food:"Jela", drinks:"Pića", wine:"Vino", result:"jela", empty:"Nema jela koja odgovaraju filtrima", service:"Na navedene cijene dodaje se 15% naknade za uslugu.", booking:"Rezervirajte stol", hours:"Danas 12:00–24:00", clear:"Poništi filtre", close:"Zatvori", previous:"Prethodno jelo", next:"Sljedeće jelo", details:"Detalji jela", allergen:"Za sastojke i alergene uvijek pitajte naše osoblje.", allergenToggle:"Alergija ili intolerancija?", allergenToggleHint:"Filtrirajte jelovnik", avoid:"Što želite izbjegavati?", avoidHint:"Odaberite jedan ili više alergena", draftWarning:"Preliminarno filtriranje temelji se na uobičajenim receptima. Križna kontaminacija u kuhinji ne može se isključiti. Kod teške alergije obavijestite osoblje prije naručivanja.", reset:"Očisti sve", contains:"Uobičajeni alergeni" },
  cs: { title:"Jídelní lístek", eyebrow:"Ape Regina · Podmaniczky", search:"Na co máte chuť? Hledat v menu…", all:"Vše", food:"Jídlo", drinks:"Nápoje", wine:"Víno", result:"jídel", empty:"Žádné jídlo neodpovídá filtrům", service:"K uvedeným cenám účtujeme 15% servisní poplatek.", booking:"Rezervovat stůl", hours:"Dnes 12:00–24:00", clear:"Zrušit filtry", close:"Zavřít", previous:"Předchozí jídlo", next:"Další jídlo", details:"Detail jídla", allergen:"Na složení a alergeny se vždy zeptejte našeho personálu.", allergenToggle:"Alergie nebo intolerance?", allergenToggleHint:"Filtrovat menu", avoid:"Čemu se chcete vyhnout?", avoidHint:"Vyberte jeden nebo více alergenů", draftWarning:"Předběžné filtrování vychází z běžných receptur. Křížovou kontaminaci v kuchyni nelze vyloučit. Při závažné alergii informujte personál před objednáním.", reset:"Vymazat vše", contains:"Běžné alergeny" },
  ro: { title:"Meniu", eyebrow:"Ape Regina · Podmaniczky", search:"Ce ați dori? Căutați în meniu…", all:"Toate", food:"Mâncare", drinks:"Băuturi", wine:"Vin", result:"preparate", empty:"Niciun preparat nu corespunde filtrelor", service:"La prețurile afișate se adaugă o taxă de serviciu de 15%.", booking:"Rezervă o masă", hours:"Astăzi 12:00–24:00", clear:"Șterge filtrele", close:"Închide", previous:"Preparatul anterior", next:"Preparatul următor", details:"Detalii preparat", allergen:"Întrebați întotdeauna echipa noastră despre ingrediente și alergeni.", allergenToggle:"Alergie sau intoleranță?", allergenToggleHint:"Filtrați meniul", avoid:"Ce doriți să evitați?", avoidHint:"Alegeți unul sau mai mulți alergeni", draftWarning:"Filtrarea este orientativă și se bazează pe rețete obișnuite. Contaminarea încrucișată nu poate fi exclusă. În caz de alergie severă, informați personalul înainte de comandă.", reset:"Șterge tot", contains:"Alergeni obișnuiți" },
  pl: { title:"Menu", eyebrow:"Ape Regina · Podmaniczky", search:"Na co masz ochotę? Szukaj w menu…", all:"Wszystko", food:"Dania", drinks:"Napoje", wine:"Wino", result:"dań", empty:"Brak dań pasujących do filtrów", service:"Do podanych cen doliczamy 15% opłaty serwisowej.", booking:"Zarezerwuj stolik", hours:"Dziś 12:00–24:00", clear:"Wyczyść filtry", close:"Zamknij", previous:"Poprzednie danie", next:"Następne danie", details:"Szczegóły dania", allergen:"O składniki i alergeny zawsze pytaj nasz personel.", allergenToggle:"Alergia lub nietolerancja?", allergenToggleHint:"Filtruj menu", avoid:"Czego chcesz uniknąć?", avoidHint:"Wybierz jeden lub kilka alergenów", draftWarning:"Wstępne filtrowanie opiera się na typowych recepturach. Nie można wykluczyć kontaktu krzyżowego w kuchni. Przy silnej alergii poinformuj personel przed zamówieniem.", reset:"Wyczyść wszystko", contains:"Typowe alergeny" },
  pt: { title:"Menu", eyebrow:"Ape Regina · Podmaniczky", search:"O que deseja? Pesquisar no menu…", all:"Tudo", food:"Pratos", drinks:"Bebidas", wine:"Vinhos", result:"pratos", empty:"Nenhum prato corresponde aos filtros", service:"Aos preços indicados acresce uma taxa de serviço de 15%.", booking:"Reservar mesa", hours:"Hoje 12:00–24:00", clear:"Limpar filtros", close:"Fechar", previous:"Prato anterior", next:"Prato seguinte", details:"Detalhes do prato", allergen:"Consulte sempre a nossa equipa sobre ingredientes e alergénios.", allergenToggle:"Alergia ou intolerância?", allergenToggleHint:"Filtrar o menu", avoid:"O que deseja evitar?", avoidHint:"Escolha um ou mais alergénios", draftWarning:"A filtragem é indicativa e baseia-se em receitas habituais. Não é possível excluir contaminação cruzada. Em caso de alergia grave, informe a equipa antes de pedir.", reset:"Limpar tudo", contains:"Alergénios comuns" },
  sk: { title:"Jedálny lístok",eyebrow:"Ape Regina · Podmaniczky",search:"Na čo máte chuť? Hľadať v menu…",all:"Všetko",food:"Jedlá",drinks:"Nápoje",wine:"Víno",result:"jedál",empty:"Žiadne jedlo nezodpovedá filtrom",service:"K uvedeným cenám účtujeme 15 % servisný poplatok.",booking:"Rezervovať stôl",hours:"Dnes 12:00–24:00",clear:"Zrušiť filtre",close:"Zavrieť",previous:"Predchádzajúce jedlo",next:"Ďalšie jedlo",details:"Detail jedla",allergen:"Na zloženie a alergény sa vždy opýtajte nášho personálu.",allergenToggle:"Alergia alebo intolerancia?",allergenToggleHint:"Filtrovať menu",avoid:"Čomu sa chcete vyhnúť?",avoidHint:"Vyberte jeden alebo viac alergénov",draftWarning:"Predbežné filtrovanie vychádza z bežných receptúr. Krížovú kontamináciu v kuchyni nemožno vylúčiť. Pri závažnej alergii informujte personál pred objednaním.",reset:"Vymazať všetko",contains:"Bežné alergény" },
  zh: { title:"菜单",eyebrow:"Ape Regina · Podmaniczky",search:"想吃什么？搜索菜单…",all:"全部",food:"菜品",drinks:"饮品",wine:"葡萄酒",result:"道菜",empty:"没有符合筛选条件的菜品",service:"所列价格另加15%服务费。",booking:"预订餐桌",hours:"今日 12:00–24:00",clear:"清除筛选",close:"关闭",previous:"上一道菜",next:"下一道菜",details:"菜品详情",allergen:"关于配料和过敏原，请务必咨询我们的工作人员。",allergenToggle:"有食物过敏或不耐受吗？",allergenToggleHint:"筛选菜单",avoid:"您需要避开哪些食材？",avoidHint:"请选择一种或多种过敏原",draftWarning:"筛选结果依据常规配方，仅供参考。厨房内无法完全避免交叉接触。如有严重过敏，请在点餐前告知工作人员。",reset:"全部清除",contains:"常见过敏原" },
  tr: { title:"Menü",eyebrow:"Ape Regina · Podmaniczky",search:"Ne yemek istersiniz? Menüde arayın…",all:"Tümü",food:"Yemekler",drinks:"İçecekler",wine:"Şarap",result:"yemek",empty:"Filtrelere uygun yemek bulunamadı",service:"Belirtilen fiyatlara %15 servis ücreti eklenir.",booking:"Masa ayırt",hours:"Bugün 12:00–24:00",clear:"Filtreleri temizle",close:"Kapat",previous:"Önceki yemek",next:"Sonraki yemek",details:"Yemek detayları",allergen:"İçerikler ve alerjenler için her zaman ekibimize danışın.",allergenToggle:"Alerji veya intoleransınız var mı?",allergenToggleHint:"Menüyü filtrele",avoid:"Nelerden kaçınmak istersiniz?",avoidHint:"Bir veya daha fazla alerjen seçin",draftWarning:"Filtreleme, standart tariflere göre ön bilgi sağlar. Mutfağımızda çapraz temas tamamen engellenemez. Ciddi alerjiniz varsa sipariş vermeden önce ekibimizi bilgilendirin.",reset:"Tümünü temizle",contains:"Yaygın alerjenler" },
};

const sectionNames:Record<string,Partial<Record<Exclude<Lang,"hu"|"en">,string>>> = {
  starter:{de:"Vorspeisen",it:"Antipasti",es:"Entrantes",he:"מנות פתיחה",fr:"Entrées",el:"Ορεκτικά",ar:"المقبلات",ru:"Закуски"}, soup:{de:"Suppen",it:"Zuppe",es:"Sopas",he:"מרקים",fr:"Soupes",el:"Σούπες",ar:"الشوربات",ru:"Супы"}, salad:{de:"Salate",it:"Insalate",es:"Ensaladas",he:"סלטים",fr:"Salades",el:"Σαλάτες",ar:"السلطات",ru:"Салаты"}, main:{de:"Hauptgerichte",it:"Secondi piatti",es:"Platos principales",he:"מנות עיקריות",fr:"Plats principaux",el:"Κυρίως πιάτα",ar:"الأطباق الرئيسية",ru:"Основные блюда"}, side:{de:"Beilagen",it:"Contorni",es:"Guarniciones",he:"תוספות",fr:"Garnitures",el:"Συνοδευτικά",ar:"الأطباق الجانبية",ru:"Гарниры"}, risotto:{de:"Risotto",it:"Risotti",es:"Risottos",he:"ריזוטו",fr:"Risottos",el:"Ριζότο",ar:"ريزوتو",ru:"Ризотто"}, pasta:{de:"Pasta",it:"Primi di pasta",es:"Pasta",he:"פסטה",fr:"Pâtes",el:"Ζυμαρικά",ar:"باستا",ru:"Паста"}, "filled-pasta":{de:"Gefüllte Pasta",it:"Pasta ripiena",es:"Pasta rellena",he:"פסטה ממולאת",fr:"Pâtes farcies",el:"Γεμιστά ζυμαρικά",ar:"باستا محشوة",ru:"Фаршированная паста"}, burger:{de:"Burger",it:"Burger",es:"Hamburguesas",he:"המבורגרים",fr:"Burgers",el:"Μπέργκερ",ar:"برغر",ru:"Бургеры"}, pizza:{de:"Pizza",it:"Pizze",es:"Pizzas",he:"פיצות",fr:"Pizzas",el:"Πίτσες",ar:"بيتزا",ru:"Пицца"}, calzone:{de:"Calzone",it:"Calzoni",es:"Calzone",he:"קלצונה",fr:"Calzone",el:"Καλτσόνε",ar:"كالزوني",ru:"Кальцоне"}, piadina:{de:"Piadina",it:"Piadine",es:"Piadina",he:"פיאדינה",fr:"Piadina",el:"Πιαντίνα",ar:"بيادينا",ru:"Пьядина"}, dessert:{de:"Desserts",it:"Dolci",es:"Postres",he:"קינוחים",fr:"Desserts",el:"Επιδόρπια",ar:"الحلويات",ru:"Десерты"}, snack:{de:"Knabbereien",it:"Sfizi",es:"Para picar",he:"נשנושים",fr:"À grignoter",el:"Σνακ",ar:"مقرمشات",ru:"Закуски к напиткам"}, extra:{de:"Extras",it:"Extra",es:"Extras",he:"תוספות",fr:"Suppléments",el:"Έξτρα",ar:"إضافات",ru:"Дополнительно"}
};
const dishTranslations:Record<string,Partial<Record<Exclude<Lang,"hu"|"en">,string>>> = {
  "Olívabogyó válogatás":{de:"Auswahl italienischer Oliven",it:"Selezione di olive italiane"}, "Burrata saláta":{de:"Burrata-Salat",it:"Insalata di burrata"}, "Avokádós bruschetta":{de:"Bruschetta mit Avocado",it:"Bruschetta all’avocado"}, "Bruschetta ízelítő":{de:"Bruschetta-Variation",it:"Degustazione di bruschette"}, "Vörös tonhal tatár bruschetta":{de:"Bruschetta mit Thunfischtatar",it:"Bruschetta con tartare di tonno rosso"}, "Mini kenyér válogatás":{de:"Kleine Brotauswahl",it:"Piccola selezione di pane"}, "Marha hátszín carpaccio":{de:"Carpaccio vom Rind",it:"Carpaccio di manzo"}, "Vegyes olasz ízelítő":{de:"Gemischter italienischer Vorspeisenteller",it:"Gran selezione di antipasti italiani"}, "Feketekagyló friss kenyérrel":{de:"Miesmuscheln mit frischem Brot",it:"Cozze con pane fresco"}, "Garnélarák friss kenyérrel":{de:"Garnelen mit frischem Brot",it:"Gamberi con pane fresco"}, "Tengeri antipasti válogatás":{de:"Meeresfrüchte-Antipasti",it:"Gran antipasto di mare"},
  "Olasz paradicsomleves":{de:"Italienische Tomatensuppe",it:"Zuppa di pomodoro all’italiana"}, "Minestrone leves":{de:"Minestrone",it:"Minestrone della casa"}, "A séf napi krémlevese":{de:"Cremesuppe des Tages",it:"Vellutata del giorno dello chef"}, "Marha gulyásleves":{de:"Ungarische Rindergulaschsuppe",it:"Zuppa ungherese di gulasch di manzo"},
  "Friss kevert saláta":{de:"Frischer gemischter Salat",it:"Insalata mista fresca"}, "Rukkola saláta":{de:"Rucolasalat",it:"Insalata di rucola"}, "Caesar saláta":{de:"Caesar Salad",it:"Insalata Caesar"}, "Grillezett marha bélszín saláta":{de:"Salat mit gegrilltem Rinderfilet",it:"Insalata con filetto di manzo alla griglia"}, "Grillezett kecskesajt saláta":{de:"Salat mit gegrilltem Ziegenkäse",it:"Insalata con formaggio di capra alla griglia"},
  "Csirkemell steak":{de:"Gegrilltes Hähnchenbrustfilet",it:"Petto di pollo alla griglia"}, "Parmigiana csirkemell":{de:"Hähnchenbrust alla Parmigiana",it:"Petto di pollo alla parmigiana"}, "Rozé kacsamell steak":{de:"Rosa gebratene Entenbrust",it:"Petto d’anatra rosato"}, "Bárány szűzpecsenye":{de:"Lammfilet",it:"Filetto d’agnello"}, "Rántott sertés szűzpecsenye":{de:"Paniertes Schweinefilet",it:"Filetto di maiale impanato"}, "Borjú saltimbocca":{de:"Kalbs-Saltimbocca",it:"Saltimbocca di vitello"}, "Omlós marha hátszín":{de:"Zart geschmortes Rind",it:"Manzo brasato tenero"}, "Kemencében sült marha bélszín nyárs":{de:"Ofengegarter Rinderfiletspieß",it:"Spiedino di filetto di manzo al forno"}, "Érlelt marha bélszín steak":{de:"Gereiftes Rinderfiletsteak",it:"Filetto di manzo frollato"}, "Roston lazac steak":{de:"Lachssteak vom Grill",it:"Trancio di salmone alla griglia"}, "Roston branzino":{de:"Wolfsbarsch vom Grill",it:"Branzino alla griglia"}, "Rántott branzino":{de:"Knusprig panierter Wolfsbarsch",it:"Branzino croccante impanato"}, "Óriás királyrák arrabbiatta mártással":{de:"Riesengarnelen in Arrabbiata-Sauce",it:"Gamberoni in salsa all’arrabbiata"},
  "Friss saláta":{de:"Frischer Salat",it:"Insalata fresca"}, "Grill zöldség":{de:"Gegrilltes Gemüse",it:"Verdure grigliate"}, "Párolt jázmin rizs":{de:"Gedämpfter Jasminreis",it:"Riso jasmine al vapore"}, "Gluténmentes tészta":{de:"Glutenfreie Pasta",it:"Pasta senza glutine"}, "Sült gnocchi":{de:"Gebratene Gnocchi",it:"Gnocchi croccanti"}, "Burgonyapüré":{de:"Kartoffelpüree",it:"Purè di patate"}, "Szarvasgombás burgonyapüré":{de:"Trüffel-Kartoffelpüree",it:"Purè di patate al tartufo"}, "Hasábburgonya házi fűszerrel":{de:"Pommes frites mit Hausgewürz",it:"Patatine fritte alle spezie della casa"}, "Hasábburgonya reszelt parmezánnal":{de:"Pommes frites mit Parmesan",it:"Patatine fritte al Parmigiano"}, "Kemencében sült burgonya":{de:"Ofenkartoffeln",it:"Patate al forno"}, "Sáfrányos gombás rizottó":{de:"Safranrisotto mit Pilzen",it:"Risotto allo zafferano e funghi"},
  "Szezonális töltött tészta":{de:"Gefüllte Pasta der Saison",it:"Pasta ripiena di stagione"}, "Hideg ricotta gombóc":{de:"Kalte Ricotta-Knödel",it:"Gnocco freddo di ricotta"}, "Sóskaramellás panna cotta":{de:"Panna cotta mit Salzkaramell",it:"Panna cotta al caramello salato"}, "Étcsokoládé szuflé":{de:"Dunkles Schokoladensoufflé",it:"Soufflé al cioccolato fondente"}, "Fehércsokoládés pisztácia szuflé":{de:"Pistazien-Soufflé mit weißer Schokolade",it:"Soufflé al pistacchio e cioccolato bianco"}, "Aranygaluska":{de:"Ungarischer Hefekuchen mit Vanillesauce",it:"Dolce ungherese alle noci con crema alla vaniglia"}, "Gluténmentes palacsinta":{de:"Glutenfreie Crêpes",it:"Crêpes senza glutine"}, "Változó vegán desszert":{de:"Veganes Dessert des Tages",it:"Dessert vegano del giorno"},
  "Sós pörkölt földimogyoró":{de:"Geröstete gesalzene Erdnüsse",it:"Arachidi tostate e salate"}, "Sós pörkölt pisztácia":{de:"Geröstete gesalzene Pistazien",it:"Pistacchi tostati e salati"}, "Sós pörkölt kesudió":{de:"Geröstete gesalzene Cashews",it:"Anacardi tostati e salati"}, "Ropogós arancini":{de:"Knusprige Arancini",it:"Arancini croccanti"}, "Extra parmezán":{de:"Extra Parmesan",it:"Parmigiano extra"}, "Fokhagymás olívaolaj":{de:"Knoblauch-Olivenöl",it:"Olio all’aglio"}, "Majonéz":{de:"Mayonnaise",it:"Maionese"}, "Mustár":{de:"Senf",it:"Senape"}, "Tortaszervíz tortánként":{de:"Tortenservice pro Torte",it:"Servizio torta"}, "Csomagolási díj tételenként":{de:"Verpackungsgebühr pro Artikel",it:"Costo confezione per articolo"}
};
const newSectionNames:Record<string,Partial<Record<Lang,string>>>={
 starter:{uk:"Закуски",hr:"Predjela",cs:"Předkrmy",ro:"Aperitive",pl:"Przystawki",pt:"Entradas"},soup:{uk:"Супи",hr:"Juhe",cs:"Polévky",ro:"Supe",pl:"Zupy",pt:"Sopas"},salad:{uk:"Салати",hr:"Salate",cs:"Saláty",ro:"Salate",pl:"Sałatki",pt:"Saladas"},main:{uk:"Основні страви",hr:"Glavna jela",cs:"Hlavní jídla",ro:"Feluri principale",pl:"Dania główne",pt:"Pratos principais"},side:{uk:"Гарніри",hr:"Prilozi",cs:"Přílohy",ro:"Garnituri",pl:"Dodatki",pt:"Acompanhamentos"},risotto:{uk:"Ризото",hr:"Rižoto",cs:"Rizoto",ro:"Risotto",pl:"Risotto",pt:"Risotto"},pasta:{uk:"Паста",hr:"Tjestenina",cs:"Těstoviny",ro:"Paste",pl:"Makarony",pt:"Massas"},"filled-pasta":{uk:"Фарширована паста",hr:"Punjena tjestenina",cs:"Plněné těstoviny",ro:"Paste umplute",pl:"Makarony nadziewane",pt:"Massas recheadas"},burger:{uk:"Бургери",hr:"Burgeri",cs:"Burgery",ro:"Burgeri",pl:"Burgery",pt:"Hambúrgueres"},pizza:{uk:"Піца",hr:"Pizza",cs:"Pizza",ro:"Pizza",pl:"Pizza",pt:"Pizza"},calzone:{uk:"Кальцоне",hr:"Calzone",cs:"Calzone",ro:"Calzone",pl:"Calzone",pt:"Calzone"},piadina:{uk:"П’ядiна",hr:"Piadina",cs:"Piadina",ro:"Piadina",pl:"Piadina",pt:"Piadina"},dessert:{uk:"Десерти",hr:"Deserti",cs:"Dezerty",ro:"Deserturi",pl:"Desery",pt:"Sobremesas"},snack:{uk:"Закуски до напоїв",hr:"Grickalice",cs:"Drobné občerstvení",ro:"Gustări",pl:"Przekąski",pt:"Petiscos"},extra:{uk:"Додатково",hr:"Dodaci",cs:"Doplňky",ro:"Extra",pl:"Dodatki",pt:"Extras"}
};
const latestSectionNames:Record<string,Partial<Record<Lang,string>>>={starter:{sk:"Predjedlá",zh:"前菜",tr:"Başlangıçlar"},soup:{sk:"Polievky",zh:"汤",tr:"Çorbalar"},salad:{sk:"Šaláty",zh:"沙拉",tr:"Salatalar"},main:{sk:"Hlavné jedlá",zh:"主菜",tr:"Ana yemekler"},side:{sk:"Prílohy",zh:"配菜",tr:"Yan yemekler"},risotto:{sk:"Rizoto",zh:"意式烩饭",tr:"Risotto"},pasta:{sk:"Cestoviny",zh:"意面",tr:"Makarna"},"filled-pasta":{sk:"Plnené cestoviny",zh:"夹馅意面",tr:"Dolgulu makarna"},burger:{sk:"Burgery",zh:"汉堡",tr:"Burgerler"},pizza:{sk:"Pizza",zh:"披萨",tr:"Pizza"},calzone:{sk:"Calzone",zh:"卡尔佐内",tr:"Calzone"},piadina:{sk:"Piadina",zh:"皮亚迪纳",tr:"Piadina"},dessert:{sk:"Dezerty",zh:"甜点",tr:"Tatlılar"},snack:{sk:"Drobné občerstvenie",zh:"小食",tr:"Atıştırmalıklar"},extra:{sk:"Doplnky",zh:"加点",tr:"Ekstralar"}};
const sectionLabel=(section:MenuSection,lang:Lang)=>lang==="hu"?section.hu:lang==="en"?section.en:latestSectionNames[section.id]?.[lang] || newSectionNames[section.id]?.[lang] || sectionNames[section.id][lang] || section.en;
const newMenuLabels:Record<string,Partial<Record<Lang,string>>>={
  "Feketekagyló friss kenyérrel":{de:"Miesmuscheln mit Sauce nach Wahl",it:"Cozze con salsa a scelta",es:"Mejillones con salsa a elegir",he:"מולים ברוטב לבחירה",fr:"Moules, sauce au choix",el:"Μύδια με σάλτσα επιλογής",ar:"بلح البحر مع صلصة من اختياركم",ru:"Мидии с соусом на выбор",uk:"Мідії із соусом на вибір",hr:"Dagnje s umakom po izboru",cs:"Slávky s omáčkou dle výběru",ro:"Midii cu sos la alegere",pl:"Małże z sosem do wyboru",pt:"Mexilhões com molho à escolha",sk:"Mušle s omáčkou podľa výberu",zh:"贻贝配自选酱汁",tr:"Seçtiğiniz sosla midye"},
  "Garnélarák friss kenyérrel":{de:"Garnelen in Knoblauch-Weißwein-Buttersauce",it:"Gamberi al burro, aglio e vino bianco",es:"Gambas en salsa de mantequilla, ajo y vino blanco",he:"שרימפס ברוטב חמאה, שום ויין לבן",fr:"Crevettes au beurre, ail et vin blanc",el:"Γαρίδες με βούτυρο, σκόρδο και λευκό κρασί",ar:"روبيان بصلصة الزبدة والثوم والنبيذ الأبيض",ru:"Креветки в сливочно-чесночном соусе с белым вином",uk:"Креветки у вершково-часниковому соусі з білим вином",hr:"Kozice u umaku od maslaca, češnjaka i bijelog vina",cs:"Krevety na másle s česnekem a bílým vínem",ro:"Creveți în sos de unt, usturoi și vin alb",pl:"Krewetki w sosie maślano-czosnkowym z białym winem",pt:"Camarão em molho de manteiga, alho e vinho branco",sk:"Krevety na masle s cesnakom a bielym vínom",zh:"蒜香白葡萄酒黄油虾",tr:"Sarımsaklı beyaz şarap ve tereyağı soslu karides"},
  "Tatár beefsteak":{de:"Rindertatar",it:"Tartare di manzo",es:"Steak tartar",he:"טרטר בקר",fr:"Tartare de bœuf",el:"Ταρτάρ μοσχαριού",ar:"تارتار لحم بقري",ru:"Тартар из говядины",uk:"Тартар з яловичини",hr:"Tartar od govedine",cs:"Hovězí tatarák",ro:"Tartar de vită",pl:"Tatar wołowy",pt:"Tártaro de novilho",sk:"Hovädzí tatarák",zh:"牛肉塔塔",tr:"Dana tartar"},
  "Surf and Turf":{de:"Surf and Turf",it:"Surf and Turf",es:"Solomillo con langostinos",he:"פילה בקר ושרימפס",fr:"Filet de bœuf et gambas",el:"Φιλέτο μοσχαριού με γαρίδες",ar:"فيليه بقري مع روبيان",ru:"Стейк с королевскими креветками",uk:"Стейк із королівськими креветками",hr:"Biftek s kraljevskim kozicama",cs:"Hovězí filet s krevetami",ro:"Mușchi de vită cu creveți",pl:"Polędwica wołowa z krewetkami",pt:"Lombo de novilho com camarão",sk:"Hovädzie filé s krevetami",zh:"牛柳配大虾",tr:"Dana fileto ve karides"},
  "Alfredo":{de:"Pasta Alfredo",it:"Pasta Alfredo",es:"Pasta Alfredo",he:"פסטה אלפרדו",fr:"Pâtes Alfredo",el:"Ζυμαρικά Αλφρέντο",ar:"باستا ألفريدو",ru:"Паста Альфредо",uk:"Паста Альфредо",hr:"Tjestenina Alfredo",cs:"Těstoviny Alfredo",ro:"Paste Alfredo",pl:"Makaron Alfredo",pt:"Massa Alfredo",sk:"Cestoviny Alfredo",zh:"阿尔弗雷多意面",tr:"Alfredo makarna"},
  "Kenyér":{de:"Brot",it:"Pane",es:"Pan",he:"לחם",fr:"Pain",el:"Ψωμί",ar:"خبز",ru:"Хлеб",uk:"Хліб",hr:"Kruh",cs:"Pečivo",ro:"Pâine",pl:"Pieczywo",pt:"Pão",sk:"Chlieb",zh:"面包",tr:"Ekmek"},
  "Gluténmentes kenyér":{de:"Glutenfreies Brot",it:"Pane senza glutine",es:"Pan sin gluten",he:"לחם ללא גלוטן",fr:"Pain sans gluten",el:"Ψωμί χωρίς γλουτένη",ar:"خبز خالٍ من الغلوتين",ru:"Безглютеновый хлеб",uk:"Безглютеновий хліб",hr:"Kruh bez glutena",cs:"Bezlepkové pečivo",ro:"Pâine fără gluten",pl:"Pieczywo bezglutenowe",pt:"Pão sem glúten",sk:"Bezlepkový chlieb",zh:"无麸质面包",tr:"Glütensiz ekmek"},
  "Paradicsomszósz":{de:"Tomatensauce",it:"Salsa di pomodoro",es:"Salsa de tomate",he:"רוטב עגבניות",fr:"Sauce tomate",el:"Σάλτσα ντομάτας",ar:"صلصة طماطم",ru:"Томатный соус",uk:"Томатний соус",hr:"Umak od rajčice",cs:"Rajčatová omáčka",ro:"Sos de roșii",pl:"Sos pomidorowy",pt:"Molho de tomate",sk:"Paradajková omáčka",zh:"番茄酱",tr:"Domates sosu"},
};
const dishLabel=(dish:Dish,lang:Lang)=>{
  if(lang==="hu") return dish.name;
  if(lang==="en") return dish.en;
  if(lang==="ru") return officialRussianDish(dish)?.name || dish.en;
  const newlyAdded=newMenuLabels[dish.name]?.[lang];
  if(newlyAdded) return newlyAdded;
  if(lang==="uk") return ukrainianDishTranslations[dish.name] || dish.en;
  if(lang==="hr"||lang==="cs"||lang==="ro"||lang==="pl"||lang==="pt") return regionalDishTranslations[dish.name]?.[lang] || dish.en;
  if(lang==="sk"||lang==="zh"||lang==="tr") return latestDishTranslations[dish.name]?.[lang] || dish.en;
  const workbook=(workbookDishTranslations as Record<string,Partial<Record<Lang,string>>>)[dish.name]?.[lang];
  const extra=(extraDishTranslations as Record<string,Partial<Record<Lang,string>>>)[dish.name]?.[lang];
  return workbook || extra || dishTranslations[dish.name]?.[lang] || dish.en;
};
const noteLabel=(dish:Dish,lang:Lang)=>lang==="hu"?dish.note:dish.noteEn || dish.note;

const allergens = [
  { id: "gluten", hu: "Glutén", en: "Gluten", code: "GL" },
  { id: "crustaceans", hu: "Rákfélék", en: "Crustaceans", code: "CR" },
  { id: "eggs", hu: "Tojás", en: "Eggs", code: "EG" },
  { id: "fish", hu: "Hal", en: "Fish", code: "FI" },
  { id: "peanuts", hu: "Földimogyoró", en: "Peanuts", code: "PN" },
  { id: "soy", hu: "Szója", en: "Soy", code: "SO" },
  { id: "milk", hu: "Tej", en: "Milk", code: "MI" },
  { id: "nuts", hu: "Diófélék", en: "Tree nuts", code: "NU" },
  { id: "celery", hu: "Zeller", en: "Celery", code: "CE" },
  { id: "mustard", hu: "Mustár", en: "Mustard", code: "MU" },
  { id: "sesame", hu: "Szezám", en: "Sesame", code: "SE" },
  { id: "sulphites", hu: "Szulfitok", en: "Sulphites", code: "SU" },
  { id: "lupin", hu: "Csillagfürt", en: "Lupin", code: "LU" },
  { id: "molluscs", hu: "Puhatestűek", en: "Molluscs", code: "MO" },
] as const satisfies readonly { id: OfficialAllergenId; hu: string; en: string; code: string }[];
type AllergenId = OfficialAllergenId;
type DietMode = "vegetarian" | "vegan" | null;

const categoryImages: Record<string, string> = {
  starter: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=82",
  soup: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1400&q=82",
  salad: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1400&q=82",
  main: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=82",
  side: "https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=1400&q=82",
  risotto: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1400&q=82",
  pasta: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1400&q=82",
  "filled-pasta": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1400&q=82",
  burger: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=82",
  pizza: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1400&q=82",
  calzone: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1400&q=82",
  piadina: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1400&q=82",
  dessert: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1400&q=82",
  snack: "https://images.unsplash.com/photo-1599599810694-b5b37304c041?auto=format&fit=crop&w=1400&q=82",
  extra: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1400&q=82",
};

const dishImages: Record<string, string> = {
  Focaccia: "https://images.unsplash.com/photo-1767065887217-d3df04a76df0?auto=format&fit=crop&w=1400&q=84",
  "Bruschetta ízelítő": "/dishes/bruschetta-selection.jpg",
};

const allergenTranslations:Record<string,Partial<Record<Exclude<Lang,"hu"|"en">,string>>> = {
  gluten:{de:"Gluten",it:"Glutine",es:"Gluten",he:"גלוטן",fr:"Gluten",el:"Γλουτένη",ar:"الغلوتين",ru:"Глютен"}, crustaceans:{de:"Krebstiere",it:"Crostacei",es:"Crustáceos",he:"סרטנים",fr:"Crustacés",el:"Καρκινοειδή",ar:"القشريات",ru:"Ракообразные"}, eggs:{de:"Eier",it:"Uova",es:"Huevos",he:"ביצים",fr:"Œufs",el:"Αυγά",ar:"البيض",ru:"Яйца"}, fish:{de:"Fisch",it:"Pesce",es:"Pescado",he:"דגים",fr:"Poisson",el:"Ψάρι",ar:"السمك",ru:"Рыба"}, peanuts:{de:"Erdnüsse",it:"Arachidi",es:"Cacahuetes",he:"בוטנים",fr:"Arachides",el:"Αράπικα φιστίκια",ar:"الفول السوداني",ru:"Арахис"}, soy:{de:"Soja",it:"Soia",es:"Soja",he:"סויה",fr:"Soja",el:"Σόγια",ar:"الصويا",ru:"Соя"}, milk:{de:"Milch",it:"Latte",es:"Leche",he:"חלב",fr:"Lait",el:"Γάλα",ar:"الحليب",ru:"Молоко"}, nuts:{de:"Schalenfrüchte",it:"Frutta a guscio",es:"Frutos secos",he:"אגוזים",fr:"Fruits à coque",el:"Ξηροί καρποί",ar:"المكسرات",ru:"Орехи"}, celery:{de:"Sellerie",it:"Sedano",es:"Apio",he:"סלרי",fr:"Céleri",el:"Σέλινο",ar:"الكرفس",ru:"Сельдерей"}, mustard:{de:"Senf",it:"Senape",es:"Mostaza",he:"חרדל",fr:"Moutarde",el:"Μουστάρδα",ar:"الخردل",ru:"Горчица"}, sesame:{de:"Sesam",it:"Sesamo",es:"Sésamo",he:"שומשום",fr:"Sésame",el:"Σουσάμι",ar:"السمسم",ru:"Кунжут"}, sulphites:{de:"Sulfite",it:"Solfiti",es:"Sulfitos",he:"סולפיטים",fr:"Sulfites",el:"Θειώδη",ar:"الكبريتيت",ru:"Сульфиты"}, lupin:{de:"Lupinen",it:"Lupini",es:"Altramuces",he:"תורמוס",fr:"Lupin",el:"Λούπινο",ar:"الترمس",ru:"Люпин"}, molluscs:{de:"Weichtiere",it:"Molluschi",es:"Moluscos",he:"רכיכות",fr:"Mollusques",el:"Μαλάκια",ar:"الرخويات",ru:"Моллюски"}, lactose:{de:"Laktose",it:"Lattosio",es:"Lactosa",he:"לקטוז",fr:"Lactose",el:"Λακτόζη",ar:"اللاكتوز",ru:"Лактоза"}
};
const newAllergenTranslations:Record<string,Partial<Record<Lang,string>>>={
 gluten:{uk:"Глютен",hr:"Gluten",cs:"Lepek",ro:"Gluten",pl:"Gluten",pt:"Glúten"},crustaceans:{uk:"Ракоподібні",hr:"Rakovi",cs:"Korýši",ro:"Crustacee",pl:"Skorupiaki",pt:"Crustáceos"},eggs:{uk:"Яйця",hr:"Jaja",cs:"Vejce",ro:"Ouă",pl:"Jaja",pt:"Ovos"},fish:{uk:"Риба",hr:"Riba",cs:"Ryby",ro:"Pește",pl:"Ryby",pt:"Peixe"},peanuts:{uk:"Арахіс",hr:"Kikiriki",cs:"Arašídy",ro:"Arahide",pl:"Orzeszki ziemne",pt:"Amendoins"},soy:{uk:"Соя",hr:"Soja",cs:"Sója",ro:"Soia",pl:"Soja",pt:"Soja"},milk:{uk:"Молоко",hr:"Mlijeko",cs:"Mléko",ro:"Lapte",pl:"Mleko",pt:"Leite"},nuts:{uk:"Горіхи",hr:"Orašasti plodovi",cs:"Skořápkové plody",ro:"Fructe cu coajă",pl:"Orzechy",pt:"Frutos de casca rija"},celery:{uk:"Селера",hr:"Celer",cs:"Celer",ro:"Țelină",pl:"Seler",pt:"Aipo"},mustard:{uk:"Гірчиця",hr:"Gorušica",cs:"Hořčice",ro:"Muștar",pl:"Gorczyca",pt:"Mostarda"},sesame:{uk:"Кунжут",hr:"Sezam",cs:"Sezam",ro:"Susan",pl:"Sezam",pt:"Sésamo"},sulphites:{uk:"Сульфіти",hr:"Sulfiti",cs:"Siřičitany",ro:"Sulfiți",pl:"Siarczyny",pt:"Sulfitos"},lupin:{uk:"Люпин",hr:"Lupina",cs:"Lupina",ro:"Lupin",pl:"Łubin",pt:"Tremoço"},molluscs:{uk:"Молюски",hr:"Mekušci",cs:"Měkkýši",ro:"Moluște",pl:"Mięczaki",pt:"Moluscos"},lactose:{uk:"Лактоза",hr:"Laktoza",cs:"Laktóza",ro:"Lactoză",pl:"Laktoza",pt:"Lactose"}
};
const latestAllergenTranslations:Record<string,Partial<Record<Lang,string>>>={gluten:{sk:"Lepok",zh:"麸质",tr:"Glüten"},crustaceans:{sk:"Kôrovce",zh:"甲壳类",tr:"Kabuklular"},eggs:{sk:"Vajcia",zh:"蛋",tr:"Yumurta"},fish:{sk:"Ryby",zh:"鱼",tr:"Balık"},peanuts:{sk:"Arašidy",zh:"花生",tr:"Yer fıstığı"},soy:{sk:"Sója",zh:"大豆",tr:"Soya"},milk:{sk:"Mlieko",zh:"牛奶",tr:"Süt"},nuts:{sk:"Orechy",zh:"坚果",tr:"Sert kabuklu yemişler"},celery:{sk:"Zeler",zh:"芹菜",tr:"Kereviz"},mustard:{sk:"Horčica",zh:"芥末",tr:"Hardal"},sesame:{sk:"Sezam",zh:"芝麻",tr:"Susam"},sulphites:{sk:"Siričitany",zh:"亚硫酸盐",tr:"Sülfitler"},lupin:{sk:"Lupina",zh:"羽扇豆",tr:"Acı bakla"},molluscs:{sk:"Mäkkýše",zh:"软体动物",tr:"Yumuşakçalar"}};
const allergenLabel=(allergen:typeof allergens[number],lang:Lang)=>lang==="hu"?allergen.hu:lang==="en"?allergen.en:latestAllergenTranslations[allergen.id]?.[lang] || newAllergenTranslations[allergen.id]?.[lang] || allergenTranslations[allergen.id]?.[lang] || allergen.en;

const dietaryCopy:Record<Lang,{title:string;hint:string;vegetarian:string;vegan:string;allergenTitle:string;allergenHint:string}>={
  hu:{title:"Hogyan étkezel?",hint:"Válaszd ki az étrended",vegetarian:"Vegetáriánus vagyok",vegan:"Vegán vagyok",allergenTitle:"Mit szeretnél elkerülni?",allergenHint:"Válassz egy vagy több allergént"},
  en:{title:"How do you eat?",hint:"Choose your dietary preference",vegetarian:"I’m vegetarian",vegan:"I’m vegan",allergenTitle:"What would you like to avoid?",allergenHint:"Choose one or more allergens"},
  de:{title:"Wie ernähren Sie sich?",hint:"Ernährungsweise auswählen",vegetarian:"Ich bin Vegetarier",vegan:"Ich lebe vegan",allergenTitle:"Was möchten Sie vermeiden?",allergenHint:"Ein oder mehrere Allergene auswählen"},
  it:{title:"Qual è la sua alimentazione?",hint:"Scelga il tipo di alimentazione",vegetarian:"Sono vegetariano",vegan:"Sono vegano",allergenTitle:"Cosa desidera evitare?",allergenHint:"Selezioni uno o più allergeni"},
  es:{title:"¿Qué tipo de alimentación sigue?",hint:"Elija su preferencia alimentaria",vegetarian:"Soy vegetariano",vegan:"Soy vegano",allergenTitle:"¿Qué desea evitar?",allergenHint:"Seleccione uno o varios alérgenos"},
  he:{title:"מהו סוג התזונה שלכם?",hint:"בחרו את העדפת התזונה",vegetarian:"אני צמחוני",vegan:"אני טבעוני",allergenTitle:"ממה תרצו להימנע?",allergenHint:"בחרו אלרגן אחד או יותר"},
  fr:{title:"Quel est votre régime alimentaire ?",hint:"Choisissez votre préférence",vegetarian:"Je suis végétarien",vegan:"Je suis végan",allergenTitle:"Que souhaitez-vous éviter ?",allergenHint:"Choisissez un ou plusieurs allergènes"},
  el:{title:"Ποια διατροφή ακολουθείτε;",hint:"Επιλέξτε τη διατροφική σας προτίμηση",vegetarian:"Είμαι χορτοφάγος",vegan:"Είμαι vegan",allergenTitle:"Τι θέλετε να αποφύγετε;",allergenHint:"Επιλέξτε ένα ή περισσότερα αλλεργιογόνα"},
  ar:{title:"ما نظامكم الغذائي؟",hint:"اختاروا تفضيلكم الغذائي",vegetarian:"أنا نباتي",vegan:"أنا نباتي صرف",allergenTitle:"ما الذي ترغبون في تجنبه؟",allergenHint:"اختاروا مسبب حساسية واحداً أو أكثر"},
  ru:{title:"Как вы питаетесь?",hint:"Выберите тип питания",vegetarian:"Я вегетарианец",vegan:"Я веган",allergenTitle:"Что вы хотите исключить?",allergenHint:"Выберите один или несколько аллергенов"}
  ,uk:{title:"Як ви харчуєтеся?",hint:"Оберіть тип харчування",vegetarian:"Я вегетаріанець",vegan:"Я веган",allergenTitle:"Чого ви хочете уникнути?",allergenHint:"Оберіть один або кілька алергенів"}
  ,hr:{title:"Kako se hranite?",hint:"Odaberite način prehrane",vegetarian:"Vegetarijanac sam",vegan:"Vegan sam",allergenTitle:"Što želite izbjegavati?",allergenHint:"Odaberite jedan ili više alergena"}
  ,cs:{title:"Jak se stravujete?",hint:"Vyberte způsob stravování",vegetarian:"Jsem vegetarián",vegan:"Jsem vegan",allergenTitle:"Čemu se chcete vyhnout?",allergenHint:"Vyberte jeden nebo více alergenů"}
  ,ro:{title:"Ce regim alimentar urmați?",hint:"Alegeți preferința alimentară",vegetarian:"Sunt vegetarian",vegan:"Sunt vegan",allergenTitle:"Ce doriți să evitați?",allergenHint:"Alegeți unul sau mai mulți alergeni"}
  ,pl:{title:"Jak się odżywiasz?",hint:"Wybierz sposób odżywiania",vegetarian:"Jestem wegetarianinem",vegan:"Jestem weganinem",allergenTitle:"Czego chcesz uniknąć?",allergenHint:"Wybierz jeden lub kilka alergenów"}
  ,pt:{title:"Qual é a sua alimentação?",hint:"Escolha a sua preferência alimentar",vegetarian:"Sou vegetariano",vegan:"Sou vegan",allergenTitle:"O que deseja evitar?",allergenHint:"Escolha um ou mais alergénios"}
  ,sk:{title:"Ako sa stravujete?",hint:"Vyberte spôsob stravovania",vegetarian:"Vegetariánska strava",vegan:"Vegánska strava",allergenTitle:"Čomu sa chcete vyhnúť?",allergenHint:"Vyberte jeden alebo viac alergénov"}
  ,zh:{title:"您的饮食偏好？",hint:"请选择饮食方式",vegetarian:"素食",vegan:"纯素",allergenTitle:"需要避开哪些食材？",allergenHint:"请选择一种或多种过敏原"}
  ,tr:{title:"Nasıl besleniyorsunuz?",hint:"Beslenme tercihinizi seçin",vegetarian:"Vejetaryen beslenme",vegan:"Vegan beslenme",allergenTitle:"Nelerden kaçınmak istersiniz?",allergenHint:"Bir veya daha fazla alerjen seçin"}
};

function dishAllergens(dish: Dish, section: MenuSection): AllergenId[] {
  return [...officialDishAllergens(dish, section.id)];
}

function matchesDiet(dish: Dish, section: MenuSection, diet: DietMode) {
  if (!diet) return true;
  const value = `${dish.name} ${dish.en} ${dish.descEn} ${dish.facts.join(" ")} ${section.id}`.toLocaleLowerCase("hu").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const animalIngredients = ["csirke", "pollo", "kacsa", "barany", "sertes", "marha", "manzo", "borju", "prosciutto", "salame", "pastrami", "cervo", "carne", "bolognese", "mortadella", "crudo", "tonhal", "tonno", "lazac", "salmone", "branzino", "hal", "garnela", "gamberetti", "kiralyrak", "kagylo", "pescator", "frutti di mare", "tengeri antipasti", "caesar"];
  if (animalIngredients.some((ingredient) => value.includes(ingredient))) return false;
  if (diet === "vegetarian") return true;
  const animalAllergens: AllergenId[] = ["milk", "eggs", "fish", "crustaceans", "molluscs"];
  return !dishAllergens(dish, section).some((allergen) => animalAllergens.includes(allergen));
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("hu");
  const [active, setActive] = useState("starter");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedAllergens, setSelectedAllergens] = useState<AllergenId[]>([]);
  const [dietMode, setDietMode] = useState<DietMode>(null);
  const [allergenOpen, setAllergenOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const categoryNavRef = useRef<HTMLElement | null>(null);
  const t = copy[lang];
  useEffect(()=>{
    const allowed:Lang[]=["hu","en","de","it","es","he","fr","el","ar","ru","uk","hr","cs","ro","pl","pt","sk","zh","tr"];
    const fromUrl=new URLSearchParams(window.location.search).get("lang") as Lang|null;
    const saved=window.localStorage.getItem("ape-regina-language") as Lang|null;
    const preferred=fromUrl&&allowed.includes(fromUrl)?fromUrl:saved&&allowed.includes(saved)?saved:null;
    if(preferred) setLang(preferred);
  },[]);
  const changeLanguage=(next:Lang)=>{ setLang(next); window.localStorage.setItem("ape-regina-language",next); };
  const normalizeText = (value: string) => value.toLocaleLowerCase("hu").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const allDishes = useMemo(() => menu
    .flatMap((section) => section.items.map((dish) => ({ ...dish, section })))
    .map((dish, index) => ({ ...dish, dishNumber: index + 1 })), []);

  const results = useMemo(() => {
    const q = normalizeText(query.trim());
    return allDishes.filter((dish) => {
      const matchesQuery = !q || normalizeText(`${dish.name} ${dish.en} ${dishLabel(dish,lang)} ${dish.descEn} ${dish.section.hu} ${dish.section.en} ${sectionLabel(dish.section,lang)}`).includes(q);
      const officialAllergens = dishAllergens(dish, dish.section);
      return matchesQuery && matchesDiet(dish, dish.section, dietMode) && selectedAllergens.every((allergen) => !officialAllergens.includes(allergen));
    });
  }, [allDishes, query, selectedAllergens, dietMode, lang]);

  const visibleSectionIds = useMemo(() => menu
    .filter((section) => results.some((dish) => dish.section.id === section.id))
    .map((section) => section.id), [results]);

  const selected = selectedIndex === null ? null : results[selectedIndex];
  const formatPrice = (price: number) => new Intl.NumberFormat("hu-HU").format(price);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowLeft") setSelectedIndex((current) => current !== null && current > 0 ? current - 1 : current);
      if (event.key === "ArrowRight") setSelectedIndex((current) => current !== null && current < results.length - 1 ? current + 1 : current);
    };
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.classList.remove("modal-open"); window.removeEventListener("keydown", onKeyDown); };
  }, [selectedIndex, results.length]);

  useEffect(() => {
    if (query || visibleSectionIds.length === 0) return;

    let animationFrame = 0;
    const syncActiveSection = () => {
      animationFrame = 0;
      const navHeight = categoryNavRef.current?.getBoundingClientRect().height ?? 0;
      const readingLine = window.innerWidth < 900
        ? Math.min(navHeight + 18, 92)
        : Math.min(window.innerHeight * 0.22, 180);
      let currentSection = visibleSectionIds[0];

      for (const sectionId of visibleSectionIds) {
        const section = document.getElementById(`section-${sectionId}`);
        if (!section) continue;
        if (section.getBoundingClientRect().top <= readingLine) currentSection = sectionId;
        else break;
      }

      const pageBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      if (pageBottom) currentSection = visibleSectionIds[visibleSectionIds.length - 1];
      setActive((current) => current === currentSection ? current : currentSection);
    };

    const scheduleSync = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(syncActiveSection);
    };

    scheduleSync();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync);
    return () => {
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [query, visibleSectionIds]);

  useEffect(() => {
    if (query) return;
    const nav = categoryNavRef.current;
    const activeButton = Array.from(nav?.querySelectorAll<HTMLButtonElement>("button[data-section-id]") ?? [])
      .find((button) => button.dataset.sectionId === active);
    if (!nav || !activeButton || nav.scrollWidth <= nav.clientWidth) return;
    const centeredLeft = activeButton.offsetLeft - (nav.clientWidth - activeButton.clientWidth) / 2;
    nav.scrollTo({ left: Math.max(0, centeredLeft), behavior: "smooth" });
  }, [active, query, lang]);

  const scrollToSection = (sectionId: string) => {
    setActive(sectionId);
    setQuery("");
    requestAnimationFrame(() => document.getElementById(`section-${sectionId}`)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const toggleAllergen = (allergen: AllergenId) => {
    setSelectedAllergens((current) => current.includes(allergen) ? current.filter((item) => item !== allergen) : [...current, allergen]);
    setSelectedIndex(null);
  };

  const handleTouchStart = (event: React.TouchEvent) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (!touchStart.current || selectedIndex === null) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(deltaX) < 55 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
    if (deltaX < 0 && selectedIndex < results.length - 1) setSelectedIndex(selectedIndex + 1);
    if (deltaX > 0 && selectedIndex > 0) setSelectedIndex(selectedIndex - 1);
  };

  const dishButton = (dish: (typeof results)[number], index: number) => (
    <button className="dish" key={`${dish.section.id}-${dish.name}-${index}`} onClick={() => setSelectedIndex(index)} aria-label={`${t.details}: ${dish.dishNumber}. ${dishLabel(dish,lang)}`}>
      <div className="dish-main"><span className="dish-number" aria-hidden="true">{dish.dishNumber}</span><div className="dish-copy"><div className="dish-title-line"><h3>{dishLabel(dish,lang)}</h3>{dishAllergens(dish,dish.section).length > 0 && <span className="dish-allergen-icons" aria-label={allergenLegendCopy[lang].contains}>{dishAllergens(dish,dish.section).map((id)=><img key={id} src={allergenIconPath(id)} alt={allergenLabel(allergens.find((item)=>item.id===id)!,lang)} />)}</span>}</div>{dish.note && <p>{noteLabel(dish,lang)}</p>}{query && <p className="dish-category">{sectionLabel(dish.section,lang)}</p>}</div></div>
      <div className="dish-end"><strong>{formatPrice(dish.price)} <small>Ft</small></strong><span aria-hidden="true">›</span></div>
    </button>
  );

  const rtl=lang==="he"||lang==="ar";
  const dietText=dietaryCopy[lang];
  return (
    <main dir={rtl?"rtl":"ltr"} lang={lang} className={rtl?"rtl":""}>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Ape Regina home"><span className="bee">AR</span><span>APE REGINA</span></a>
        <div className="top-actions">
          <span className="open-dot"><i />{t.hours}</span>
          <button className={`search-button ${query ? "active" : ""}`} onClick={() => setSearchOpen((current) => !current)} aria-expanded={searchOpen} aria-label={t.search}><span aria-hidden="true" /></button>
          <LanguagePicker value={lang} onChange={changeLanguage}/>
        </div>
        {searchOpen && <div className="search-popover">
          <span className="search-popover-icon" aria-hidden="true" />
          <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} aria-label={t.search} />
          <button onClick={() => { setQuery(""); setSearchOpen(false); }} aria-label={t.clear}>×</button>
        </div>}
      </header>

      <section className="hero" id="top">
        <p>{t.eyebrow}</p>
        <div className="menu-tabs" role="navigation" aria-label="Menu type">
          <button className="active">{t.food}</button>
          <a href={`/drinks?lang=${lang}`}>{t.drinks}</a>
          <a href={`/wine?lang=${lang}`}>{t.wine}</a>
        </div>
      </section>

      <section className="menu-shell">
        <section className={`allergen-panel ${allergenOpen ? "open" : "collapsed"}`} aria-label={t.avoid}>
          <button className="allergen-toggle" aria-expanded={allergenOpen} aria-controls="allergen-content" onClick={() => setAllergenOpen((current) => !current)}>
            <span className="allergen-symbol" aria-hidden="true">!</span>
            <span className="allergen-toggle-copy"><strong>{t.allergenToggle}</strong><small>{selectedAllergens.length + (dietMode ? 1 : 0) > 0 ? `${selectedAllergens.length + (dietMode ? 1 : 0)} · ${t.allergenToggleHint}` : t.allergenToggleHint}</small></span>
            <span className="allergen-chevron" aria-hidden="true">⌄</span>
          </button>
          {allergenOpen && <div className="allergen-content" id="allergen-content">
            <div className="allergen-head">
              <div><p>{dietText.hint}</p><h2>{dietText.title}</h2></div>
              {(selectedAllergens.length > 0 || dietMode) && <button className="allergen-reset" onClick={() => { setSelectedAllergens([]); setDietMode(null); }}>{t.reset} · {selectedAllergens.length + (dietMode ? 1 : 0)}</button>}
            </div>
            <div className="diet-options" aria-label={lang === "hu" ? "Étrend" : "Dietary preferences"}>
              <button className={dietMode === "vegetarian" ? "selected" : ""} aria-pressed={dietMode === "vegetarian"} onClick={() => setDietMode((current) => current === "vegetarian" ? null : "vegetarian")}><span>V</span>{dietText.vegetarian}<b>{dietMode === "vegetarian" ? "✓" : "+"}</b></button>
              <button className={dietMode === "vegan" ? "selected" : ""} aria-pressed={dietMode === "vegan"} onClick={() => setDietMode((current) => current === "vegan" ? null : "vegan")}><span>VG</span>{dietText.vegan}<b>{dietMode === "vegan" ? "✓" : "+"}</b></button>
            </div>
            <div className="allergen-subhead"><p>{dietText.allergenHint}</p><h3>{dietText.allergenTitle}</h3></div>
            <div className="allergen-options">
              {allergens.map((allergen) => {
                const checked = selectedAllergens.includes(allergen.id);
                return <button key={allergen.id} className={checked ? "selected" : ""} aria-pressed={checked} onClick={() => toggleAllergen(allergen.id)}>
                  <span><img src={allergenIconPath(allergen.id)} alt="" /></span>{allergenLabel(allergen,lang)}<b>{checked ? "✓" : "+"}</b>
                </button>;
              })}
            </div>
            <div className="allergen-warning"><span>!</span><p>{allergenLegendCopy[lang].warning}</p></div>
          </div>}
        </section>

        <nav ref={categoryNavRef} className="categories" aria-label="Food categories">
          {menu.map((section) => (
            <button data-section-id={section.id} key={section.id} disabled={results.filter((dish) => dish.section.id === section.id).length === 0} className={!query && active === section.id ? "active" : ""} onClick={() => scrollToSection(section.id)}>
              <span>{section.icon}</span>{sectionLabel(section,lang)}<small>{results.filter((dish) => dish.section.id === section.id).length}</small>
            </button>
          ))}
        </nav>

        <div className="service-note"><span>i</span><p>{t.service}</p></div>

        <section className="dish-section" aria-live="polite">
          {query ? <div className="menu-group search-results">
            <div className="section-heading"><div><p>{results.length} {t.result}</p><h2>“{query}”</h2></div></div>
            <div className="dish-list">{results.map((dish, index) => dishButton(dish, index))}</div>
            {results.length === 0 && <div className="empty"><span>⌕</span><h3>{t.empty}</h3><button onClick={() => setQuery("")}>{t.clear}</button></div>}
          </div> : menu.map((section) => {
            const sectionItems = results.filter((dish) => dish.section.id === section.id);
            if (sectionItems.length === 0) return null;
            return <div className="menu-group" id={`section-${section.id}`} key={section.id}>
              <div className="section-heading">
                <div><p>{sectionItems.length} {t.result}</p><h2>{sectionLabel(section,lang)}</h2></div>
                <span className="section-mark">{section.icon}</span>
              </div>
              <div className="dish-list">{sectionItems.map((dish) => dishButton(dish, results.indexOf(dish)))}</div>
            </div>;
          })}
        </section>
      </section>

      <section className="allergen-legend" aria-labelledby="allergen-legend-title">
        <header>
          <p>{allergenLegendCopy[lang].intro}</p>
          <h2 id="allergen-legend-title">{allergenLegendCopy[lang].title}</h2>
        </header>
        <div className="allergen-legend-grid">
          {allergens.map((allergen) => <article key={allergen.id}>
            <img src={allergenIconPath(allergen.id)} alt="" />
            <p>{allergenDescription(allergen.id, lang, allergenLabel(allergen,lang))}</p>
          </article>)}
        </div>
        <div className="allergen-legend-warning"><span>!</span><p>{allergenLegendCopy[lang].warning}</p></div>
      </section>

      <footer>
        <div><span className="footer-logo">AR</span><p>1065 Budapest<br />Podmaniczky utca 18.</p></div>
        <p>Konyha: 12:00–23:00<br />Étterem: 12:00–24:00</p>
      </footer>

      {selected && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedIndex(null); }}>
        <section className="dish-modal" role="dialog" aria-modal="true" aria-label={`${t.details}: ${dishLabel(selected,lang)}`} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          <button className="modal-close" onClick={() => setSelectedIndex(null)} aria-label={t.close}>×</button>
          <div className="modal-photo">
            <img src={dishImages[selected.name] ?? categoryImages[selected.section.id]} alt={selected.name} />
            <span>{sectionLabel(selected.section,lang)}</span>
          </div>
          <div className="modal-content">
            <p className="modal-kicker">{t.details}</p>
            <div className="modal-title"><h2><span className="modal-dish-number">{selected.dishNumber}</span><span>{dishLabel(selected,lang)}</span></h2><strong>{formatPrice(selected.price)} <small>Ft</small></strong></div>
            <p className="modal-description">{localizedDishDescription(selected, lang)}</p>
            {selected.note && <p className="modal-note">{noteLabel(selected,lang)}</p>}
            {dishAllergens(selected, selected.section).length > 0 && <div className="modal-allergens"><small>{allergenLegendCopy[lang].contains}</small><div>{dishAllergens(selected, selected.section).map((id) => { const item = allergens.find((allergen) => allergen.id === id); return item ? <span key={id}><img src={allergenIconPath(id)} alt="" />{allergenLabel(item,lang)}</span> : null; })}</div></div>}
            <p className="allergen-note"><span>i</span>{t.allergen}</p>
            <div className="modal-nav">
              <button disabled={selectedIndex === 0} onClick={() => setSelectedIndex((current) => current !== null ? current - 1 : current)}>
                <b>←</b><span><small>{t.previous}</small>{selectedIndex !== null && selectedIndex > 0 ? `${results[selectedIndex - 1].dishNumber}. ${dishLabel(results[selectedIndex - 1],lang)}` : ""}</span>
              </button>
              <button disabled={selectedIndex === results.length - 1} onClick={() => setSelectedIndex((current) => current !== null ? current + 1 : current)}>
                <span><small>{t.next}</small>{selectedIndex !== null && selectedIndex < results.length - 1 ? `${results[selectedIndex + 1].dishNumber}. ${dishLabel(results[selectedIndex + 1],lang)}` : ""}</span><b>→</b>
              </button>
            </div>
          </div>
        </section>
      </div>}
      <ScrollToTop language={lang}/>
    </main>
  );
}

import type { LanguageCode } from "../LanguagePicker";
import type { DrinkSection } from "./drink-data";

type L = Exclude<LanguageCode, "hu" | "en">;
const order:L[]=["de","it","es","he","fr","el","ar","ru","uk","hr","cs","ro","pl","pt","sk","zh","tr"];
const v=(items:string[])=>Object.fromEntries(order.map((language,index)=>[language,items[index]])) as Record<L,string>;

const labels:Record<string,Record<L,string>>={
 water:v(["Mineralwasser","Acqua minerale","Agua mineral","מים מינרליים","Eaux minérales","Μεταλλικό νερό","مياه معدنية","Минеральная вода","Мінеральна вода","Mineralna voda","Minerální voda","Apă minerală","Woda mineralna","Água mineral","Minerálna voda","矿泉水","Maden suyu"]),
 soft:v(["Erfrischungsgetränke","Bibite","Refrescos","משקאות קלים","Boissons sans alcool","Αναψυκτικά","مشروبات غازية","Прохладительные напитки","Прохолодні напої","Bezalkoholna pića","Nealkoholické nápoje","Băuturi răcoritoare","Napoje bezalkoholowe","Refrigerantes","Nealkoholické nápoje","软饮","Meşrubatlar"]),
 juice:v(["Säfte","Succhi","Zumos","מיצים","Jus de fruits","Χυμοί","عصائر","Соки","Соки","Sokovi","Džusy","Sucuri","Soki","Sumos","Džúsy","果汁","Meyve suları"]),
 lemonade:v(["Limonade","Limonata","Limonada","לימונדה","Limonade","Λεμονάδα","ليمونادة","Лимонад","Лимонад","Limunada","Limonáda","Limonadă","Lemoniada","Limonada","Limonáda","柠檬饮料","Limonata"]),
 nonalc:v(["Alkoholfreies aromatisiertes Bier","Birra aromatizzata analcolica","Cerveza aromatizada sin alcohol","בירה בטעמים ללא אלכוהול","Bière aromatisée sans alcool","Αρωματισμένη μπίρα χωρίς αλκοόλ","بيرة منكهة بدون كحول","Безалкогольное ароматизированное пиво","Безалкогольне ароматизоване пиво","Bezalkoholno aromatizirano pivo","Nealkoholické ochucené pivo","Bere aromatizată fără alcool","Bezalkoholowe piwo smakowe","Cerveja aromatizada sem álcool","Nealkoholické ochutené pivo","无酒精风味啤酒","Alkolsüz aromalı bira"]),
 draft:v(["Fassbier","Birra alla spina","Cerveza de barril","בירה מהחבית","Bière pression","Βαρελίσια μπίρα","بيرة من البرميل","Разливное пиво","Розливне пиво","Točeno pivo","Čepované pivo","Bere la draft","Piwo z beczki","Cerveja de pressão","Čapované pivo","生啤","Fıçı bira"]),
 bottled:v(["Flaschenbier","Birra in bottiglia","Cerveza en botella","בירה בבקבוק","Bière en bouteille","Εμφιαλωμένη μπίρα","بيرة معبأة","Бутылочное пиво","Пляшкове пиво","Pivo u boci","Lahvové pivo","Bere la sticlă","Piwo butelkowe","Cerveja em garrafa","Fľaškové pivo","瓶装啤酒","Şişe bira"]),
 cider:v(["Cider","Sidro","Sidra","סיידר","Cidre","Μηλίτης","سيدر","Сидр","Сидр","Cider","Cider","Cidru","Cydr","Sidra","Cider","苹果酒","Cider"]),
 palinka:v(["Ungarischer Pálinka","Pálinka ungherese","Pálinka húngara","פלינקה הונגרית","Pálinka hongroise","Ουγγρική pálinka","بالينكا مجرية","Венгерская палинка","Угорська палинка","Mađarska pálinka","Maďarská pálinka","Pálinka ungurească","Węgierska pálinka","Pálinka húngara","Maďarská pálinka","匈牙利水果白兰地","Macar pálinka"]),
 grappa:v(["Grappa","Grappa","Grappa","גראפה","Grappa","Γκράπα","غرابا","Граппа","Граппа","Grappa","Grappa","Grappa","Grappa","Grappa","Grappa","格拉帕","Grappa"]),
 vodka:v(["Wodka","Vodka","Vodka","וודקה","Vodka","Βότκα","فودكا","Водка","Горілка","Votka","Vodka","Vodcă","Wódka","Vodca","Vodka","伏特加","Votka"]),
 whisky:v(["Whisky & Whiskey","Whisky e whiskey","Whisky y whiskey","ויסקי","Whisky & whiskey","Ουίσκι","ويسكي","Виски","Віскі","Viski","Whisky","Whisky","Whisky","Whisky","Whisky","威士忌","Viski"]),
 rum:v(["Rum","Rum","Ron","רום","Rhum","Ρούμι","روم","Ром","Ром","Rum","Rum","Rom","Rum","Rum","Rum","朗姆酒","Rom"]),
 cognac:v(["Cognac","Cognac","Coñac","קוניאק","Cognac","Κονιάκ","كونياك","Коньяк","Коньяк","Konjak","Koňak","Coniac","Koniak","Conhaque","Koňak","干邑","Konyak"]),
 tequila:v(["Tequila","Tequila","Tequila","טקילה","Tequila","Τεκίλα","تيكيلا","Текила","Текіла","Tekila","Tequila","Tequila","Tequila","Tequila","Tequila","龙舌兰酒","Tekila"]),
 gin:v(["Gin","Gin","Ginebra","ג׳ין","Gin","Τζιν","جن","Джин","Джин","Gin","Gin","Gin","Gin","Gin","Gin","金酒","Cin"]),
 bitter:v(["Bitter","Bitter","Bíteres","ביטר","Amers","Πικρά λικέρ","مشروبات مُرّة","Биттеры","Бітери","Biteri","Bitters","Bitter","Bittery","Bitters","Bitter","苦味酒","Bitter"]),
 vermouth:v(["Wermut","Vermouth","Vermut","ורמוט","Vermouth","Βερμούτ","فيرموث","Вермут","Вермут","Vermut","Vermut","Vermut","Wermut","Vermute","Vermút","味美思","Vermut"]),
 liqueur:v(["Likör","Liquori","Licores","ליקרים","Liqueurs","Λικέρ","ليكير","Ликёры","Лікери","Likeri","Likéry","Lichioruri","Likiery","Licores","Likéry","利口酒","Likörler"]),
 coffee:v(["Kaffee","Caffè","Café","קפה","Café","Καφές","قهوة","Кофе","Кава","Kava","Káva","Cafea","Kawa","Café","Káva","咖啡","Kahve"]),
 tea:v(["Tee","Tè","Té","תה","Thé","Τσάι","شاي","Чай","Чай","Čaj","Čaj","Ceai","Herbata","Chá","Čaj","茶","Çay"]),
 hotChocolate:v(["Heiße Schokolade","Cioccolata calda","Chocolate caliente","שוקו חם","Chocolat chaud","Ζεστή σοκολάτα","شوكولاتة ساخنة","Горячий шоколад","Гарячий шоколад","Vruća čokolada","Horká čokoláda","Ciocolată caldă","Gorąca czekolada","Chocolate quente","Horúca čokoláda","热巧克力","Sıcak çikolata"]),
 plantMilk:v(["Pflanzendrink","Bevanda vegetale","Bebida vegetal","משקה צמחי","Boisson végétale","Φυτικό ρόφημα","حليب نباتي","Растительное молоко","Рослинне молоко","Biljni napitak","Rostlinný nápoj","Băutură vegetală","Napój roślinny","Bebida vegetal","Rastlinný nápoj","植物奶","Bitkisel süt"]),
};

export function drinkSectionLabel(section:DrinkSection,language:LanguageCode){
 if(language==="hu")return section.hu;
 if(language==="en")return section.en;
 return labels[section.id]?.[language] || section.en;
}


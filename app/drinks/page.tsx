"use client";

import { useEffect, useMemo, useState } from "react";
import LanguagePicker,{type LanguageCode} from "../LanguagePicker";
import { drinkSections, type DrinkSection } from "./drink-data";
import { drinkSectionLabel } from "./drink-category-locales";
import ScrollToTop from "../ScrollToTop";

type Lang=LanguageCode;
type Section=DrinkSection;

const productImages:Record<string,string>={
 "Absolut":"https://www.absolut.com/cdn-cgi/image/format%3Dauto%2Cquality%3D55%2Cwidth%3D414/wp-content/uploads/ABSOLUT_VODKA_700ml_Front_White_Background_LR.jpg",
 "Russian Standard":"https://www.vhv.rs/dpng/d/530-5300299_russian-standard-vodka-700ml-russian-standard-vodka-hd.png",
 "Ciroc":"https://images.ctfassets.net/31x7zf94v2b3/2Jj5kgaQlqOgxs7OlTFMZB/0a37a5c22ffd00f7d3e0bcfe6b5691ec/Bottle_Primary_PDPv2.png",
 "Beluga":"https://vodka-beluga.com/wp-content/uploads/2024/06/NEW-Spaced-PNG-817x1024-1.webp",
 "Grey Goose":"https://www.greygoose.com/binaries/large/content/gallery/greygoose/products/grey-goose-vodka/ggo-bottle-intl.png",
 "Buffalo Trace":"https://www.buffalotracedistillery.com/_next/image/?q=75&url=https%3A%2F%2Fcms.buffalotracedistillery.com%2Fwp-content%2Fuploads%2F2025%2F11%2FBUFFALO_TRACE_BOTTLE-e1765117225509.png&w=750",
 "Jameson":"https://ik.imagekit.io/cvygf2xse/jamesonwhiskey/wp-content/uploads/2025/11/Jameson_pdt.jpg?tr=q-80%2Cw-1427",
 "Jack Daniel’s":"https://pngimg.com/uploads/whisky/whisky_PNG89.png",
 "Johnnie Walker Black":"https://images.ctfassets.net/waruwpig3jxu/40mAmIwhfqUmm72FQCCyob/3724a811cf2735f06e46bd508884c6d7/black-750ml_producthero_halffront_desktop.webp?q=80&w=2560",
 "Glenfiddich":"https://www.glenfiddich.com/sites/default/files/2022-05/GLEN_12YO-min_2.png",
 "Four Roses Small Batch":"https://www.fourrosesbourbon.com/_next/image?q=75&url=https%3A%2F%2Ffour-roses.files.svdcdn.com%2Fproduction%2Fimages%2Fbourbons%2FWeb_Small-batch_2023-06-14-135007_iiyg.png%3Fdm%3D1757960464&w=2560",
 "Maker’s Mark":"https://www.makersmark.com/sites/default/files/styles/original/public/2024-07/makers-mark-bottle-bourbon-whiskey-classic.png.webp?itok=X9ccg_W8",
 "Caol Ila 12 yrs":"https://images.ctfassets.net/glsfy1cpffmh/5c5Ki3rYfqgWdrd6WV92j6/1f48c602e557718dd4c91cdd2505a645/caol-ila-12-year-old-single-malt-scotch-whisky-70cl-transparent.png?fit=fill&fm=webp&q=80",
 "Nikka Coffey Grain":"https://www.nikka.com/en/brands/img/brand_grainwhisky_bottle01.webp"
 ,"Árpád Prémium Lepotica Szilva · Plum":"https://arpadpalinka.cdn.shoprenter.hu/custom/arpadpalinka/image/data/product/Premium/2021/Lepotica-Szilva.jpg.webp"
 ,"Árpád Prémium Cigánymeggy · Sour cherry":"https://arpadpalinka.cdn.shoprenter.hu/custom/arpadpalinka/image/data/product/Premium/2021/Ciganymeggy.jpg.webp"
 ,"Árpád Prémium Irsai Olivér Szőlő · Grape":"https://arpadpalinka.cdn.shoprenter.hu/custom/arpadpalinka/image/data/product/Premium/2021/Irsai-Oliver.jpg.webp"
 ,"Árpád Prémium Magyar Kajszibarack · Apricot":"https://arpadpalinka.cdn.shoprenter.hu/custom/arpadpalinka/image/data/product/Premium/2021/Magyar-Kajszi.jpg.webp"
 ,"Árpád Prémium Piros Vilmos · Williams pear":"https://arpadpalinka.cdn.shoprenter.hu/custom/arpadpalinka/image/data/product/Premium/2021/Piros-Vilmos.jpg.webp"
 ,"Árpád Prémium Kökény · Sloe":"https://idrinks.cdn.shoprenter.hu/custom/idrinks/image/data/product/Palinkak/Arpad/idrinks-arpad-premium-kokeny-palinka.jpg.webp"
 ,"Patinás Mezőtúri Birs · Quince":"https://patinaspalinka.hu/wp-content/uploads/2025/01/Mezoturi_Birs_NB_070.png"
 ,"Patinás Pörköltmagos Fekete Cseresznye · Black cherry":"https://patinaspalinka.hu/wp-content/uploads/2025/01/Porkoltmagos_Cseresznye_NB_070.png"
 ,"Árpád Dupla Ágyas Feketecseresznye":"https://arpadpalinka.cdn.shoprenter.hu/custom/arpadpalinka/image/data/product/Dupla/40-Fekete.png.webp"
 ,"Árpád Dupla Ágyas Barack 40%":"https://arpadpalinka.cdn.shoprenter.hu/custom/arpadpalinka/image/data/product/Dupla/40-Kajszi.png.webp"
 ,"Árpád Dupla Ágyas Kajszibarack 60%":"https://arpadpalinka.cdn.shoprenter.hu/custom/arpadpalinka/image/data/product/Dupla/60-Kajszi.png.webp"
 ,"Árpád Prémium Gyömbér párlat · Ginger":"https://arpadpalinka.cdn.shoprenter.hu/custom/arpadpalinka/image/data/product/Premium/2021/Gyomber2025.jpg.webp"
 ,"Árpád Prémium Mandarin párlat":"https://arpadpalinka.cdn.shoprenter.hu/custom/arpadpalinka/image/data/product/Premium/2021/Mandarin.jpg.webp"
 ,"Patinás Egzotikus Banán párlat":"https://patinaspalinka.hu/wp-content/uploads/2025/01/Egzotikus_Banan_NB_070.png"
 ,"Patinás Pink Szőlő párlat":"https://patinaspalinka.hu/wp-content/uploads/2025/01/Pink_Szolo_NB_070.png"
};

type ServeKind="water"|"tumbler"|"beer"|"shot"|"vodkashot"|"palinkaglass"|"grappa"|"whisky"|"snifter"|"liqueur"|"gin"|"cup";
function ServeIcon({kind,large=false}:{kind:ServeKind;large?:boolean}){
 if(kind==="vodkashot")return <span className={`serve-icon vodka-shot${large?" serve-icon-large":""}`} aria-hidden="true"><img src="/drinks/vodka-shot-glass-alpha.png" alt=""/></span>;
 if(kind==="palinkaglass")return <span className={`serve-icon photo-serve-icon palinka-glass${large?" serve-icon-large":""}`} aria-hidden="true"><img src="/drinks/palinka-glass-alpha.png" alt=""/></span>;
 if(kind==="snifter")return <span className={`serve-icon photo-serve-icon cognac-snifter${large?" serve-icon-large":""}`} aria-hidden="true"><img src="/drinks/cognac-snifter-alpha.png" alt=""/></span>;
 if(kind==="liqueur")return <span className={`serve-icon photo-serve-icon liqueur-glass${large?" serve-icon-large":""}`} aria-hidden="true"><img src="/drinks/liqueur-glass-alpha.png" alt=""/></span>;
 const emoji:Record<Exclude<ServeKind,"vodkashot"|"palinkaglass"|"snifter"|"liqueur">,string>={water:"💧",tumbler:"🥤",beer:"🍺",shot:"🥃",grappa:"🍷",whisky:"🥃",gin:"🍸",cup:"☕️"};
 return <span className={`serve-icon serve-emoji${large?" serve-icon-large":""}`} aria-hidden="true">{emoji[kind]}</span>
}

const serveKinds:Record<string,ServeKind>={water:"water",soft:"tumbler",juice:"tumbler",lemonade:"tumbler",nonalc:"beer",draft:"beer",bottled:"beer",cider:"beer",palinka:"palinkaglass",grappa:"grappa",vodka:"vodkashot",whisky:"whisky",rum:"whisky",cognac:"snifter",tequila:"vodkashot",gin:"gin",bitter:"grappa",vermouth:"grappa",liqueur:"liqueur",coffee:"cup",tea:"cup",hotChocolate:"cup",plantMilk:"cup"};

type CoffeePart="coffee"|"water"|"milk"|"foam";
const coffeeRecipes:Record<string,{parts:{type:CoffeePart;amount:number}[];ratio:string}>={
 "Ristretto":{parts:[{type:"coffee",amount:100}],ratio:"1 concentrated short extraction"},
 "Espresso":{parts:[{type:"coffee",amount:100}],ratio:"1 espresso"},
 "Lungo":{parts:[{type:"coffee",amount:55},{type:"water",amount:45}],ratio:"1 espresso · longer extraction"},
 "Espresso Macchiato":{parts:[{type:"coffee",amount:80},{type:"foam",amount:20}],ratio:"4 coffee · 1 milk foam"},
 "Cappuccino":{parts:[{type:"coffee",amount:33},{type:"milk",amount:33},{type:"foam",amount:34}],ratio:"1 coffee · 1 milk · 1 foam"},
 "Caffè Latte":{parts:[{type:"coffee",amount:17},{type:"milk",amount:70},{type:"foam",amount:13}],ratio:"1 coffee · 4 milk · thin foam"},
 "Latte Macchiato":{parts:[{type:"milk",amount:65},{type:"coffee",amount:20},{type:"foam",amount:15}],ratio:"3 milk · 1 coffee · foam"},
 "Mélange":{parts:[{type:"coffee",amount:34},{type:"milk",amount:33},{type:"foam",amount:33}],ratio:"1 coffee · 1 milk · 1 foam"}
};

const coffeeWords:Record<Lang,Record<CoffeePart,string>>={
 hu:{coffee:"kávé",water:"víz",milk:"tej",foam:"tejhab"},en:{coffee:"coffee",water:"water",milk:"milk",foam:"milk foam"},de:{coffee:"Kaffee",water:"Wasser",milk:"Milch",foam:"Milchschaum"},it:{coffee:"caffè",water:"acqua",milk:"latte",foam:"schiuma di latte"},es:{coffee:"café",water:"agua",milk:"leche",foam:"espuma de leche"},he:{coffee:"קפה",water:"מים",milk:"חלב",foam:"קצף חלב"},fr:{coffee:"café",water:"eau",milk:"lait",foam:"mousse de lait"},el:{coffee:"καφές",water:"νερό",milk:"γάλα",foam:"αφρόγαλα"},ar:{coffee:"قهوة",water:"ماء",milk:"حليب",foam:"رغوة الحليب"},ru:{coffee:"кофе",water:"вода",milk:"молоко",foam:"молочная пена"},
 uk:{coffee:"кава",water:"вода",milk:"молоко",foam:"молочна піна"},hr:{coffee:"kava",water:"voda",milk:"mlijeko",foam:"mliječna pjena"},cs:{coffee:"káva",water:"voda",milk:"mléko",foam:"mléčná pěna"},ro:{coffee:"cafea",water:"apă",milk:"lapte",foam:"spumă de lapte"},pl:{coffee:"kawa",water:"woda",milk:"mleko",foam:"pianka mleczna"},pt:{coffee:"café",water:"água",milk:"leite",foam:"espuma de leite"},sk:{coffee:"káva",water:"voda",milk:"mlieko",foam:"mliečna pena"},zh:{coffee:"咖啡",water:"水",milk:"牛奶",foam:"奶泡"},tr:{coffee:"kahve",water:"su",milk:"süt",foam:"süt köpüğü"}
};

function CoffeeInfographic({name,lang}:{name:string;lang:Lang}){
 const recipe=coffeeRecipes[name]; if(!recipe)return null;
 const styleName=name.toLowerCase().replaceAll(" ","-").replaceAll("è","e");
 return <div className="coffee-infographic"><div className="mauro-brand"><b>CAFFÈ</b> MAURO</div><div className={`coffee-illustration ${styleName}`}><div className="coffee-cup-shell"><div className="coffee-cup" aria-label={recipe.ratio}>{recipe.parts.map((part,index)=><div className={`coffee-layer ${part.type}`} style={{height:`${part.amount}%`}} key={`${part.type}-${index}`}><span>{coffeeWords[lang][part.type]}</span></div>)}</div></div></div><div className="coffee-ratio">{recipe.parts.map(p=><span key={p.type}><i className={p.type}/>{p.amount}% {coffeeWords[lang][p.type]}</span>)}</div></div>
}

const sections:Section[]=drinkSections;

const ui:Record<Lang,{food:string;drinks:string;wine:string;results:string;service:string;search:string}>={
 hu:{food:"Étel",drinks:"Ital",wine:"Bor",results:"ital",service:"A feltüntetett árakhoz 15% szervízdíjat számítunk fel.",search:"Keresés az italok között…"},en:{food:"Food",drinks:"Drinks",wine:"Wine",results:"drinks",service:"A 15% service charge will be added to the listed prices.",search:"Search drinks…"},de:{food:"Speisen",drinks:"Getränke",wine:"Wein",results:"Getränke",service:"Auf die angegebenen Preise berechnen wir 15 % Servicegebühr.",search:"Getränke suchen…"},it:{food:"Piatti",drinks:"Bevande",wine:"Vini",results:"bevande",service:"Ai prezzi indicati viene aggiunto il 15% di servizio.",search:"Cerca bevande…"},es:{food:"Comida",drinks:"Bebidas",wine:"Vinos",results:"bebidas",service:"A los precios indicados se añade un 15% de servicio.",search:"Buscar bebidas…"},he:{food:"אוכל",drinks:"משקאות",wine:"יין",results:"משקאות",service:"למחירים המוצגים תתווסף עמלת שירות של 15%.",search:"חיפוש משקאות…"},fr:{food:"Cuisine",drinks:"Boissons",wine:"Vins",results:"boissons",service:"Un service de 15 % sera ajouté aux prix indiqués.",search:"Rechercher une boisson…"},el:{food:"Φαγητό",drinks:"Ποτά",wine:"Κρασί",results:"ποτά",service:"Στις τιμές προστίθεται 15% χρέωση εξυπηρέτησης.",search:"Αναζήτηση ποτών…"},ar:{food:"الطعام",drinks:"المشروبات",wine:"النبيذ",results:"مشروبات",service:"تضاف رسوم خدمة بنسبة 15% إلى الأسعار الموضحة.",search:"البحث في المشروبات…"},ru:{food:"Блюда",drinks:"Напитки",wine:"Вино",results:"напитков",service:"К указанным ценам добавляется сервисный сбор 15%.",search:"Поиск по напиткам…"},
 uk:{food:"Страви",drinks:"Напої",wine:"Вино",results:"напоїв",service:"До вказаних цін додається 15% за обслуговування.",search:"Пошук напоїв…"},hr:{food:"Jela",drinks:"Pića",wine:"Vino",results:"pića",service:"Na navedene cijene dodaje se 15% naknade za uslugu.",search:"Pretražite pića…"},cs:{food:"Jídlo",drinks:"Nápoje",wine:"Víno",results:"nápojů",service:"K uvedeným cenám účtujeme 15% servisní poplatek.",search:"Hledat nápoje…"},ro:{food:"Mâncare",drinks:"Băuturi",wine:"Vin",results:"băuturi",service:"La prețurile afișate se adaugă o taxă de serviciu de 15%.",search:"Căutați băuturi…"},pl:{food:"Dania",drinks:"Napoje",wine:"Wino",results:"napojów",service:"Do podanych cen doliczamy 15% opłaty serwisowej.",search:"Szukaj napojów…"},pt:{food:"Pratos",drinks:"Bebidas",wine:"Vinhos",results:"bebidas",service:"Aos preços indicados acresce uma taxa de serviço de 15%.",search:"Pesquisar bebidas…"},sk:{food:"Jedlá",drinks:"Nápoje",wine:"Víno",results:"nápojov",service:"K uvedeným cenám účtujeme 15 % servisný poplatok.",search:"Hľadať nápoje…"},zh:{food:"菜品",drinks:"饮品",wine:"葡萄酒",results:"款饮品",service:"所列价格另加15%服务费。",search:"搜索饮品…"},tr:{food:"Yemekler",drinks:"İçecekler",wine:"Şarap",results:"içecek",service:"Belirtilen fiyatlara %15 servis ücreti eklenir.",search:"İçeceklerde ara…"}
};

const ukrainianDrinkNames:Record<string,string>={
 "Cappy Apple":"Cappy Яблуко","Cappy Orange":"Cappy Апельсин","Cappy Pineapple":"Cappy Ананас","Cappy Peach":"Cappy Персик","Cappy Strawberry":"Cappy Полуниця","Zuegg Blueberry":"Zuegg Чорниця","Zuegg Pomegranate":"Zuegg Гранат","Zuegg Tomato":"Zuegg Томат","Fuzetea Lemon / Peach":"Fuzetea Лимон / Персик",
 "Freshly squeezed orange juice":"Свіжовичавлений апельсиновий сік","House lemonade · ask our team about today’s flavours":"Домашній лимонад · запитайте про сьогоднішні смаки","Dilmah tea selection":"Чай Dilmah в асортименті","Fresh mint tea":"Чай зі свіжою м’ятою","Hot chocolate":"Гарячий шоколад","Plant milk":"Рослинне молоко",
 "Árpád Prémium Lepotica Szilva · Plum":"Árpád Prémium Lepotica Szilva · слива","Árpád Prémium Cigánymeggy · Sour cherry":"Árpád Prémium Cigánymeggy · кисла вишня","Árpád Prémium Irsai Olivér Szőlő · Grape":"Árpád Prémium Irsai Olivér Szőlő · виноград","Árpád Prémium Magyar Kajszibarack · Apricot":"Árpád Prémium Magyar Kajszibarack · абрикос","Árpád Prémium Piros Vilmos · Williams pear":"Árpád Prémium Piros Vilmos · груша Вільямс","Árpád Prémium Kökény · Sloe":"Árpád Prémium Kökény · терен","Patinás Mezőtúri Birs · Quince":"Patinás Mezőtúri Birs · айва","Patinás Pörköltmagos Fekete Cseresznye · Black cherry":"Patinás Pörköltmagos Fekete Cseresznye · чорна черешня","Árpád Prémium Gyömbér párlat · Ginger":"Árpád Prémium Gyömbér párlat · імбир"
};

export default function DrinksPage(){
 const [lang,setLang]=useState<Lang>("hu"); const [active,setActive]=useState("water"); const [query,setQuery]=useState(""); const [searchOpen,setSearchOpen]=useState(false); const [openDrink,setOpenDrink]=useState<string|null>(null);
 const t=ui[lang]; const rtl=lang==="he"||lang==="ar";
 useEffect(()=>{const allowed:Lang[]=["hu","en","de","it","es","he","fr","el","ar","ru","uk","hr","cs","ro","pl","pt","sk","zh","tr"];const url=new URLSearchParams(location.search).get("lang") as Lang|null;const saved=localStorage.getItem("ape-regina-language") as Lang|null;const next=url&&allowed.includes(url)?url:saved&&allowed.includes(saved)?saved:null;if(next)setLang(next)},[]);
 const changeLanguage=(next:Lang)=>{setLang(next);localStorage.setItem("ape-regina-language",next)};
 const label=(s:Section)=>drinkSectionLabel(s,lang);
 const drinkName=(name:string)=>lang==="uk"?ukrainianDrinkNames[name]||name:name;
 const visible=useMemo(()=>sections.map(s=>({...s,items:s.items.filter(i=>`${i.name} ${i.variants}`.toLowerCase().includes(query.toLowerCase()))})).filter(s=>s.items.length),[query]);
 const scroll=(id:string)=>{setActive(id);document.getElementById(`drink-${id}`)?.scrollIntoView({behavior:"smooth",block:"start"})};
 return <main className={rtl?"drink-page rtl":"drink-page"} dir={rtl?"rtl":"ltr"} lang={lang}>
  <header className="topbar"><a className="brand" href={`/?lang=${lang}`}><span className="bee">AR</span><span>APE REGINA</span></a><div className="top-actions"><button className="search-button" onClick={()=>setSearchOpen(!searchOpen)} aria-label={t.search}><span/></button><LanguagePicker value={lang} onChange={changeLanguage}/></div>{searchOpen&&<div className="search-popover"><span className="search-popover-icon"/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/><button onClick={()=>{setQuery("");setSearchOpen(false)}}>×</button></div>}</header>
  <section className="hero wine-hero"><p>Ape Regina · Podmaniczky</p><div className="menu-tabs"><a href={`/?lang=${lang}`}>{t.food}</a><button className="active">{t.drinks}</button><a href={`/wine?lang=${lang}`}>{t.wine}</a></div></section>
  <section className="drink-shell"><nav className="categories drink-categories">{sections.map(s=><button key={s.id} className={active===s.id&&!query?"active":""} onClick={()=>scroll(s.id)}><span className="category-serve-icon"><ServeIcon kind={serveKinds[s.id]}/></span>{label(s)}<small>{s.items.length}</small></button>)}</nav><div className="service-note"><span>i</span><p>{t.service}</p></div><div className="drink-results"><p><b>{visible.reduce((n,s)=>n+s.items.length,0)}</b> {t.results}</p></div>{visible.map(s=><section className="drink-group" id={`drink-${s.id}`} key={s.id}><div className="section-heading"><div><p>{s.items.length} {t.results}</p><h2>{label(s)}</h2>{s.id==="coffee"&&<p className="section-brand">Caffè Mauro</p>}</div><span className="section-mark section-serve-mark"><ServeIcon kind={serveKinds[s.id]}/></span></div><div className="drink-list">{s.items.map(i=>{const key=`${s.id}-${i.name}`;const image=productImages[i.name];const expanded=openDrink===key;const kind=serveKinds[s.id];const coffee=Boolean(coffeeRecipes[i.name]);return <article className={`drink-row expandable${expanded?" expanded":""}`} key={key}><button className="drink-row-main" onClick={()=>setOpenDrink(expanded?null:key)} aria-expanded={expanded}><span className="drink-name"><h3>{drinkName(i.name)}</h3><span className="drink-price"><ServeIcon kind={kind}/><span>{i.variants}</span></span></span><span className="drink-expand" aria-hidden="true">{expanded?"−":"+"}</span></button>{expanded&&<div className={`drink-detail${coffee?" coffee-detail":image?" has-photo":" glass-detail"}`}>{coffee?<CoffeeInfographic name={i.name} lang={lang}/>:image?<img src={image} alt={`${drinkName(i.name)} bottle`}/>:<div className="serve-visual"><ServeIcon kind={kind} large/><strong>{drinkName(i.name)}</strong></div>}</div>}</article>})}</div></section>)}</section>
  <ScrollToTop language={lang}/>
 </main>
}

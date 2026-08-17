"use client";

import { useEffect, useState } from "react";
import type { LanguageCode } from "./LanguagePicker";

const labels:Record<LanguageCode,string>={
 hu:"Vissza az oldal tetejére",en:"Back to top",de:"Nach oben",it:"Torna su",es:"Volver arriba",he:"חזרה למעלה",
 fr:"Retour en haut",el:"Επιστροφή στην κορυφή",ar:"العودة إلى الأعلى",ru:"Наверх",uk:"Нагору",hr:"Na vrh",
 cs:"Nahoru",ro:"Înapoi sus",pl:"Do góry",pt:"Voltar ao topo",sk:"Nahor",zh:"返回顶部",tr:"Yukarı dön",
};

export default function ScrollToTop({language}:{language:LanguageCode}){
 const [visible,setVisible]=useState(false);
 useEffect(()=>{
  const update=()=>setVisible(window.scrollY>520);
  update();
  window.addEventListener("scroll",update,{passive:true});
  return()=>window.removeEventListener("scroll",update);
 },[]);
 return <button className={`scroll-to-top${visible?" visible":""}`} onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} aria-label={labels[language]} title={labels[language]}><span aria-hidden="true">↑</span></button>;
}


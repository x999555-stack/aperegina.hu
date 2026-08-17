"use client";

import { useState } from "react";

export type LanguageCode = "hu" | "en" | "de" | "it" | "es" | "he" | "fr" | "el" | "ar" | "ru" | "uk" | "hr" | "cs" | "ro" | "pl" | "pt" | "sk" | "zh" | "tr";

const languages:{code:LanguageCode;flag:string;name:string}[]=[
  {code:"hu",flag:"🇭🇺",name:"Magyar"},{code:"en",flag:"🇬🇧",name:"English"},
  {code:"it",flag:"🇮🇹",name:"Italiano"},{code:"de",flag:"🇩🇪",name:"Deutsch"},
  {code:"fr",flag:"🇫🇷",name:"Français"},{code:"es",flag:"🇪🇸",name:"Español"},
  {code:"pt",flag:"🇵🇹",name:"Português"},{code:"sk",flag:"🇸🇰",name:"Slovenčina"},
  {code:"uk",flag:"🇺🇦",name:"Українська"},{code:"ro",flag:"🇷🇴",name:"Română"},
  {code:"hr",flag:"🇭🇷",name:"Hrvatski"},{code:"cs",flag:"🇨🇿",name:"Čeština"},
  {code:"pl",flag:"🇵🇱",name:"Polski"},{code:"ru",flag:"🇷🇺",name:"Русский"},
  {code:"el",flag:"🇬🇷",name:"Ελληνικά"},{code:"tr",flag:"🇹🇷",name:"Türkçe"},
  {code:"he",flag:"🇮🇱",name:"עברית"},{code:"ar",flag:"🇸🇦",name:"العربية"},
  {code:"zh",flag:"🇨🇳",name:"简体中文"}
];

export default function LanguagePicker({value,onChange}:{value:LanguageCode;onChange:(value:LanguageCode)=>void}){
  const [open,setOpen]=useState(false);
  const current=languages.find(item=>item.code===value)!;
  return <div className="language-picker">
    <button className="language-flag" aria-label={current.name} aria-expanded={open} onClick={()=>setOpen(!open)}>
      <span className="flag-art" aria-hidden="true">{current.flag}</span><b>{current.code.toUpperCase()}</b>
    </button>
    {open&&<div className="language-menu" role="menu">
      {languages.map(item=><button key={item.code} className={item.code===value?"active":""} role="menuitem" onClick={()=>{onChange(item.code);setOpen(false)}}>
        <span className="mini-flag"><i aria-hidden="true">{item.flag}</i><b>{item.code.toUpperCase()}</b></span><em>{item.name}</em>{item.code===value&&<strong>✓</strong>}
      </button>)}
    </div>}
  </div>;
}

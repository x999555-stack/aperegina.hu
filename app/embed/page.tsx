"use client";

import { useMemo, useState } from "react";

const SITE_URL = "https://ape-regina-mobile-menu.b74.chatgpt.site";

const languageOptions = [
  ["hu", "Magyar"],
  ["en", "English"],
  ["it", "Italiano"],
  ["de", "Deutsch"],
  ["fr", "Français"],
  ["es", "Español"],
  ["pt", "Português"],
  ["ru", "Русский"],
  ["uk", "Українська"],
] as const;

function standaloneHtml(language: string) {
  return `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ape Regina — меню</title>
  <style>
    html, body { margin: 0; min-height: 100%; background: #0d183d; }
    .ape-regina-menu {
      width: 100%;
      min-height: 100vh;
      overflow: hidden;
      background: #0d183d;
    }
    .ape-regina-menu iframe {
      display: block;
      width: 100%;
      height: 100vh;
      min-height: 760px;
      border: 0;
      background: #0d183d;
    }
    @media (max-width: 640px) {
      .ape-regina-menu iframe { min-height: 100dvh; }
    }
  </style>
</head>
<body>
  <main class="ape-regina-menu">
    <iframe
      src="${SITE_URL}/?lang=${language}"
      title="Ape Regina — интерактивное меню"
      loading="eager"
      allow="fullscreen"
    ></iframe>
  </main>
</body>
</html>`;
}

function framerEmbed(language: string) {
  return `<div style="width:100%;height:100%;min-height:100vh;overflow:hidden;background:#0d183d;">
  <iframe
    src="${SITE_URL}/?lang=${language}"
    title="Ape Regina — интерактивное меню"
    loading="eager"
    allow="fullscreen"
    style="display:block;width:100%;height:100%;min-height:100vh;border:0;background:#0d183d;"
  ></iframe>
</div>`;
}

export default function EmbedPage() {
  const [language, setLanguage] = useState("ru");
  const [format, setFormat] = useState<"framer" | "html">("framer");
  const [copied, setCopied] = useState(false);
  const code = useMemo(() => format === "framer" ? framerEmbed(language) : standaloneHtml(language), [format, language]);

  const copyCode = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const downloadCode = () => {
    const blob = new Blob([code], { type: "text/html;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.download = format === "framer" ? "ape-regina-framer-embed.txt" : "ape-regina-menu.html";
    anchor.click();
    URL.revokeObjectURL(href);
  };

  return (
    <main className="embed-page">
      <header className="embed-header">
        <a href="/?lang=ru" className="embed-brand" aria-label="Вернуться в меню">
          <span>AR</span>
          <b>APE REGINA</b>
        </a>
        <a href="/?lang=ru" className="embed-back">Открыть меню ↗</a>
      </header>

      <section className="embed-intro">
        <p>ГОТОВЫЙ КОД ДЛЯ FRAMER</p>
        <h1>Интерактивное меню<br />для нового сайта</h1>
        <div className="embed-lead">
          Основной вариант подготовлен для компонента Embed во Framer. Веб-мастер
          вставляет код один раз, а меню, напитки и винная карта обновляются
          автоматически.
        </div>
      </section>

      <section className="embed-workspace">
        <div className="embed-format-tabs" role="tablist" aria-label="Формат кода">
          <button type="button" className={format === "framer" ? "active" : ""} onClick={() => setFormat("framer")}>Framer Embed</button>
          <button type="button" className={format === "html" ? "active" : ""} onClick={() => setFormat("html")}>Полная HTML-страница</button>
        </div>
        <div className="embed-controls">
          <label>
            Язык при первом открытии
            <select value={language} onChange={(event) => setLanguage(event.target.value)}>
              {languageOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <div>
            <button type="button" className="embed-secondary" onClick={downloadCode}>{format === "framer" ? "Скачать .txt" : "Скачать .html"}</button>
            <button type="button" className="embed-primary" onClick={copyCode}>{copied ? "Скопировано ✓" : format === "framer" ? "Скопировать для Framer" : "Скопировать HTML"}</button>
          </div>
        </div>

        <div className="embed-code-card">
          <div className="embed-code-title"><span></span><span></span><span></span><b>{format === "framer" ? "Framer / Embed" : "ape-regina-menu.html"}</b></div>
          <pre><code>{code}</code></pre>
        </div>

        <aside className="embed-note">
          <span>i</span>
          {format === "framer" ? (
            <div>
              <strong>Что должен сделать веб-мастер во Framer:</strong>
              <ol>
                <li>Создать отдельную страницу без стандартной шапки и подвала.</li>
                <li>Добавить компонент <b>Embed</b> и выбрать режим HTML.</li>
                <li>Вставить код целиком, задать ширину <b>Fill</b> и высоту <b>100vh</b>.</li>
                <li>Для мобильного и десктопного breakpoint оставить ширину 100%.</li>
              </ol>
            </div>
          ) : (
            <p><strong>Для отдельного хостинга:</strong> загрузите скачанный HTML-файл как самостоятельную страницу. Для Framer используйте первый вариант, он короче и надёжнее.</p>
          )}
        </aside>
      </section>

      <section className="embed-preview-section">
        <div>
          <p>ПРОВЕРКА ПЕРЕД УСТАНОВКОЙ</p>
          <h2>Так меню будет выглядеть на сайте</h2>
        </div>
        <div className="embed-preview-frame">
          <iframe src={`${SITE_URL}/?lang=${language}`} title="Предпросмотр меню Ape Regina" />
        </div>
      </section>
    </main>
  );
}

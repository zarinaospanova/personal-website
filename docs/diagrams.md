# UML diagrams (Mermaid source — paste into https://mermaid.live to render)

## 1. Sequence diagram — visitor switches language

```mermaid
sequenceDiagram
    actor V as Visitor
    participant B as Browser
    participant M as main.js
    participant I as i18n.js (I18N)
    participant S as localStorage

    V->>B: Opens https://site/?lang=ru
    B->>M: DOMContentLoaded
    M->>M: pickInitialLang() (URL → storage → browser → en)
    M->>I: read I18N["ru"]
    M->>B: set <html lang>, <title>, meta, all [data-i18n] text
    M->>S: save "ru"
    V->>B: Clicks "ҚАЗ"
    B->>M: click event (data-lang="kk")
    M->>I: read I18N["kk"]
    M->>B: update text, lists, aria-pressed, ?lang=kk
    M->>S: save "kk"
```

## 2. Use-case diagram — visitor goals

```mermaid
flowchart LR
    V([Visitor / recruiter / teacher])
    V --> UC1((Read introduction))
    V --> UC2((Switch language kk / ru / en / zh))
    V --> UC3((View education and courses))
    V --> UC4((View interests and achievements))
    V --> UC5((Open projects on GitHub))
    V --> UC6((Send message via contact form))
    UC6 -.includes.-> UC7((Validate input))
    V --> UC8((Read privacy statement))
```

## 3. Component diagram — site structure

```mermaid
flowchart TB
    subgraph Hosting["InfinityFree (Apache, HTTPS)"]
        HT[.htaccess<br/>UTF-8, 404, headers]
        subgraph Client["Visitor's browser"]
            HTML[index.html<br/>semantic structure, data-i18n keys]
            CSS[css/style.css<br/>layout, responsive, animation]
            I18N[js/i18n.js<br/>content: kk / ru / en / zh]
            MAIN[js/main.js<br/>LanguageSwitcher · FormValidator · Menu · Reveal]
            LS[(localStorage<br/>site-lang)]
        end
        E404[404.html]
    end
    MAIL[Visitor's email app]
    GH[GitHub profile]

    HTML --> CSS
    HTML --> MAIN
    MAIN --> I18N
    MAIN <--> LS
    MAIN -->|mailto:| MAIL
    HTML -->|link| GH
    HT --> E404
```

## 4. Sitemap

```mermaid
flowchart LR
    Home["index.html (one page)"] --> A[#about — Introduction]
    Home --> E[#education — KBTU, School-gymnasium 152]
    Home --> C[#courses — Completed courses]
    Home --> I[#interests — Hobbies, achievements, extracurricular]
    Home --> P[#projects — GitHub, this website]
    Home --> F[#plans — Master's in London]
    Home --> K[#contact — Form + Privacy]
    Home -.-> N[404.html]
    Lang{{"Language switch ҚАЗ / РУС / ENG / 中文 — in header on every screen"}} --- Home
```

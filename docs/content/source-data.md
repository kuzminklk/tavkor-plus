# Source data

Status: verified against primary and registry sources on **2026-12-10** (Europe/Minsk, UTC+3)
Owner: content
Related: [content policy](../specs/content-policy.md) · [translation notes](translation-notes.md) · [image credits](../design/image-credits.md)

This file records where every fact on the site comes from, what is confirmed and
what is not. `src/lib/site.ts`, `src/content/company.ts`, `src/content/projects.ts`
and the locale catalogues in `messages/` must not contradict it. Anything not
listed here is treated as unconfirmed and must not be claimed in copy.

## 1. Company identity

| Item                          | Value                                                                                                         | Evidence                                                        |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Name (ru)                     | **ООО «Тавкор Плюс»** / «Тавкор Плюс» (short)                                                                 | tavkor.by, BSCA registry, state employment portal               |
| Name (be)                     | «Таўкар Плюс» (ТАА «Таўкар Плюс»)                                                                             | Transliteration by the team; no official Belarusian wordmark    |
| Name (en)                     | Tavkor Plus (Tavkor Plus LLC)                                                                                 | Transliteration by the team for the English catalogue           |
| Legal form                    | Общество с ограниченной ответственностью                                                                      | BSCA registry `BY/112 2.5555`                                   |
| UNP (taxpayer number)         | **590774183**                                                                                                 | BSCA registry; state employment portal; job reposts             |
| Registered                    | **23.02.2010**                                                                                                | BSCA registry (`Дата государственной регистрации`)              |
| Registered / physical address | **230415, Гродненская обл., г. Волковыск, ул. Октябрьская, 151А**                                             | tavkor.by contacts and footer; BSCA registry (same address)     |
| Director                      | **Прокопович Валерий Викентьевич**                                                                            | tavkor.by contacts; BSCA registry; state employment portal      |
| Industry                      | Общее строительство зданий (general construction of buildings)                                                | State employment portal company card                            |
| Website (source)              | <https://tavkor.by> — WordPress site with О компании, Сертификаты, Проекты, Вакансии, Контакты                | Retrieved 2026-12-10                                            |
| Email                         | **tavkor@mail.ru**                                                                                            | tavkor.by contacts/footer; BSCA registry                        |
| Fax                           | +375 15 122 75 34                                                                                             | BSCA registry (`Факс`)                                          |
| Viber chat (header)           | `viber://chat?number=%2B375445701887` — accounting mobile                                                     | tavkor.by header                                                |
| Instagram                     | **No official account found.** Only third-party reposts of job ads exist; the site does not present Instagram | Composio/ScrapeCreators profile probes returned 404 for handles |

The brand line used on the source site is «Строим будущее, меняем прошлое»
("We build the future, we change the past") and the hero claim is
«Ваш надёжный генеральный подрядчик по строительству заправочных станций и
объектов недвижимости любой сложности». Both are the company's own words and may
be reused or refined (see [content brief](content-brief.md)).

## 2. Offices and public contacts

| Office    | Address                                                                    | Phone             | Geo (OSM/Nominatim) |
| --------- | -------------------------------------------------------------------------- | ----------------- | ------------------- |
| Волковыск | 230415, Гродненская обл., г. Волковыск, ул. Октябрьская, 151А              | +375 15 129 25 63 | 53.1233, 24.4077    |
| Минск     | 220073, г. Минск, ул. Бирюзова, 10А, пом. 27Н, офис 503 (БЦ «Green Plaza») | +375 17 232 25 34 | 53.91294, 27.5134   |

The Volkovysk coordinates come from OpenStreetMap / Nominatim (`Октябрьская 151`,
Кастрычніцкая вуліца, Крысевічы industrial area) and are approximate at the
building level — the site links out to maps instead of embedding them.

### People published by the company on tavkor.by/контакты

| Role (key)    | Name                             | Phone             |
| ------------- | -------------------------------- | ----------------- |
| director      | Прокопович Валерий Викентьевич   | +375 15 129 25 63 |
| deputy        | Федутик Татьяна Здиславовна      | +375 29 605 18 03 |
| chiefEngineer | Бородецкий Олег Сергеевич        | +375 29 696 53 51 |
| accounting    | — (department)                   | +375 44 570 18 87 |
| hr            | Иодковская Марина Францевна      | +375 44 587 58 53 |
| pto           | Островская Екатерина Анатольевна | +375 44 577 13 68 |

The accredited laboratory's head (Косинский Александр Иванович,
+375 44 534 45 58) and the laboratory's accreditation details come from the BSCA
registry entry `BY/112 2.5555` and may be shown on the documents/about pages as
company facts. Do not publish home addresses, personal emails or other private
data.

### Address conflicts (resolved)

- **Почтовый индекс 231900** appears on the state employment portal; **230415** is
  used by the company itself and by the BSCA registry. The site uses **230415**.
- **ул. Брестская, 22, Волковыск** appears on spravbiz.ru; it contradicts every
  company and registry source and is treated as an outdated listing — not used.
- Working hours **Mon–Fri 08:00–17:00** come only from a directory listing
  (spravbiz.ru), not from the company's own site. Office hours are therefore
  **not claimed**; only "two offices" and the published phones are.

## 3. Capabilities (company's own copy)

From <https://tavkor.by/o-kompanii/> (retrieved 2026-12-10):

> ООО «Тавкор Плюс» основано в 2010 году в городе Волковыск. … имеет все
> необходимые разрешительные документы для выполнения полного комплекса
> строительных работ в качестве генерального подрядчика — аттестаты соответствия
> на выполняемые работы, аттестат 3-ей категории на выполнение функций
> генерального подрядчика. … сертифицирована в области производимых строительных
> и специализированных работ и имеет свидетельство о технической компетентности
> системы производственного контроля. … внедрены и действуют система менеджмента
> качества согласно ISO 9001, а также система управления охраной труда ISO 45001.
> … имеет в собственности производственную базу в г. Волковыск … собственный
> большой парк техники (легковые и грузовые автомобили, автокран, экскаваторы),
> сертифицированное производство заполнений оконных и дверных проемов из ПВХ,
> испытательную лабораторию соответствующую стандарту ГОСТ ISO/IEC 17025-2019.

Priority direction, from <https://tavkor.by/category/proekty/>:

> Приоритетным направлением нашей деятельности является строительство и
> реконструкция автозаправочных станций. … реализовано более 50 проектов в
> области строительства, ремонта и реконструкции зданий промышленного и жилого
> назначения.

### Document set (from /sertifikaty/)

- Аттестаты соответствия на право выполнения работ.
- Аттестат 3-ей категории на выполнение функций генерального подрядчика.
- Свидетельство о технической компетентности системы производственного контроля.
- Сертификаты соответствия: производство окон из ПВХ; благоустройство; наружные
  сети и сооружения; гидроизоляция; тепловая изоляция ограждающих конструкций;
  устройство фундаментов; сварочное производство.
- ISO 9001:2015 (quality management).
- ISO 45001:2020 (occupational health and safety).
- Лаборатория электрофизических измерений, ГОСТ ISO/IEC 17025-2019,
  accreditation `BY/112 2.5555`, cycle 31.01.2025 — 31.01.2030; scope: electrical
  apparatus, power and lighting networks, AC/DC secondary circuits and power cable
  lines up to 1000 V, RCD-D, circuit breakers.

The scans themselves are public on the source site but are **not** republished
here: the site lists the document set and links readers to the company for
copies. This avoids low-resolution scans and duplication of personal signatures.

### Build process published by the company (o-kompanii)

Изучение проектно-сметной документации → требования к объекту → финансовая
модель → коммерческое предложение и календарный план → участие в конкурсе →
договор генерального подряда → разработка и согласование рабочего проекта →
разрешения → СМР → поставка оборудования → пусконаладка и опытная эксплуатация →
эксплуатация и мониторинг → гарантийное обслуживание.

The site condenses this into a five-step process (analyse, engineer & approve,
build, commission, warranty) — do not contradict the published order, only group
it.

## 4. Careers (company's own copy, /vakansii/)

| Fact            | Value                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Average tenure  | 8 years                                                                                                                                                                                                                                                                                                                                                                                          |
| Average salary  | 2000 BYN and more                                                                                                                                                                                                                                                                                                                                                                                |
| Retention       | 97% of employees stay permanently                                                                                                                                                                                                                                                                                                                                                                |
| Benefits        | full social package; housing on business trips; payments per law                                                                                                                                                                                                                                                                                                                                 |
| Principles      | teamwork is the defining factor of company development                                                                                                                                                                                                                                                                                                                                           |
| Recruitment     | HR: Иодковская Марина Францевна, +375 44 587 58 53                                                                                                                                                                                                                                                                                                                                               |
| Open roles (11) | монтажник санитарно-технических систем и оборудования — от 3000 BYN; электромонтажник — от 3000; арматурщик — от 2000; облицовщик-плиточник — от 2500; кровельщик — от 2500; монтажник наружных трубопроводов — от 3000; монтажник систем вентиляции — от 3000; подсобный рабочий — от 1500; машинист автомобильного крана — от 3500; водитель категории D — от 2000; дорожный рабочий — от 2000 |

Cross-check on the state employment portal (gsz.gov.by, business entity 182468,
retrieved 2026-12-10) shows 11 active vacancies including сметчик (3500),
арматурщик, машинист экскаватора, бетонщик, каменщик, штукатур and others, many
with shift work in Minsk and company-provided housing. The site uses the
company's own 11-role list and salary floors; do not mix in portal-only roles.

## 5. Projects (confirmed detail pages)

22 project detail pages on tavkor.by, 2017–2026. The catalogue below is the
canonical mapping used by `src/content/projects.ts`. Titles are the company's own
object names (shortened only in display copy). `gallery` = number of images on
that source page; the media library selects from them.

| #   | slug                     | Year | Category   | Customer (key)       | City (key)        | Source path (tavkor.by)                                                | imgs |
| --- | ------------------------ | ---- | ---------- | -------------------- | ----------------- | ---------------------------------------------------------------------- | ---- |
| 01  | azs-77-senitsy           | 2026 | azs        | belorusneft-minskobl | minsk-region      | /rekonstrukcija-azs-77-…senickij-s-s-50/                               | 18   |
| 02  | azs-82-shomyslitsy       | 2026 | azs        | belorusneft-minskobl | minsk-region      | /rekonstrukcija-azs-82-…izvestij-mkad/                                 | 17   |
| 03  | service-building-mogilev | 2026 | azs        | belorusneft-mogilev  | mogilev           | /vozvedenie-zdanija-servisnogo-obsluzhivanija-…mogileve/               | 39   |
| 04  | grain-complex-penchitsy  | 2026 | industrial | grodnonefteprodukt   | dyatlovo-region   | /vozvedenie-zsk-…d-penchicy-djatlovskogo-rajona/                       | 95   |
| 05  | azs-32-slonim            | 2025 | azs        | grodnonefteprodukt   | slonim            | /rekonstrukcija-azs-32-g-slonim/                                       | 64   |
| 06  | mazs-5-lida              | 2025 | azs        | lida-nefteprodukt    | lida              | /rekonstrukcija-zdanija-mazs-5-g-lida-…/                               | 38   |
| 07  | press-foundation         | 2025 | industrial | grodno-vtorchermet   | volkovysk         | /vozvedenie-fundamenta-dlja-gidravlicheskih-press-nozhnic-…            | 104  |
| 08  | azs-79-vishnevka         | 2024 | azs        | belorusneft-minskobl | minsk-region      | /rekonstrukcija-azs-79-…vishnevka/                                     | 22   |
| 09  | azs-8-zhodino            | 2024 | azs        | belorusneft-minskobl | zhodino           | /rekonstrukcija-azs-8-g-zhodino-…/                                     | 59   |
| 10  | dormitory-pleshchenitsy  | 2024 | civil      | belorusneft-minskobl | pleshchenitsy     | /rekonstrukcija-zdanija-obshhezhitija-v-g-p-pleshhenicy-…/             | 46   |
| 11  | ev-grodno-folyush        | 2024 | energy     | belorusneft-po       | grodno            | /superbystryj-jelektrozarjadnyj-kompleks-na-op-foljush-g-grodno/       | 8    |
| 12  | ev-volkovysk-pankova     | 2024 | energy     | belorusneft-po       | volkovysk         | /zarjadnye-stancii-dlja-jelektromobilnogo-transporta-…pankova-57a/     | 17   |
| 13  | azs-11-brest             | 2023 | azs        | brestnefteprodukt    | brest             | /rekonstrukcija-azs-11-g-brest-pr-d-krepostnoj-4/                      | 8    |
| 14  | azs-3-minsk              | 2023 | azs        | minskavtozapravka    | minsk             | /rekonstrukcija-azs-3-ul-serova-g-minske/                              | 16   |
| 15  | bellakt-milk-tanks       | 2022 | industrial | bellakt              | volkovysk         | /montazh-emkostej-dlja-prijomki-moloka-…oktjabrskaja-133/              | 27   |
| 16  | azs-14-bolshaya-kaplica  | 2022 | azs        | grodnonefteprodukt   | grodno-region     | /rekonstrukcija-azs-14-v-d-bolshaja-kaplica-grodnenskogo-rajona/       | 13   |
| 17  | azs-62-borovlyany        | 2021 | azs        | belorusneft-minskobl | borovlyany        | /azs-na-13-14-km-pravo-avtodorogi-m-3-minsk-vitebsk-azs-62-borovljany/ | 15   |
| 18  | azs-chizhovka            | 2021 | azs        | minskavtozapravka    | minsk             | /stroitelstvo-azs-chizhovka-…/                                         | 8    |
| 19  | azs-7-skidel             | 2020 | azs        | grodnonefteprodukt   | skidel            | /rekonstrukcija-azs-7-po-ul-lenina-76b-v-g-skidel/                     | 21   |
| 20  | azs-27-ivacevichi        | 2019 | azs        | brestnefteprodukt    | ivacevichi-region | /rekonstrukcija-azs-27-ivacevichskij-rajon-r-2-144-j-km-2/             | 20   |
| 21  | azs-31-zelva             | 2018 | azs        | grodnonefteprodukt   | zelva             | /rekonstrukcija-azs-31-g-p-zelva-ul-shossejnaja-1/                     | 14   |
| 22  | admin-building-volkovysk | 2017 | civil      | private-client       | volkovysk         | /stroitelstvo-zdanija-administrativno-torgovogo-naznachenija-…         | 25   |

Counts by category: azs 15, industrial 3, civil 2, energy 2 (22 total).
The source page claims **50+ projects** since 2010 — that is the company's own
number and is used as a headline statistic, while the catalogue shows the 22
projects the company itself published.

### Customer display names

Keep the official Russian legal names in all three locales (proper names of
legal entities): РУП «Белоруснефть-Минскоблнефтепродукт»,
РУП «Белоруснефть-Гроднооблнефтепродукт»,
РУП «Белоруснефть-Могилевоблнефтепродукт»,
РУП «Белоруснефть-Брестоблнефтепродукт»,
РУП «Производственное объединение «Белоруснефть»»,
РУП «Беларуснефть-Минскавтозаправка» / РУП «Белоруснефть-Минскавтозаправка»,
ОАО «Лиданефтепродукт», Волковысское ОАО «Беллакт»,
ПУП «Гродновторчермет», «частный заказчик» for the 2017 object.

The English catalogue may keep the Russian official name (with a short Latin
transliteration only if the sentence needs it). Do not invent English legal
names.

## 6. Press and public mentions (not used as site evidence)

tavkor.by's home page links 12 media pieces about stations the company built or
reconstructed (minsknews.by, belchemoil.by, zelwa.by, dzyannica.by, neft.by,
grodnonews.by, brestcity.com, gs.by, mlyn.by, belkontplus.by). They confirm the
company's role in the AZS programme but are not reproduced on the new site; the
project catalogue is the primary evidence.

## 7. What is deliberately not claimed

| Status           | Fact / claim                                                                | Why not                                                            |
| ---------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| ⚠️ Unconfirmed   | Number of employees                                                         | No primary source                                                  |
| ⚠️ Unconfirmed   | Completed turnover, revenue, number of objects per year beyond 50+          | No primary source                                                  |
| ⚠️ Unconfirmed   | Office working hours                                                        | Only a directory listing says Mon–Fri 08:00–17:00                  |
| ⚠️ Unconfirmed   | Exact fleet counts (how many cranes, excavators)                            | Source says "большой парк техники" without numbers                 |
| ⚠️ Unconfirmed   | Per-project deadlines, square metres, contract values                       | Source project pages have no such data                             |
| 🚫 Not published | Personal mobile numbers of employees beyond the company's own contacts page | Privacy; only the published roles are shown with published numbers |
| 🚫 Not published | Scan images of certificates with signatures                                 | Personal data on scans; document set is listed instead             |
| 🚫 Not published | Editorial reviews / ratings from directories                                | Not part of the content policy; no verified testimonials           |
| 🚫 Not published | Prices for construction services                                            | No published price list; the site invites a conversation instead   |

## 8. Retrieval log

All sources retrieved **2026-12-10** (Europe/Minsk, UTC+3).

| Source                                | URL                                                                                          | Used for                                                     |
| ------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Company website (home)                | <https://tavkor.by/>                                                                         | Positioning, tagline, advantages, offices, department phones |
| Company website (about)               | <https://tavkor.by/o-kompanii/>                                                              | History, documents, assets, build process                    |
| Company website (certificates)        | <https://tavkor.by/sertifikaty/>                                                             | Document set                                                 |
| Company website (projects, 3 pages)   | <https://tavkor.by/category/proekty/> (+ `/page/2/`, `/page/3/`)                             | 22 published projects                                        |
| Company website (careers)             | <https://tavkor.by/vakansii/>                                                                | Tenure, salary, retention, benefits, 11 vacancies            |
| Company website (contacts)            | <https://tavkor.by/kontakty/>                                                                | Offices, department phones, people, email                    |
| BSCA accreditation registry           | <https://www.bsca.by/by/registry/view?id=7214>                                               | Legal address, UNP, registration date, director, lab scope   |
| State employment portal               | <https://gsz.gov.by/directory/business-entity/182468/detail/public/>                         | Industry, website, second address/phone cross-check          |
| spravbiz.ru card                      | <https://by.spravbiz.ru/volkovyisk/company-tavkor-plius-2/>                                  | Cross-check; conflicting address/hours noted and rejected    |
| OpenStreetMap / Nominatim             | `nominatim.openstreetmap.org` search for Октябрьская 151, Волковыск and Бирюзова 10А, Минск  | Approximate office coordinates                               |
| Composio / ScrapeCreators (Instagram) | `GET_INSTAGRAM_PROFILE` on `tavkor_plus`, `tavkorplus`; post lookup of a regional job repost | Confirmed no official Instagram account was found            |

Source-site gallery images: 694 URLs across the 22 project pages (phone photos,
Viber file names); they are the company's own documentary material and the only
photography used on the new site. See [image credits](../design/image-credits.md).

## 9. Source ambiguities and editorial decisions

Small unresolved details in the source material, recorded honestly so nobody
mistakes them for verified facts:

| Item                                                              | Source wording                                        | What the site does                                                                                                                                                       |
| ----------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| AZS № 79 address fragment "Папернянский с/с, 52"                  | Company project title                                 | Reproduced as published; "52" is ambiguous (house number vs. plot) and is not used as a street address. Verify with the company.                                         |
| AZS № 82 location "район «Проспект Известий — МКАД»"              | Company project title                                 | Reproduced as the company describes the location; the toponym should be confirmed against current Minsk naming.                                                          |
| "50+ объектов"                                                    | Company's projects page                               | Used as the company's own published claim, attributed in copy; the catalogue itself lists the 22 objects the company published.                                          |
| "Без посредников между проектировщиком, поставщиком и строителем" | Editorial first draft (not in sources)                | Removed from copy; the sourced claim is the full-cycle model ("один договор", own production base, fleet and laboratory).                                                |
| Timeline years (ISO adoption year)                                | ISO certificates are published without adoption dates | Timeline uses only sourced anchors: 2010 founding, 2017 civil object, 2018–2023 AZS series, 2024 EV, 2025 laboratory accreditation, 2026 grain complex and new stations. |
| Belarusian surname forms (Федуцік, Іодкаўская and others)         | No official Belarusian name forms available           | Team transliteration for the `be` catalogue; to be confirmed by the owners before any formal use.                                                                        |
| English customer legal names                                      | No official English names                             | Official Russian legal names kept verbatim in all locales.                                                                                                               |

# Translation notes — RU → BE / EN

Status: Belarusian catalogue **verified** against `messages/ru.json` on
2026-12-10 (671 strings, structure + ICU + typography checks). The English
catalogue is structurally in sync as well — `pnpm check:i18n` passes for
`ru`/`be`/`en` — but its editorial review belongs to translator-en; the
conventions in §10 are the shared baseline.
Owner: content / translation team (`be.json` — translator-be, `en.json` —
translator-en).
Related: [source data](source-data.md) · [content policy](../specs/content-policy.md) ·
[i18n and SEO](../specs/i18n-and-seo.md) · [design brief](../design/brief.md) ·
[AGENTS.md](../../AGENTS.md).

## 1. Policy

- **Russian is the source.** `messages/ru.json` is authored first and is never
  edited by translators. `messages/be.json` and `messages/en.json` mirror its
  key structure, array lengths, literal numbers/booleans and ICU placeholders
  exactly; `pnpm check:i18n` enforces this.
- **Belarusian.** Standard modern Belarusian in the **official orthography**
  (2008 edition), not taraškievica. Editorial register to match the design
  direction «Каталог пабудаванага»: calm, concrete, concrete nouns over
  adjectives, same catalogue vocabulary as the Russian (абʼект, каталог,
  пашпарт абʼекта, пабудаванае).
- **English.** British English, editorial register, same catalogue voice.
- **No calques.** Sentences are translated, not transliterated. Where Belarusian
  is naturally shorter the sentence is shortened; where it needs a different
  clause order (for example to keep a legal name in the nominative), the order
  changes but the facts do not.
- **Facts are sacred.** No number, customer, year, certificate, phone or person
  is added, dropped or "improved" in translation. See §8.
- **Length.** Belarusian strings are kept close to the Russian length so the
  editorial layouts do not overflow; no string grew by more than the layout
  tolerance in the final review.

### What is translated

Cities, regions, streets, object titles, summaries, descriptions, scope lists,
service names, document names/notes (except the standards themselves), roles,
vacancy titles, labels, buttons, meta titles/descriptions, alt-style labels.

### What is not translated

- **Customer legal names**: kept verbatim in the official Russian form in all
  three locales (`projects.customers.*` and every prose mention). This includes
  the abbreviations РУП / ОАО / ПУП and the quoted trade name. No Belarusian or
  English legal names are invented. The only "translation" is case government —
  avoided by rephrasing where possible so the name stays nominative; `РУП`,
  `ОАО`, `ПУП` are indeclinable, so `для РУП «…»` is correct as is.
- **Brand wordmark**: the hero lockup stays `ТАВКОР` + `Плюс` in every locale.
  In prose: «Таўкар Плюс» (BE) / Tavkor Plus (EN) / «Тавкор Плюс» (RU).
- **Latin brand**: `TAVKOR PLUS` everywhere.
- **Numbers, UNP, dates, phones, standards**: UNP 590774183, registration
  23.02.2010, addresses, phone display strings, ISO 9001:2015, ISO 45001:2020,
  ГОСТ ISO/IEC 17025-2019, BY/112 2.5555, `12 000`, `60 т/гадзіну`, `2000+`.
- **Service/brand names**: Digital Belarus, Google Maps, Яндекс Карты,
  OpenStreetMap, «Green Plaza», «Фолюш», «Чыжоўка», «Белоруснефть»,
  «Беллакт», «Гродновторчермет».
- **Quoted road-junction name** «Праспект Известий — МКАД» (generic word
  translated, the proper name kept; to be confirmed, §11).

### ICU rules

- Preserve placeholder names and their order-independence:
  `{year}`, `{title}`, `{amount}`, `{count}`.
- Belarusian plurals use the same category set as Russian:
  `{count, plural, one {# абʼект} few {# абʼекты} many {# абʼектаў} other {# абʼекта}}`.
  English uses `one`/`other`.
- No ASCII apostrophe in message strings: ICU treats `'` as an escape
  introducer, so the Belarusian apostrophe is the Unicode letter apostrophe
  (U+02BC) — see §7. This also avoids escaped-quote surprises in plural blocks.

## 2. Belarusian glossary

Grouped by theme; the English column is the term used in `en.json` so the three
catalogues stay semantically aligned.

### Contracting and process

| Russian                       | Belarusian                        | English                             |
| ----------------------------- | --------------------------------- | ----------------------------------- |
| генеральный подрядчик         | генеральны падрадчык              | general contractor                  |
| генеральный подряд            | генеральны падрад                 | general contracting                 |
| полный цикл                   | поўны цыкл                        | full cycle                          |
| заказчик                      | заказчык                          | customer                            |
| подрядчик                     | падрадчык                         | contractor                          |
| проектно-сметная документация | праектна-каштарысная дакументацыя | design and estimate documentation   |
| смета                         | каштарыс                          | estimate                            |
| сметчик                       | каштарыснік                       | estimator                           |
| коммерческое предложение      | камерцыйная прапанова             | commercial proposal                 |
| календарный план              | каляндарны план                   | schedule / programme of works       |
| рабочий проект                | рабочы праект                     | detailed design                     |
| разрешения и согласования     | дазволы і ўзгадненні              | permits and approvals               |
| строительно-монтажные работы  | будаўніча-мантажныя работы (БМР)  | construction and installation works |
| пусконаладочные работы        | пусканаладачныя работы            | commissioning                       |
| пусконаладка                  | пусканаладка                      | commissioning                       |
| опытная эксплуатация          | доследная эксплуатацыя            | trial operation                     |
| ввод в эксплуатацию           | увод у эксплуатацыю               | handover to operation               |
| гарантийное сопровождение     | гарантыйнае суправаджэнне         | warranty support                    |
| ТНПА                          | ТНПА                              | technical regulatory acts           |
| СП                            | СП                                | construction rules                  |
| нормы безопасности            | нормы бяспекі                     | safety standards                    |
| технический надзор            | тэхнічны нагляд                   | technical supervision               |

### Buildings, structures, works

| Russian                         | Belarusian                       | English                            |
| ------------------------------- | -------------------------------- | ---------------------------------- |
| строительство                   | будаўніцтва                      | construction                       |
| новое строительство             | новае будаўніцтва                | new build                          |
| реконструкция                   | рэканструкцыя                    | reconstruction                     |
| переустройство                  | пераўладкаванне                  | conversion / refurbishment         |
| перепланировка                  | перапланоўка                     | replanning                         |
| возведение                      | узвядзенне                       | erection / construction            |
| объект                          | абʼект                           | object / site                      |
| здание                          | будынак                          | building                           |
| сооружение                      | збудаванне                       | structure                          |
| административно-торговое здание | адміністрацыйна-гандлёвы будынак | administrative and retail building |
| общежитие                       | інтэрнат                         | dormitory                          |
| сервисное здание                | сэрвісны будынак                 | service building                   |
| операторная                     | аператарная                      | operator's room                    |
| площадка / стройплощадка        | пляцоўка / будпляцоўка           | site                               |
| благоустройство                 | добраўпарадкаванне               | landscaping / site improvement     |
| отделка                         | аздабленне                       | fit-out / finishing                |
| фундамент                       | фундамент                        | foundation                         |
| основание                       | аснова                           | base                               |
| каркас                          | каркас                           | frame                              |
| металлоконструкции              | металаканструкцыі                | steel structures                   |
| навес                           | навес                            | canopy                             |
| приямок                         | прыямка                          | pit                                |
| ограждающие конструкции         | агароджвальныя канструкцыі       | enclosing structures               |
| гидроизоляция                   | гідраізаляцыя                    | waterproofing                      |
| тепловая изоляция               | цеплавая ізаляцыя                | thermal insulation                 |
| оконные и дверные заполнения    | ваконныя і дзвярныя запаўненні   | window and door units              |
| светопрозрачные конструкции     | светлапразрыстыя канструкцыі     | translucent structures             |
| ПВХ                             | ПВХ                              | PVC                                |
| сварочное производство          | зварачная вытворчасць            | welding facility                   |
| бетонные работы                 | бетонныя работы                  | concrete works                     |
| монтажные работы                | мантажныя работы                 | installation works                 |
| монтаж                          | мантаж                           | installation                       |

### Industrial, agro, fuel and energy

| Russian                        | Belarusian                           | English                    |
| ------------------------------ | ------------------------------------ | -------------------------- |
| автозаправочная станция (АЗС)  | аўтазаправачная станцыя (АЗС)        | fuel station (AZS)         |
| малая АЗС (МАЗС)               | малая аўтазаправачная станцыя (МАЗС) | small fuel station (MAZS)  |
| топливная инфраструктура       | паліўная інфраструктура              | fuel infrastructure        |
| электрозарядная инфраструктура | электразарадная інфраструктура       | EV charging infrastructure |
| электрозарядный комплекс       | электразарадны комплекс              | EV charging hub            |
| зарядная станция               | зарадная станцыя                     | charging station           |
| супербыстрый                   | суперхуткі                           | ultra-fast                 |
| промышленные объекты           | прамысловыя абʼекты                  | industrial facilities      |
| гражданские объекты            | грамадзянскія абʼекты                | civil buildings            |
| зерновой комплекс              | збожжавы комплекс                    | grain complex              |
| зерносушильный комплекс        | зернесушыльны комплекс               | grain drying complex       |
| силос                          | сілас                                | silo                       |
| технологические ёмкости        | тэхналагічныя ёмістасці              | process tanks              |
| приёмка молока                 | прыёмка малака                       | milk intake                |
| гидравлические пресс-ножницы   | гідраўлічныя прэс-нажніцы            | hydraulic press shears     |
| производственная база          | вытворчая база                       | production base            |
| парк техники                   | парк тэхнікі                         | fleet                      |
| автомобильный кран             | аўтамабільны кран / аўтакран         | mobile crane               |
| экскаватор                     | экскаватар                           | excavator                  |

### Engineering and electrical

| Russian                      | Belarusian                                | English                        |
| ---------------------------- | ----------------------------------------- | ------------------------------ |
| инженерные сети / системы    | інжынерныя сеткі / сістэмы                | engineering networks / systems |
| наружные сети                | вонкавыя сеткі                            | external networks              |
| внутренние сети              | унутраныя сеткі                           | internal networks              |
| электрооборудование          | электраабсталяванне                       | electrical equipment           |
| освещение                    | асвятленне                                | lighting                       |
| вентиляция                   | вентыляцыя                                | ventilation                    |
| водоснабжение                | водазабеспячэнне                          | water supply                   |
| силовые и осветительные сети | сілавыя і асвятляльныя сеткі              | power and lighting networks    |
| кабельные линии              | кабельныя лініі                           | cable lines                    |
| УЗО / УЗО-Д                  | ПАА / ПАА-Д (прылада ахоўнага адключэння) | RCD / RCD-D                    |
| автоматический выключатель   | аўтаматычны выключальнік                  | circuit breaker                |
| подключение к сети           | падключэнне да сеткі                      | grid connection                |

### Documents and quality

| Russian                                    | Belarusian                              | English                                       |
| ------------------------------------------ | --------------------------------------- | --------------------------------------------- |
| аттестат соответствия                      | атэстат адпаведнасці                    | attestation of conformity                     |
| аттестат генподрядчика 3-й категории       | атэстат генпадрадчыка 3-й катэгорыі     | third-category general-contractor attestation |
| свидетельство о технической компетентности | пасведчанне аб тэхнічнай кампетэнтнасці | certificate of technical competence           |
| система менеджмента качества               | сістэма менеджменту якасці              | quality management system                     |
| система управления охраной труда           | сістэма кіравання аховай працы          | health and safety management system           |
| производственный контроль                  | вытворчы кантроль                       | production control                            |
| сертификат соответствия                    | сертыфікат адпаведнасці                 | certificate of conformity                     |
| испытательная лаборатория                  | выпрабавальная лабараторыя              | testing laboratory                            |
| электрофизические измерения                | электрафізічныя вымярэнні               | electrophysical measurements                  |
| аккредитация / область аккредитации        | акрэдытацыя / вобласць акрэдытацыі      | accreditation / scope of accreditation        |
| поверка (средств измерений)                | паверка                                 | verification (of instruments)                 |

### People, roles and jobs

| Russian                                       | Belarusian                            | English                                         |
| --------------------------------------------- | ------------------------------------- | ----------------------------------------------- |
| директор                                      | дырэктар                              | director                                        |
| заместитель директора                         | намеснік дырэктара                    | deputy director                                 |
| главный инженер                               | галоўны інжынер                       | chief engineer                                  |
| бухгалтерия                                   | бухгалтэрыя                           | accounting                                      |
| отдел кадров                                  | аддзел кадраў                         | HR department                                   |
| начальник производственно-технического отдела | начальнік вытворча-тэхнічнага аддзела | head of the production and technical department |
| начальник лаборатории                         | начальнік лабараторыі                 | laboratory head                                 |
| монтажник санитарно-технических систем        | мантажнік санітарна-тэхнічных сістэм  | plumbing fitter                                 |
| электромонтажник                              | электрамантажнік                      | electrician                                     |
| арматурщик                                    | арматуршчык                           | rebar worker                                    |
| облицовщик-плиточник                          | абліцоўшчык-плітачнік                 | tiler                                           |
| кровельщик                                    | пакрывальшчык                         | roofer                                          |
| монтажник наружных трубопроводов              | мантажнік вонкавых трубаправодаў      | external pipeline fitter                        |
| монтажник систем вентиляции                   | мантажнік сістэм вентыляцыі           | ventilation fitter                              |
| подсобный рабочий                             | падсобны рабочы                       | general labourer                                |
| машинист автомобильного крана                 | машыніст аўтамабільнага крана         | mobile crane operator                           |
| водитель категории D                          | вадзіцель катэгорыі D                 | category D driver                               |
| дорожный рабочий                              | дарожны рабочы                        | road worker                                     |
| вакансия                                      | вакансія                              | vacancy                                         |
| средний стаж                                  | сярэдні стаж                          | average tenure                                  |
| заработная плата / зарплата                   | заработная плата / заробак            | salary / pay                                    |
| социальный пакет                              | сацыяльны пакет                       | benefits package                                |
| командировка                                  | камандзіроўка                         | business trip                                   |

### Catalogue and editorial vocabulary

| Russian                 | Belarusian              | English                    |
| ----------------------- | ----------------------- | -------------------------- |
| каталог построенного    | каталог пабудаванага    | the built catalogue        |
| построенное             | пабудаванае             | built work                 |
| паспорт объекта         | пашпарт абʼекта         | object record              |
| объём работ             | абʼём работ             | scope of works             |
| направление             | напрамак                | service line               |
| этап                    | этап                    | stage / step               |
| заказчики               | заказчыкі               | customers                  |
| документы и сертификаты | дакументы і сертыфікаты | documents and certificates |
| фотографии              | фотаздымкі              | photographs                |
| локация                 | месцазнаходжанне        | location                   |
| связаться с офисом      | звязацца з офісам       | contact the office         |
| обсудить проект         | абмеркаваць праект      | discuss a project          |
| листайте вниз           | гартайце ўніз           | scroll                     |

## 3. Toponyms and streets

Belarusian toponyms use their Belarusian forms. The English column follows the
transliterations fixed in the English translation task (also used in
`src/content/projects.ts` keys and metadata).

### Cities and regions

| Russian                | Belarusian            | English                   |
| ---------------------- | --------------------- | ------------------------- |
| Минск                  | Мінск                 | Minsk                     |
| Минский район          | Мінскі раён           | Minsk district            |
| Минская область        | Мінская вобласць      | Minsk region              |
| Брест                  | Брэст                 | Brest                     |
| Брестская область      | Брэсцкая вобласць     | Brest region              |
| Гродно                 | Гродна                | Grodno                    |
| Гродненский район      | Гродзенскі раён       | Grodno district           |
| Гродненская область    | Гродзенская вобласць  | Grodno region             |
| Могилёв                | Магілёў               | Mogilev                   |
| Лида                   | Ліда                  | Lida                      |
| Слоним                 | Слонім                | Slonim                    |
| Жодино                 | Жодзіна               | Zhodino                   |
| Зельва                 | Зэльва                | Zelva                     |
| Скидель                | Скідзель              | Skidel                    |
| Волковыск              | Ваўкавыск             | Volkovysk                 |
| Плещеницы              | Плешчаніцы            | Pleshchenitsy             |
| Боровляны              | Бараўляны             | Borovlyany                |
| Ивацевичский район     | Івацэвіцкі раён       | Ivacevichi district       |
| Дятловский район       | Дзятлаўскі раён       | Dyatlovo district         |
| Дятлово                | Дзятлава              | Dyatlovo                  |
| Витебск                | Віцебск               | Vitebsk                   |
| Пенчицы                | Пенчыцы               | Penchitsy                 |
| Вишневка               | Вішнеўка              | Vishnevka                 |
| Большая Каплица        | Вялікая Капліца       | Bolshaya Kaplitsa         |
| Сеницкий сельсовет     | Сяніцкі сельсавет     | Senitsy rural council     |
| Щомыслицкий сельсовет  | Шчомысліцкі сельсавет | Shomyslitsy rural council |
| Папернянский сельсовет | Папернянскі сельсавет | Papernya rural council    |

### Streets

Generic words are Belarusian (`вул.`, `праезд`), names take their Belarusian
form (`Сярова`, `Жалудзева`, `Фамічова`, `Убарэвіча`, `Кастрычніцкая`,
`Бірузова`, `Першамайская`, `Савецкая`, `Леніна`, `Шашэйная`,
`Крапасны`, `Багуслава Поле`). Latin transliterations for `en.json` are chosen
by the English owner; they are labels, not legal names.

## 4. People (Belarusian forms)

Requested for `src/content/company.ts` (`nameBe`). These are team
transliterations — the company's Belarusian-passport spellings were not
available; confirm with the owner before publishing in contexts where the
official form matters.

| Russian (official)               | Belarusian                      |
| -------------------------------- | ------------------------------- |
| Прокопович Валерий Викентьевич   | Пракаповіч Валерый Вікенцьевіч  |
| Федутик Татьяна Здиславовна      | Федуцік Таццяна Здзіславаўна    |
| Бородецкий Олег Сергеевич        | Барадзецкі Алег Сяргеевіч       |
| Иодковская Марина Францевна      | Іодкаўская Марына Францаўна     |
| Островская Екатерина Анатольевна | Астроўская Кацярына Анатольеўна |
| Косинский Александр Иванович     | Касінскі Аляксандр Іванавіч     |

The lab head is documented in
[source-data.md §2](source-data.md#2-offices-and-public-contacts) but is not yet
a `Person` entry; the transliteration is provided for when it is added.

## 5. Brand and legal identity

| Item              | Russian                                  | Belarusian                          | English                   |
| ----------------- | ---------------------------------------- | ----------------------------------- | ------------------------- |
| Brand in prose    | «Тавкор Плюс»                            | «Таўкар Плюс»                       | Tavkor Plus               |
| Legal form + name | ООО «Тавкор Плюс»                        | ТАА «Таўкар Плюс»                   | Tavkor Plus LLC           |
| Full legal form   | Общество с ограниченной ответственностью | Таварыства з абмежаванай адказнасцю | limited liability company |
| Hero wordmark     | ТАВКОР + Плюс                            | ТАВКОР + Плюс (same lockup)         | TAVKOR + Plus             |
| Latin brand       | TAVKOR PLUS                              | TAVKOR PLUS                         | TAVKOR PLUS               |

`common.brand.*` in `be.json`: `full` = «Таўкар Плюс», `short` = «Таўкар»,
`latin` = `TAVKOR PLUS`. The hero `wordmark` and `suffix` keys are a **brand
lockup**, not prose, and are identical in all catalogues.

Customer legal names (kept verbatim in RU/BE/EN):

- РУП «Белоруснефть-Минскоблнефтепродукт»
- РУП «Белоруснефть-Гроднооблнефтепродукт»
- РУП «Белоруснефть-Могилевоблнефтепродукт»
- РУП «Белоруснефть-Брестоблнефтепродукт»
- РУП «Производственное объединение «Белоруснефть»»
- РУП «Белоруснефть-Минскавтозаправка»
- ОАО «Лиданефтепродукт»
- Волковысское ОАО «Беллакт»
- ПУП «Гродновторчермет»
- «частный заказчик» → BE «Частны заказчык», EN "Private client"
  (a generic role, not a legal name, so it is translated)

## 6. Numbers, dates, phones and money

Numbers are language-independent values and must survive translation unchanged.

| Item               | Russian                                                     | Belarusian                             | English                                         |
| ------------------ | ----------------------------------------------------------- | -------------------------------------- | ----------------------------------------------- |
| Phone display      | `+375 15 129 25 63`                                         | same                                   | same                                            |
| Date (legal/prose) | `23.02.2010` / «23 февраля 2010 года»                       | `23.02.2010` / «23 лютага 2010 года»   | `23 February 2010`                              |
| Year ranges        | `2017—2026` (em dash, as authored)                          | `2017—2026`                            | `2017–2026` (en dash)                           |
| Numeric ranges     | `13–14 км`, `31.01.2025 — 31.01.2030`                       | same                                   | `13–14 km`, `31 January 2025 — 31 January 2030` |
| Thousands          | `12 000` (space)                                            | `12 000`                               | `12,000`                                        |
| Money              | `2000 BYN`, `2000+ BYN`, «от 3000 BYN»                      | `2000 BYN`, `2000+ BYN`, «ад 3000 BYN» | `2,000 BYN`, `2,000+ BYN`, "from 3,000 BYN"     |
| Salary floor ICU   | `от {amount} BYN`                                           | `ад {amount} BYN`                      | "from {amount} BYN"                             |
| Ratio / percentage | `97%`                                                       | `97%`                                  | `97%`                                           |
| Count ICU          | `{count, plural, …}`                                        | same key, BE plural categories         | same key, `one`/`other`                         |
| Units              | `60 т/час`, `12 000 тон`                                    | `60 т/гадзіну`, `12 000 тон`           | `60 t/h`, `12,000 tonnes`                       |
| Standards          | `ISO 9001:2015`, `ГОСТ ISO/IEC 17025-2019`, `BY/112 2.5555` | unchanged                              | unchanged                                       |
| UNP                | `УНП 590774183`                                             | `УНП 590774183`                        | `UNP 590774183` (label may be localised)        |
| Email              | `tavkor@mail.ru`                                            | same                                   | same                                            |

Belarusian numeral agreement differs from Russian in the catalogue text:
`22 объекта` → `22 абʼекты` (2–4 take the nominative plural), `50+ абʼектаў`
(5+ take the genitive plural). This is grammar, not a changed fact.

## 7. Typography

- **Belarusian apostrophe — U+02BC (ʼ), not ASCII `'` and not U+2019.** It
  appears in words such as абʼект, абʼём, карʼера and абʼяднанне, where the
  standard requires a separator between prefix and root. In
  `be.json`: 100 occurrences, 0 ASCII apostrophes. Rationale: (a) it is the
  Belarusian orthographic separator; (b) ASCII `'` is the ICU escape character,
  so using the Unicode letter apostrophe keeps every message parseable. If the
  brand/design team prefers U+2019, it is a mechanical swap — but then the
  choice must stay consistent and the ICU caveat checked.
- **Glyph coverage — verified 2026-12-10.** U+02BC is present in the vendored
  latin subsets of all three families (`fc-scan` charsets: Playfair Display
  `2bb-2bc`, Golos Text `2bc`, JetBrains Mono `2bc`), and `src/styles/fonts.css`
  declares `U+02BB-02BC` in the latin `unicode-range`, so the apostrophe is
  rendered by the intended face and never by a system fallback. The Cyrillic
  subsets cover U+0400–045F (`Ў`/`ў`, `І`/`і`, `ё`) and № (U+2116).
- **`ў`**: written after vowels (and after `ў`/`й` contexts per the standard),
  `у` at the start of a sentence, after punctuation and after consonants. The
  whole catalogue was machine-scanned for violations; none remain. Beware the
  trap spots: `станцыя ў 2026 годзе`, `Абʼекты ў Мінску`, `АЗС № 8 у Жодзіне`,
  `1А ў Лідзе`, «Фолюш» у Гродне (after a closing quote the previous sound
  governs).
- **ё is always written**, never `е` in place of it (Белоруснефть is a proper
  name, so it keeps its spelling; the rest of the catalogue writes ё).
- **Russian letters** `и`, `щ`, `ъ` never appear outside verbatim customer
  names and quoted proper names. A validator scan enforces this.
- **Quotes**: «…» as in the Russian source, including nested legal names
  (`РУП «Производственное объединение «Белоруснефть»»` is kept exactly as
  published). No straight quotes in copy.
- **Dashes**: `—` (em dash, spaced) for parenthetical dashes exactly like the
  Russian; `–` (en dash) for numeric ranges. Mirrored from the source rather
  than converted, so the three catalogues typographically correspond.
- **Labels** (kickers, buttons, metadata) are short and uppercase-friendly; no
  trailing full stops unless the source has them.
- **No non-breaking spaces in JSON** at this stage: `12 000`, `№ 77`,
  `+375 15 …` use ordinary spaces; if a layout wraps badly, adding NBSP is a
  formatting decision in the catalogues, not a translation change.

## 8. Facts live in content files, not catalogues

Phones, addresses, UNP, registration date, coordinates, map links, salaries,
years, people and document groups are in `src/lib/site.ts`,
`src/content/company.ts`, `src/content/projects.ts`,
`src/content/services.ts` and `src/content/media.ts`. The catalogues carry
labels and prose only. Translating a label must never move or duplicate a fact
into `messages/*.json`.

The deliberate omissions from
[source-data.md §7](source-data.md#7-what-is-deliberately-not-claimed) also
apply to translations: no employee counts, revenue, deadlines, square metres,
contract values, prices, testimonials, working hours or employee personal
contacts may be introduced by a translator.

## 9. Verification

The Belarusian catalogue was validated against `messages/ru.json` with a
throwaway script (not committed). Final result:

- **Structure parity**: 671 strings in both catalogues; identical key tree,
  identical array lengths, identical literal values, no missing/extra keys.
- **ICU**: 671/671 messages parse for locale `be` (`intl-messageformat`); all
  placeholder names match RU; plural categories `one/few/many/other` present for
  `projects.filters.count`. Sample output: `1 → 1 абʼект`, `2 → 2 абʼекты`,
  `5 → 5 абʼектаў`, `22 → 22 абʼекты`, `1,5 → 1,5 абʼекта`.
- **No empty strings**, no `TODO`/`FIXME`/lorem/placeholder copy.
- **Legal names**: all 10 `projects.customers.*` values byte-identical to RU
  (the 11th, `private-client`, is the translated generic role).
- **Typography**: 100 × U+02BC, 0 × ASCII `'`/U+2019; no `и`/`щ`/`ъ` outside
  the allowed proper names; `у`/`ў` scan clean; `prettier --check
messages/be.json` passes.
- **`pnpm check:i18n`**: passes for all three catalogues (671 strings;
  ru/be/en structure, array lengths, ICU placeholders and non-empty strings in
  sync) as of 2026-12-10. This is the CI-enforced check.

## 10. English catalogue baseline

For `en.json` (owner: translator-en), to keep the three catalogues aligned with
the glossary above: British English; "fuel station (AZS)" in prose with AZS as
the technical label; "general contractor"; "reconstruction"; "new build";
"commissioning and handover"; "warranty support"; "engineering systems";
"grain drying complex"; "silo"; "PVC window and door units"; "electrical
testing laboratory"; "accreditation"; "attestation of conformity"; "general
contracting". Brand in prose "Tavkor Plus", legal "Tavkor Plus LLC", wordmark
"TAVKOR" + "Plus". Customer legal names verbatim Russian. Cities per §3.
Numbers per §6 (`2,000 BYN`, comma thousands, `13–14 km`, en dash ranges).
Plural: `{count, plural, one {# project} other {# projects}}`. No exclamation
marks or emoji.

## 11. Decisions, uncertainties and flags

### Decisions recorded

- **суперхуткі** for «супербыстрый» (charging hubs). Native prefix choice; also
  the term used by Belarusian official media (БЕЛТА writes «суперхуткія»
  charging stations). Rejected: «звышхуткі» (less idiomatic in this domain).
- **ПАА-Д** for «УЗО-Д» (Belarusian: прылада ахоўнага адключэння). If the
  company's tender documents require the Russian abbreviation, revert to
  «УЗО-Д» and note it in the document register.
- **прыямка** for «приямок» (прыямка гатовай прадукцыі).
- **заробак** for «зарплата» (literary Belarusian) in labels and prose;
  «заработная плата» is the formal alternative.
- **месцазнаходжанне** for the label «Локация».
- **«Каталог пабудаванага» / «Пабудаванае»** as the Belarusian form of the
  design concept, matching «Каталог построенного» / "The Built Catalogue".
- **Customer legal-name case**: the Bellakt prose was rephrased to keep
  «Волковысское ОАО «Беллакт»» in the nominative instead of inflecting the
  official Russian name («Волковысского ОАО»). All other legal names are
  indeclinable abbreviations and need no rephrasing.
- **«Праспект Известий — МКАД»**: generic word translated, proper name kept.
  The exact Belarusian form of this junction name should be confirmed against
  the official street register before launch.
- Street names: Belarusian forms chosen for Сярова / Жалудзева / Фамічова /
  Убарэвіча / Багуслава Поле; if the client's official documents use other
  spellings, follow the client.

### Uncertain Belarusian words (flagged, not blocking)

- `Федуцік` (Федутик), `Іодкаўская` (Иодковская) — surname transliteration
  variants exist; confirm against the employees' Belarusian-language records.
- `Багуслава Поле` (Богуславо Поле) — reconstructed Belarusian form.
- `суперхуткі` is a borrowed formation; standard enough per current usage, but
  the alternative «хуткасныя / звышхуткія зарадныя станцыі» exists.

### Russian copy flagged as factually risky (kept as cautious in BE)

1. **Timeline mismatch between the catalogue and `src/content/company.ts`.**
   `company.ts` has the timeline years `2010 / 2017 / 2019 / 2024 / 2025 /
2026` with keys `founded / civil / iso / energy / lab / agro`, while
   `messages/ru.json` `about.timeline.items` has years `2010 / 2017 / 2018—2023
/ 2024 / 2025 / 2026` and an AZS-reconstruction series at index 2 (no ISO
   item). If the About page sources years from `company.ts` and titles/texts
   from the catalogue, it will render "2019 — Серия реконструкций АЗС". The two
   sources of truth must be reconciled by the content/frontend owners.
2. **«Без посредников между проектировщиком, поставщиком и строителем»**
   (`home.intro.paragraphs[1]`). An editorial claim not stated in
   source-data.md; the sourced fact is only the full-cycle general-contracting
   model. Kept in BE as «без пасярэднікаў…»; consider softening or removing.
3. **«50+ объектов»** as a headline statistic. This is the company's own claim
   on tavkor.by; source-data records it as such. Kept, but it is not an
   independently verified count.
4. **«Волковысское ОАО «Беллакт»» / «ПУП «Гродновторчермет»»** — customers are
   confirmed from the project pages; no other facts about them are claimed.
5. `projects.items.azs-82-shomyslitsy`: the location wording «район
   „Проспект Известий — МКАД"» is copied from the source project title and
   should be checked by the content owner (§11).
6. No prices, employee counts, working hours, deadlines, square metres or
   contract values were added anywhere — consistent with source-data §7.

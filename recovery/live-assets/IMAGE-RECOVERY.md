# Recovery audit: live image references — initial check 2026-11-29

At the initial production audit on 2026-11-29, all 37 unique `/img/*.webp` paths referenced by active offers returned HTTP 404. The offer records remained intact in the OFFERS KV namespace; the missing files were static assets, not missing offer data. The historical list below records the original affected paths.

| Offer ID | Offer | Missing path |
|---:|---|---|
| 1 | Дебетовая карта Black | `/img/tbank_black.webp` |
| 5 | Кредитная карта «Платинум» | `/img/tbank_platinum.webp` |
| 7 | 10% кэшбэк за первую заправку | `/img/tbank_17_fuel_service.webp` |
| 8 | Пенсия на карту Т-Банка | `/img/tbank_11_pension.webp` |
| 14 | Альфа-Карта с кэшбэком | `/img/alfa_01_card_more_money.webp` |
| 15 | Кредитная карта Альфа-Банка | `/img/alfa_04_credit_card.webp` |
| 16 | Альфа-Карта для иностранных граждан | `/img/alfa_03_foreigners.webp` |
| 20 | Пенсия на Альфа-Карту | `/img/alfa_08_pension_card.webp` |
| 22 | Детская карта с Леди Баг | `/img/alfa_09_child_ladybug.webp` |
| 23 | Alfa Only — премиальная карта | `/img/alfa_10_premium_service.webp` |
| 24 | Alfa Travel | `/img/alfa_11_travel_card.webp` |
| 25 | Альфа-Стикер | `/img/alfa_12_payment_sticker.webp` |
| 26 | Карта Ozon Банка | `/img/ozon_bank.webp` |
| 27 | Кредитная карта Ozon Банка | `/img/ozon_02_credit_card.webp` |
| 30 | Зарплатный проект Ozon Банка | `/img/ozon_06_payroll_project.webp` |
| 31 | Пенсионная карта Ozon Банка | `/img/ozon_07_pension.webp` |
| 35 | Кредитная карта ВТБ | `/img/vtb_credit.webp` |
| 37 | Карта Магнит Пэй от ВТБ | `/img/vtb_magnit.webp` |
| 56 | Дебетовая карта Ренессанс Банка | `/img/renessans_debit.webp` |
| 9 | Кредит наличными | `/img/tbank_13_cash_loan.webp` |
| 10 | Кредит под залог недвижимости | `/img/tbank_05_property_loan.webp` |
| 11 | Кредит под залог автомобиля | `/img/tbank_06_auto_loan.webp` |
| 12 | Рефинансирование кредитов | `/img/tbank_07_refinancing.webp` |
| 48 | Простой вопрос — микрозайм | `/img/logo_prostoy.webp` |
| 50 | Гранат займ — микрозайм | `/img/logo_granat.webp` |
| 51 | Бережный — микрозайм | `/img/logo_berezhny.webp` |
| 52 | MoneyDay — микрозайм | `/img/logo_moneyday.webp` |
| 53 | Займ на Сравни — микрозайм | `/img/logo_sravni.webp` |
| 54 | MegaZaim — микрозайм (Казахстан) | `/img/logo_megazaim.webp` |
| 6 | Вклад в Т-Банке | `/img/tbank_16_deposit.webp` |
| 17 | Инвестиционный счёт Альфа-Банка | `/img/alfa_05_brokerage_account.webp` |
| 2 | Счёт для бизнеса в Т-Банке | `/img/tbank_14_business_account.webp` |
| 18 | Счёт для бизнеса в Альфа-Банке | `/img/alfa_06_business_account.webp` |
| 19 | Регистрация бизнеса и счёт | `/img/alfa_07_business_registration.webp` |
| 28 | Счёт для бизнеса в Ozon Банке | `/img/ozon_04_business_account.webp` |
| 29 | Счёт для бизнеса в Ozon Банке — альтернативная ссылка | `/img/ozon_04_business_account.webp` |
| 3 | SIM-карта Т-Мобайл | `/img/tbank_04_t_mobile.webp` |
| 13 | Страхование ипотеки | `/img/tbank_08_mortgage_insurance.webp` |

At the time of the initial audit, the recommended recovery was to restore original image files or replace each path with a matching official image URL. Do not deploy an empty asset manifest over production.



## Production restoration update — 29 November 2026

Ten offer image references were replaced in the production OFFERS KV data with image assets linked from the matching official T-Bank product pages. The offer titles, descriptions, partner URLs, categories and activation flags were not changed.

| Offer ID | Offer | Official source page |
|---:|---|---|
| 1 | Дебетовая карта Black | https://www.tbank.ru/cards/debit-cards/tinkoff-black/ |
| 5 | Кредитная карта «Платинум» | https://www.tbank.ru/cards/credit-cards/tinkoff-platinum/ |
| 7 | 10% кэшбэк за первую заправку | https://www.tbank.ru/gorod/fuel/ |
| 8 | Пенсия на карту Т-Банка | https://www.tbank.ru/cards/debit-cards/tinkoff-black/pension/ |
| 10 | Кредит под залог недвижимости | https://www.tbank.ru/loans/cash-loan/realty/ |
| 11 | Кредит под залог автомобиля | https://www.tbank.ru/loans/cash-loan/auto/ |
| 12 | Рефинансирование кредитов | https://www.tbank.ru/loans/refinance/ |
| 6 | Вклад в Т-Банке | https://www.tbank.ru/savings/deposit/ |
| 3 | SIM-карта Т-Мобайл | https://www.tbank.ru/mobile-operator/sim/ |
| 13 | Страхование ипотеки | https://www.tbank.ru/insurance/mortgage/ |

The image URLs use T-Bank's official image proxy (imgproxy.cdn-tinkoff.ru). A fresh production homepage extraction lists all ten new URLs as offer image links, and the page still reports 60 offers and 20 categories. A new backup of the original offer data was saved in KV as offers_backup_before_official_image_restore_20261129.

Remaining recovery scope: 27 unique local /img/*.webp paths (28 offer records) still need original or verified matching artwork. The T-Bank references are now sourced, but a fresh interactive visual browser pass is still required to confirm that every remote image renders for end users.

## Additional retained uploads found in KV

A separate read-only inspection of the four remaining `img:<uuid>` objects in the production `OFFERS` KV namespace confirmed that these binary files are intact. They are not any of the 37 missing offer-card assets listed above:

| KV image key | Visual contents | Current known use |
|---|---|---|
| `img:5f686ce3-b972-4307-b4ea-b42a730555e9` | 640×360 project banner: «Финансовый Навигатор» | Retained upload; not referenced by the active offer list |
| `img:61a03776-3cb6-4bdf-9269-dc94ca87e78a` | 640×640 FN monogram/logo | Retained upload; not referenced by the active offer list |
| `img:83da06b2-1b6f-41fc-800e-a56dc0f1a663` | 640×360 character sticker sheet | Retained upload; not referenced by the active offer list |
| `img:bacfd5f6-0244-4f5f-8022-924a71cc3a68` | 640×640 Yandex Eda logo artwork | Referenced by active offer ID 42, «Курьер в Яндекс Еда / Яндекс Лавка [РФ/РБ]» |

The preview Worker contains a read-only `/img-u/<uuid>` handler that serves these retained KV objects. A text extractor reports `empty_content` for these URLs because they are binary image responses; that result is not evidence that the bytes are missing. The preview's offer data and production KV have not been modified by this audit.

**Important:** these four retained uploads do not resolve the 37 missing `/img/*.webp` paths. Do not map them onto unrelated offer cards or overwrite original offer records with guessed images.


## Preview presentation fallback

The isolated preview now detects failed offer-image requests and replaces the broken image element with the existing CSS finance-card illustration. The image element is hidden explicitly so its alt text does not overlap the fallback. This keeps cards visually intact while original files are unavailable; it is not a substitute for restoring the 37 original assets and has not been applied to production.


## Production restoration update — MFO logos — 29 November 2026

Four official MFO logo references were restored in the active OFFERS KV records: Простой вопрос (ID 48), Бережный (ID 51), MoneyDay (ID 52), and MegaZaim (ID 54). Only each offer's `image` field was changed. A pre-update snapshot of all 60 offers is stored at `offers_backup_before_mfo_logo_restore_20261129`. Production homepage extraction after the write confirmed the four image URLs are present and the catalogue remains at 60 offers / 20 categories. The logo assets were sourced from the corresponding official websites. Browser-level visual rendering has not yet been verified. Granat Finance (ID 50) and Сравни (ID 53) remain on their existing local fallback references pending an exact official logo asset.


## Production restoration update — additional brand marks — 29 November 2026

Three more broken local image references were replaced in the active OFFERS KV records:

- Granat Finance (offer ID 50) now uses the official site favicon: https://www.granatfinance.ru/local/templates/landing/favicon.png
- Sravni (offer ID 53) now uses the official Sravni logo-sign asset: https://s91588.cdn.ngenix.net/shared/static/images/design-system/sravni-logo-sign.png
- Renaissance Bank debit offer (offer ID 56) now uses the official bank logo: https://rencredit.ru/local/templates/.default/assets/images/logo.svg. This is a brand fallback, not card-specific artwork.

Only the `image` fields were changed. A full 60-offer backup was saved in KV as `offers_backup_before_logo_batch_20261129`. Production homepage extraction confirmed the three URLs are present and the site still reports 60 offers / 20 categories. Visual browser rendering has not yet been verified.

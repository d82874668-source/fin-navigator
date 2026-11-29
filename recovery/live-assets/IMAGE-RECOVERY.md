# Recovery audit: live image references

Checked against the production site on 2026-11-29. All 37 unique `/img/*.webp` paths referenced by the active offers returned HTTP 404. The offer records are still in the `OFFERS` KV namespace; the missing files are static assets, not missing offer data.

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

The 37 paths should be restored from original image files or replaced with verified official image URLs. Do not deploy an empty asset manifest over production.
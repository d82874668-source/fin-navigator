# Offer image inventory — 29 November 2026

Read-only inventory of the 60 active offer records in the `OFFERS` KV store. No offer records were modified.

## Summary

- Active offers: 60
- Offer records referencing local `/img/` assets: 38
- Unique local asset paths: 37
- Offer records with external image URLs: 13
- Offer records with no image: 8
- Offer records using the retained `/img-u/` upload route: 1

## Local image paths

- `/img/alfa_01_card_more_money.webp`
- `/img/alfa_03_foreigners.webp`
- `/img/alfa_04_credit_card.webp`
- `/img/alfa_05_brokerage_account.webp`
- `/img/alfa_06_business_account.webp`
- `/img/alfa_07_business_registration.webp`
- `/img/alfa_08_pension_card.webp`
- `/img/alfa_09_child_ladybug.webp`
- `/img/alfa_10_premium_service.webp`
- `/img/alfa_11_travel_card.webp`
- `/img/alfa_12_payment_sticker.webp`
- `/img/logo_berezhny.webp`
- `/img/logo_granat.webp`
- `/img/logo_megazaim.webp`
- `/img/logo_moneyday.webp`
- `/img/logo_prostoy.webp`
- `/img/logo_sravni.webp`
- `/img/ozon_02_credit_card.webp`
- `/img/ozon_04_business_account.webp`
- `/img/ozon_06_payroll_project.webp`
- `/img/ozon_07_pension.webp`
- `/img/ozon_bank.webp`
- `/img/renessans_debit.webp`
- `/img/tbank_04_t_mobile.webp`
- `/img/tbank_05_property_loan.webp`
- `/img/tbank_06_auto_loan.webp`
- `/img/tbank_07_refinancing.webp`
- `/img/tbank_08_mortgage_insurance.webp`
- `/img/tbank_11_pension.webp`
- `/img/tbank_13_cash_loan.webp`
- `/img/tbank_14_business_account.webp`
- `/img/tbank_16_deposit.webp`
- `/img/tbank_17_fuel_service.webp`
- `/img/tbank_black.webp`
- `/img/tbank_platinum.webp`
- `/img/vtb_credit.webp`
- `/img/vtb_magnit.webp`

## Offers already using external image URLs

- **Яндекс Пэй - Супер Сплит** (ID 59): https://agents.pampadu.ru/api/file/ViewFile?type=1&name=9e787fae-552b-4fb9-9401-2361cc3fda01.png
- **Детская карта «Джуниор» — Т-Банк** (ID 4): https://cdn.tbank.ru/static/pages/files/786a6ab4-35da-42dc-b46e-38b22c52b5b8.png
- **Дебетовая карта ВТБ** (ID 33): https://www.vtb.ru/media-files/vtb.ru/sitepages/personal/karty/debetovye/karty_w_debet_wb_1x.webp
- **Переведите зарплату в ВТБ** (ID 34): https://www.vtb.ru/media-files/vtb.ru/sitepages/personal/karty/zarplatnye/zarplatnyj-proekt/karty_b_zarplatnyj_proekt_desk_1x.webp
- **Пенсия на карту ВТБ** (ID 36): https://www.vtb.ru/media-files/vtb.ru/sitepages/personal/pensioneram/pensioneram_b_pens_schet_desk_1x.webp
- **ВТБ «Привилегия»** (ID 38): https://www.vtb.ru/media-files/vtb.ru/sitepages/privilegia/privilegia_b_vtbcard_desk_1x.webp
- **Карта Пэй от Яндекс Пэй** (ID 39): https://avatars.mds.yandex.net/get-lpc/16904900/0eb3eaa2-4ee2-40c4-9845-3199bcbe5cec/orig
- **Кредитная карта URBAN CARD — Кредит Европа Банк** (ID 45): https://www.crediteurope.ru/upload/iblock/e90/0j4xldg50yu410p526jkn391lf4wikeg/image1_xl.webp
- **Кредитная карта «115 дней без %» — Ренессанс Банк** (ID 47): https://rencredit.ru/upload/iblock/ab5/2vg2k0wmewkqmba5w8ksh5z307i4abq4.webp
- **Дебетовая карта «ОТП Карта» МИР — ОТП Банк** (ID 55): https://www.otpbank.ru/media/uploads/ab_test_4eaf7e2633.webp
- **Дебетовая карта «Архангел Михаил» — УБРиР** (ID 57): https://static.cdn.ubrr.ru/media/private_clients/cards/archangel-michael/card.png
- **Накопительный счёт ВТБ** (ID 32): https://www.vtb.ru/media-files/vtb.ru/sitepages/personal/vklady-i-scheta/vtb-schet/glavnaya_hero_nakopitelny_desk_1x.webp
- **Самозанятость с Альфа-Банком** (ID 21): https://alfabank.servicecdn.ru/site-presets/19/16/2431/D_PromoCard_BG_1_12122025.png

## Offers with no image

- Карта WB Банка — бонус 500 ВБ (ID 41)
- Кредитная карта «120 дней без %» — Уралсиб (ID 46)
- Виртуальная карта в USD «Плати по всему миру» (ID 58)
- Рублион — микрозайм (ID 49)
- Сейвы — накопительный счёт или вклад (ID 40)
- Работа в Ozon (ID 43)
- Повар-кассир в Burger King (ID 44)
- Дебетовая карта «Апельсин» — Пятёрочка (ID 60)

## Retained user-uploaded image route

- Курьер в Яндекс Еда / Яндекс Лавка [РФ/РБ] (ID 42): `/img-u/bacfd5f6-0244-4f5f-8022-924a71cc3a68`

## Recovery notes

- The local `/img/` asset paths were independently checked against the live site and returned 404.
- The external image URLs above are present in KV, but this inventory does not assert that each origin currently serves the image successfully.
- The four user-uploaded WebP byte arrays remain in KV; one active offer points to one of them through `/img-u/`.
- Do not deploy a replacement Worker until static assets and bindings have been reconstructed and tested.


## Edge availability check — 29 November 2026

The 13 external image URLs were checked from a temporary Cloudflare Worker using ranged GET requests. Four origins returned image content successfully; nine did not return a usable image from the Cloudflare edge at the time of the check.

### Confirmed usable

- Offer 59 — Яндекс Пэй - Супер Сплит: HTTP 200, `image/png` (Pampadu image endpoint)
- Offer 39 — Карта Пэй от Яндекс Пэй: HTTP 200, `image/svg+xml`
- Offer 45 — Кредитная карта URBAN CARD — Кредит Европа Банк: HTTP 206, `image/webp`, byte-range response
- Offer 21 — Самозанятость с Альфа-Банком: HTTP 206, `image/png`, byte-range response

### Not usable from Cloudflare edge at check time

- Offer 4 — Т-Банк: HTTP 526
- Offers 33, 34, 36 and 38 — ВТБ: HTTP 526
- Offer 47 — Ренессанс Банк: HTTP 403
- Offer 55 — ОТП Банк: HTTP 403
- Offer 57 — УБРиР: HTTP 530
- Offer 32 — Накопительный счёт ВТБ: HTTP 526

These checks describe the origin response seen by Cloudflare's edge, not necessarily every visitor's browser. The 4 working image URLs were already present in offer data; no offer records were changed.


## Additional official-source image recovery attempts

The official OTP Bank and Renaissance Bank card pages were also inspected for alternative image paths. Twenty-five image URLs found on those pages returned HTTP 403 when requested from the Cloudflare edge. Additional retry attempts using browser-like User-Agent and Referer headers did not restore access: T-Bank and VTB sources continued returning HTTP 526, UBRiR returned HTTP 530, and OTP/Renaissance endpoints returned 403 or redirect loops.

No offer records were changed. The alternative images were not substituted because their availability and exact match to the offer artwork could not be verified from the Worker edge.

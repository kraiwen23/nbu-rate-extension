# Курс гривні НБУ — розширення для Firefox

Офіційний курс Національного банку України прямо на значку браузера: долар, євро, злотий, фунт, франк, крона.
Зміна за день (▲/▼) і конвертер валюта ↔ гривня для 40+ валют. Без реєстрації, без реклами, без стеження.

**Firefox Add-ons:** https://addons.mozilla.org/firefox/addon/hryvnia-exchange-rate-nbu-uah-/

## Як працює
- Дані — публічний API НБУ `bank.gov.ua/NBUStatService/v1/statdirectory/exchange` (оновлення щогодини).
- Жодних віддалених скриптів і аналітики; зберігається лише вибрана валюта і останній курс (`storage.local`).
- Manifest V3, ~8 КБ, працює також у Chrome/Edge (той самий код).

## Збірка
```
python3 build.py   # іконки + dist/nbu-rate-<version>.zip
```

## Корисні калькулятори
- [Курс валют НБУ: історія за 30 днів](https://ua-fop-calc.pages.dev/kurs-valyut/)
- [Зарплата на руки 2026](https://ua-fop-calc.pages.dev/zarplata/)
- [Калькулятор податків ФОП: єдиний податок і ЄСВ](https://ua-fop-calc.pages.dev/)
- [Розмитнення посилок: ліміт 150 €](https://ua-fop-calc.pages.dev/rozmytnennia-posylky/)
- Відкриті дані податкових показників: [ukraine-tax-indicators](https://github.com/kraiwen23/ukraine-tax-indicators)

---
**EN:** Firefox extension showing the official National Bank of Ukraine (NBU) hryvnia exchange rate in the toolbar badge, with daily change and a UAH converter. MIT license.

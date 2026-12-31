# CappyLessonFlow – plan lekcji na rzutniku

🌐 **Opis, zrzuty ekranu i wskazówki dla nauczycieli:** [CappyLessonFlow na CappySoft.pl](https://cappysoft.pl/2026/12/25/cappylessonflow/)

**Aplikacja: https://app.cappysoft.pl/CappyLessonFlow/**

Narzędzie dla nauczyciela. Układasz etapy lekcji, a na rzutniku kapibara idzie po ścieżce razem z zegarem. Klasa widzi, co robi teraz i co będzie potem.

Otwórz `index.html` w przeglądarce. Nie trzeba niczego instalować ani zakładać konta. Aplikacja działa po polsku i po angielsku.

## Co jest w środku

- **Plan:** pięć gotowych układów lekcji, biblioteka etapów, wklejanie listy punktów, opisy, linki i obrazki.
- **Oś czasu:** przeciąganie zmienia kolejność, a brzeg etapu jego długość. Widać, czy plan mieści się w lekcji.
- **Prowadzenie:** zegar etapu i lekcji, +1, +2 i +5 minut, ostrzeżenie o dzwonku i skracanie kolejnych etapów jednym przyciskiem.
- **Mały pasek:** osobne okienko z zegarem, gdy na ekranie jest inna strona.
- **Raport:** plan obok prawdziwych czasów i podpowiedzi, które etapy zwykle się wydłużają.
- **Wydruk:** plan na jednej stronie, z notatkami albo bez.

Notatek nauczyciela nie ma na rzutniku. Lekcja nie przepada po odświeżeniu strony.

## Dane

Plany i czasy lekcji zostają w przeglądarce na tym komputerze. Nic nie jest wysyłane. Na inny komputer przenosi się je plikiem, który można zabezpieczyć hasłem.

## Testy

    node tools/test.js
    node tools/przegladarka.js

Drugi wymaga Chrome. `node tools/ogladanie.js` zapisuje zrzuty ekranów w `tools/out`.

Licencja MIT. © 2026 [CappySoft.pl](https://cappysoft.pl/)

## Program na Windows, macOS i Linux

Gotowe wersje, które działają bez internetu i przeglądarki, są w [wydaniach](https://github.com/thecappiestsoft/CappyLessonFlow/releases/latest). Nie mają płatnego podpisu, więc przy pierwszym uruchomieniu system pokaże ostrzeżenie.

Buduje je GitHub Actions z folderu [`desktop/`](desktop): podnieś wersję w `desktop/package.json`, scal zmianę i dodaj tag z tym samym numerem, np. `v1.0.1`. Paczki trafią do szkicu wydania.

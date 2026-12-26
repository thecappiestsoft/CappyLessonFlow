# Dostępność – CappyLessonFlow

Cel: WCAG 2.2, poziom AA. Wzorzec: cappy-a11y v1.
Ostatni przegląd: 2026-12-26 (axe-core w Chrome, obsługa klawiaturą sprawdzona skryptem, szerokość 320 px czyli powiększenie 400%, zwiększone odstępy tekstu, czytanie kodu).
Czytnik ekranu (NVDA) i test ręczny: jeszcze nie wykonane.

Błędy WCAG w axe przed i po poprawkach: 44 → 0. Liczone łącznie na wszystkich ekranach, po polsku i angielsku, przy 1280 i 320 px. Test automatyczny wykrywa tylko część problemów.

## Spełnione

- [x] Język strony zmienia się razem z przełącznikiem PL/EN (3.1.1)
- [x] Tytuł z nazwą aplikacji i bieżącego ekranu (2.4.2)
- [x] Jeden nagłówek główny na każdym ekranie, `<main>`, link „Przejdź do treści” (1.3.1, 2.4.1)
- [x] Fokus zostaje na miejscu po przerysowaniu ekranu, a po zmianie ekranu przechodzi na treść (2.4.3)
- [x] Widoczny fokus: niebieska obwódka, co najmniej 3 : 1 na tle strony (2.4.7, 1.4.11)
- [x] Zmiana kolejności i długości etapów: przyciskami i klawiaturą zamiast przeciągania; brak pułapek (2.1.1, 2.1.2, 2.5.7)
- [x] Klawisze + i − działają tylko na zaznaczonym etapie; w czasie lekcji działają spacja, strzałki i Page Up/Down (2.1.4)
- [x] Kontrast tekstu co najmniej 4,5 : 1 (1.4.3)
- [x] Zmiana etapu i koniec czasu ogłaszane przez aria-live i widoczne na ekranie, dźwięk można wyłączyć (4.1.3, 1.4.2, 1.3.3)
- [x] Przyciski lekcji nie chowają się, gdy jest na nich fokus (2.4.7)
- [x] Przyciski „Krócej”, „Dłużej”, „Wyżej” i „Niżej” mają w nazwie etap (2.4.6)
- [x] Tabela w raporcie ma nagłówki kolumn dla czytnika (1.3.1)
- [x] „Mniej ruchu” w oknie „Dane i ustawienia” zatrzymuje animacje (2.2.2)
- [x] Powiększenie 400% (320 px) bez przewijania strony w poziomie (1.4.10)
- [x] Zwiększone odstępy tekstu nie psują układu (1.4.12)
- [x] Cele kliknięcia co najmniej 24 px (2.5.8)

## Do zrobienia

- [ ] Obrazek etapu ma tylko ogólny opis („Obrazek do etapu: …”). Potrzebne jest pole na własny opis (1.1.1).
- [ ] Mały pasek w osobnym oknie: nie był sprawdzany z czytnikiem ekranu.
- [ ] Test z NVDA i test ręczny klawiaturą.

## Znane ograniczenia

- Kapibara na ścieżce jest ozdobą. Ten sam postęp pokazują zegar i nazwa etapu.
- Przy bardzo wielu etapach na wąskim ekranie bloki na osi czasu mogą mieć mniej niż 24 px. To samo robią przyciski na liście pod osią.

## Zgłaszanie problemów

Problemy z dostępnością: zakładka Issues w tym repozytorium albo kontakt przez cappysoft.pl.

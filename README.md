# RPG - SM · Role Player Game Station Master

Darmowe narzędzie dla Mistrza Gry do prowadzenia sesji RPG. Masz w nim **karty graczy z ekwipunkiem** i **kolorowe tarcze losowania** w jednym miejscu. Pasuje do każdej gry: fantasy, sci-fi albo Twojego własnego świata.

**▶ Otwórz: [miguanel.github.io/RPGSM](https://miguanel.github.io/RPGSM/)**

Działa w przeglądarce na komputerze, tablecie i telefonie. Nie trzeba zakładać konta ani niczego instalować na serwerze.

| Karty graczy | Tarcze losowania |
|---|---|
| ![Karty graczy](screens/karty.webp) | ![Tarcze losowania](screens/losowanie.webp) |

## Co potrafi

**Karty graczy mają już w sobie tarcze losowania**, więc otwierając karty, masz oba narzędzia naraz. Jeśli potrzebujesz tylko koła, otwórz same tarcze losowania (`Losowanie.html`), bez kart graczy.

**Karty graczy**
- dowolna liczba postaci, każda z własną kartą,
- statystyki, zdrowie, pancerz i umiejętności,
- ekwipunek na postaci (ubranie, broń, zbroja) i torba na łupy,
- przedmioty z dowolnymi statystykami, które wymyśli GM,
- rasy i klasy, jeśli Twoja gra ich używa,
- kreator nowej gry, biblioteka kilku gier, historia zmian i poradnik.

**Tarcze losowania**
- każde pole ma nazwę, kolor i procent szansy,
- kręcące się koło z dźwiękiem,
- pola, które mogą wypaść tylko kilka razy,
- szybki rzut na umiejętność lub przedmiot: sukces czy porażka.

## Pliki

| Plik | Co robi |
|---|---|
| `index.html` | Strona startowa. Krótko pokazuje narzędzie i proponuje instalację na telefonie. |
| `Karty-graczy.html` | Główne narzędzie: karty postaci razem z tarczami losowania (w górnym pasku). |
| `Losowanie.html` | Same tarcze losowania i ich konfigurator, bez kart graczy. Te same tarcze są też w Kartach graczy. |
| `manifest.webmanifest` | Opis aplikacji na telefon (nazwa, ikony, ekran startowy). |
| `sw.js` | Zapisuje pliki w telefonie, żeby narzędzie działało też bez internetu. |
| `icons/` | Ikony aplikacji. |
| `screens/` | Zrzuty ekranu dla strony startowej i tego pliku. |

## Instalacja na telefonie

Otwórz stronę na telefonie, a pojawi się pytanie, czy pobrać RPG - SM.

- **Android (Chrome, Edge):** kliknij **Pobierz** i potwierdź instalację.
- **iPhone / iPad (Safari):** kliknij **Udostępnij**, a potem **Do ekranu początkowego**.

Ikona na telefonie otwiera od razu narzędzie, bez strony startowej. Po pierwszym uruchomieniu działa też bez internetu.

## Gdzie są moje dane?

Wszystko zapisuje się **w Twojej przeglądarce** (localStorage), w urządzeniu, na którym grasz. Nic nie trafia na żaden serwer.

- Każda przeglądarka i każde urządzenie mają osobne dane.
- Żeby przenieść grę na inne urządzenie albo zrobić kopię, wybierz **Menu → Eksport / import**. Gra zapisze się do pliku JSON, który potem wczytasz w drugim miejscu.
- Wyczyszczenie danych przeglądarki usuwa też zapisane gry, więc rób czasem kopię.

## Wesprzyj

Jeśli RPG - SM pomaga Ci na sesjach, możesz postawić twórcy kawę: **[buycoffee.to/elmigu](https://buycoffee.to/elmigu)** ☕

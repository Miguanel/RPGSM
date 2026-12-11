# RPG - SM · Role Player Game Station Master

Darmowe narzędzie dla Mistrza Gry do prowadzenia sesji RPG. Masz w nim **karty graczy z ekwipunkiem** i **kolorowe tarcze losowania** w jednym miejscu. Pasuje do każdej gry: fantasy, sci-fi albo Twojego własnego świata.

Działa w przeglądarce na komputerze, tablecie i telefonie. Nie trzeba zakładać konta ani niczego instalować na serwerze.

| Karty graczy | Tarcze losowania |
|---|---|
| ![Karty graczy](screens/karty.webp) | ![Tarcze losowania](screens/losowanie.webp) |

## Co potrafi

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
| `Karty-graczy.html` | Główne narzędzie: karty postaci, a w górnym pasku także tarcze losowania. |
| `Losowanie.html` | Tarcze losowania i ich konfigurator. Działa samo albo wewnątrz Kart graczy. |
| `manifest.webmanifest` | Opis aplikacji na telefon (nazwa, ikony, ekran startowy). |
| `sw.js` | Zapisuje pliki w telefonie, żeby narzędzie działało też bez internetu. |
| `icons/` | Ikony aplikacji. |
| `screens/` | Zrzuty ekranu dla strony startowej i tego pliku. |

## Instalacja na telefonie

Otwórz stronę na telefonie, a pojawi się pytanie, czy pobrać RPG - SM.

- **Android (Chrome, Edge):** kliknij **Pobierz** i potwierdź instalację.
- **iPhone / iPad (Safari):** kliknij **Udostępnij**, a potem **Do ekranu początkowego**.

Ikona na telefonie otwiera od razu narzędzie, bez strony startowej. Po pierwszym uruchomieniu działa też bez internetu.

> Instalacja działa tylko na stronie z adresem `https://`, na przykład na GitHub Pages. Z pliku otwartego na dysku nie da się zainstalować aplikacji.

## Gdzie są moje dane?

Wszystko zapisuje się **w Twojej przeglądarce** (localStorage), w urządzeniu, na którym grasz. Nic nie trafia na żaden serwer.

- Każdy adres i każda przeglądarka mają osobne dane. Gra zapisana w pliku z dysku nie pojawi się sama na stronie z GitHuba i odwrotnie.
- Żeby przenieść grę na inne urządzenie albo zrobić kopię, wybierz **Menu → Eksport / import**. Gra zapisze się do pliku JSON, który potem wczytasz w drugim miejscu.
- Wyczyszczenie danych przeglądarki usuwa też zapisane gry, więc rób czasem kopię.

## Publikacja na GitHub Pages

1. Na github.com kliknij **New repository**, nadaj nazwę (np. `rpgsm`) i ustaw **Public**.
2. Kliknij **uploading an existing file** i przeciągnij całą zawartość tego folderu (pliki oraz foldery `icons` i `screens`). Potem kliknij **Commit changes**.
3. Wejdź w **Settings → Pages** i w „Branch” wybierz `main` oraz `/ (root)`, a potem **Save**.
4. Po 1–2 minutach strona działa pod adresem `https://twoja-nazwa.github.io/rpgsm/`.

**Aktualizacja:** wgraj nowe pliki do repozytorium. Jeśli zmieniasz pliki narzędzia, zwiększ też numer wersji w `sw.js` (np. `rpgsm-v3` na `rpgsm-v4`). Wtedy zainstalowane aplikacje na telefonach pobiorą nową wersję.

## Wesprzyj

Jeśli RPG - SM pomaga Ci na sesjach, możesz postawić twórcy kawę: **[buycoffee.to/elmigu](https://buycoffee.to/elmigu)** ☕

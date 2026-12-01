# Drzewo DOM i document.querySelector

Otwierasz kartę produktu w sklepie internetowym. Na ekranie widnieje napis „Brak w magazynie”, a przycisk zakupu jest nieaktywny. Po sekundzie status zmienia się na „Dostępny”, kolor ramki przechodzi w zieleń, a przycisk daje się kliknąć.

Plik HTML na serwerze nie zmienił się w tym czasie ani o jeden znak. Przeglądarka nie przeładowała też strony. Jak JavaScript zmienił zawartość ekranu, skoro sam plik HTML jest tylko statycznym tekstem?

Aby sterować stroną z poziomu JavaScript, potrzebujesz dwóch fundamentów: zmiennych do przechowywania danych i odniesień oraz zrozumienia struktury, którą przeglądarka buduje w pamięci komputera z pliku HTML.

---

## 📦 Zmienne <code>const</code> i <code>let</code>: nazewnictwo i podstawy

Zanim przechwycisz dowolny element strony lub zapiszesz stan aplikacji, potrzebujesz zmiennej. Zmienna to nazwane miejsce w pamięci, pod którym przechowujesz wartość albo wskazanie na obiekt.

W nowoczesnym JavaScript używasz dwóch słów kluczowych: **`const`** oraz *`let`*. Słowo `const` tworzy stałe powiązanie między nazwą a wartością, natomiast `let` pozwala później podmienić zapisaną wartość na nową.

W dokumentacji i podczas pracy z kodem spotkasz pięć podstawowych pojęć, które warto odróżniać od pierwszej lekcji:

- **deklaracja**: zarezerwowanie nazwy zmiennej w pamięci bez podawania wartości początkowej (`let licznik;` otrzymuje domyślnie wartość `undefined`).
- **inicjalizacja**: nadanie zmiennej pierwszej wartości w chwili jej tworzenia (`let licznik = 0;`). W przypadku **`const`** inicjalizacja jest obowiązkowa od razu przy deklaracji.
- **definicja**: pełne utworzenie zmiennej gotowej do pracy, czyli połączenie deklaracji z inicjalizacją (`const nazwaSklepu = "TechLab";`).
- **przypisanie**: zapisanie lub nadpisanie wartości w już istniejącej zmiennej (`licznik = 4;`). Ponowne przypisanie działa dla *`let`*, a dla **`const`** kończy się błędem **_`TypeError`_**.
- **referencja**: zapisane w zmiennej odniesienie (wskazanie) do obiektu w pamięci. Gdy trzymasz referencję w **`const`**, nie podmienisz samej zmiennej na inny obiekt, ale wnętrze wskazywanego obiektu nadal możesz modyfikować.

```javascript
let licznik;                 // Deklaracja (wartość: undefined)
licznik = 3;                 // Przypisanie wartości
let liczbaSztuk = 3;         // Definicja (deklaracja + inicjalizacja)
const nazwaSklepu = "TechLab"; // Definicja stałej (inicjalizacja obowiązkowa)

liczbaSztuk = 4;             // Ponowne przypisanie: poprawne dla let
// nazwaSklepu = "Inny";     // Błąd TypeError: nie można ponownie przypisać const
```

Do podglądania wartości zmiennych podczas pracy służy wbudowane polecenie `console.log(wartosc)`. Wypisuje ono przekazaną wartość, lub wartości po przecinku w konsoli narzędzi deweloperskich przeglądarki (skrót <kbd>F12</kbd>).

![Okno konsoli z wprowadzonymi instrukcjami z bloku kodu powyżej](/public/courses/javascript/Images/konsola-zmienne-let-i-const.png)

> [!IMPORTANT]
> W **`const`** trzymaj dane, których nie chcesz przypadkowo nadpisać kolejnymi instrukcjami (na przykład referencje do elementów strony). Z kolei *`let`* traktuj jak pudełko operacyjne: służy do przechowywania tymczasowych danych, które w trakcie działania programu nadpiszesz nowszymi lub innymi wartościami.

---

## 🌳 Od pliku HTML do żywego drzewa DOM

Plik HTML to płaski tekst zapisany na dysku lub przesłany przez sieć. Zawiera znaczniki takie jak `<article>`, `<h2>` czy `<button>`, ale sam w sobie nie potrafi reagować na działania użytkownika ani zmieniać swojego stanu.

Gdy przeglądarka pobiera ten tekst, uruchamia parser HTML. Parser czyta znaczniki od góry do dołu i zamienia każdy z nich w żywy obiekt w pamięci RAM. Wszystkie te obiekty tworzą hierarchiczną strukturę nazywaną **drzewem DOM** (Document Object Model).

Spójrz na krótki fragment HTML karty produktu:

```html
<article id="karta-produktu" class="karta">
  <h2>Klawiatura mechaniczna</h2>
  <p class="cena">299 zł</p>
  <button id="btn-kup">Dodaj do koszyka</button>
</article>
```

W pamięci przeglądarki ten tekst zamienia się w drzewo powiązanych ze sobą obiektów:
- korzeniem całego dokumentu jest obiekt _**`document`**_,
- pod nim leży główny węzeł `<html>`, a w nim `<body>`,
- wewnątrz `<body>` stoi węzeł `<article>`, który ma troje dzieci: `<h2>`, `<p>` oraz `<button>`.

Każdy punkt tej struktury to **węzeł** drzewa DOM. Znaczniki HTML stają się *węzłami elementów*, a napisy w ich wnętrzu stają się *węzłami tekstowymi*.

Gdy Twój skrypt zmienia coś w **drzewie DOM**, przeglądarka od razu pokazuje tę zmianę na ekranie. Oryginalny plik `.html` na serwerze pozostaje bez zmian: po odświeżeniu strony przeglądarka zbuduje z niego drzewo od nowa.

---

## 🎯 Namierzanie elementu przez <code>document.querySelector</code>

Głównym punktem wejścia do drzewa DOM jest obiekt _**`document`**_. Aby namierzyć w nim pojedynczy element, wywołujesz metodę **`document.querySelector`** i przekazujesz jej w nawiasach tekst z selektorem CSS: dokładnie takim samym, jakiego używasz w arkuszach stylów.

Spójrz na typowy zapis pobierania elementu:

```javascript
const el = document.querySelector("#el");
```

Ta linia definiuje stałą `el`, w której zapisuje <b>**referencję** do elementu HTML z atrybutem `id` równym *`el`*</b>. Dzięki `const` masz pewność, że nazwa `el` zawsze wskazuje ten sam węzeł, a jego zawartość (tekst lub klasy CSS) nadal możesz swobodnie zmieniać.

<data-dom-tree-lab></data-dom-tree-lab>

Zwróć uwagę na składnię selektora przekazywanego jako tekst do `querySelector`:

| Selektor w `querySelector` | Czego szuka w drzewie DOM                                      | Przykład dopasowanego HTML                                                                                                                          |
| :------------------------- | :------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------- |
| *`".cena"`*                | Pierwszego elementu z klasą CSS *`cena`*                       | <pre><code class="language-html">&lt;p class="cena"&gt&#10;  299 zł &#10;&lt/p&gt;</code></pre>                                                     |
| `"#btn-kup"`               | Elementu o unikalnym atrybucie `id="btn-kup"`                  | <pre><code class="language-html">&lt;button id="btn-kup"&gt&#10;  Kup&#10;&lt/button&gt;</code></pre>                                               |
| `"#karta-produktu .cena"`  | Elementu *`.cena`* położonego wewnątrz _**`#karta-produktu`**_ | <pre><code class="language-html">&lt;article id="karta-produktu"&gt;&#10;  &lt;p class="cena"&gt;299 zł&lt;/p&gt;&#10;&lt;/article&gt;</code></pre> |
| `"h2"`                     | Pierwszego znacznika `<h2>`                                    | <pre><code class="language-html">&lt;h2&gt&#10;  Klawiatura&#10;&lt/h2&gt;</code></pre>                                                             |
| `"button[disabled]"`       | Znacznik przycisku posiadający atrybut `disabled`              | <pre><code class="language-html">&lt;button disabled&gt&#10;  Klik&#10;&lt/button&gt;</code></pre>                                                  |

### Kolejność przeszukiwania i zawężanie zakresu

Co się stanie, jeśli na stronie znajdują się dwie karty produktów i każda z nich ma własny akapit `<p class="cena">`?

Wywołanie `document.querySelector(".cena")` zwróci **wyłącznie pierwszy pasujący węzeł** w dokumencie, a pozostałe pominie. Gdy masz wiele podobnych kart, zawęź poszukiwania do konkretnego rodzica. Metodę `querySelector` posiada każdy pojedynczy pobrany wcześniej element DOM:

```javascript
const kartaPromocyjna = document.querySelector("#karta-promocja");
// Szuka klasy .cena wyłącznie wewnątrz węzła kartaPromocyjna:
const cenaWPromocji = kartaPromocyjna.querySelector(".cena");
```

---

<data-gate>
  <data-sortable-list title="Ułóż etapy od pobrania HTML do aktualizacji elementu w DOM">
    <item data-correct="4">Skrypt modyfikuje właściwość obiektu w pamięci, a przeglądarka natychmiast odrysowuje widok</item>
    <item data-correct="1">Przeglądarka pobiera tekstowy plik HTML z serwera</item>
    <item data-correct="3">Skrypt wywołuje document.querySelector("#status") i otrzymuje referencję do węzła (albo null)</item>
    <item data-correct="2">Parser HTML buduje żywe drzewo obiektów DOM w pamięci RAM</item>
  </data-sortable-list>
</data-gate>

---

## 🩺 Diagnozowanie <code>null</code> i <code>TypeError</code>

Co się stanie, gdy selektor przekazany do `document.querySelector` nie pasuje do żadnego elementu w drzewie DOM? Metoda nie zgłasza wtedy błędu. Zamiast tego zwraca specjalną wartość **_null_**, która oznacza „nie znaleziono żadnego obiektu”.

### 🔮 Przewidywanie: brak znaku <code>#</code> przed identyfikatorem

Przeanalizuj poniższy kod HTML i JavaScript:

```html
<p id="status-zamowienia">Oczekuje na płatność</p>
```

```javascript
const statusEl = document.querySelector("status-zamowienia");
statusEl.textContent = "Opłacone";
```

W pierwszej linii brakuje znaku `#` przed nazwą identyfikatora. Przeglądarka szuka więc nieistniejącego znacznika `<status-zamowienia>` i zapisuje w zmiennej `statusEl` wartość **_null_**. Awaria następuje dopiero w drugiej linii, gdy próbujesz ustawić `textContent` na `null`:

<pre><code class="language-text" style="color: var(--task-bold-italic-color);">Uncaught TypeError: Cannot set properties of null (setting 'textContent')
</code></pre>

Błąd nie leży w samym `textContent`, tylko linijkę wyżej, w błędnym selektorze lub braku elementu w drzewie. Gdy zobaczysz **_TypeError_** związany z `null`, sprawdź trzy przyczyny:

1. **_Brak prefiksu `#` lub `.`_**: dla `id` wymagany jest `#`, a dla `class` wymagana jest kropka `.`.
2. **_Literówka w nazwie_**: selektory rozróżniają wielkość liter i myślniki (`#statusZamowienia` to nie `#status-zamowienia`).
3. **_Zbyt wczesne uruchomienie skryptu_**: znacznik `<script>` w `<head>` bez atrybutu `defer` wykonuje się, zanim przeglądarka zbuduje elementy w `<body>`.

> [!WARNING]
> Aby skrypt nie uruchomił się przed zbudowaniem drzewa DOM, podepnij go na jeden z trzech sposobów:
> - w `<head>` z atrybutem `defer`: `<script src="app.js" defer></script>`,
> - jako moduł ES w `<head>`: `<script type="module" src="app.js"></script>` (ma wbudowane `defer`),
> - na samym końcu `<body>`, tuż przed `</body>`: `<script src="app.js"></script>` (lub skrypt liniowy `<script>...</script>`).

---

## ✍️ Bezpieczna zmiana treści: <code>textContent</code> kontra <code>innerHTML</code> i atak XSS

Po namierzeniu węzła możesz zmienić jego zawartość tekstową przez **textContent** albo *innerHTML*. Właściwość **textContent** traktuje napis wyłącznie jako surowy tekst, natomiast *innerHTML* uruchamia parser HTML przeglądarki i buduje ze znaczników nowe węzły DOM.

Jeśli wyświetlasz dane wpisane przez użytkownika przez `innerHTML`, złośliwy wpis ze znacznikiem i zdarzeniem wykona obcy kod JavaScript w przeglądarce ofiary. Taki atak nazywa się **_XSS_** (Cross-Site Scripting).

Sprawdź poniżej, jak silnik przeglądarki przetwarza ten sam tekst w trybie `textContent` oraz `innerHTML`:

<data-xss-demo></data-xss-demo>

<details>
  <summary>Informacja o obrazach użytych w powyższym widgecie</summary>
  <p>Wszystkie ilustracje wyświetlane w powyższym widgecie (<a href="/Resources/cc0-assets/xss-demo/actor-attacker.webp" target="_blank" rel="noopener">actor-attacker.webp</a>, <a href="/Resources/cc0-assets/xss-demo/actor-user.webp" target="_blank" rel="noopener">actor-user.webp</a>, <a href="/Resources/cc0-assets/xss-demo/actor-mule.webp" target="_blank" rel="noopener">actor-mule.webp</a>, <a href="/Resources/cc0-assets/xss-demo/product-drill.webp" target="_blank" rel="noopener">product-drill.webp</a>, <a href="/Resources/cc0-assets/xss-demo/product-grinder.webp" target="_blank" rel="noopener">product-grinder.webp</a>) zostały <b>wygenerowane przez sztuczną inteligencję (AI) wyłącznie na potrzeby przykładu edukacyjnego</b>. Przedstawione osoby oraz produkty są fikcyjne i nie odwzorowują rzeczywistych osób ani marek.</p>
</details>

---

## 🛠️ Warsztat 1: Naprawa karty produktu w sklepie

W katalogu sklepu ze sprzętem stoją obok siebie dwie karty produktów. Skrypt miał zaktualizować cenę i status wyłącznie w **drugiej karcie (promocyjnej)**, ale zawiera błędy w selektorach: rzuca `TypeError` albo podmienia cenę w złym produkcie.

Napraw skrypt tak, aby karta promocyjna wyświetliła nową cenę i status dostępności, a sąsiednia karta pozostała nietknięta.

<data-gate>
  <data-code-runner language="javascript" sandbox="dom" title="Naprawa karty produktu">
    <template data-type="html">
<style>
  .katalog {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 16px;
    font-family: system-ui, -apple-system, sans-serif;
  }

  .karta {
    padding: 18px;
    border-radius: 12px;
    border: 1px solid #cbd5e1;
    background: #ffffff;
    color: #0f172a;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .karta-kategoria {
    align-self: flex-start;
    padding: 3px 8px;
    border-radius: 6px;
    background: #f1f5f9;
    color: #475569;
    font-size: 0.74rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .karta-tytul {
    margin: 0;
    font-size: 1.05rem;
    line-height: 1.35;
  }

  .cena {
    margin: 4px 0 0;
    font-size: 1.4rem;
    font-weight: 800;
    color: #0f766e;
  }

  .status {
    margin: 0;
    font-size: 0.86rem;
    font-weight: 600;
    color: #475569;
  }
</style>

<div class="katalog">
  <article id="karta-standard" class="karta">
    <span class="karta-kategoria">Monitory</span>
    <h3 class="karta-tytul">Monitor 27" IPS 144Hz</h3>
    <p class="cena">1 199 zł</p>
    <p class="status">Cena regularna</p>
  </article>

  <article id="karta-promocja" class="karta">
    <span class="karta-kategoria">Peryferia</span>
    <h3 class="karta-tytul">Klawiatura mechaniczna TKL</h3>
    <p class="cena">299 zł</p>
    <p id="status-promocji" class="status">Oczekuje na przecenę</p>
  </article>
</div>
    </template>
    <template data-type="code">
// Napraw selektory tak, aby zmienić wyłącznie kartę promocyjną (#karta-promocja):
const kartaPromocji = document.querySelector("#karta-promocja");
const cenaPromocyjna = document.querySelector(".cena");
const statusPromocji = document.querySelector("status-promocji");

cenaPromocyjna.textContent = "199 zł";
statusPromocji.innerHTML = "Promocja aktywna";
    </template>
    <template data-type="requirements">
      [
        {
          "id": "promo-price-updated",
          "text": "Karta promocyjna (#karta-promocja .cena) wyświetla nową cenę \"199 zł\"",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#karta-promocja .cena", "mode": "textEquals", "expected": "199 zł" }
        },
        {
          "id": "promo-status-updated",
          "text": "Status promocji (#status-promocji) został zaktualizowany na \"Promocja aktywna\"",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#status-promocji", "mode": "textEquals", "expected": "Promocja aktywna" }
        },
        {
          "id": "standard-card-untouched",
          "text": "Warunek brzegowy: cena w sąsiedniej karcie (#karta-standard .cena) pozostała nienaruszona (\"1 199 zł\")",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#karta-standard .cena", "mode": "textEquals", "expected": "1 199 zł" }
        },
        {
          "id": "promo-title-preserved",
          "text": "Warunek brzegowy: tytuł produktu w karcie promocyjnej nie został nadpisany",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#karta-promocja .karta-tytul", "mode": "textEquals", "expected": "Klawiatura mechaniczna TKL" }
        },
        {
          "id": "no-innerhtml-ws1",
          "text": "Rozwiązanie nie używa niebezpiecznej właściwości innerHTML",
          "type": "not-contains",
          "pattern": "innerHTML"
        }
      ]
    </template>
  </data-code-runner>
</data-gate>

---

## 🎨 Sterowanie wyglądem: <code>classList</code>, <code>className</code> i <code>disabled</code>

Gdy w HTML wpisujesz `<section class="panel-uslugi offline">`, przeglądarka rozdziela tekst po spacjach i tworzy z niego listę klas elementu. Wygląd poszczególnych stanów trzymasz w CSS, a w JavaScript tylko przełączasz odpowiednie klasy.

---

### Metody <code>classList</code>

Obiekt **`classList`** pozwala modyfikować pojedyncze klasy bez ruszania pozostałych:

- <pre style="width: fit-content;display: inline-flex;margin: 0;"><code class="language-js">element.classList.add("online")</code></pre> dodaje klasę, jeśli jeszcze jej nie ma,
- <pre style="width: fit-content;display: inline-flex;margin: 0;"><code class="language-js">element.classList.remove("offline")</code></pre> usuwa wskazaną klasę,
- <pre style="width: fit-content;display: inline-flex;margin: 0;"><code class="language-js">element.classList.toggle("aktywne")</code></pre> dodaje klasę, gdy jej brakuje, albo usuwa ją, gdy już jest,
- <pre style="width: fit-content;display: inline-flex;margin: 0;"><code class="language-js">element.classList.contains("aktywne")</code></pre> zwraca <code>true</code> lub <code>false</code>, sprawdzając obecność klasy.

---

### Właściwości <code>className</code> i <code>disabled</code>

Właściwość *`className`* zawiera cały tekst atrybutu `class` jako jeden napis (np. `"panel-uslugi offline"`).  
Przypisanie `element.className = "online"` **_nadpisuje całą listę klas_** i kasuje dotychczasowe `panel-uslugi` oraz `offline`, więc używaj jej tylko wtedy, gdy chcesz podmienić wszystko naraz.

Atrybuty logiczne HTML (takie jak `disabled` w `<button disabled>` czy `open` w `<details open>`) działają w DOM jako właściwości typu `true` / `false`. Ustawienie *`przycisk.disabled = false`* od razu odblokowuje przycisk, a *`sekcja.open = true`* rozwija panel `<details>`.

---

<data-gate>
<data-connection-matcher title="Połącz operację DOM z jej rzeczywistym skutkiem">
  <item left="`karta.querySelector('.cena')`" right="Szuka pierwszego węzła z klasą cena wyłącznie wewnątrz elementu karta"></item>
  <item left="`document.querySelector('brak-hasha')`" right="Zwraca null, jeśli nie istnieje znacznik o takiej nazwie"></item>
  <item left="`el.textContent = '&lt;b&gt;Test&lt;/b&gt;'`" right="Wypisuje dosłowny tekst ze znacznikami, bez parsowania HTML"></item>
  <item left="`el.classList.toggle('aktywne')`" right="Dodaje klasę aktywne, jeśli jej nie ma, lub usuwa ją, jeśli istnieje"></item>
  <item left="`przycisk.disabled = false`" right="Odblokowuje przycisk, usuwając stan nieaktywności w DOM"></item>
</data-connection-matcher>
</data-gate>

## 🛠️ Warsztat 2: Podsumowanie koszyka z rabatem i sekcją details

Masz gotowy komponent podsumowania koszyka przed przejściem do płatności. Widok w HTML nadal pokazuje starą cenę (`240 zł`), płatną dostawę, zwinięte szczegóły wysyłki i zablokowany przycisk.

Uzupełnij skrypt tak, aby zaktualizował widok koszyka po naliczeniu rabatu:
- wpisz `"200 zł"` w `#koszyk-suma`,
- na `#koszyk-status` usuń klasę `platna`, dodaj klasę `darmowa` i zmień tekst na `"Darmowa dostawa"`,
- rozwiń panel `<details id="szczegoly-dostawy">` przez właściwość `open` i zaktualizuj w nim `.koszyk-etykieta` na `"Kurier: 0 zł"`,
- odblokuj przycisk `#btn-platnosc`.

<data-gate>
  <data-code-runner language="javascript" sandbox="dom" title="Podsumowanie koszyka z rabatem">
    <template data-type="html">
<style>
  .koszyk-karta {
    max-width: 420px;
    padding: 18px;
    border-radius: 12px;
    border: 1px solid #cbd5e1;
    background: #ffffff;
    color: #0f172a;
    font-family: system-ui, -apple-system, sans-serif;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .koszyk-naglowek {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }

  .koszyk-tytul {
    margin: 0;
    font-size: 1.05rem;
  }

  .koszyk-status {
    padding: 3px 9px;
    border-radius: 999px;
    font-size: 0.78rem;
    font-weight: 700;
  }

  .koszyk-status.platna {
    background: #fee2e2;
    color: #991b1b;
  }

  .koszyk-status.darmowa {
    background: #dcfce7;
    color: #166534;
  }

  .koszyk-wiersz {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding: 10px 12px;
    border-radius: 8px;
    background: #f8fafc;
    font-size: 0.92rem;
  }

  .koszyk-suma {
    font-size: 1.3rem;
    font-weight: 800;
    color: #0f766e;
  }

  .koszyk-szczegoly {
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 9px 12px;
    background: #f8fafc;
  }

  .koszyk-szczegoly summary {
    cursor: pointer;
    font-weight: 700;
    font-size: 0.88rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    list-style: none;
  }

  .koszyk-szczegoly summary::-webkit-details-marker {
    display: none;
  }

  .koszyk-etykieta {
    padding: 2px 7px;
    border-radius: 6px;
    background: #e2e8f0;
    color: #334155;
    font-size: 0.76rem;
    font-weight: 700;
  }

  .koszyk-opis {
    margin: 8px 0 0;
    font-size: 0.85rem;
    line-height: 1.45;
    color: #475569;
  }

  .koszyk-btn {
    padding: 10px 14px;
    border: none;
    border-radius: 8px;
    background: #16a34a;
    color: #ffffff;
    font-size: 0.94rem;
    font-weight: 700;
    cursor: pointer;
  }

  .koszyk-btn:disabled {
    background: #94a3b8;
    cursor: not-allowed;
  }
</style>

<section id="koszyk" class="koszyk-karta">
  <div class="koszyk-naglowek">
    <h3 class="koszyk-tytul">Podsumowanie koszyka</h3>
    <span id="koszyk-status" class="koszyk-status platna">Dostawa: 15 zł</span>
  </div>

  <div class="koszyk-wiersz">
    <span>Do zapłaty po rabacie:</span>
    <span id="koszyk-suma" class="koszyk-suma">240 zł</span>
  </div>

  <details id="szczegoly-dostawy" class="koszyk-szczegoly">
    <summary>
      <span>Szczegóły dostawy</span>
      <span class="koszyk-etykieta">Kurier: 15 zł</span>
    </summary>
    <p class="koszyk-opis">Przesyłki od 200 zł wysyłamy bezpłatnie kurierem lub do automatu paczkowego.</p>
  </details>

  <button id="btn-platnosc" class="koszyk-btn" disabled>Przejdź do płatności</button>
</section>
    </template>
    <template data-type="code">
// 1. Pobierz referencje do #koszyk-suma, #koszyk-status, #szczegoly-dostawy oraz #btn-platnosc.
// 2. Zaktualizuj kwotę w #koszyk-suma na "200 zł".
// 3. Zmień klasy na #koszyk-status (usuń "platna", dodaj "darmowa") i ustaw tekst na "Darmowa dostawa".
// 4. Otwórz #szczegoly-dostawy, zaktualizuj w nim .koszyk-etykieta na "Kurier: 0 zł" i odblokuj #btn-platnosc.

    </template>
    <template data-type="requirements">
      [
        {
          "id": "cart-total-updated",
          "text": "Kwota w #koszyk-suma wynosi \"200 zł\"",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#koszyk-suma", "mode": "textEquals", "expected": "200 zł" }
        },
        {
          "id": "status-removed-paid",
          "text": "Znacznik #koszyk-status nie ma już klasy \"platna\"",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#koszyk-status", "mode": "classNotContains", "expected": "platna" }
        },
        {
          "id": "status-added-free",
          "text": "Znacznik #koszyk-status ma klasę \"darmowa\"",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#koszyk-status", "mode": "classContains", "expected": "darmowa" }
        },
        {
          "id": "status-text-free",
          "text": "Znacznik #koszyk-status wyświetla \"Darmowa dostawa\"",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#koszyk-status", "mode": "textEquals", "expected": "Darmowa dostawa" }
        },
        {
          "id": "shipping-details-open",
          "text": "Panel #szczegoly-dostawy jest otwarty (open === true)",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#szczegoly-dostawy", "mode": "propEquals", "prop": "open", "expected": true }
        },
        {
          "id": "shipping-label-updated",
          "text": "Etykieta #szczegoly-dostawy .koszyk-etykieta wyświetla \"Kurier: 0 zł\"",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#szczegoly-dostawy .koszyk-etykieta", "mode": "textEquals", "expected": "Kurier: 0 zł" }
        },
        {
          "id": "pay-button-enabled",
          "text": "Przycisk #btn-platnosc jest odblokowany (disabled === false)",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#btn-platnosc", "mode": "propEquals", "prop": "disabled", "expected": false }
        },
        {
          "id": "no-innerhtml-ws2",
          "text": "Bezpieczeństwo: rozwiązanie nie używa innerHTML",
          "type": "not-contains",
          "pattern": "innerHTML"
        }
      ]
    </template>
  </data-code-runner>
</data-gate>

---

<details class="deep-dive">
<summary>
<span class="deep-dive-title">🔬 Pod maską: Starsze metody DOM, silnik przeglądarki i notacja dużego O</span>
<span class="deep-dive-badge">DOM I ZŁOŻONOŚĆ</span>
</summary>
<div class="deep-dive-content">

W głównej części lekcji korzystasz z jednej uniwersalnej metody **`document.querySelector`**, ale przeglądarki udostępniają też starsze, wyspecjalizowane metody DOM: *`document.getElementById`*, *`document.getElementsByClassName`* oraz *`document.getElementsByTagName`*. Różnią się one tym, jak silnik przeglądarki (np. Blink w Chrome lub Gecko w Firefoksie) przeszukuje natywne drzewo obiektów C++ w pamięci.

### Notacja dużego $O$ w przeszukiwaniu DOM

Aby porównać szybkość operacji niezależnie od mocy procesora, w informatyce używa się **notacji dużego $O$**, gdzie $N$ oznacza rozmiar danych (tutaj: liczbę węzłów w drzewie DOM):

- **$O(1)$ (czas stały):** operacja wykonuje stałą liczbę kroków, niezależnie od tego, czy strona ma 50, czy 50 000 elementów. Przeglądarka utrzymuje dla atrybutów `id` wewnętrzną tablicę mieszającą (słownik), więc od razu trafia w odpowiedni wskaźnik w pamięci.
- **$O(N)$ (czas liniowy):** w najgorszym razie silnik musi przejrzeć wszystkie $N$ węzłów po kolei. Jeśli strona urośnie 10 razy, maksymalny czas szukania też rośnie około 10 razy.

<data-big-o-chart curves="1,logn,n,nlogn,n2" active="1,n" n="20"></data-big-o-chart>

### Porównanie metod wyszukiwania

| Metoda                           | Co zwraca                   | Złożoność                             | Jak skaluje się w dużym DOM i pętli                                                                            |
| :------------------------------- | :-------------------------- | :------------------------------------ | :------------------------------------------------------------------------------------------------------------- |
| `getElementById("btn")`          | 1 element lub `null`        | $O(1)$                                | Najszybsza: prosty odczyt ze słownika ID, minimalny narzut nawet przy 100 000 wywołań                          |
| `querySelector("#btn")`          | 1 element lub `null`        | $O(1)$                                | Rozpoznaje proste `#id` i korzysta z tego samego słownika, ale płaci stały narzut za sparsowanie selektora CSS |
| `getElementsByClassName("cena")` | Dynamiczna `HTMLCollection` | $O(1)$ utworzenie / $O(N)$ pełny skan | Nie parsuje CSS; kolekcja sama aktualizuje się po zmianach w DOM (silniki buforują ją w cache)                 |
| `getElementsByTagName("p")`      | Dynamiczna `HTMLCollection` | $O(1)$ utworzenie / $O(N)$ pełny skan | Działa analogicznie po nazwie znacznika, bez narzutu parsera selektorów                                        |
| `querySelector(".karta p.cena")` | 1 element lub `null`        | $O(N)$                                | Parsuje selektor CSS od prawej do lewej; w dużym drzewie i przy tysiącach wywołań koszt szybko rośnie          |

### Dwa detale architektury silników

- **Most JS ↔ C++:** drzewo DOM działa w natywnym kodzie C++ przeglądarki, a silnik JavaScript (V8) odwołuje się do niego przez lekki uchwyt zapisany w `const el`. Każde wywołanie metody DOM przekracza tę granicę, więc szybciej jest pobrać element raz przed pętlą niż szukać go w każdym obrocie.
- **Dynamiczna kolekcja (`HTMLCollection`) kontra statyczny wynik:** wynik `getElementsByClassName` i `getElementsByTagName` sam się zmienia, gdy dodajesz lub usuwasz elementy ze strony. Jeśli modyfikujesz DOM w trakcie pętli po takiej kolekcji, łatwo o **_poważny błąd_** (pętla potrafi pominąć część elementów albo kręcić się bez końca).

Możesz zmierzyć realną różnicę na własnym sprzęcie w konsoli przeglądarki (<kbd>F12</kbd>) dla 100 000 wywołań:

```javascript
console.time("getElementById");
for (let i = 0; i < 100000; i++) document.getElementById("koszyk");
console.timeEnd("getElementById");

console.time("querySelector #id");
for (let i = 0; i < 100000; i++) document.querySelector("#koszyk");
console.timeEnd("querySelector #id");

console.time("querySelector atrybut");
for (let i = 0; i < 100000; i++) document.querySelector('[id="koszyk"]');
console.timeEnd("querySelector atrybut");
```

</div>
</details>

---

### <span class="header-koala"><span>🦾</span><span>🐨</span><span>🦾</span></span> Co masz wynieść z tej lekcji:

- **HTML a drzewo DOM**: HTML to plik tekstowy, a DOM to żywa struktura obiektów w RAM; JavaScript modyfikuje wyłącznie obiekty DOM, a przeglądarka natychmiast odzwierciedla zmiany.
- **Referencje w `const` i stan w `let`**: stałe powiązanie chroni referencję do węzła przed nadpisaniem, a `let` służy do zmiennych wartości takich jak liczniki.
- **Wynik `document.querySelector`**: metoda zwraca pierwszy pasujący element w dokumencie (lub w zawężonym rodzicu) albo `null`, dlatego zawsze sprawdzaj prefiks `#` oraz `.`.
- **Diagnoza błędu**: gdy widzisz **_TypeError_** z komunikatem o `null`, szukaj przyczyny w linii z `querySelector`, nie w samej właściwości `textContent` czy `classList`.
- **`textContent` i `classList`**: stosuj `textContent` do bezpiecznej zmiany napisów (ochrona przed XSS), a `classList` (`add`, `remove`, `toggle`, `contains`) do przełączania stanów wizualnych w CSS.
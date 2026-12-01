# Kalkulator kosztów i rzutowanie typów

W poprzednim module zmieniałeś klasy i teksty elementów DOM oraz reagowałeś na zdarzenia `"click"` i `"input"`. Teraz przechodzimy do obliczeń na danych wpisanych przez użytkownika w polach formularza — i tutaj natychmiast zderzysz się z cechą drzewa DOM, która odpowiada za tysiące błędów w aplikacjach produkcyjnych.

Wpisujesz w polu formularza liczbę `40`, w drugim polu `10`, dodajesz je w JavaScripcie operatorem `+`, a na ekranie zamiast `50` pojawia się `4010`. Jeszcze dziwniejsza sytuacja dzieje się chwilę później: mnożysz w kodzie `0.1 * 3` albo `19.99 * 100`, a silnik wyświetla klientowi kwotę `0.30000000000000004 zł`.

Aby budować aplikacje, które liczą bezbłędnie, musisz zrozumieć, w jakiej postaci DOM przechowuje dane z formularzy, jak działają trzy różne mechanizmy rzutowania typów i jak inżynierowie zabezpieczają obliczenia przed błędami walidacji.

---

## 🕳️ Dlaczego właściwość .value z formularza to zawsze tekst (string)?

Gdy pobierasz element `<input>` przez `document.querySelector` i odczytujesz jego właściwość **.value**, przeglądarka **zawsze zwraca ciąg znaków (*string*)**. Nie ma znaczenia, czy w kodzie HTML napisałeś `<input type="text">`, `<input type="number">` czy `<input type="range">`.

```html
<input id="pole-litry" type="number" value="40">
```

```javascript
const poleLitry = document.querySelector("#pole-litry");
console.log(poleLitry.value);        // "40"
console.log(typeof poleLitry.value); // "string"
```

Dlaczego przeglądarka nie zwraca od razu liczby dla `type="number"`? Ponieważ pole tekstowe w DOM reprezentuje surowy bufor znaków wpisywanych z klawiatury: użytkownik może zostawić pole puste (`""`), wpisać sam znak minusa (`"-"`) albo ułamek w trakcie edycji (`"12."`).

Problem wybucha w chwili, gdy użyjesz na tych wartościach operatora `+`. W JavaScripcie operator `+` pełni dwie zupełnie różne funkcje:
- gdy **oba** operandy są liczbami, wykonuje **dodawanie arytmetyczne** (`40 + 10` daje `50`),
- gdy **choć jeden** operand jest tekstem (`string`), wykonuje **konkatenację**, czyli skleja napisy (`"40" + "10"` daje `"4010"`).

Pozostałe operatory arytmetyczne (`-`, `*`, `/`) nie służą do sklejania tekstu, więc silnik JavaScript po cichu wymusza w nich konwersję napisów na liczby (**niejawna koercja typów**):

```javascript
console.log("100" - "20");        // 80  (odejmowanie wymusiło zamianę na liczby)
console.log("100" - "20" + "10"); // "8010" (80 + "10" trafiło na string i skleiło tekst!)
```

W drugim wierszu wyrażenie liczy się od lewej do prawej: `"100" - "20"` daje liczbę `80`, ale chwilę później `80 + "10"` widzi po prawej stronie tekst, zamienia `80` z powrotem na `"80"` i zwraca `"8010"`.

> [!WARNING]
> Nigdy nie polegaj na niejawnej konwersji typów przez `-` czy `*`. Każdą wartość odczytaną z `.value` albo `.dataset` jawnie konwertuj na liczbę na samym początku funkcji obsługującej zdarzenie.

---

## ⚙️ Trzy mechanizmy jawnej konwersji: Number, parseFloat i parseInt

Silnik JavaScript udostępnia trzy podstawowe narzędzia do zamiany tekstu na liczbę. Choć dla prostego napisu `"42"` zwrócą ten sam wynik, na danych brzegowych zachowują się zupełnie inaczej.

### 1. Funkcja Number(tekst) — rygorystyczna konwersja całościowa

Funkcja **Number** wymaga, aby cały napis (po odrzuceniu białych znaków na początku i końcu) był poprawnym zapisem liczby. Jeśli w środku lub na końcu napisu stoi choćby jedna litera albo symbol waluty, `Number` odrzuca cały napis i zwraca specjalną wartość **_NaN_** (*Not-a-Number*).

Ma jednak jedną groźną cechę przy formularzach: dla pustego ciągu `""` (oraz samych spacji `"   "`) zwraca liczbę **`0`**!

```javascript
Number("120.50");    // 120.5
Number("120.50 zł"); // NaN (niedozwolone znaki na końcu)
Number("");          // 0   (UWAGA: puste pole formularza zamienia się w 0!)
```

### 2. Funkcja parseFloat(tekst) — parser strumieniowy ułamków

Funkcja **parseFloat** działa jak skaner czytający znaki od lewej do prawej. Dopóki widzi cyfry, znak `+`/`-` na początku oraz pierwszą kropkę dziesiętną `.`, buduje liczbę. Gdy natrafi na pierwszy znak niepasujący do liczby (np. spację lub `"zł"`), zatrzymuje czytanie i zwraca to, co zdążyła odczytać.

Co ważne przy walidacji formularzy: dla pustego napisu `""` zwraca **_NaN_**, dzięki czemu łatwo odróżnisz puste pole od wpisanego przez użytkownika zera `"0"`.

```javascript
parseFloat("120.50 zł"); // 120.5 (odczytuje liczbę, ignoruje " zł")
parseFloat("120,50");    // 120   (UWAGA: przecinek przerywa parsowanie!)
parseFloat("");          // NaN   (puste pole daje NaN, a nie 0)
```

### 3. Funkcja parseInt(tekst, podstawa) — parser liczb całkowitych

Funkcja *parseInt* działa strumieniowo jak `parseFloat`, ale zatrzymuje się już na kropce dziesiętnej i odrzuca część ułamkową. Jako drugi argument zawsze przekazuj podstawę systemu liczbowego `10` (`parseInt(tekst, 10)`), aby jednoznacznie wymusić system dziesiętny.

```javascript
parseInt("120.99", 10); // 120 (ucina ułamek bez zaokrąglania)
parseInt("08", 10);     // 8
parseInt("", 10);       // NaN
```

| Wywołanie | `"45.75"` | `"45.75 PLN"` | `""` (puste pole) | `"abc"` |
| :--- | :--- | :--- | :--- | :--- |
| `Number(x)` | `45.75` | **_NaN_** | `0` | **_NaN_** |
| `parseFloat(x)` | `45.75` | `45.75` | **_NaN_** | **_NaN_** |
| `parseInt(x, 10)` | `45` | `45` | **_NaN_** | **_NaN_** |

### Właściwość valueAsNumber na polach type="number"

Gdy w HTML korzystasz z `<input type="number">` lub `<input type="range">`, obiekt węzła DOM udostępnia dodatkowo właściwość **pole.valueAsNumber**. Zwraca ona od razu typ `number` (albo **_NaN_**, gdy pole jest puste). W praktyce inżynierskiej najczęściej będziesz jednak stosować `parseFloat(pole.value)` lub `Number.parseFloat(pole.value)`, ponieważ działają one niezawodnie na każdym typie pola wejściowego.

<data-gate>
  <data-connection-matcher title="Dopasuj wyrażenie konwersji do dokładnej wartości, jaką zwróci silnik JS">
    <item left="` '40' + '10' `" right="Zwraca napis '4010', bo operator + przy stringu wykonuje konkatenację"></item>
    <item left="`Number('199.90 zł')`" right="Zwraca NaN, ponieważ Number wymaga czystego zapisu liczby w całym napisie"></item>
    <item left="`parseFloat('199.90 zł')`" right="Zwraca 199.9, czytając cyfry i kropkę od lewej aż do pierwszego znaku spoza liczby"></item>
    <item left="`parseInt('199.90', 10)`" right="Zwraca liczbę całkowitą 199, odrzucając kropkę i część ułamkową"></item>
    <item left="`Number('')` kontra `parseFloat('')`" right="Number zwraca 0 dla pustego napisu, natomiast parseFloat zwraca NaN"></item>
  </data-connection-matcher>
</data-gate>

---

## 🛡️ Zaraźliwe NaN i wzorzec Guard Clause (Number.isNaN)

Wartość **_NaN_** ma dwie szczególne właściwości w silniku JavaScript:
1. **Jest zaraźliwa:** każda operacja arytmetyczna z udziałem `NaN` (np. `NaN * 4.5 + 20`) zwraca z powrotem `NaN`. Jeśli nie zatrzymasz błędnych danych na wejściu, `NaN` przedostanie się aż do `textContent` na ekranie klienta.
2. **Nie jest równa samej sobie:** porównanie `zmienna === NaN` zawsze zwraca `false`!

Do sprawdzania, czy po rzutowaniu otrzymałeś `NaN`, używaj metody **Number.isNaN(wartosc)** (lub globalnego `isNaN(wartosc)`). Jeszcze silniejszym zabezpieczeniem jest metoda **Number.isFinite(wartosc)**, która zwraca `true` wyłącznie dla prawdziwych, skończonych liczb (odrzuca jednocześnie `NaN`, `Infinity` oraz `-Infinity` powstałe np. po dzieleniu przez zero).

W czystym kodzie produkcyjnym walidację umieszczamy na samym początku funkcji jako tzw. **Guard Clause** (warunek strażnika). Jeśli dane wejściowe są niepoprawne, wyświetlamy czytelny komunikat i natychmiast wychodzimy z funkcji instrukcją `return`:

```javascript
btnOblicz.addEventListener("click", () => {
  const ilosc = parseFloat(poleIlosc.value);
  const cena = parseFloat(poleCena.value);

  // Guard Clause: odrzucamy puste pola (NaN) oraz wartości <= 0
  if (Number.isNaN(ilosc) || Number.isNaN(cena) || ilosc <= 0 || cena < 0) {
    wynikEl.textContent = "Podaj poprawne wartości dodatnie.";
    return;
  }

  // Tu mamy 100% pewności, że ilosc i cena są poprawnymi liczbami:
  const kosztGrosze = Math.round(ilosc * cena * 100);
  const kosztZl = (kosztGrosze / 100).toFixed(2);
  wynikEl.textContent = `Do zapłaty: ${kosztZl} zł`;
});
```

Zwróć uwagę na dwie ostatnie linie:
- `Math.round(kwota * 100) / 100` zaokrągla wynik liczbowy do pełnych groszy (eliminując ogon binarny w rodzaju `47.775000000000006`).
- Metoda **liczba.toFixed(2)** formatuje liczbę do tekstu z dokładnie dwoma miejscami po kropce (np. `15` zamienia na `"15.00"`). Pamiętaj, że `.toFixed(2)` zwraca **string**, więc wywołujemy ją dopiero w momencie budowania napisu dla użytkownika!

---

## 🛠️ Warsztat prowadzony: Rozliczanie zamówienia z napiwkiem i rabatem

Zanim przejdziesz do pełnego projektu z interfejsem DOM i assetami, zaprogramuj czystą funkcję logiki finansowej `rozliczRachunek(kwotaStr, napiwekProcentStr, rabatStr)`. Wszystkie trzy parametry przychodzą jako napisy (`string`), dokładnie tak jak z pól `.value`.

Zasady działania funkcji:
1. Skonwertuj wszystkie trzy parametry na liczby zmiennoprzecinkowe za pomocą `parseFloat`.
2. Zastosuj **Guard Clause**: jeśli którakolwiek z trzech wartości daje `NaN`, albo `kwota <= 0`, albo `napiwek < 0`, albo `rabat < 0` — natychmiast zwróć liczbę `0`.
3. Oblicz kwotę z napiwkiem: $\text{kwotaZNapiwkiem} = \text{kwota} + \text{kwota} \cdot \frac{\text{napiwek}}{100}$.
4. Odejmij rabat kwotowy. Jeśli rabat przewyższa rachunek (wynik spadłby poniżej zera), zwróć `0`.
5. Zaokrąglij końcową liczbę do dwóch miejsc po przecinku (`Math.round(wynik * 100) / 100`) i zwróć ją jako `number`.

<data-gate>
  <data-code-runner language="javascript" title="Silnik rozliczania zamówienia z napiwkiem">
    <template data-type="code">
function rozliczRachunek(kwotaStr, napiwekProcentStr, rabatStr) {
  // 1. Zrzutuj kwotaStr, napiwekProcentStr i rabatStr przez parseFloat
  // 2. Dodaj Guard Clause (isNaN lub kwota <= 0 -> return 0)
  // 3. Dolicz napiwek procentowy, odejmij rabat (minimum 0) i zaokrąglij do 2 miejsc
  
  return 0;
}
    </template>
    <template data-type="requirements">
      [
        {
          "id": "test-standard",
          "text": "Rachunek '100' z napiwkiem '10' (%) i rabatem '0' zwraca liczbę 110",
          "type": "test-case",
          "functionName": "rozliczRachunek",
          "input": ["100", "10", "0"],
          "expected": 110
        },
        {
          "id": "test-ze-znizka",
          "text": "Rachunek '200' z napiwkiem '10' (%) i rabatem '30' zwraca 190",
          "type": "test-case",
          "functionName": "rozliczRachunek",
          "input": ["200", "10", "30"],
          "expected": 190
        },
        {
          "id": "test-ulamki",
          "text": "Rachunek '45.50' z napiwkiem '5' (%) i rabatem '0' zwraca zaokrąglone 47.78",
          "type": "test-case",
          "functionName": "rozliczRachunek",
          "input": ["45.50", "5", "0"],
          "expected": 47.78
        },
        {
          "id": "test-pusty-blad",
          "text": "Pusty napis kwoty ('') zostaje zatrzymany przez Guard Clause i zwraca 0",
          "type": "test-case",
          "functionName": "rozliczRachunek",
          "input": ["", "10", "0"],
          "expected": 0
        },
        {
          "id": "test-rabat-przewyzsza",
          "text": "Rabat ('100') większy od kwoty ('50') nie daje wyniku ujemnego, lecz 0",
          "type": "test-case",
          "functionName": "rozliczRachunek",
          "input": ["50", "0", "100"],
          "expected": 0
        }
      ]
    </template>
  </data-code-runner>
</data-gate>

---

## 🚀 Projekt: Konsola Tankowania Floty Orbitalnej

Zbuduj kompletny, udźwiękowiony komponent interfejsu webowego, który po napisaniu możesz jednym kliknięciem pobrać przyciskiem **`📦 Pobierz .zip`** na dole edytora. Twój kod zapisuje się automatycznie w pamięci przeglądarki, więc nie zniknie po odświeżeniu strony.

W podglądzie DOM znajduje się terminal paliwowy z zasobami multimedialnymi:
- grafiki jednostek: myśliwiec zwiadowczy `ship-blue.png` (paliwo klasy **1 — Plazma Deuterowa** w cenie **`4.00 zł/l`**) oraz ciężki frachtowiec `ship-orange.png` (paliwo klasy **2 — Ciężki Hel-3** w cenie **`3.50 zł/l`**),
- efekt dźwiękowy potwierdzenia transakcji `coin-drop.ogg`,
- model 3D pilota `astronaut.glb` dołączany do paczki projektowej `.zip`.

### Wymagania dla Twojego skryptu:
1. Pobierz przez `document.querySelector` referencje do pól `#rodzaj`, `#litry`, przycisku `#btn-oblicz`, komunikatu `#wynik`, obrazu statku `#podglad-statku` oraz elementu audio `#sfx-transakcja`.
2. Podepnij do `#btn-oblicz` nasłuchiwanie zdarzenia `"click"`.
3. Wewnątrz obsługi kliknięcia odczytaj `.value` z obu pól: użyj `parseInt(inputRodzaj.value, 10)` dla klasy paliwa oraz `parseFloat(inputLitry.value)` dla liczby litrów.
4. **Guard Clause:** jeśli `Number.isNaN(rodzaj)` lub `Number.isNaN(litry)` lub `litry <= 0`, wpisz w `#wynik.textContent` dokładnie `"koszt paliwa: 0 zł"` i zakończ funkcję przez `return`.
5. Ustal stawkę za litr oraz podmień grafikę podglądu (`podgladStatku.src`), jeśli element istnieje:
   - dla rodzaju `1`: stawka wynosi `4` (lub `4.0`), a obraz to `"/Resources/cc0-assets/images/ship-blue.png"`,
   - dla rodzaju `2`: stawka wynosi `3.5`, a obraz to `"/Resources/cc0-assets/images/ship-orange.png"`,
   - dla każdej innej liczby: stawka wynosi `0`.
6. Oblicz koszt całkowity (`Math.round(litry * stawka * 100) / 100`), zapisz w `#wynik.textContent` tekst `"koszt paliwa: " + koszt + " zł"`, a przy koszcie większym od zera odtwórz dźwięk transakcji (`sfx?.play?.().catch(() => {})`).

<data-gate>
  <data-code-runner language="javascript" sandbox="dom" title="Konsola Tankowania Floty Orbitalnej" data-assets="/Resources/cc0-assets/images/ship-blue.png, /Resources/cc0-assets/images/ship-orange.png, /Resources/cc0-assets/audio/coin-drop.ogg, /Resources/cc0-assets/models/astronaut.glb">
    <template data-type="html">
<section id="stacja" class="terminal">
  <div class="terminal-head">
    <img id="podglad-statku" class="ship-avatar" src="/Resources/cc0-assets/images/ship-blue.png" alt="Podgląd jednostki" />
    <div>
      <h3>Terminal Paliwowy Sector-07</h3>
      <small>1 = Plazma (4 zł/l) · 2 = Hel-3 (3.5 zł/l)</small>
    </div>
  </div>
  <div class="terminal-grid">
    <div class="field">
      <label for="rodzaj">Rodzaj paliwa (1 lub 2):</label>
      <input type="number" id="rodzaj" value="1" min="1" max="2" />
    </div>
    <div class="field">
      <label for="litry">Ile litrów?</label>
      <input type="number" id="litry" value="40" min="0" step="0.5" />
    </div>
  </div>
  <button id="btn-oblicz" type="button">OBLICZ I ZATANKUJ</button>
  <div class="terminal-readout">
    <span class="terminal-readout-label">Rozliczenie</span>
    <p id="wynik">koszt paliwa: 0 zł</p>
  </div>
  <audio id="sfx-transakcja" src="/Resources/cc0-assets/audio/coin-drop.ogg" preload="none"></audio>
</section>
    </template>
    <template data-type="css">
.terminal {
  --c-bg: #151515;
  --c-surface: #232323;
  --c-input: #101010;
  --c-border: #404040;
  --c-text: #e2e2e2;
  --c-muted: #b8b8b8;
  --c-btn: #004c11;
  --c-btn-hover: #0e491b;
  --c-accent: #00c853;

  font-family: 'Atkinson Hyperlegible', system-ui, -apple-system, sans-serif;
  background: var(--c-bg);
  color: var(--c-text);
  padding: 18px;
  border-radius: 10px;
  border: 1px solid var(--c-border);
  max-width: 410px;
}

@media (prefers-color-scheme: light) {
  .terminal {
    --c-bg: #ffffff;
    --c-surface: #f2f2f2;
    --c-input: #ffffff;
    --c-border: #d0d0d0;
    --c-text: #141414;
    --c-muted: #424242;
    --c-btn: #006100;
    --c-btn-hover: #0e491b;
    --c-accent: #006100;
  }
}

html[data-theme="dark"] .terminal {
  --c-bg: #151515;
  --c-surface: #232323;
  --c-input: #101010;
  --c-border: #404040;
  --c-text: #e2e2e2;
  --c-muted: #b8b8b8;
  --c-btn: #004c11;
  --c-btn-hover: #0e491b;
  --c-accent: #00c853;
}

html[data-theme="light"] .terminal {
  --c-bg: #ffffff;
  --c-surface: #f2f2f2;
  --c-input: #ffffff;
  --c-border: #d0d0d0;
  --c-text: #141414;
  --c-muted: #424242;
  --c-btn: #006100;
  --c-btn-hover: #0e491b;
  --c-accent: #006100;
}

.terminal-head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--c-border);
}

.ship-avatar {
  width: 52px;
  height: 52px;
  object-fit: contain;
  background: var(--c-surface);
  padding: 6px;
  border-radius: 8px;
  border: 1px solid var(--c-border);
}

.terminal-head h3 {
  margin: 0 0 3px;
  font-size: 15px;
  font-weight: 700;
  color: var(--c-text);
}

.terminal-head small {
  color: var(--c-muted);
  font-size: 12px;
}

.terminal-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 14px;
}

.field label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: var(--c-muted);
  margin-bottom: 5px;
}

.field input {
  width: 100%;
  height: auto;
  box-sizing: border-box;
  padding: 7px 10px;
  border-radius: 6px;
  border: 1px solid var(--c-border);
  background: var(--c-input);
  color: var(--c-text);
  font-size: 14px;
  font-weight: 600;
}

.field input:focus {
  outline: 2px solid var(--c-accent);
  outline-offset: 1px;
}

#btn-oblicz {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid var(--c-btn);
  border-radius: 7px;
  background: var(--c-btn);
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.03em;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

#btn-oblicz:hover {
  background: var(--c-btn-hover);
}

.terminal-readout {
  margin-top: 14px;
  padding: 10px 12px;
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-left: 3px solid var(--c-accent);
  border-radius: 6px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.terminal-readout-label {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--c-muted);
  font-weight: 600;
}

#wynik {
  margin: 0;
  font-family: 'Google Sans Code', ui-monospace, Consolas, monospace;
  font-size: 14px;
  font-weight: 700;
  color: var(--c-text);
}
    </template>
    <template data-type="code">
const inputRodzaj = document.querySelector("#rodzaj");
const inputLitry = document.querySelector("#litry");
const btnOblicz = document.querySelector("#btn-oblicz");
const wynikEl = document.querySelector("#wynik");
const podgladStatku = document.querySelector("#podglad-statku");
const sfx = document.querySelector("#sfx-transakcja");

// Podepnij zdarzenie "click" do btnOblicz, zrzutuj wartości przez parseInt i parseFloat,
// obsłuż Guard Clause i wylicz koszt dla paliwa 1 (4 zł/l) oraz 2 (3.5 zł/l):

    </template>
    <template data-type="requirements">
      [
        {
          "id": "dom-plazma-40",
          "text": "Dla domyślnych wartości (rodzaj 1, 40 l) kliknięcie #btn-oblicz wypisuje 'koszt paliwa: 160 zł'",
          "type": "dom-test",
          "steps": [
            { "action": "click", "selector": "#btn-oblicz" }
          ],
          "assert": { "selector": "#wynik", "mode": "textEquals", "expected": "koszt paliwa: 160 zł" }
        },
        {
          "id": "dom-hel3-10",
          "text": "Dla rodzaju 2 (Hel-3, 3.5 zł/l) i 10 litrów kliknięcie #btn-oblicz wypisuje 'koszt paliwa: 35 zł'",
          "type": "dom-test",
          "steps": [
            { "action": "setValue", "selector": "#rodzaj", "value": "2" },
            { "action": "setValue", "selector": "#litry", "value": "10" },
            { "action": "click", "selector": "#btn-oblicz" }
          ],
          "assert": { "selector": "#wynik", "mode": "textEquals", "expected": "koszt paliwa: 35 zł" }
        },
        {
          "id": "dom-ship-swap",
          "text": "Wybór rodzaju 2 podmienia obraz #podglad-statku na ship-orange.png",
          "type": "dom-test",
          "steps": [
            { "action": "setValue", "selector": "#rodzaj", "value": "2" },
            { "action": "setValue", "selector": "#litry", "value": "10" },
            { "action": "click", "selector": "#btn-oblicz" }
          ],
          "assert": { "selector": "#podglad-statku", "mode": "attrIncludes", "attr": "src", "expected": "ship-orange.png" }
        },
        {
          "id": "dom-guard-negative",
          "text": "Guard Clause: dla ujemnej liczby litrów (-5) wypisuje 'koszt paliwa: 0 zł'",
          "type": "dom-test",
          "steps": [
            { "action": "setValue", "selector": "#litry", "value": "-5" },
            { "action": "click", "selector": "#btn-oblicz" }
          ],
          "assert": { "selector": "#wynik", "mode": "textEquals", "expected": "koszt paliwa: 0 zł" }
        }
      ]
    </template>
  </data-code-runner>
</data-gate>

---

<details class="deep-dive">
  <summary>Głębsze spojrzenie: standard IEEE-754 (64-bit float), skąd bierze się 0.1 + 0.2 !== 0.3 i arytmetyka stałoprzecinkowa w groszach</summary>

  <h4>Architektura liczb w JavaScript: format IEEE-754 Double Precision (64 bity)</h4>
  <p>W przeciwieństwie do języków takich jak C# czy C++, które rozróżniają typy całkowite (<code>int</code>, <code>long</code>), zmiennoprzecinkowe (<code>float</code>, <code>double</code>) oraz dziesiętne finansowe (<code>decimal</code>), standardowy typ <code>number</code> w JavaScripcie ma zawsze jedną reprezentację sprzętową: <strong>64-bitową liczbę zmiennoprzecinkową podwójnej precyzji zgodną ze standardem IEEE-754 (binary64)</strong>. W pamięci RAM pojedyncza liczba zajmuje 8 bajtów podzielonych na trzy pola bitowe:</p>
  <ul>
    <li><strong>1 bit znaku ($S$, bit 63):</strong> <code>0</code> dla liczb dodatnich, <code>1</code> dla ujemnych (dlatego w JS istnieje zarówno <code>+0</code>, jak i <code>-0</code>!).</li>
    <li><strong>11 bitów wykładnika ($E$, bity 62–52):</strong> przesuniętych o tzw. <em>bias</em> równy $1023$, co pozwala zapisywać rzędy wielkości od $2^{-1022}$ do $2^{1023}$ (oraz wartości specjalne <code>Infinity</code> i <code>NaN</code>, gdy wszystkie 11 bitów wykładnika ma wartość <code>1</code>).</li>
    <li><strong>52 bity mantysy ($M$, bity 51–0) + 1 niejawny bit wiodący:</strong> daje to łącznie <strong>53 bity precyzji znaczącej</strong>, co przekłada się na około 15–17 cyfr dziesiętnych oraz maksymalną bezpieczną liczbę całkowitą <code>Number.MAX_SAFE_INTEGER</code> równą $2^{53} - 1 = 9\,007\,199\,254\,740\,991$.</li>
  </ul>

  <h4>Dlaczego 0.1 + 0.2 daje 0.30000000000000004?</h4>
  <p>W systemie dziesiętnym ułamek $\frac{1}{3}$ ma nieskończone rozwinięcie okresowe $0{,}(3)$. Dokładnie tak samo w systemie dwójkowym (o podstawie 2) prosty ułamek dziesiętny $\frac{1}{10}$ ($0{,}1_{10}$) nie daje się zapisać skończoną liczbą potęg dwójki ($\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{16}\dots$) i zamienia się w nieskończony ułamek okresowy:</p>
  <p>$$0{,}1_{10} = 0{,}000110011001100110011\dots_2$$</p>
  <p>Ponieważ mantysa w rejestrze procesora FPU ma tylko 53 bity, ciąg ten musi zostać zaokrąglony na 53. bicie. Gdy procesor dodaje zaokrąglone binarnie $0{,}1$ oraz zaokrąglone binarnie $0{,}2$, błędy odcięcia na najmłodszym bicie (tzw. <em>ULP — Unit in the Last Place</em>) sumują się do liczby minimalnie większej od binarnej reprezentacji $0{,}3$. Przy konwersji z powrotem na tekst dziesiętny ujawnia się ogon <code>0.30000000000000004</code>.</p>

  <h4>Wzorzec produkcyjny FinTech / E-commerce: arytmetyka całkowitoliczbowa w najmniejszych jednostkach (grosze / centy)</h4>
  <p>W profesjonalnych systemach płatności, koszykach sklepowych i bankowości nigdy nie przechowuje się ani nie sumuje kwot jako ułamków zmiennoprzecinkowych (<code>19.99</code>). Zamiast tego wszystkie ceny trzyma się jako <strong>liczby całkowite reprezentujące grosze (lub centy)</strong>:</p>
  <ul>
    <li>Ponieważ każda liczba całkowita z przedziału $[-2^{53}+1,\; 2^{53}-1]$ ma w formacie IEEE-754 <strong>dokładną, bezstratną reprezentację bitową</strong> (błąd wynosi równe zero!), operacje na groszach <code>const cenaGrosze = 1999;</code> są w 100% wolne od błędów zaokrągleń binarnych.</li>
    <li>Dopiero w warstwie prezentacji (tuż przed wstawieniem do DOM) dzieli się wynik w groszach przez <code>100</code> i formatuje natywnym API internacjonalizacji przeglądarki: <code>new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" }).format(kosztGrosze / 100)</code>.</li>
  </ul>

  <h4>Dlaczego Number.isNaN(x) jest bezpieczniejsze niż globalne isNaN(x)?</h4>
  <p>Historyczna funkcja globalna <code>isNaN(wartosc)</code> z pierwszej wersji JavaScriptu najpierw po cichu konwertuje swój argument przez <code>Number(wartosc)</code>, a dopiero potem sprawdza, czy wynik to <code>NaN</code>. Przez to <code>isNaN("tekst")</code> zwraca <code>true</code>, ale <code>isNaN("")</code> oraz <code>isNaN(null)</code> zwracają <code>false</code> (bo <code>Number("") === 0</code> i <code>Number(null) === 0</code>!). Wprowadzona w ES6 metoda <strong><code>Number.isNaN(wartosc)</code></strong> nie wykonuje żadnej niejawnej koercji: zwraca <code>true</code> wyłącznie wtedy, gdy przekazana wartość jest już typu <code>number</code> i ma wartość bitową <code>NaN</code>.</p>
</details>

---

### <span class="header-koala"><span>🦾</span><span>🐨</span><span>🦾</span></span> Co masz wynieść z tej lekcji:

- **`.value` to zawsze `string`**: każda wartość odczytana z pola formularza jest napisem, dlatego operator `+` bez wcześniejszego rzutowania sklei tekst zamiast dodać liczby.
- **Dobór funkcji rzutującej**: używaj `parseFloat(pole.value)` dla liczb z ułamkiem (dla pustego pola zwróci `NaN`, a nie `0` jak `Number("")`) oraz `parseInt(pole.value, 10)` z podstawą `10` dla liczb całkowitych.
- **Wzorzec Guard Clause**: zaraz po rzutowaniu weryfikuj dane przez `Number.isNaN(...)` (lub `Number.isFinite(...)`) oraz warunki dziedzinowe (`<= 0`) i przerywaj błędne wywołanie instrukcją `return`.
- **Ochrona przed błędem precyzji IEEE-754**: zaokrąglaj wyliczone kwoty przez `Math.round(kwota * 100) / 100` lub prowadź obliczenia na całkowitych groszach, a do formatowania napisu używaj `.toFixed(2)`.

> [!TIP]
> Chcesz przećwiczyć kalkulatory z formularzy w pełnych zadaniach egzaminacyjnych? Otwórz [Katalog arkuszy praktycznych INF.03](/arkusze/?qual=INF.03&tag=JS).

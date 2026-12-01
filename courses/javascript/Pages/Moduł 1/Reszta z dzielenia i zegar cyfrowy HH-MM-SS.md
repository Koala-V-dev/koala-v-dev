# Reszta z dzielenia (`%`) i zegar cyfrowy `HH:MM:SS`

Zwykłe dzielenie `/` w JavaScripcie daje ułamek dziesiętny (`135 / 60 === 2.25`). W programowaniu interfejsów bardzo często nie potrzebujesz jednak ułamka, tylko dwóch liczb całkowitych: **ile pełnych cykli się zmieściło** oraz **ile zostało reszty po ostatnim pełnym cyklu**.

Taki mechanizm rządzi zegarem (60 sekund w minucie, 60 minut w godzinie, 24 godziny w dobie), kalendarzem (7 dni tygodnia), paginacją wyników oraz karuzelą zdjęć, która po ostatnim slajdzie wraca płynnie na indeks `0`.

---

## 1. Jak działa operator modulo (`%`) i dzielenie całkowite

Operator **`%`** (czytany jako **modulo**) zwraca **resztę z dzielenia** pierwszej liczby przez drugą. W parze z nim niemal zawsze stoi **`Math.floor(a / b)`**, które daje **liczbę pełnych okrążeń** (iloraz całkowity).

Przetestuj tę zależność na animowanej tarczy poniżej. Przesuń suwak liczby kroków `n`, wybierz rozmiar tarczy `m` (np. `60` jak na zegarze lub `7` jak dni tygodnia) i kliknij **`▶ Animuj kroki`**, aby zobaczyć, jak pełne okrążenia odkładają się jako pierścienie, a wskazówka zatrzymuje się na reszcie `n % m`:

<data-modulo-clock-viz data-n="135" data-m="60"></data-modulo-clock-viz>

Zwróć uwagę na fundamentalną tożsamość dzielenia z resztą, którą widzisz w panelu odczytu:

$$n = \lfloor n / m \rfloor \cdot m + (n \bmod m)$$

Dla `n = 135` sekund i tarczy `m = 60`:
- `Math.floor(135 / 60)` daje **`2`** (dwie pełne minuty),
- `135 % 60` daje **`15`** (piętnaście pozostałych sekund).

### Najczęstsze zastosowania operatora `%` w praktyce:
- **Sprawdzanie parzystości:** `n % 2 === 0` oznacza liczbę parzystą (np. naprzemienne kolorowanie wierszy tabeli), a `n % 2 === 1` nieparzystą.
- **Zawijanie indeksu w cyklu:** `(aktualnyIndeks + 1) % dlugoscTablicy` po dojściu do ostatniego elementu wraca automatycznie na `0`.
- **Format 12-godzinny (AM/PM):** `godzina % 12 || 12` zamienia `13` na `1`, `23` na `11`, a `0` i `12` na `12`.

Sprawdź to od razu w krótkim ćwiczeniu. Napisz funkcję `nastepnyDzien(obecnyDzien, przesuniecie)`, która dla numeru dnia tygodnia (`0` = poniedziałek, ..., `6` = niedziela) oraz liczby dni do przodu zwraca numer docelowego dnia z zakresu `0..6`.

<data-gate>
  <data-code-runner language="javascript" title="Ćwiczenie 1: Cykliczne przesuwanie dnia tygodnia">
    <template data-type="code">
function nastepnyDzien(obecnyDzien, przesuniecie) {
  // Zwróć numer dnia tygodnia (0..6) po dodaniu przesunięcia:
  
}
    </template>
    <template data-type="requirements">
      [
        {
          "id": "use-modulo",
          "text": "Zastosowano operator reszty z dzielenia %",
          "type": "regex",
          "pattern": "%"
        },
        {
          "id": "test-basic",
          "text": "Poniedziałek (0) + 3 dni daje czwartek (3)",
          "type": "test-case",
          "functionName": "nastepnyDzien",
          "input": [0, 3],
          "expected": 3
        },
        {
          "id": "test-wrap",
          "text": "Sobota (5) + 4 dni zawija tydzień i daje środę (2)",
          "type": "test-case",
          "functionName": "nastepnyDzien",
          "input": [5, 4],
          "expected": 2
        },
        {
          "id": "test-multi-week",
          "text": "Środa (2) + 21 dni (równe 3 tygodnie) wraca na środę (2)",
          "type": "test-case",
          "functionName": "nastepnyDzien",
          "input": [2, 21],
          "expected": 2
        }
      ]
    </template>
  </data-code-runner>
</data-gate>

---

## 2. Rozbijanie sekund na format `HH:MM:SS` i metoda `.padStart()`

Wyobraź sobie, że serwer lub stoper zwraca czas trwania filmu albo treningu jako jedną liczbę całkowitą, na przykład **`3665` sekund**. Jak zamienić ją na czytelny zegar `"01:01:05"`?

Wystarczą trzy linijki oparte na dzieleniu całkowitym i reszcie z dzielenia (1 godzina to `3600` sekund, a 1 minuta to `60` sekund):

```javascript
const godziny = Math.floor(calkowiteSekundy / 3600);
const minuty  = Math.floor((calkowiteSekundy % 3600) / 60);
const sekundy = calkowiteSekundy % 60;
```

Dlaczego w drugiej linijce jest `(calkowiteSekundy % 3600)`? Ponieważ najpierw **odrzucamy wszystkie pełne godziny** (zostaje reszta poniżej 3600 sekund), a dopiero tę resztę dzielimy całkowicie przez `60`, żeby policzyć pełne minuty.

Został jeszcze jeden detal estetyczny: dla `1` godziny, `1` minuty i `5` sekund sklejenie samych liczb dałoby brzydkie `"1:1:5"`. Zamiast pisać ręczne warunki `if (s < 10) "0" + s`, nowoczesny JavaScript daje metodę tekstową **`.padStart(2, "0")`**:

```javascript
const hh = String(godziny).padStart(2, "0"); // 1 -> "01", 14 -> "14"
const mm = String(minuty).padStart(2, "0");  // 5 -> "05"
const ss = String(sekundy).padStart(2, "0"); // 0 -> "00"
```

Przetestuj cały algorytm konwersji w drugim krótkim zadaniu, zanim złożysz z niego kompletny zegar w DOM:

<data-gate>
  <data-code-runner language="javascript" title="Ćwiczenie 2: Konwerter sekund na format HH:MM:SS">
    <template data-type="code">
function formatujCzas(calkowiteSekundy) {
  // 1. Zabezpiecz ujemne lub błędne wartości (zwróć "00:00:00")
  // 2. Wylicz godziny, minuty i sekundy przez Math.floor i %
  // 3. Zwróć napis "HH:MM:SS" z wiodącymi zerami (padStart)
  
}
    </template>
    <template data-type="requirements">
      [
        {
          "id": "use-floor-mod",
          "text": "Zastosowano Math.floor() oraz operator %",
          "type": "regex",
          "pattern": "Math\\.floor\\s*\\([\\s\\S]*%"
        },
        {
          "id": "test-zero",
          "text": "Dla 0 sekund zwraca '00:00:00'",
          "type": "test-case",
          "functionName": "formatujCzas",
          "input": [0],
          "expected": "00:00:00"
        },
        {
          "id": "test-3665",
          "text": "Dla 3665 sekund zwraca '01:01:05'",
          "type": "test-case",
          "functionName": "formatujCzas",
          "input": [3665],
          "expected": "01:01:05"
        },
        {
          "id": "test-45296",
          "text": "Dla 45296 sekund zwraca '12:34:56'",
          "type": "test-case",
          "functionName": "formatujCzas",
          "input": [45296],
          "expected": "12:34:56"
        },
        {
          "id": "test-negative",
          "text": "Dla wartości ujemnej (-15) Guard Clause zwraca '00:00:00'",
          "type": "test-case",
          "functionName": "formatujCzas",
          "input": [-15],
          "expected": "00:00:00"
        }
      ]
    </template>
  </data-code-runner>
</data-gate>

---

## 3. Projekt komponentu: Zegar cyfrowy `HH:MM:SS` (24h / 12h + symulator czasu)

Złóżmy teraz poznane mechanizmy w samodzielny komponent zegara cyfrowego, który możesz przejrzeć w osobnych zakładkach **`HTML (Podgląd)`** i **`CSS (Podgląd)`**, a po ukończeniu pobrać przyciskiem **`📦 Pobierz .zip`**. Komponent reaguje automatycznie na motyw ciemny i jasny.

### Specyfikacja komponentu:
1. Napisz funkcję pomocniczą `wyswietlZegar(sekundyDoby)`:
   - Znormalizuj liczbę sekund do jednej doby (`86400` sekund) operatorem modulo: `const s = sekundyDoby % 86400;`.
   - Wylicz `godziny24 = Math.floor(s / 3600)`, `minuty = Math.floor((s % 3600) / 60)` oraz `sekundy = s % 60`.
   - Jeśli tryb 12-godzinny (`tryb12h === true`) jest włączony: wylicz `const godziny12 = godziny24 % 12 || 12;` oraz etykietę `const okres = godziny24 >= 12 ? "PM" : "AM";`, wpisz ją w `#okres-doby.textContent`, a w `#wyswietlacz.textContent` pokaż `HH:MM:SS` w formacie 12-godzinnym.
   - W trybie 24-godzinnym wyczyść `#okres-doby.textContent = "24H"` i wyświetl `godziny24` z wiodącym zerem.
2. Podepnij zdarzenia `"click"`:
   - `#btn-plus-min` zwiększa `aktualneSekundy` o `60` i odświeża zegar,
   - `#btn-plus-godz` zwiększa `aktualneSekundy` o `3665` (+1h 1m 5s) i odświeża zegar,
   - `#btn-tryb` przełącza flagę `tryb12h = !tryb12h` i odświeża zegar,
   - `#btn-teraz` pobiera aktualny czas z obiektu `new Date()` (`getHours() * 3600 + getMinutes() * 60 + getSeconds()`) i wyświetla go na tarczy.
3. Wywołaj `wyswietlZegar(aktualneSekundy)` od razu po uruchomieniu skryptu.

<data-gate>
  <data-code-runner language="javascript" sandbox="dom" title="Zegar Cyfrowy HH:MM:SS">
    <template data-type="html">
<section id="zegar-cyfrowy" class="digital-clock">
  <div class="clock-head">
    <h3>Zegar cyfrowy</h3>
    <span id="okres-doby" class="clock-badge">24H</span>
  </div>
  <div class="clock-screen">
    <p id="wyswietlacz" class="clock-digits">00:00:00</p>
  </div>
  <div class="clock-actions">
    <button id="btn-plus-min" type="button">+1 min</button>
    <button id="btn-plus-godz" type="button">+1h 1m 5s</button>
    <button id="btn-tryb" type="button">Tryb 12h / 24h</button>
    <button id="btn-teraz" type="button" class="is-primary">Aktualny czas</button>
  </div>
</section>
    </template>
    <template data-type="css">
.digital-clock {
  --c-bg: #151515;
  --c-surface: #101010;
  --c-btn: #3b4248;
  --c-btn-hover: #30363b;
  --c-primary: #004285;
  --c-primary-hover: #113f70;
  --c-border: #404040;
  --c-text: #e2e2e2;
  --c-muted: #b8b8b8;
  --c-accent: #3cb6ff;

  font-family: 'Atkinson Hyperlegible', system-ui, -apple-system, sans-serif;
  background: var(--c-bg);
  color: var(--c-text);
  padding: 18px;
  border-radius: 10px;
  border: 1px solid var(--c-border);
  max-width: 400px;
}

@media (prefers-color-scheme: light) {
  .digital-clock {
    --c-bg: #ffffff;
    --c-surface: #f2f2f2;
    --c-btn: #e8e8e8;
    --c-btn-hover: #dcdcdc;
    --c-primary: #005294;
    --c-primary-hover: #0f5383;
    --c-border: #d0d0d0;
    --c-text: #141414;
    --c-muted: #424242;
    --c-accent: #0f5383;
  }
}

html[data-theme="dark"] .digital-clock {
  --c-bg: #151515;
  --c-surface: #101010;
  --c-btn: #3b4248;
  --c-btn-hover: #30363b;
  --c-primary: #004285;
  --c-primary-hover: #113f70;
  --c-border: #404040;
  --c-text: #e2e2e2;
  --c-muted: #b8b8b8;
  --c-accent: #3cb6ff;
}

html[data-theme="light"] .digital-clock {
  --c-bg: #ffffff;
  --c-surface: #f2f2f2;
  --c-btn: #e8e8e8;
  --c-btn-hover: #dcdcdc;
  --c-primary: #005294;
  --c-primary-hover: #0f5383;
  --c-border: #d0d0d0;
  --c-text: #141414;
  --c-muted: #424242;
  --c-accent: #0f5383;
}

.clock-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.clock-head h3 {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: var(--c-text);
}

.clock-badge {
  font-family: 'Google Sans Code', ui-monospace, Consolas, monospace;
  font-size: 11px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 5px;
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  color: var(--c-accent);
}

.clock-screen {
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: 8px;
  padding: 20px 14px;
  text-align: center;
  margin-bottom: 14px;
}

.clock-digits {
  margin: 0;
  font-family: 'Google Sans Code', ui-monospace, Consolas, monospace;
  font-size: 36px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--c-text);
  font-variant-numeric: tabular-nums;
}

.clock-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.clock-actions button {
  padding: 9px 10px;
  border-radius: 6px;
  border: 1px solid var(--c-border);
  background: var(--c-btn);
  color: var(--c-text);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.clock-actions button:hover {
  background: var(--c-btn-hover);
}

.clock-actions button.is-primary {
  background: var(--c-primary);
  border-color: var(--c-primary);
  color: #ffffff;
}

.clock-actions button.is-primary:hover {
  background: var(--c-primary-hover);
}
    </template>
    <template data-type="code">
const wyswietlacz = document.querySelector("#wyswietlacz");
const okresEl = document.querySelector("#okres-doby");
const btnPlusMin = document.querySelector("#btn-plus-min");
const btnPlusGodz = document.querySelector("#btn-plus-godz");
const btnTryb = document.querySelector("#btn-tryb");
const btnTeraz = document.querySelector("#btn-teraz");

let aktualneSekundy = 14 * 3600 + 5 * 60 + 9; // 14:05:09
let tryb12h = false;

function wyswietlZegar(sekundyDoby) {
  // 1. Znormalizuj przez % 86400, wylicz godziny, minuty, sekundy
  // 2. Obsłuż tryb 12h (godziny % 12 || 12 oraz AM/PM) i tryb 24h
  // 3. Sformatuj przez .padStart(2, "0") i wpisz do wyswietlacz.textContent
  
}

// Podepnij kliknięcia do przycisków i wywołaj wyswietlZegar(aktualneSekundy):

    </template>
    <template data-type="requirements">
      [
        {
          "id": "dom-init-time",
          "text": "Po uruchomieniu skryptu wyświetlacz #wyswietlacz pokazuje czas startowy '14:05:09'",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#wyswietlacz", "mode": "textEquals", "expected": "14:05:09" }
        },
        {
          "id": "dom-init-badge-24h",
          "text": "W trybie domyślnym 24h etykieta #okres-doby ma dokładnie tekst '24H'",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#okres-doby", "mode": "textEquals", "expected": "24H" }
        },
        {
          "id": "dom-plus-min",
          "text": "Kliknięcie #btn-plus-min (+1 min) zmienia wyświetlacz na '14:06:09'",
          "type": "dom-test",
          "steps": [
            { "action": "click", "selector": "#btn-plus-min" }
          ],
          "assert": { "selector": "#wyswietlacz", "mode": "textEquals", "expected": "14:06:09" }
        },
        {
          "id": "dom-plus-1h-1m-5s",
          "text": "Kliknięcie #btn-plus-godz (+1h 1m 5s = +3665 s) zmienia 14:05:09 na '15:06:14'",
          "type": "dom-test",
          "steps": [
            { "action": "click", "selector": "#btn-plus-godz" }
          ],
          "assert": { "selector": "#wyswietlacz", "mode": "textEquals", "expected": "15:06:14" }
        },
        {
          "id": "dom-mode-12h-pm",
          "text": "Przełączenie na tryb 12h (#btn-tryb) o 14:05:09 wyświetla '02:05:09' oraz etykietę 'PM'",
          "type": "dom-test",
          "steps": [
            { "action": "click", "selector": "#btn-tryb" }
          ],
          "assert": { "selector": "#wyswietlacz", "mode": "textEquals", "expected": "02:05:09" }
        },
        {
          "id": "dom-mode-12h-am-wrap",
          "text": "Przejście przez północ w trybie 12h (10× kliknięcie +1h 1m 5s) ustawia etykietę #okres-doby na 'AM'",
          "type": "dom-test",
          "steps": [
            { "action": "click", "selector": "#btn-tryb" },
            { "action": "click", "selector": "#btn-plus-godz", "repeat": 10 }
          ],
          "assert": { "selector": "#okres-doby", "mode": "textEquals", "expected": "AM" }
        },
        {
          "id": "dom-now-format",
          "text": "Kliknięcie #btn-teraz ustawia aktualny czas w formacie HH:MM:SS",
          "type": "dom-test",
          "steps": [
            { "action": "click", "selector": "#btn-teraz" }
          ],
          "assert": { "selector": "#wyswietlacz", "mode": "textRegex", "expected": "^\\d{2}:\\d{2}:\\d{2}$" }
        }
      ]
    </template>
  </data-code-runner>
</data-gate>

---

<details class="deep-dive">
  <summary>Głębsze spojrzenie: dlaczego -1 % 12 w JavaScripcie daje -1 (Remainder vs Euclidean Modulo) oraz dryf czasowy setInterval</summary>

  <h4>Operator <code>%</code> w JavaScript to reszta z dzielenia (Remainder), a nie matematyczne Modulo</h4>
  <p>W matematyce (i w języku Python) wynik operacji modulo dla dodatniego dzielnika $m$ zawsze mieści się w przedziale $[0,\; m - 1]$, więc $(-1) \bmod 12 = 11$. W JavaScript (podobnie jak w C, C++ i C#) operator <code>%</code> realizuje jednak specyfikację <strong>Remainder</strong>: wynik przejmuje znak dzielnej (lewego operandu). Dlatego <code>-1 % 12 === -1</code>, a nie <code>11</code>!</p>
  <p>Przy cofaniu karuzeli zdjęć albo cofaniu zegara o minutę potrafi to wywołać błąd wyjścia poza tablicę (<code>slides[-1] === undefined</code>). Uniwersalny, odporny na liczby ujemne wzorzec produkcyjny to podwójne modulo (tzw. <em>Euclidean Modulo</em>):</p>
  <p><code>const mod = (n, m) => ((n % m) + m) % m;</code></p>
  <p>Dla <code>mod(-1, 12)</code>: najpierw <code>-1 % 12</code> daje <code>-1</code>, dodanie <code>12</code> przenosi wynik w zakres dodatni (<code>11</code>), a drugie <code>% 12</code> gwarantuje poprawny wynik także dla liczb dodatnich.</p>

  <h4>Dlaczego zegar na samym <code>setInterval(() => sekundy++, 1000)</code> spóźnia się po godzinie?</h4>
  <p>Funkcja <code>setInterval(fn, 1000)</code> nie gwarantuje uruchomienia dokładnie co 1000 ms, lecz jedynie dodanie wywołania zwrotnego do kolejki zadań (Task Queue) <strong>nie wcześniej niż</strong> po 1000 ms. Jeśli główny wątek jest chwilowo zajęty lub karta przeglądarki przejdzie w tło (gdzie Chrome i Firefox dławią timery do 1 wykonania na minutę), ręczny licznik <code>sekundy++</code> zgubi realny czas.</p>
  <p>W produkcyjnych zegarach i stoperach nigdy nie zlicza się tyknięć licznika. Zamiast tego w każdym tyknięciu odczytuje się bezwzględny zegar systemowy (<code>new Date()</code> dla zegara lub <code>performance.now() - startMs</code> dla stopera), dzięki czemu nawet po wybudzeniu uśpionej karty wyświetlacz natychmiast pokazuje idealny czas bez żadnego dryfu.</p>
</details>

---

### <span class="header-koala"><span>🦾</span><span>🐨</span><span>🦾</span></span> Co masz wynieść z tej lekcji:

- **Para `Math.floor(a / b)` i `a % b`**: pierwsza funkcja zlicza pełne cykle (godziny, minuty, tygodnie), a druga zwraca to, co zostało w niedokończonym cyklu.
- **Formatowanie czasu przez `.padStart(2, "0")`**: zamienia jednocyfrowe wartości (`5`) na dwucyfrowe napisy (`"05"`), a w CSS warto dodać `font-variant-numeric: tabular-nums`, żeby cyfry nie drgały na szerokość.
- **Pułapka liczb ujemnych przy `%`**: w JS `-1 % 12` zwraca `-1`, dlatego przy cofaniu cyklicznych indeksów używaj wzorca `((n % m) + m) % m`.

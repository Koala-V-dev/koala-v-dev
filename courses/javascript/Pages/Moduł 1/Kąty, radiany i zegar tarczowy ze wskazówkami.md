# Kąty, radiany i zegar tarczowy ze wskazówkami

Gdy budujesz zegar cyfrowy, wystarczają liczby całkowite i reszta z dzielenia `%`. W momencie, gdy chcesz obrócić wskazówkę zegara tarczowego, ustawić cyfry równomiernie na okręgu albo policzyć odległość między dwoma punktami na ekranie, wchodzisz w geometrię i obiekt **`Math`**.

W przeglądarce spotkasz dwa różne języki opisu kątów: **CSS rozumie stopnie** (`transform: rotate(90deg)`), natomiast **JavaScript (`Math.sin`, `Math.cos`, Canvas 2D) pracuje wyłącznie w radianach**.

---

## 1. Czym dokładnie jest radian i skąd bierze się `Math.PI`

Stopień to umowna jednostka historyczna (podział koła na 360 części). **Radian** wynika bezpośrednio z geometrii samego koła: **1 radian to taki kąt środkowy, dla którego długość łuku na okręgu jest równa dokładnie promieniowi $r$**.

Ponieważ cały obwód koła wynosi $2\pi r$, na pełny obrót $360^\circ$ mieści się dokładnie **$2\pi \approx 6{,}283$ radianów**, a na półkole $180^\circ$ dokładnie **$\pi$ radianów** (`Math.PI`).

Zobacz to na żywo w interaktywnym okręgu poniżej. Kliknij **`▶ 1 rad (łuk = r)`**, przeciągnij suwak kąta albo kliknij **`▶ Obrót 360°`**, a następnie przełącz na dole **„Tryb zegara”**, żeby zobaczyć różnicę między układem matematycznym a tarczą zegara:

<data-radian-circle-viz data-deg="57.3"></data-radian-circle-viz>

Z równości $180^\circ = \pi\text{ rad}$ wynikają oba wzory konwersji:

$$\text{rad} = \text{deg} \cdot \frac{\pi}{180}, \qquad \text{deg} = \text{rad} \cdot \frac{180}{\pi}$$

W JavaScripcie zapiszesz to z użyciem wbudowanej stałej `Math.PI`:

```javascript
const rad = (stopnie * Math.PI) / 180;
const deg = (radiany * 180) / Math.PI;
```

### Potęgi, pierwiastki i ograniczanie zakresu (`clamp`)
Przy pracy ze współrzędnymi i animacjami kątów regularnie korzystasz także z trzech narzędzi matematycznych:
- **Potęgowanie i pierwiastek:** operator **`**`** (`r ** 2`) oraz **`Math.sqrt(x)`** lub gotowe **`Math.hypot(dx, dy)`** do liczenia długości odcinka z twierdzenia Pitagorasa ($\sqrt{dx^2 + dy^2}$).
- **Wartość bezwzględna:** **`Math.abs(x)`** — zwraca odległość liczby od zera bez znaku (np. różnica między dwoma kątami).
- **Ograniczenie przedziału (`clamp`):** kombinacja **`Math.min(max, Math.max(min, x))`**, która pilnuje, by suwak, głośność albo kąt nigdy nie wyszły poza dozwolone granice `[min, max]`.

Przećwicz konwersję stopni na radiany oraz wzorzec `clamp` w krótkim zadaniu poniżej:

<data-gate>
  <data-code-runner language="javascript" title="Ćwiczenie 1: Stopnie na radiany i ograniczanie zakresu (clamp)">
    <template data-type="code">
function stopnieNaRadiany(stopnie) {
  // Przelicz stopnie na radiany i zaokrąglij do 4 miejsc po przecinku:
  // Math.round(rad * 10000) / 10000
  
}

function ograniczZakres(wartosc, min, max) {
  // Zwróć wartość ograniczoną do przedziału [min, max] za pomocą Math.min i Math.max:
  
}
    </template>
    <template data-type="requirements">
      [
        {
          "id": "use-pi",
          "text": "Zastosowano stałą Math.PI do przeliczenia na radiany",
          "type": "regex",
          "pattern": "Math\\.PI"
        },
        {
          "id": "test-180",
          "text": "180° odpowiada w przybliżeniu 3.1416 rad",
          "type": "test-case",
          "functionName": "stopnieNaRadiany",
          "input": [180],
          "expected": 3.1416
        },
        {
          "id": "test-90",
          "text": "90° odpowiada w przybliżeniu 1.5708 rad",
          "type": "test-case",
          "functionName": "stopnieNaRadiany",
          "input": [90],
          "expected": 1.5708
        },
        {
          "id": "test-clamp-low",
          "text": "ograniczZakres(-10, 0, 360) przycina wartość do 0",
          "type": "test-case",
          "functionName": "ograniczZakres",
          "input": [-10, 0, 360],
          "expected": 0
        },
        {
          "id": "test-clamp-high",
          "text": "ograniczZakres(420, 0, 360) przycina wartość do 360",
          "type": "test-case",
          "functionName": "ograniczZakres",
          "input": [420, 0, 360],
          "expected": 360
        }
      ]
    </template>
  </data-code-runner>
</data-gate>

---

## 2. Matematyka wskazówek zegara tarczowego

Pełna tarcza zegara to okrąg o kącie pełnym **$360^\circ$**. Wyprowadzenie kąta obrotu każdej wskazówki względem godziny 12 to czysta proporcja:

1. **Wskazówka sekundowa:** robi pełny obrót $360^\circ$ w `60` sekund, więc każda sekunda to dokładnie **`6°`** ($360 / 60 = 6$):
   $$\text{katSekundy} = s \cdot 6$$
2. **Wskazówka minutowa:** robi $360^\circ$ w `60` minut (`6°` na minutę), ale w prawdziwym zegarze przesuwa się płynnie również wraz z upływem sekund (`6° / 60 = 0.1°` na sekundę):
   $$\text{katMinuty} = m \cdot 6 + s \cdot 0{,}1$$
3. **Wskazówka godzinowa:** robi $360^\circ$ w `12` godzin (`30°` na godzinę), a każda minuta dokłada jeszcze **`0.5°`** ($30^\circ / 60 = 0{,}5^\circ$). Pamiętaj o operatorze `% 12`, żeby godzina `15:30` zachowywała się tak samo jak `03:30`:
   $$\text{katGodziny} = (h \bmod 12) \cdot 30 + m \cdot 0{,}5$$

Sprawdź poprawność swoich wzorów w krótkim teście jednostkowym, zanim podepniesz je pod prawdziwe wskazówki DOM:

<data-gate>
  <data-code-runner language="javascript" title="Ćwiczenie 2: Kąty wskazówek zegara (w stopniach)">
    <template data-type="code">
function katGodzinowej(godziny, minuty) {
  // Zwróć kąt wskazówki godzinowej w stopniach (pamiętaj o % 12 i wpływie minut):
  
}

function katMinutowej(minuty, sekundy) {
  // Zwróć kąt wskazówki minutowej w stopniach (6° na minutę + 0.1° na sekundę):
  
}
    </template>
    <template data-type="requirements">
      [
        {
          "id": "use-mod12",
          "text": "Znormalizowano godziny na tarczę 12-godzinną za pomocą % 12",
          "type": "regex",
          "pattern": "%\\s*12"
        },
        {
          "id": "test-h-3-00",
          "text": "O 03:00 wskazówka godzinowa jest dokładnie pod kątem 90°",
          "type": "test-case",
          "functionName": "katGodzinowej",
          "input": [3, 0],
          "expected": 90
        },
        {
          "id": "test-h-15-30",
          "text": "O 15:30 wskazówka godzinowa jest w połowie między 3 a 4 (105°)",
          "type": "test-case",
          "functionName": "katGodzinowej",
          "input": [15, 30],
          "expected": 105
        },
        {
          "id": "test-m-15-30",
          "text": "Przy 15 minutach i 30 sekundach wskazówka minutowa ma kąt 93°",
          "type": "test-case",
          "functionName": "katMinutowej",
          "input": [15, 30],
          "expected": 93
        }
      ]
    </template>
  </data-code-runner>
</data-gate>

---

## 3. Projekt komponentu: Zegar tarczowy ze wskazówkami

Czas oprogramować kompletny komponent zegara analogowego. Zwróć uwagę na zakładki **`HTML (Podgląd)`** oraz **`CSS (Podgląd)`** po prawej stronie: każda wskazówka ma ustawiony punkt obrotu u swojej podstawy (`transform-origin: 50% 100%`), dzięki czemu wystarczy przypisać jej w JS `element.style.transform = \`rotate(${kat}deg)\``.

### Specyfikacja komponentu:
1. Napisz funkcję `ustawZegar(h, m, s)`:
   - Wylicz kąty: `katSek = s * 6`, `katMin = m * 6 + s * 0.1`, `katGodz = (h % 12) * 30 + m * 0.5`.
   - Obróć wskazówki przez `.style.transform`:
     - `wskGodz.style.transform = \`rotate(${katGodz}deg)\`;`
     - `wskMin.style.transform = \`rotate(${katMin}deg)\`;`
     - `wskSek.style.transform = \`rotate(${katSek}deg)\`;`
   - Zaktualizuj cyfrowy podpis pod tarczą (`#odczyt-czasu.textContent`) w formacie `HH:MM:SS` (użyj `.padStart(2, "0")`) oraz podaj obliczony kąt wskazówki sekundowej w radianach (`(katSek * Math.PI / 180).toFixed(2) + " rad"`) w `#odczyt-rad.textContent`.
2. Podepnij przyciski sterujące:
   - `#btn-10-10` ustawia klasyczną zegarmistrzowską godzinę `10:10:30`,
   - `#btn-teraz` pobiera aktualny czas z `new Date()` i ustawia wskazówki,
   - `#btn-plus-sek` dodaje `5` sekund do bieżącego stanu (z zawijaniem przez `% 60` i aktualizacją minut/godzin) i obraca tarcze.
3. Wywołaj `ustawZegar(10, 10, 30)` od razu przy starcie skryptu, aby tarcza ustawiła się poprawnie.

<data-gate>
  <data-code-runner language="javascript" sandbox="dom" title="Zegar Tarczowy ze Wskazówkami">
    <template data-type="html">
<section id="zegar-tarczowy" class="analog-clock-card">
  <div class="analog-stage">
    <div class="clock-dial">
      <span class="dial-mark m12">12</span>
      <span class="dial-mark m3">3</span>
      <span class="dial-mark m6">6</span>
      <span class="dial-mark m9">9</span>
      <div id="wsk-godz" class="hand hand-hour"></div>
      <div id="wsk-min" class="hand hand-minute"></div>
      <div id="wsk-sek" class="hand hand-second"></div>
      <div class="dial-pin"></div>
    </div>
  </div>
  <div class="analog-readout">
    <span id="odczyt-czasu">10:10:30</span>
    <span id="odczyt-rad">3.14 rad</span>
  </div>
  <div class="analog-controls">
    <button id="btn-10-10" type="button">10:10:30</button>
    <button id="btn-plus-sek" type="button">+5 sek</button>
    <button id="btn-teraz" type="button" class="is-primary">Aktualny czas</button>
  </div>
</section>
    </template>
    <template data-type="css">
.analog-clock-card {
  --c-bg: #151515;
  --c-dial: #101010;
  --c-surface: #232323;
  --c-border: #404040;
  --c-text: #e2e2e2;
  --c-muted: #b8b8b8;
  --c-btn: #3b4248;
  --c-btn-hover: #30363b;
  --c-primary: #004285;
  --c-primary-hover: #113f70;
  --c-accent: #3cb6ff;
  --c-second: #ff7487;

  font-family: 'Atkinson Hyperlegible', system-ui, -apple-system, sans-serif;
  background: var(--c-bg);
  color: var(--c-text);
  padding: 18px;
  border-radius: 10px;
  border: 1px solid var(--c-border);
  max-width: 340px;
}

@media (prefers-color-scheme: light) {
  .analog-clock-card {
    --c-bg: #ffffff;
    --c-dial: #f9f9f9;
    --c-surface: #f2f2f2;
    --c-border: #d0d0d0;
    --c-text: #141414;
    --c-muted: #424242;
    --c-btn: #e8e8e8;
    --c-btn-hover: #dcdcdc;
    --c-primary: #005294;
    --c-primary-hover: #0f5383;
    --c-accent: #0f5383;
    --c-second: #d50000;
  }
}

html[data-theme="dark"] .analog-clock-card {
  --c-bg: #151515;
  --c-dial: #101010;
  --c-surface: #232323;
  --c-border: #404040;
  --c-text: #e2e2e2;
  --c-muted: #b8b8b8;
  --c-btn: #3b4248;
  --c-btn-hover: #30363b;
  --c-primary: #004285;
  --c-primary-hover: #113f70;
  --c-accent: #3cb6ff;
  --c-second: #ff7487;
}

html[data-theme="light"] .analog-clock-card {
  --c-bg: #ffffff;
  --c-dial: #f9f9f9;
  --c-surface: #f2f2f2;
  --c-border: #d0d0d0;
  --c-text: #141414;
  --c-muted: #424242;
  --c-btn: #e8e8e8;
  --c-btn-hover: #dcdcdc;
  --c-primary: #005294;
  --c-primary-hover: #0f5383;
  --c-accent: #0f5383;
  --c-second: #d50000;
}

.analog-stage {
  display: flex;
  justify-content: center;
  margin-bottom: 14px;
}

.clock-dial {
  position: relative;
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: var(--c-dial);
  border: 3px solid var(--c-border);
}

.dial-mark {
  position: absolute;
  font-family: 'Google Sans Code', ui-monospace, Consolas, monospace;
  font-size: 13px;
  font-weight: 700;
  color: var(--c-muted);
}

.dial-mark.m12 { top: 8px; left: 50%; transform: translateX(-50%); }
.dial-mark.m3  { right: 10px; top: 50%; transform: translateY(-50%); }
.dial-mark.m6  { bottom: 8px; left: 50%; transform: translateX(-50%); }
.dial-mark.m9  { left: 10px; top: 50%; transform: translateY(-50%); }

.hand {
  position: absolute;
  bottom: 50%;
  left: 50%;
  transform-origin: 50% 100%;
  border-radius: 4px;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.hand-hour {
  width: 5px;
  height: 52px;
  margin-left: -2.5px;
  background: var(--c-text);
}

.hand-minute {
  width: 3px;
  height: 74px;
  margin-left: -1.5px;
  background: var(--c-accent);
}

.hand-second {
  width: 2px;
  height: 82px;
  margin-left: -1px;
  background: var(--c-second);
}

.dial-pin {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 10px;
  height: 10px;
  margin: -5px 0 0 -5px;
  border-radius: 50%;
  background: var(--c-text);
}

.analog-readout {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: 6px;
  margin-bottom: 12px;
  font-family: 'Google Sans Code', ui-monospace, Consolas, monospace;
  font-size: 13px;
  font-weight: 700;
}

#odczyt-rad {
  color: var(--c-muted);
  font-size: 12px;
}

.analog-controls {
  display: grid;
  grid-template-columns: 1fr 1fr 1.2fr;
  gap: 8px;
}

.analog-controls button {
  padding: 8px 6px;
  border-radius: 6px;
  border: 1px solid var(--c-border);
  background: var(--c-btn);
  color: var(--c-text);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.analog-controls button:hover {
  background: var(--c-btn-hover);
}

.analog-controls button.is-primary {
  background: var(--c-primary);
  border-color: var(--c-primary);
  color: #ffffff;
}

.analog-controls button.is-primary:hover {
  background: var(--c-primary-hover);
}
    </template>
    <template data-type="code">
const wskGodz = document.querySelector("#wsk-godz");
const wskMin = document.querySelector("#wsk-min");
const wskSek = document.querySelector("#wsk-sek");
const odczytCzasu = document.querySelector("#odczyt-czasu");
const odczytRad = document.querySelector("#odczyt-rad");
const btn1010 = document.querySelector("#btn-10-10");
const btnPlusSek = document.querySelector("#btn-plus-sek");
const btnTeraz = document.querySelector("#btn-teraz");

let stanSekund = 10 * 3600 + 10 * 60 + 30;

function ustawZegar(h, m, s) {
  // 1. Wylicz katGodz, katMin i katSek w stopniach
  // 2. Zastosuj style.transform = `rotate(${...}deg)` na wskazówkach
  // 3. Wypisz HH:MM:SS w odczytCzasu.textContent i radiany sekundnika w odczytRad.textContent
  
}

// Podepnij przyciski (#btn-10-10, #btn-plus-sek, #btn-teraz) i wywołaj ustawZegar(10, 10, 30):

    </template>
    <template data-type="requirements">
      [
        {
          "id": "dom-hour-hand-10-10",
          "text": "Dla 10:10:30 wskazówka godzinowa #wsk-godz ma transform 'rotate(305deg)'",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#wsk-godz", "mode": "styleIncludes", "prop": "transform", "expected": "rotate(305deg)" }
        },
        {
          "id": "dom-minute-hand-10-10",
          "text": "Dla 10:10:30 wskazówka minutowa #wsk-min ma transform 'rotate(63deg)' (10*6 + 30*0.1)",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#wsk-min", "mode": "styleIncludes", "prop": "transform", "expected": "rotate(63deg)" }
        },
        {
          "id": "dom-second-hand-rad",
          "text": "Dla 30 sekund (180°) pole #odczyt-rad wyświetla '3.14 rad'",
          "type": "dom-test",
          "steps": [],
          "assert": { "selector": "#odczyt-rad", "mode": "textEquals", "expected": "3.14 rad" }
        },
        {
          "id": "dom-plus-5-sec",
          "text": "Kliknięcie #btn-plus-sek (+5 sek) obraca #wsk-sek na 'rotate(210deg)'",
          "type": "dom-test",
          "steps": [
            { "action": "click", "selector": "#btn-plus-sek" }
          ],
          "assert": { "selector": "#wsk-sek", "mode": "styleIncludes", "prop": "transform", "expected": "rotate(210deg)" }
        },
        {
          "id": "dom-reset-10-10",
          "text": "Kliknięcie #btn-10-10 po zmianie czasu przywraca odczyt '10:10:30'",
          "type": "dom-test",
          "steps": [
            { "action": "click", "selector": "#btn-plus-sek" },
            { "action": "click", "selector": "#btn-10-10" }
          ],
          "assert": { "selector": "#odczyt-czasu", "mode": "textEquals", "expected": "10:10:30" }
        }
      ]
    </template>
  </data-code-runner>
</data-gate>

---

<details class="deep-dive">
  <summary>Głębsze spojrzenie: układ współrzędnych ekranu (odwrócona oś Y i przesunięcie -π/2) oraz wydajność transform na GPU</summary>

  <h4>Rozmieszczanie 12 cyfr na okręgu za pomocą <code>Math.cos</code> i <code>Math.sin</code></h4>
  <p>W matematyce kąt $0\text{ rad}$ wskazuje na prawo (godzina 3), a oś $Y$ rośnie w górę. W przeglądarce (DOM, SVG, Canvas 2D) oś $Y$ rośnie <strong>w dół</strong>, a godzina 12 leży na górze okręgu, czyli pod kątem $-\frac{\pi}{2}$ ($-90^\circ$). Aby wyznaczyć dokładne współrzędne $(x, y)$ dowolnej godziny $h \in \{1, \dots, 12\}$ na tarczy o środku $(c_x, c_y)$ i promieniu $r$, przesuwamy fazę kąta o $-\frac{\pi}{2}$:</p>
  <p>$$\theta = h \cdot \frac{2\pi}{12} - \frac{\pi}{2}, \qquad x = c_x + r \cdot \cos(\theta), \qquad y = c_y + r \cdot \sin(\theta)$$</p>
  <p>Dla godziny $h = 12$ otrzymujemy $\theta = \frac{3\pi}{2}$, skąd $\cos(\theta) = 0$ i $\sin(\theta) = -1$, czyli punkt $(c_x,\; c_y - r)$ dokładnie na szczycie tarczy.</p>

  <h4>Dlaczego obracamy wskazówki przez <code>transform: rotate(...)</code>, a nie przez zmianę <code>top/left</code>?</h4>
  <p>W potoku renderowania przeglądarki (<em>Critical Rendering Path</em>) zmiana właściwości geometrycznych takich jak <code>width</code>, <code>top</code> czy <code>left</code> wymusza przeliczenie układu całej strony (<strong>Layout / Reflow</strong>) oraz ponowne malowanie pikseli na CPU (<strong>Paint</strong>). Właściwość <strong><code>transform</code></strong> jest natomiast obsługiwana wyłącznie na ostatnim etapie <strong>Composite</strong> bezpośrednio przez procesor graficzny (GPU), dzięki czemu płynna animacja wskazówki w 60 lub 120 kl./s nie obciąża głównego wątku JavaScript.</p>
</details>

---

### <span class="header-koala"><span>🦾</span><span>🐨</span><span>🦾</span></span> Co masz wynieść z tej lekcji:

- **Konwersja stopni i radianów**: funkcje obiektu `Math` (`Math.sin`, `Math.cos`) przyjmują radiany (`rad = deg * Math.PI / 180`), natomiast CSS `rotate()` używa stopni (`deg`) lub radianów (`rad`).
- **Kąty wskazówek na tarczy $360^\circ$**: sekunda = $6^\circ$, minuta = $6^\circ + 0{,}1^\circ \cdot s$, godzina = $(h \bmod 12) \cdot 30^\circ + 0{,}5^\circ \cdot m$.
- **Wzorzec `clamp` i Pitagoras**: `Math.min(max, Math.max(min, val))` bezpiecznie zamyka liczby w przedziale, a `Math.hypot(dx, dy)` wylicza odległość na płaszczyźnie.

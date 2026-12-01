# Zużycie materiałów i zaokrąglanie liczb

W czystej matematyce dzielenie $25$ przez $4$ daje dokładnie $6{,}25$. Jednak w świecie rzeczywistym — w logistyce, e-commerce, gamedevie czy inżynierii systemowej — większość zasobów występuje w **niepodzielnych jednostkach dyskretnych**.

Nie możesz wysłać z magazynu $6{,}25$ kontenera, przydzielić w grze $1{,}4$ slotu ekwipunku, wyświetlić w katalogu $3{,}2$ strony paginacji ani sprzedać klientowi rozciętej puszki z powłoką ochronną. Gdybyś zastosował zwykłe zaokrąglenie szkolne dla wyniku $1{,}2$ puszki, program zamówiłby `1` sztukę, a $20\%$ powierzchni zostałoby bez pokrycia.

W tej lekcji opanujesz trzy strategie przekształcania ułamków na liczby całkowite w obiekcie `Math`, zbudujesz algorytm wyliczania zapotrzebowania z naddatkiem technologicznym, a na koniec zaprogramujesz w drzewie DOM kompletną **Stację Zaopatrzenia Pancerza i Telemetrii Orbitalnej** z assetami wideo, audio i 3D na licencji CC0.

---

## 🧮 Cztery strategie obcinania i zaokrąglania w obiekcie Math

Wbudowany obiekt **Math** udostępnia cztery metody zamieniające ułamek zmiennoprzecinkowy na liczbę całkowitą. Każda z nich odpowiada na inne pytanie inżynierskie:

### 1. Math.ceil(x) — sufit (zawsze w górę, w stronę $+\infty$)

Metoda **Math.ceil** (od *ceiling* — sufit) zwraca najmniejszą liczbę całkowitą większą lub równą `x`. Jeśli po kropce dziesiętnej pojawi się choćby minimalny ułamek dodatni (`0.0001`), wynik natychmiast przeskakuje do kolejnej pełnej jednostki:

```javascript
Math.ceil(4.01); // 5 (nawet mały nadmiar wymaga kolejnego opakowania)
Math.ceil(4.99); // 5
Math.ceil(4.00); // 4 (dokładna wielokrotność pozostaje bez zmian)
```

Stosuj **Math.ceil** zawsze wtedy, gdy wyliczasz **minimalną liczbę niepodzielnych zasobów** potrzebnych do pokrycia zapotrzebowania: liczbę puszek farby, paczek paneli, kontenerów transportowych, busów dla pasażerów albo liczbę stron w paginacji tabeli (`Math.ceil(liczbaRekordow / rekordowNaStrone)`).

### 2. Math.floor(x) — podłoga (zawsze w dół, w stronę $-\infty$)

Metoda *Math.floor* zwraca największą liczbę całkowitą mniejszą lub równą `x`. Dla liczb dodatnich odcina ułamek bez względu na to, jak blisko jest kolejnej jedności:

```javascript
Math.floor(4.99); // 4 (brakuje 0.01 do piątej pełnej sztuki)
Math.floor(4.01); // 4
```

Stosuj *Math.floor*, gdy pytasz: **„Na ile pełnych sztuk starczy mi posiadany budżet lub czas?”** (np. ile pełnych biletów po `15 zł` kupisz za `70 zł`: `Math.floor(70 / 15)` daje `4` bilety, albo ile pełnych minut mieści się w `175` sekundach: `Math.floor(175 / 60)` daje `2` minuty).

### 3. Math.round(x) — zaokrąglenie arytmetyczne do najbliższej całkowitej

Metoda **Math.round** stosuje próg połówkowy `0.5`: część ułamkowa `< 0.5` jest ściągana w dół, a $\ge 0.5$ zaokrąglana w górę (w stronę $+\infty$):

```javascript
Math.round(4.49); // 4
Math.round(4.50); // 5
```

Stosuj `Math.round` do przybliżeń statystycznych, wskaźników procentowych na paskach postępu oraz zaokrąglania kwot finansowych do groszy (`Math.round(kwota * 100) / 100`).

### 4. Math.trunc(x) — czyste obcięcie części ułamkowej (w stronę zera)

Metoda *Math.trunc* (od *truncate*) po prostu odrzuca wszystko po kropce dziesiętnej. Dla liczb dodatnich działa identycznie jak `Math.floor`, ale dla liczb ujemnych różni się kierunkiem: `Math.trunc(-4.2)` daje `-4`, podczas gdy `Math.floor(-4.2)` ściąga w dół na osi liczbowej do `-5`.

| Wyrażenie | `Math.ceil(x)` | `Math.floor(x)` | `Math.round(x)` | `Math.trunc(x)` |
| :--- | :--- | :--- | :--- | :--- |
| `x = 6.05` | **`7`** | `6` | `6` | `6` |
| `x = 6.50` | **`7`** | `6` | **`7`** | `6` |
| `x = 6.95` | **`7`** | `6` | **`7`** | `6` |
| `x = -2.3` | `-2` | **`-3`** | `-2` | `-2` |

<data-gate>
  <data-connection-matcher title="Dobierz metodę obiektu Math do rzeczywistego problemu inżynierskiego">
    <item left="`Math.ceil(powierzchnia / wydajnoscPuszki)`" right="Wylicza liczbę puszek powłoki tak, aby nie zabrakło materiału na końcówkę ściany"></item>
    <item left="`Math.ceil(103 / 20)`" right="Wylicza, że dla 103 produktów przy 20 na stronę trzeba wygenerować 6 stron paginacji"></item>
    <item left="`Math.floor(budzet / cenaSztuki)`" right="Wylicza, ile pełnych sztuk towaru można kupić bez przekroczenia posiadanego budżetu"></item>
    <item left="`Math.round(koszt * 100) / 100`" right="Zaokrągla wynik zmiennoprzecinkowy do najbliższego grosza (2 miejsca po kropce)"></item>
    <item left="`Math.floor(sekundy / 60)`" right="Wyciąga liczbę pełnych minut z czasu trwania nagrania wyrażonego w sekundach"></item>
  </data-connection-matcher>
</data-gate>

---

## 📐 Naddatek technologiczny i kolejność zaokrąglania

W projektach inżynieryjnych i budowlanych rzadko zamawia się materiał „co do milimetra”. Przy układaniu płyt poszycia, paneli podłogowych czy cięciu kabli zawsze powstają odpady i ścinki. Dlatego do powierzchni geometrycznej dolicza się **naddatek procentowy** (np. $10\%$ lub $15\%$).

Prześledź poprawne równanie w trzech krokach dla powierzchni o wymiarach $\text{długość} \times \text{szerokość}$:

1. **Powierzchnia bazowa:**
   $$\text{pole} = \text{dlugosc} \cdot \text{szerokosc}$$
2. **Powierzchnia z naddatkiem procentowym:**
   $$\text{poleZNaddatkiem} = \text{pole} \cdot \left(1 + \frac{\text{naddatekProcent}}{100}\right)$$
3. **Liczba niepodzielnych paczek (zaokrąglenie dopiero na samym końcu!):**
   $$\text{paczki} = \text{Math.ceil}\left(\frac{\text{poleZNaddatkiem}}{\text{wydajnoscPaczki}}\right)$$

> [!CAUTION]
> **Złota zasada zaokrągleń:** Nigdy nie zaokrąglaj wyników pośrednich w połowie wzoru! Gdybyś najpierw zaokrąglił w górę samą powierzchnię pokoju, a potem osobno naddatek, skumulowałbyś błąd i zamówił za dużo towaru. Funkcję `Math.ceil` wywołuj **wyłącznie raz**, na ostatecznym ilorazie zapotrzebowania i wydajności opakowania.

<data-gate>
  <data-sortable-list title="Ułóż etapy algorytmu wyliczania liczby opakowań materiału z formularza">
    <item data-correct="1">Odczytaj teksty z pól .value i skonwertuj je jawnie na liczby przez parseFloat</item>
    <item data-correct="2">Zastosuj Guard Clause: jeśli dowolny wymiar jest NaN lub &lt;= 0, wypisz 0 i zakończ funkcję przez return</item>
    <item data-correct="3">Oblicz dokładną powierzchnię bazową i powiększ ją o ułamek naddatku technologicznego bez zaokrąglania po drodze</item>
    <item data-correct="4">Podziel całkowite zapotrzebowanie przez wydajność jednego opakowania i wywołaj Math.ceil() na wyniku końcowym</item>
  </data-sortable-list>
</data-gate>

---

## 🛠️ Warsztat prowadzony: Kalkulator paczek paneli z naddatkiem na docinki

Zaimplementuj funkcję `obliczPaczkiPaneli(dlugoscStr, szerokoscStr, m2PaczkaStr, naddatekProcentStr)`, która przyjmuje cztery napisy z formularza i zwraca minimalną całkowitą liczbę paczek do zamówienia.

Wymagania:
- Skonwertuj wszystkie cztery parametry przez `parseFloat`.
- **Guard Clause:** jeśli którykolwiek parametr jest `NaN`, albo `dlugosc <= 0`, `szerokosc <= 0`, `m2Paczka <= 0` lub `naddatekProcent < 0` — zwróć `0`.
- Wylicz powierzchnię z naddatkiem: `pole * (1 + naddatekProcent / 100)`.
- Podziel ją przez `m2Paczka` i zwróć wynik zaokrąglony w górę przez `Math.ceil`.

<data-gate>
  <data-code-runner language="javascript" title="Algorytm wyliczania paczek z naddatkiem">
    <template data-type="code">
function obliczPaczkiPaneli(dlugoscStr, szerokoscStr, m2PaczkaStr, naddatekProcentStr) {
  // 1. Zrzutuj wszystkie 4 parametry przez parseFloat
  // 2. Dodaj Guard Clause dla NaN oraz wymiarów <= 0 (naddatek może być >= 0)
  // 3. Wylicz powierzchnię z naddatkiem i zwróć Math.ceil(poleZNaddatkiem / m2Paczka)
  
  return 0;
}
    </template>
    <template data-type="requirements">
      [
        {
          "id": "test-standard-bez-naddatku",
          "text": "Pokój 4×5 m (20 m²) przy paczce 2 m² i naddatku 0% zwraca dokładnie 10 paczek",
          "type": "test-case",
          "functionName": "obliczPaczkiPaneli",
          "input": ["4", "5", "2", "0"],
          "expected": 10
        },
        {
          "id": "test-z-naddatkiem-zaokraglenie",
          "text": "Pokój 4×5 m (20 m²) z naddatkiem 10% (22 m²) przy paczce 2.5 m² (8.8) zwraca 9 paczek",
          "type": "test-case",
          "functionName": "obliczPaczkiPaneli",
          "input": ["4", "5", "2.5", "10"],
          "expected": 9
        },
        {
          "id": "test-maly-ulamek-w-gore",
          "text": "Wymiar 3.2×4 m (12.8 m²) przy paczce 2 m² (6.4) zaokrągla w górę do 7 paczek",
          "type": "test-case",
          "functionName": "obliczPaczkiPaneli",
          "input": ["3.2", "4", "2", "0"],
          "expected": 7
        },
        {
          "id": "test-bledne-dane",
          "text": "Pusty napis długości ('') zostaje zatrzymany przez Guard Clause i zwraca 0",
          "type": "test-case",
          "functionName": "obliczPaczkiPaneli",
          "input": ["", "5", "2", "10"],
          "expected": 0
        },
        {
          "id": "test-ujemne-wymiary",
          "text": "Ujemna szerokość ('-5') zwraca 0",
          "type": "test-case",
          "functionName": "obliczPaczkiPaneli",
          "input": ["4", "-5", "2", "10"],
          "expected": 0
        }
      ]
    </template>
  </data-code-runner>
</data-gate>

---

## 🎨 Samodzielny komponent: Kalkulator zapotrzebowania na farbę i budżet

Przełóżmy logikę zaokrąglania w górę (`Math.ceil`) oraz w dół (`Math.floor`) na konkretny, użytkowy komponent sklepu budowlanego, który można osadzić na stronie produktu i pobrać przyciskiem **`📦 Pobierz .zip`**.

Parametry techniczne farby:
- Jedna puszka (1 l) pokrywa dokładnie **`4` $\text{m}^2$** ściany (`const WYDAJNOSC_M2 = 4;`).
- Cena jednej puszki wynosi **`48` zł** (`const CENA_PUSZKI = 48;`).

### Wymagania dla Twojego skryptu:
1. Pobierz przez `document.querySelector` referencje do pól `#powierzchnia` i `#budzet`, przycisku `#btn-policz`, wyniku zapotrzebowania `#wynik-puszki`, wyniku kosztu `#wynik-koszt` oraz podsumowania budżetu `#wynik-budzet`.
2. Zarejestruj na przycisku `#btn-policz` zdarzenie `"click"`.
3. Odczytaj wartości z `#powierzchnia` oraz `#budzet` i skonwertuj je przez `parseFloat`.
4. **Guard Clause:** jeśli powierzchnia jest `Number.isNaN` lub `<= 0`, wpisz w `#wynik-puszki.textContent` dokładnie `"Liczba potrzebnych puszek: 0"`, w `#wynik-koszt.textContent` wpisz `"Koszt całkowity: 0 zł"`, w `#wynik-budzet.textContent` wpisz `"W budżecie kupisz: 0 szt."` i zakończ funkcję przez `return`.
5. Oblicz liczbę potrzebnych puszek dzieląc powierzchnię przez `4` i zaokrąglając wynik w górę za pomocą **`Math.ceil(powierzchnia / WYDAJNOSC_M2)`**.
6. Wpisz w `#wynik-puszki.textContent` tekst `"Liczba potrzebnych puszek: " + liczbaPuszek` oraz w `#wynik-koszt.textContent` tekst `"Koszt całkowity: " + (liczbaPuszek * CENA_PUSZKI) + " zł"`.
7. Jeśli podano dodatni budżet (`!Number.isNaN(budzet) && budzet > 0`), wylicz przez **`Math.floor(budzet / CENA_PUSZKI)`** ile pełnych puszek klient może kupić i wpisz wynik w `#wynik-budzet.textContent` (np. `"W budżecie kupisz: " + maxSztuk + " szt."`).

<data-gate>
  <data-code-runner language="javascript" sandbox="dom" title="Kalkulator Zapotrzebowania na Farbę">
    <template data-type="html">
<section id="kalkulator-farby" class="paint-calc">
  <div class="paint-head">
    <h3>Kalkulator farby ściennej</h3>
    <span class="paint-meta">4 m² / szt. · 48 zł</span>
  </div>
  <div class="paint-grid">
    <div class="form-row">
      <label for="powierzchnia">Powierzchnia (m²)</label>
      <input type="number" id="powierzchnia" value="18.5" step="0.5" min="0" />
    </div>
    <div class="form-row">
      <label for="budzet">Budżet klienta (zł)</label>
      <input type="number" id="budzet" value="250" step="10" min="0" />
    </div>
  </div>
  <button id="btn-policz" type="button">Oblicz zapotrzebowanie</button>
  <div class="results-box">
    <p id="wynik-puszki">Liczba potrzebnych puszek: 0</p>
    <p id="wynik-koszt">Koszt całkowity: 0 zł</p>
    <p id="wynik-budzet">W budżecie kupisz: 0 szt.</p>
  </div>
</section>
    </template>
    <template data-type="css">
.paint-calc {
  --c-bg: #151515;
  --c-surface: #232323;
  --c-input: #101010;
  --c-border: #404040;
  --c-text: #e2e2e2;
  --c-muted: #b8b8b8;
  --c-btn: #004285;
  --c-btn-hover: #113f70;
  --c-accent: #3cb6ff;

  font-family: 'Atkinson Hyperlegible', system-ui, -apple-system, sans-serif;
  background: var(--c-bg);
  color: var(--c-text);
  padding: 18px;
  border-radius: 10px;
  border: 1px solid var(--c-border);
  max-width: 420px;
}

@media (prefers-color-scheme: light) {
  .paint-calc {
    --c-bg: #ffffff;
    --c-surface: #f2f2f2;
    --c-input: #ffffff;
    --c-border: #d0d0d0;
    --c-text: #141414;
    --c-muted: #424242;
    --c-btn: #005294;
    --c-btn-hover: #0f5383;
    --c-accent: #0f5383;
  }
}

html[data-theme="dark"] .paint-calc {
  --c-bg: #151515;
  --c-surface: #232323;
  --c-input: #101010;
  --c-border: #404040;
  --c-text: #e2e2e2;
  --c-muted: #b8b8b8;
  --c-btn: #004285;
  --c-btn-hover: #113f70;
  --c-accent: #3cb6ff;
}

html[data-theme="light"] .paint-calc {
  --c-bg: #ffffff;
  --c-surface: #f2f2f2;
  --c-input: #ffffff;
  --c-border: #d0d0d0;
  --c-text: #141414;
  --c-muted: #424242;
  --c-btn: #005294;
  --c-btn-hover: #0f5383;
  --c-accent: #0f5383;
}

.paint-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 14px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--c-border);
}

.paint-head h3 {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: var(--c-text);
}

.paint-meta {
  font-size: 12px;
  color: var(--c-muted);
}

.paint-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 14px;
}

.form-row label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: var(--c-muted);
  margin-bottom: 5px;
}

.form-row input {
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

.form-row input:focus {
  outline: 2px solid var(--c-accent);
  outline-offset: 1px;
}

#btn-policz {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid var(--c-btn);
  border-radius: 7px;
  background: var(--c-btn);
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.02em;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

#btn-policz:hover {
  background: var(--c-btn-hover);
}

.results-box {
  margin-top: 14px;
  padding: 11px 13px;
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-left: 3px solid var(--c-accent);
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

#wynik-puszki {
  margin: 0;
  font-family: 'Google Sans Code', ui-monospace, Consolas, monospace;
  font-weight: 700;
  color: var(--c-text);
  font-size: 13px;
}

#wynik-koszt,
#wynik-budzet {
  margin: 0;
  font-family: 'Google Sans Code', ui-monospace, Consolas, monospace;
  font-size: 12px;
  color: var(--c-muted);
}
    </template>
    <template data-type="code">
const inputPowierzchnia = document.querySelector("#powierzchnia");
const inputBudzet = document.querySelector("#budzet");
const btnPolicz = document.querySelector("#btn-policz");
const wynikPuszkiEl = document.querySelector("#wynik-puszki");
const wynikKosztEl = document.querySelector("#wynik-koszt");
const wynikBudzetEl = document.querySelector("#wynik-budzet");

const WYDAJNOSC_M2 = 4;
const CENA_PUSZKI = 48;

// Podepnij zdarzenie "click" do btnPolicz, zrzutuj wartości przez parseFloat,
// zastosuj Math.ceil dla liczby puszek i Math.floor dla limitu budżetu:

    </template>
    <template data-type="requirements">
      [
        {
          "id": "dom-puszki-18-5",
          "text": "Dla 18.5 m² (18.5 / 4 = 4.625) kliknięcie #btn-policz zaokrągla w górę do 'Liczba potrzebnych puszek: 5'",
          "type": "dom-test",
          "steps": [
            { "action": "setValue", "selector": "#powierzchnia", "value": "18.5" },
            { "action": "click", "selector": "#btn-policz" }
          ],
          "assert": { "selector": "#wynik-puszki", "mode": "textEquals", "expected": "Liczba potrzebnych puszek: 5" }
        },
        {
          "id": "dom-koszt-240",
          "text": "Dla 5 puszek po 48 zł wypisuje w #wynik-koszt 'Koszt całkowity: 240 zł'",
          "type": "dom-test",
          "steps": [
            { "action": "setValue", "selector": "#powierzchnia", "value": "18.5" },
            { "action": "click", "selector": "#btn-policz" }
          ],
          "assert": { "selector": "#wynik-koszt", "mode": "textEquals", "expected": "Koszt całkowity: 240 zł" }
        },
        {
          "id": "dom-budzet-floor",
          "text": "Dla budżetu 250 zł (250 / 48 = 5.208) zaokrągla w dół (Math.floor) do 'W budżecie kupisz: 5 szt.'",
          "type": "dom-test",
          "steps": [
            { "action": "setValue", "selector": "#powierzchnia", "value": "18.5" },
            { "action": "setValue", "selector": "#budzet", "value": "250" },
            { "action": "click", "selector": "#btn-policz" }
          ],
          "assert": { "selector": "#wynik-budzet", "mode": "textEquals", "expected": "W budżecie kupisz: 5 szt." }
        },
        {
          "id": "dom-guard-zero",
          "text": "Guard Clause: dla ujemnej powierzchni (-4) wpisuje 'Liczba potrzebnych puszek: 0'",
          "type": "dom-test",
          "steps": [
            { "action": "setValue", "selector": "#powierzchnia", "value": "-4" },
            { "action": "click", "selector": "#btn-policz" }
          ],
          "assert": { "selector": "#wynik-puszki", "mode": "textEquals", "expected": "Liczba potrzebnych puszek: 0" }
        }
      ]
    </template>
  </data-code-runner>
</data-gate>

---

<details class="deep-dive">
  <summary>Głębsze spojrzenie: asymetria Math.round(-0.5), zaokrąglenie bankierskie (Round Half to Even) i pułapka bitowego obcinania ~~x</summary>

  <h4>Dlaczego Math.round(-0.5) w JavaScripcie daje -0, a nie -1?</h4>
  <p>W większości języków programowania (oraz na lekcjach matematyki) zaokrąglanie połówek realizuje strategię <em>Round Half Away From Zero</em> ($0{,}5 \to 1$ oraz $-0{,}5 \to -1$). Jednak specyfikacja ECMAScript definiuje <code>Math.round(x)</code> jako zaokrąglanie połówek <strong>w stronę dodatniej nieskończoności (Round Half Towards $+\infty$)</strong>, co odpowiada wzorowi $\lfloor x + 0{,}5 \rfloor$:</p>
  <ul>
    <li>Dla $x = 0{,}5$: $\lfloor 0{,}5 + 0{,}5 \rfloor = \lfloor 1{,}0 \rfloor = 1$.</li>
    <li>Dla $x = -0{,}5$: $\lfloor -0{,}5 + 0{,}5 \rfloor = \lfloor 0 \rfloor = -0$ (ze znakiem ujemnym zachowanym zgodnie z IEEE-754!).</li>
    <li>Dla $x = -0{,}51$: $\lfloor -0{,}51 + 0{,}5 \rfloor = \lfloor -0{,}01 \rfloor = -1$.</li>
  </ul>

  <h4>Błąd systematyczny (Bias) w finansach i zaokrąglenie bankierskie (IEEE-754 Round Half to Even)</h4>
  <p>Gdy w systemie finansowym zaokrąglasz miliony transakcji kończących się dokładnie na połówce grosza ($.005$) zawsze w górę (przez <code>Math.round</code>), wprowadzasz systematyczny dryf statystyczny w górę (<em>upward bias</em>). Aby temu zapobiec, standard IEEE-754 oraz instytucje finansowe stosują tzw. <strong>zaokrąglenie bankierskie (Round Half to Even / Gaussian Rounding)</strong>: połówkę $.5$ zaokrągla się do <strong>najbliższej parzystej</strong> cyfry (np. $2{,}5 \to 2$, ale $3{,}5 \to 4$). Dzięki temu w dużym zbiorze danych połowa przypadków granicznych idzie w górę, a połowa w dół, i błąd statystyczny znosi się do zera. W JavaScripcie zaokrąglenie bankierskie realizuje natywnie obiekt <code>Intl.NumberFormat("pl-PL", { maximumFractionDigits: 2, roundingMode: "halfEven" })</code>.</p>

  <h4>Dlaczego podwójna negacja bitowa ~~x lub x | 0 psuje się dla dużych liczb?</h4>
  <p>W starszych skryptach często można spotkać „sztuczkę optymalizacyjną” używającą operatorów bitowych <code>~~x</code> lub <code>x | 0</code> zamiast <code>Math.trunc(x)</code> do szybkiego odcięcia części ułamkowej. W silniku V8 wszystkie operatory bitowe konwertują jednak operand z 64-bitowego <code>double</code> do <strong>32-bitowej liczby całkowitej ze znakiem (Int32: maksymalnie $2\,147\,483\,647$)</strong>. Jeśli spróbujesz obciąć ułamek z kwoty lub znacznika czasu przekraczającego $2{,}14$ miliarda (np. <code>(3000000000.75 | 0)</code>), nastąpi przepełnienie 32-bitowe i otrzymasz ujemną liczbę <code>-1294967296</code>! W nowoczesnym JS kompilator JIT (TurboFan) tłumaczy <code>Math.trunc(x)</code> oraz <code>Math.floor(x)</code> bezpośrednio na pojedynczą instrukcję procesora <code>ROUNDSD</code> (SSE4.1) w pełnym zakresie 64-bitowym.</p>
</details>

---

### <span class="header-koala"><span>🦾</span><span>🐨</span><span>🦾</span></span> Co masz wynieść z tej lekcji:

- **`Math.ceil(x)` dla towarów niepodzielnych**: zawsze zaokrągla w górę (w stronę $+\infty$), gwarantując, że liczba zamówionych puszek, paczek, kontenerów lub stron paginacji pokryje całe zapotrzebowanie.
- **`Math.floor(x)` dla limitu budżetu i pełnych jednostek**: zaokrągla w dół, odpowiadając na pytanie, ile pełnych sztuk lub pełnych minut mieści się w dostępnej puli.
- **`Math.round(x)` dla przybliżeń i groszy**: zaokrągla od `.5` w górę, a poniżej `.5` w dół.
- **Zaokrąglaj tylko raz, na samym końcu**: najpierw wylicz dokładną powierzchnię wraz z ułamkiem naddatku technologicznego, a dopiero na ostatecznym wyniku dzielenia wywołaj `Math.ceil()`.

> [!TIP]
> Sprawdź, jak wyliczanie zapotrzebowania na materiały (płytki, farby, panele) pojawia się w oficjalnych zadaniach w [Katalogu arkuszy praktycznych INF.03](/arkusze/?qual=INF.03&tag=JS).

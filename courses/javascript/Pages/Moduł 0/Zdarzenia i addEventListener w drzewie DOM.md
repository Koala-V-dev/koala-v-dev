# Zdarzenia i addEventListener w drzewie DOM

W dwóch poprzednich lekcjach pobierałeś węzły przez `document.querySelector`, zmieniałeś ich treść i klasy oraz zamykałeś operacje w funkcjach strzałkowych. Każdy z tych skryptów wykonywał się jednak dokładnie raz: natychmiast po załadowaniu strony.

Gdy użytkownik klika przycisk „Lubię to”, najeżdża kursorem na kartę albo wysyła formularz, przeglądarka musi zareagować dopiero w chwili tej akcji. Nie może też zatrzymać całego programu i czekać w miejscu, bo strona przestałaby się przewijać.

Do reagowania na akcje użytkownika służy model zdarzeń i metoda **`addEventListener`**.

---

## 📡 Architektura sterowana zdarzeniami

Przeglądarka działa w _**architekturze sterowanej zdarzeniami**_. Zamiast blokować główny wątek oczekiwaniem na ruch użytkownika, Twój skrypt uruchamia się przy starcie strony, rejestruje nasłuchy na wybranych węzłach DOM i kończy pracę.

Od tej chwili przeglądarka czuwa w tle. Gdy użytkownik kliknie element, najedzie myszką albo prześle formularz, silnik tworzy zdarzenie i wywołuje zarejestrowaną przez Ciebie **funkcję zwrotną** (callback).

Podstawowy zapis rejestracji nasłuchu wygląda tak:

```javascript
const przycisk = document.querySelector("#btn-start");
const statusEl = document.querySelector("#status");

przycisk.addEventListener("click", () => {
  statusEl.textContent = "Uruchomiono!";
});
```

To wywołanie ma trzy elementy:
1. *`przycisk`*: węzeł DOM, na którym nasłuchujemy.
2. *`"click"`*: nazwa zdarzenia zapisana jako tekst.
3. `() => { ... }`: funkcja strzałkowa przekazana jako drugi argument, uruchamiana dopiero po kliknięciu.

---

## ⚡ Najważniejsze zdarzenia w pracy z interfejsem

Dobór właściwego typu zdarzenia decyduje o tym, w którym momencie uruchomi się Twój kod:

| Nazwa zdarzenia | Kiedy się uruchamia                                                     | Typowy element docelowy               |
| :-------------- | :---------------------------------------------------------------------- | :------------------------------------ |
| `"click"`       | Po pełnym kliknięciu elementu myszą lub aktywacji klawiaturą            | `<button>`, `<a>`, element karty      |
| `"mouseenter"`  | Gdy kursor myszy wjeżdża na obszar elementu                             | karta produktu, podgląd, panel        |
| `"mouseleave"`  | Gdy kursor myszy opuszcza obszar elementu                               | karta produktu, podgląd, panel        |
| `"input"`       | Natychmiast po każdej zmianie znaku lub przesunięciu suwaka             | `<input>`, `<textarea>`               |
| `"change"`      | Po zatwierdzeniu zmiany (wybór opcji lub kliknięcie checkboxa)          | `<select>`, `<input type="checkbox">` |
| `"submit"`      | W chwili wysłania formularza przyciskiem lub klawiszem <kbd>Enter</kbd> | `<form>` (nie sam `<button>`)         |

> [!IMPORTANT]
> W polach tekstowych zwróć uwagę na różnicę między *`"input"`* a *`"change"`*. Zdarzenie `"input"` odpala się przy każdym naciśnięciu klawisza, więc sprawdza się przy podglądzie na żywo i liczniku znaków. Zdarzenie `"change"` w polu tekstowym odpala się dopiero po opuszczeniu pola.

---

## 🚫 Błąd przedwczesnego wywołania: nawiasy w addEventListener

Wiesz już z poprzedniej lekcji, że zapis *`zwieksz`* oznacza referencję do funkcji, a zapis *`zwieksz()`* natychmiast ją uruchamia. W `addEventListener` dopisanie nawiasów to najczęstsza przyczyna „martwych przycisków”.

Przejdź krok po kroku oba warianty poniżej i zobacz, co trafia do `addEventListener` przy starcie strony oraz po kliknięciu:

<data-execution-tracer lang="js" scenario="event-listener"></data-execution-tracer>

Poprawny zapis przekazuje samą referencję bez nawiasów albo opakowuje wywołanie w funkcję strzałkową:

```javascript
// Poprawnie: przekazujemy sam przepis bez nawiasów
btn.addEventListener("click", zwieksz);

// Również poprawnie: funkcja strzałkowa czeka na kliknięcie i dopiero wtedy wywołuje zwieksz()
btn.addEventListener("click", () => {
  zwieksz();
});
```

---

## 🧠 Stan aplikacji: zmienna poza listenerem kontra zmienna w środku

Częstym błędem przy licznikach i przełącznikach jest zadeklarowanie zmiennej stanu wewnątrz funkcji listenera:

```javascript
// Błędnie: zmienna resetuje się przy każdym kliknięciu!
btn.addEventListener("click", () => {
  let klikniecia = 0;
  klikniecia = klikniecia + 1;
  licznikEl.textContent = klikniecia;
});
```

Za każdym kliknięciem powstaje tu nowa zmienna `klikniecia` o wartości `0`, rośnie do `1` i po zakończeniu funkcji znika z pamięci. Wynik nigdy nie przekroczy `1`.

Aby program pamiętał wartość między kolejnymi kliknięciami, **zmienna stanu** musi być zadeklarowana przez *`let`* poza funkcją listenera:

```javascript
// Poprawnie: stan przechowuje wartość między kliknięciami
let klikniecia = 0;

btn.addEventListener("click", () => {
  klikniecia = klikniecia + 1;
  licznikEl.textContent = klikniecia;
});
```

Wszystko, co ma przetrwać między kolejnymi zdarzeniami użytkownika, deklaruj poza `addEventListener`. Wewnątrz listenera trzymaj tylko zmienne pomocnicze potrzebne na jedno bieżące uruchomienie.

---

## 🛠️ Warsztat 1: Karta wpisu z licznikiem, żarówką i reakcją na mysz

Zbuduj obsługę interaktywnej karty wpisu `#karta-postu`, łącząc trzy rodzaje interakcji:
1. Zadeklaruj zmienną stanu `let polubienia = 0;` poza listenerami.
2. Podłącz zdarzenie `"click"` do `#btn-like` (zwiększa `polubienia` o `1` i aktualizuje `#licznik-wartosc`) oraz do `#btn-reset` (zeruje `polubienia` do `0` i aktualizuje `#licznik-wartosc`).
3. Podłącz zdarzenie `"click"` do `#btn-swiatlo`, które zapala i gasi żarówkę, przełączając klasę `"podswietlone"` na `#karta-postu` przez **`classList.toggle("podswietlone")`**.
4. Podłącz zdarzenia `"mouseenter"` i `"mouseleave"` do `#karta-postu`: po najechaniu myszką dodaj klasę `"aktywny-podglad"`, a po zjechaniu ją usuń.

<data-gate>
  <data-code-runner language="javascript" sandbox="dom" title="Interaktywna karta wpisu">
    <template data-type="html">
<style>
  .like-karta {
    padding: 18px;
    border-radius: 12px;
    border: 2px solid #cbd5e1;
    font-family: system-ui, -apple-system, sans-serif;
    max-width: 380px;
    background: #f8fafc;
    color: #0f172a;
    transition: border-color 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease;
  }

  .like-karta.aktywny-podglad {
    border-color: #2563eb;
    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.16);
  }

  .like-karta.podswietlone {
    background: #fefce8;
    border-color: #eab308;
    box-shadow: 0 0 22px rgba(250, 204, 21, 0.35);
  }

  .like-naglowek {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .like-tytul {
    margin: 0;
    font-size: 1.05rem;
  }

  /* Ikona żarówki zbudowana wyłącznie w CSS */
  .css-zarowka {
    position: relative;
    display: inline-block;
    width: 22px;
    height: 30px;
    flex-shrink: 0;
  }

  .css-zarowka::before {
    content: "";
    position: absolute;
    top: 0;
    left: 1px;
    width: 20px;
    height: 20px;
    border-radius: 50% 50% 42% 42%;
    background: #cbd5e1;
    border: 2px solid #64748b;
    transition: background-color 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  }

  .css-zarowka::after {
    content: "";
    position: absolute;
    bottom: 2px;
    left: 6px;
    width: 10px;
    height: 7px;
    border-radius: 2px 2px 4px 4px;
    background: #64748b;
  }

  .like-karta.podswietlone .css-zarowka::before {
    background: #facc15;
    border-color: #ca8a04;
    box-shadow: 0 0 14px rgba(250, 204, 21, 0.95);
  }

  .like-licznik {
    font-size: 1.55rem;
    font-weight: 700;
    margin: 10px 0 14px;
  }

  .like-akcje {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .like-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 13px;
    border-radius: 7px;
    border: none;
    cursor: pointer;
    font-weight: 700;
    font-size: 0.86rem;
  }

  .like-btn--primary {
    background: #2563eb;
    color: #ffffff;
  }

  .like-btn--bulb {
    background: #fef08a;
    color: #713f12;
  }

  .like-btn--reset {
    background: #e2e8f0;
    color: #334155;
  }
</style>
<section id="karta-postu" class="like-karta">
  <div class="like-naglowek">
    <h3 class="like-tytul">Notatka o zdarzeniach DOM</h3>
    <span class="css-zarowka" aria-hidden="true"></span>
  </div>
  <p class="like-licznik">Polubienia: <span id="licznik-wartosc">0</span></p>
  <div class="like-akcje">
    <button id="btn-like" class="like-btn like-btn--primary" type="button">+1 byczku</button>
    <button id="btn-swiatlo" class="like-btn like-btn--bulb" type="button">Żarówka</button>
    <button id="btn-reset" class="like-btn like-btn--reset" type="button">Resetuj</button>
  </div>
</section>
    </template>
    <template data-type="code">
const kartaEl = document.querySelector("#karta-postu");
const btnLike = document.querySelector("#btn-like");
const btnSwiatlo = document.querySelector("#btn-swiatlo");
const btnReset = document.querySelector("#btn-reset");
const licznikEl = document.querySelector("#licznik-wartosc");

let polubienia = 0;

// 1. Obsłuż "click" na btnLike (zwiększ polubienia i zaktualizuj licznikEl)
// 2. Obsłuż "click" na btnReset (wyzeruj polubienia i zaktualizuj licznikEl)
// 3. Obsłuż "click" na btnSwiatlo (przełącz klasę "podswietlone" na kartaEl przez classList.toggle)
// 4. Obsłuż "mouseenter" i "mouseleave" na kartaEl (dodaj / usuń klasę "aktywny-podglad")

    </template>
    <template data-type="requirements">
      [
        {
          "id": "like-increments-twice",
          "text": "Dwukrotne kliknięcie #btn-like zwiększa #licznik-wartosc do \"2\"",
          "type": "dom-test",
          "steps": [
            { "action": "click", "selector": "#btn-like" },
            { "action": "click", "selector": "#btn-like" }
          ],
          "assert": { "selector": "#licznik-wartosc", "mode": "textEquals", "expected": "2" }
        },
        {
          "id": "reset-clears-counter",
          "text": "Kliknięcie #btn-reset po polubieniach zeruje #licznik-wartosc na \"0\"",
          "type": "dom-test",
          "steps": [
            { "action": "click", "selector": "#btn-like" },
            { "action": "click", "selector": "#btn-reset" }
          ],
          "assert": { "selector": "#licznik-wartosc", "mode": "textEquals", "expected": "0" }
        },
        {
          "id": "bulb-toggles-on",
          "text": "Kliknięcie #btn-swiatlo zapala żarówkę (dodaje klasę \"podswietlone\" do #karta-postu)",
          "type": "dom-test",
          "steps": [
            { "action": "click", "selector": "#btn-swiatlo" }
          ],
          "assert": { "selector": "#karta-postu", "mode": "classContains", "expected": "podswietlone" }
        },
        {
          "id": "bulb-toggles-off",
          "text": "Ponowne kliknięcie #btn-swiatlo gasi żarówkę (zdejmuje klasę \"podswietlone\" z #karta-postu)",
          "type": "dom-test",
          "steps": [
            { "action": "click", "selector": "#btn-swiatlo" },
            { "action": "click", "selector": "#btn-swiatlo" }
          ],
          "assert": { "selector": "#karta-postu", "mode": "classNotContains", "expected": "podswietlone" }
        },
        {
          "id": "hover-adds-class",
          "text": "Zdarzenie mouseenter na #karta-postu dodaje klasę \"aktywny-podglad\"",
          "type": "dom-test",
          "steps": [
            { "action": "dispatchEvent", "selector": "#karta-postu", "event": "mouseenter" }
          ],
          "assert": { "selector": "#karta-postu", "mode": "classContains", "expected": "aktywny-podglad" }
        },
        {
          "id": "leave-removes-class",
          "text": "Zdarzenie mouseleave na #karta-postu usuwa klasę \"aktywny-podglad\"",
          "type": "dom-test",
          "steps": [
            { "action": "dispatchEvent", "selector": "#karta-postu", "event": "mouseenter" },
            { "action": "dispatchEvent", "selector": "#karta-postu", "event": "mouseleave" }
          ],
          "assert": { "selector": "#karta-postu", "mode": "classNotContains", "expected": "aktywny-podglad" }
        },
        {
          "id": "no-innerhtml-ws1",
          "text": "Bezpieczeństwo: rozwiązanie nie używa innerHTML",
          "type": "not-contains",
          "pattern": "innerHTML"
        }
      ]
    </template>
  </data-code-runner>
</data-gate>

---

## 🧭 Obiekt zdarzenia: <code>preventDefault</code> i <code>target</code>

Gdy przeglądarka wywołuje Twoją funkcję zwrotną, przekazuje do niej obiekt z opisem zdarzenia. Zwyczajowo nazywamy ten parametr *`e`* (zamiast `event`), aby edytor kodu lub IDE nie pomyliło go z przestarzałym obiektem globalnym `window.event` i nie przekreślało nazwy jako *deprecated*.

```javascript
formularz.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("Wysłano formularz bez przeładowania strony.");
});
```

Dwie właściwości obiektu zdarzenia **`e`** wykorzystasz niemal w każdym projekcie:

1. **`e.preventDefault()`**: zatrzymuje domyślną akcję przeglądarki. Formularz `<form>` domyślnie próbuje wysłać dane na serwer i **_przeładować całą stronę_**, co kasuje stan zmiennych w JavaScript. Wywołanie `e.preventDefault()` na początku listenera `"submit"` blokuje to przeładowanie.
2. **`e.target`**: wskazuje konkretny węzeł DOM, który wywołał zdarzenie. W zdarzeniu `"input"` na polu tekstowym `e.target.value` daje aktualny tekst wpisany przez użytkownika.

```javascript
poleTekstu.addEventListener("input", (e) => {
  podgladEl.textContent = e.target.value;
});
```

> [!TIP]
> Pola formularza (`<input>`, `<textarea>`, `<select>`) przechowują wpisaną treść we właściwości **`value`**, a zwykłe znaczniki tekstowe (`<p>`, `<span>`, `<h2>`) korzystają z właściwości **`textContent`**.

<data-gate>
<data-connection-matcher title="Połącz zdarzenie lub metodę z jej rolą w aplikacji">
  <item left="Zdarzenie `input`" right="Uruchamia się przy każdej wpisanej lub usuniętej literze w polu"></item>
  <item left="Zdarzenie `mouseenter`" right="Uruchamia się, gdy kursor myszy wjeżdża na obszar elementu"></item>
  <item left="Zdarzenie `submit`" right="Rejestruje się na znaczniku form, aby obsłużyć wysłanie formularza"></item>
  <item left="`e.preventDefault()`" right="Blokuje domyślne przeładowanie strony przy wysłaniu formularza"></item>
  <item left="`e.target.value`" right="Zwraca bieżący tekst z pola wejściowego, które wywołało zdarzenie"></item>
</data-connection-matcher>
</data-gate>

---

## 🚀 Warsztat 2: Podgląd wiadomości na żywo i obsługa formularza

Połącz zdarzenia `"input"` i `"submit"` oraz `e.preventDefault()` w jednym formularzu.

W HTML masz formularz `#form-wiadomosc`, pole tekstowe `#pole-wiadomosc`, podgląd `#podglad-tekstu` oraz status `#status-wyslania`.

Wymagania:
1. Pobierz wszystkie cztery elementy przez `document.querySelector` i zapisz w zmiennych `const`.
2. Na polu `#pole-wiadomosc` zarejestruj `"input"` z parametrem `e` i wpisuj `e.target.value` do `#podglad-tekstu`.
3. Na formularzu `#form-wiadomosc` zarejestruj `"submit"` z parametrem `e`, wywołaj `e.preventDefault()` i ustaw `#status-wyslania` na `"Wiadomość wysłana!"`.

<data-gate>
  <data-code-runner language="javascript" sandbox="dom" title="Podgląd wiadomości i formularz">
    <template data-type="html">
<style>
  .msg-box {
    padding: 16px;
    border-radius: 10px;
    border: 2px solid #cbd5e1;
    font-family: system-ui, -apple-system, sans-serif;
    max-width: 380px;
    background: #ffffff;
    color: #0f172a;
  }

  .msg-label {
    display: block;
    font-size: 0.86rem;
    font-weight: 600;
    margin-bottom: 6px;
  }

  .msg-input {
    width: 100%;
    box-sizing: border-box;
    padding: 8px 10px;
    border: 1px solid #94a3b8;
    border-radius: 6px;
    margin-bottom: 10px;
    font-size: 0.9rem;
  }

  .msg-submit {
    padding: 8px 14px;
    border-radius: 6px;
    border: none;
    background: #16a34a;
    color: #ffffff;
    cursor: pointer;
    font-weight: 600;
  }

  .msg-podglad {
    margin: 12px 0 0;
    padding: 10px;
    background: #f1f5f9;
    border-radius: 6px;
    min-height: 20px;
    font-size: 0.9rem;
  }

  .msg-status {
    margin: 8px 0 0;
    font-weight: 600;
    color: #15803d;
    min-height: 20px;
  }
</style>
<section class="msg-box">
  <form id="form-wiadomosc">
    <label class="msg-label" for="pole-wiadomosc">Treść komunikatu:</label>
    <input id="pole-wiadomosc" class="msg-input" type="text" placeholder="Wpisz wiadomość..." />
    <button class="msg-submit" type="submit">Wyślij</button>
  </form>
  <p class="msg-podglad">Podgląd: <span id="podglad-tekstu"></span></p>
  <p id="status-wyslania" class="msg-status"></p>
</section>
    </template>
    <template data-type="code">
// Napisz obsługę podglądu na żywo ("input") oraz wysyłania formularza ("submit"):

    </template>
    <template data-type="requirements">
      [
        {
          "id": "live-preview-updates",
          "text": "Wpisanie \"Cześć!\" w #pole-wiadomosc od razu wyświetla \"Cześć!\" w #podglad-tekstu",
          "type": "dom-test",
          "steps": [
            { "action": "setValue", "selector": "#pole-wiadomosc", "value": "Cześć!" }
          ],
          "assert": { "selector": "#podglad-tekstu", "mode": "textEquals", "expected": "Cześć!" }
        },
        {
          "id": "submit-updates-status",
          "text": "Wysłanie #form-wiadomosc ustawia #status-wyslania na \"Wiadomość wysłana!\"",
          "type": "dom-test",
          "steps": [
            { "action": "dispatchEvent", "selector": "#form-wiadomosc", "event": "submit", "eventInit": { "cancelable": true } }
          ],
          "assert": { "selector": "#status-wyslania", "mode": "textEquals", "expected": "Wiadomość wysłana!" }
        },
        {
          "id": "uses-prevent-default",
          "text": "Kod blokuje przeładowanie strony przez preventDefault()",
          "type": "contains",
          "pattern": "preventDefault()"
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
<span class="deep-dive-title">🔬 Pod maską: dwa wątki przeglądarki, <code>{ passive: true }</code> i fazy propagacji zdarzeń</span>
<span class="deep-dive-badge">SILNIK ZDARZEŃ</span>
</summary>
<div class="deep-dive-content">

### Od kliknięcia do Twojej funkcji: pętla zdarzeń (Event Loop)

Karta przeglądarki wykonuje cały JavaScript na jednym wątku głównym (**Main Thread**). Ten sam wątek przelicza style CSS, układa layout strony i przygotowuje kolejne klatki obrazu (przy monitorze 60 Hz ma na każdą klatkę `16,67 ms`, a przy 120 Hz zaledwie `8,33 ms`).

Gdy klikasz przycisk, system operacyjny przekazuje sygnał z myszy do przeglądarki, a ta wrzuca zdarzenie do kolejki zadań (**Task Queue**). JavaScript działa w modelu *run-to-completion*: żadne zdarzenie nie przerywa w połowie funkcji aktualnie działającej na stosie wywołań (**Call Stack**). Dopiero gdy stos całkowicie opustoszeje, **Event Loop** zdejmuje najstarsze zdarzenie z kolejki i wywołuje Twój callback z `addEventListener`. To dlatego ciężka pętla `while (true)` zamraża całą kartę: kolejka kliknięć rośnie, ale pętla zdarzeń nigdy nie dostaje szansy, by ją opróżnić.

### Dlaczego <code>{ passive: true }</code> istnieje (i czemu bez niego scroll potrafi szarpać)

Nowoczesne przeglądarki (np. Chromium w C++) nie rysują przewijania strony na tym samym wątku co JavaScript. Do płynnego przesuwania obrazu mają osobny **wątek kompozytora (Compositor Thread)**, który współpracuje bezpośrednio z GPU. Kompozytor trzyma gotowe warstwy strony jako tekstury i potrafi przesuwać je w 60 lub 120 klatkach na sekundę nawet wtedy, gdy wątek główny jest chwilowo zajęty liczeniem JS.

Problem pojawia się, gdy podepniesz zwykły nasłuch na zdarzenie przewijania (`wheel`, `touchstart` lub `touchmove`):

```js
// Zwykły listener: przeglądarka NIE WIE, czy w środku padnie e.preventDefault()
window.addEventListener("wheel", (e) => {
  zapiszPozycjeDoAnalityki(e.deltaY);
});
```

Gdy kręcisz kółkiem myszy albo przesuwasz palcem po ekranie, sygnał trafia najpierw do wątku kompozytora. Kompozytor chciałby natychmiast przesunąć teksturę strony o kilkadziesiąt pikseli, ale **musi się zatrzymać**. Nie ma bowiem pojęcia, czy Twój callback w JS nie wywoła za chwilę `e.preventDefault()`, żeby zablokować przewijanie (tak robi np. interaktywna mapa, gdzie kółko ma przybliżać widok zamiast przewijać całą stronę).

Zamiast płynnie przesunąć obraz, kompozytor wysyła zdarzenie do wątku głównego i **czeka na odpowiedź**:

1. Wątek główny kończy bieżące obliczenia JS (co może zająć np. `60 ms`).
2. Silnik uruchamia Twój callback z `addEventListener`.
3. Callback kończy się bez wywołania `e.preventDefault()`.
4. Dopiero teraz kompozytor dostaje zielone światło: „nikt nie zablokował, możesz przesunąć ekran”.

Efekt? Strona zacięła się na kilka klatek, mimo że Twój kod wcale nie chciał blokować przewijania. Rozwiązaniem tego wąskiego gardła jest trzeci argument `addEventListener` z flagą `{ passive: true }`:

```js
// Kontrakt dla silnika przeglądarki: „obiecuję, że NIE wywołam preventDefault()”
window.addEventListener("wheel", (e) => {
  zapiszPozycjeDoAnalityki(e.deltaY);
}, { passive: true });
```

Flaga `{ passive: true }` to jawna obietnica złożona silnikowi C++ przeglądarki. Kompozytor odnotowuje ją w tablicy obszarów przewijania i przy kolejnym ruchu kółka **nie czeka już na wątek główny**: natychmiast przesuwa klatkę na GPU z zerowym opóźnieniem, a Twój callback JS uruchamia się asynchronicznie, gdy wątek główny będzie wolny.

Jeśli złamiesz obietnicę i wewnątrz pasywnego listenera jednak wywołasz `e.preventDefault()`, przeglądarka **zignoruje** to polecenie (klatka mogła już zostać przesunięta) i wypisze ostrzeżenie w konsoli. Co ciekawe, w nowoczesnych przeglądarkach (Chrome, Firefox, Safari) zdarzenia `touchstart`, `touchmove` oraz `wheel` podpięte na `window`, `document` lub `document.body` mają `{ passive: true }` włączone domyślnie. Jeśli więc na elemencie `<canvas>` albo mapie naprawdę chcesz zablokować scroll, musisz jawnie przekazać `{ passive: false }`.

### Trzy fazy propagacji: <code>e.target</code> kontra <code>e.currentTarget</code>

Zgodnie ze specyfikacją WHATWG DOM każde kliknięcie elementu zagnieżdżonego (np. ikony `<span>` wewnątrz `<button>`, który siedzi w `<article>`) uruchamia trzyetapową podróż zdarzenia przez drzewo:

1. **Przechwytywanie (capturing):** zdarzenie schodzi z góry w dół od `window` i `document` aż do klikniętego elementu.
2. **Cel (target):** zdarzenie dociera do najgłębszego klikniętego węzła.
3. **Bąbelkowanie (bubbling):** zdarzenie wraca w górę przez wszystkich przodków aż do `window` (dotyczy m.in. `click`, `input`, `submit`; nie bąbelkują m.in. `mouseenter`, `mouseleave`, `focus` i `blur`).

Domyślnie `addEventListener` reaguje w fazie bąbelkowania (chyba że podasz `{ capture: true }`). Z tej podróży wynika jedna z najczęstszych pułapek w pracy z DOM, czyli różnica między `e.target` a `e.currentTarget`:

```html
<button id="btn-usun">
  <span class="ikona">🗑</span>
  <span class="etykieta">Usuń</span>
</button>
```

```js
document.querySelector("#btn-usun").addEventListener("click", (e) => {
  console.log(e.target);        // kliknięty <span> (np. .ikona), jeśli trafiłeś w ikonę!
  console.log(e.currentTarget); // ZAWSZE <button id="btn-usun"> (element z listenerem)
});
```

Jeśli w takim przycisku odczytasz `e.target.id`, to przy kliknięciu w napis „Usuń” dostaniesz pusty tekst `""`, bo `id` ma przycisk, a nie wewnętrzny `<span>`. Natomiast `e.currentTarget` zawsze wskazuje dokładnie ten element, na którym wywołałeś `addEventListener`.

### <code>e.preventDefault()</code> kontra <code>e.stopPropagation()</code> oraz opcje cyklu życia

Te dwie metody często się myli, bo obie „coś zatrzymują”, ale sterują dwoma zupełnie niezależnymi mechanizmami:

- **`e.preventDefault()`** ustawia w obiekcie zdarzenia flagę `defaultPrevented = true`. Blokuje wbudowane zachowanie przeglądarki (np. wysłanie formularza, przejście po linku `<a>`, zaznaczenie tekstu), ale **nie zatrzymuje** bąbelkowania zdarzenia w górę drzewa DOM.
- **`e.stopPropagation()`** przerywa dalszą wędrówkę zdarzenia przez przodków w drzewie DOM (rodzice nie dostaną powiadomienia), ale **nie blokuje** domyślnej akcji przeglądarki.
- **`{ once: true }`** w trzecim argumencie (`el.addEventListener("click", fn, { once: true })`) automatycznie odpina listener po pierwszym wywołaniu, bez konieczności ręcznego wywoływania `removeEventListener`.
- **`{ signal: controller.signal }`** (z obiektem `new AbortController()`) pozwala jednym wywołaniem `controller.abort()` odpiąć naraz całą grupę powiązanych listenerów, co chroni większe aplikacje przed wyciekami pamięci.

</div>
</details>

---

### <span class="header-koala"><span>🦾</span><span>🐨</span><span>🦾</span></span> Co masz wynieść z tej lekcji:

- **Model zdarzeń**: skrypt rejestruje nasłuchy przez `addEventListener` i uruchamia kod dopiero w reakcji na akcję użytkownika.
- **Callback bez nawiasów**: przekazuj referencję `fn` albo funkcję strzałkową `() => { ... }`, bo dopisanie `()` w `addEventListener("click", fn())` uruchamia funkcję przy starcie strony i rejestruje `undefined`.
- **Dobór typu zdarzenia**: `"click"` dla przycisków, `"mouseenter"` i `"mouseleave"` dla reakcji na kursor myszy, `"input"` dla podglądu na żywo, `"change"` dla wyborów z list, `"submit"` wyłącznie na znaczniku `<form>`.
- **Formularz i `e.preventDefault()`**: w obsłudze `"submit"` blokuj domyślne przeładowanie strony, aby nie wyzerować stanu skryptu.
- **Zmienna stanu poza listenerem**: zmienne zadeklarowane wewnątrz funkcji zwrotnej tworzą się od zera przy każdym kolejnym zdarzeniu.


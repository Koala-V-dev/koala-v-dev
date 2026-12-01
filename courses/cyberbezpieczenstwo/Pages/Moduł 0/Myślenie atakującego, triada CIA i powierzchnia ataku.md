# Myślenie atakującego, triada CIA i powierzchnia ataku

W małej przychodni lekarskiej komputer w recepcji miał 16-znakowe hasło i płatnego antywirusa. Rano pracownik podpiął znaleziony na parkingu pendrive „Wyniki badań” i po 10 sekundach wszystkie kartoteki zniknęły.

Obrońca musi zamknąć **100% wejść**, a atakującemu wystarczy **_jedna otwarta luka_**. Przetestuj tę asymetrię na żywej symulacji:

<data-cyber-viz mode="attacker-vs-defender"></data-cyber-viz>

> [!IMPORTANT]
> **Asymetria bezpieczeństwa** oznacza, że obrońca myśli listą zamków, a atakujący grafem najtańszej ścieżki. Zawsze pytaj: „Jak system zachowa się, gdy ktoś użyje go niezgodnie z instrukcją?”.

---

## 🚧 Granica Zaufania i Triada CIA

_**Granica Zaufania**_ (Trust Boundary) to linia oddzielająca Twój komputer (**strefę zaufaną**) od świata zewnętrznego: poczty, pendrive'ów i stron WWW (**_strefy niezaufanej_**).

Gdy coś tę linię przekroczy, szkodę mierzymy w **Triadzie CIA**:
- **Poufność (C):** dane widzą tylko uprawnione osoby.
- **Integralność (I):** nikt nie zmienił danych po cichu.
- **Dostępność (A):** system działa, gdy jest potrzebny.

Klikaj scenariusze poniżej i obserwuj na żywo, jak zabezpieczenie jednego filaru potrafi zniszczyć inny:

<data-cyber-viz mode="cia-boundary"></data-cyber-viz>

<data-tabs>
  <tabs>
    <b>1. Przewidź (Szpital)</b>
    <b>2. Zaobserwuj</b>
    <b>3. Wyjaśnij</b>
  </tabs>
  <div>

Administrator blokuje konto lekarza na 24h po 3 błędnych próbach hasła. O 3:00 w nocy lekarz na SOR myli hasło. Który filar CIA wygrywa, a który upada?

  </div>
  <div>

Poufność ma 100%, ale Dostępność spada do zera: lekarz nie może sprawdzić alergii nieprzytomnego pacjenta.

  </div>
  <div>

Zbyt agresywna ochrona Poufności wywołuje **_paraliż Dostępności_**. Z kolei cicha zmiana dawki leku (`5 mg` → `50 mg`) to **_naruszenie Integralności_** — często groźniejsze niż wyciek, bo niewidoczne.

  </div>
</data-tabs>

<data-gate>
  <data-connection-matcher title="Dopasuj incydent do naruszonego filaru Triady CIA">
    <item left="Wyciek skanów dowodów osobistych klientów na publiczne forum" right="Naruszenie Poufności (nieuprawniony odczyt)"></item>
    <item left="Podmiana numeru konta na fakturze przed wysłaniem" right="Naruszenie Integralności (cicha zmiana treści)"></item>
    <item left="Zaszyfrowanie dysków kasy sklepowej przez Ransomware" right="Naruszenie Dostępności (blokada pracy)"></item>
    <item left="Ciche dopisanie oceny celującej w e-dzienniku" right="Naruszenie Integralności (zafałszowanie zapisu)"></item>
    <item left="Zdjęcie ekranu z listą płac zrobione przez osobę postronną" right="Naruszenie Poufności (wyciek informacji)"></item>
  </data-connection-matcher>
</data-gate>

---

## ⚖️ Podatność, Zagrożenie i Ryzyko

Te trzy słowa nie są synonimami. Przełączaj poniższe czynniki i sprawdź, dlaczego 15-letni komputer z setkami luk może mieć niemal zerowe ryzyko:

<data-cyber-viz mode="risk-equation"></data-cyber-viz>

- **Podatność:** słabość wewnątrz Twojego systemu (np. brak aktualizacji, otwarte USB).
- **_Zagrożenie:_** czynnik z zewnątrz, który może ją wykorzystać (np. atakujący, malware).
- _**Ryzyko:**_ realna szansa straty, gdy zagrożenie spotyka podatność na cennym zasobie.

> [!WARNING]
> Nie da się zredukować ryzyka do zera bez zniszczenia **Dostępności**. Celem inżyniera jest **redukcja powierzchni ataku** (wyłączanie zbędnych wejść i uprawnień), a nie **_bezpieczeństwo przez ukrycie_** (chowanie haseł w pliku `przepis_na_ciasto.txt`).

---

## 🔍 Mini-audyt: Komputer w recepcji hotelu

Na ladzie recepcji stoi komputer: brak blokady ekranu, jedno wspólne konto administratora bez hasła dla wszystkich pracowników oraz 35 losowych wtyczek w przeglądarce. Na dysku leżą skany paszportów.

<data-tabs>
  <tabs>
    <b>1. Twoje zadanie</b>
    <b>2. Weryfikacja audytu</b>
  </tabs>
  <div>

Zanim przełączysz zakładkę, wskaż dwa główne błędy:
- Dlaczego wspólne konto administratora niszczy **Integralność** i **rozliczalność** (możliwość ustalenia, kto wykonał zmianę)?
- Jak 35 losowych wtyczek powiększa **powierzchnię ataku**?

  </div>
  <div>

1. **Wspólne konto admina:** przy fałszerstwie nie wiadomo, kto dokonał zmiany, a jeden złośliwy plik przejmuje cały system. Rozwiązanie: osobne konta standardowe z hasłem.
2. **35 wtyczek:** każda wtyczka to obcy kod wewnątrz Granicy Zaufania mogący czytać otwarte karty. Rozwiązanie: usuń zbędne rozszerzenia.

  </div>
</data-tabs>

---

<details class="deep-dive">
<summary>
<span class="deep-dive-title">🔬 Pod maską: Matematyka asymetrii, Attack Trees (Schneier) i modelowanie zagrożeń STRIDE</span>
<span class="deep-dive-badge">ARCHITEKTURA BEZPIECZEŃSTWA</span>
</summary>
<div class="deep-dive-content">

<h4>1. Matematyczny dowód asymetrii i drzewa ataku (Attack Trees)</h4>
Bruce Schneier sformalizował myślenie atakującego za pomocą **Drzew Ataku (Attack Trees)**. Korzeń drzewa to cel napastnika (np. *Przejęcie bazy klientów*), a liście to konkretne wektory połączone bramkami logicznymi `OR` (wystarczy jedna ścieżka) oraz `AND` (wymagane wszystkie warunki).

Jeśli system ma $n$ niezależnych wejść połączonych bramką `OR` o kosztach przełamania $C_1, C_2, \dots, C_n$, to koszt obrony rośnie jak suma $\sum_{i=1}^{n} C_i$, podczas gdy racjonalny atakujący płaci wyłącznie minimum: $\min(C_1, C_2, \dots, C_n)$. Dlatego inwestowanie milionów w wzmocnienie jednej ścieżki ($C_1 \to \infty$) nie podnosi bezpieczeństwa całego systemu ani o jeden procent, dopóki istnieje otwarty port USB lub niezałatana wtyczka ($C_4 \approx 0$).

<h4>2. Niezależność warstw i pułapka wspólnej przyczyny (Common Cause Failure)</h4>
Model **Obrony w Głąb (Defense in Depth)** opiera się na rachunku prawdopodobieństwa: jeśli trzy bariery mają jednostkowe prawdopodobieństwo zawiedzenia równe $p_1 = 0{,}2$, $p_2 = 0{,}1$ oraz $p_3 = 0{,}1$, to przy założeniu ich pełnej niezależności szansa przełamania wszystkich naraz spada do $P = p_1 \cdot p_2 \cdot p_3 = 0{,}002$ (0,2%).

W realnych systemach ten wzór załamuje się przez tzw. **Common Cause Failure (wspólną przyczynę awarii)**. Jeśli kopia zapasowa leży na tym samym serwerze plików i korzysta z tych samych poświadczeń administratora co system produkcyjny, to prawdopodobieństwa przestają być niezależne ($P(B \mid A) \approx 1$) i pojedynczy atak ransomware niszczy obie warstwy jednocześnie. Prawdziwa niezależność wymaga separacji domen zaufania (np. kopia offline / immutable z osobnym uwierzytelnianiem).

<h4>3. Systematyczne modelowanie zagrożeń: STRIDE</h4>
Inżynierowie nie szukają luk intuicyjnie — w fazie projektowania przeprowadzają audyt **STRIDE** na każdym przepływie danych przecinającym Granicę Zaufania:
- **S (Spoofing):** podszycie się pod tożsamość (uderza w uwierzytelnianie).
- **T (Tampering):** modyfikacja danych w locie lub na dysku (uderza w **Integralność**).
- **R (Repudiation):** wyparcie się wykonania akcji przez brak logów i wspólne konta (uderza w **rozliczalność**).
- **I (Information Disclosure):** wyciek niezaszyfrowanych danych (uderza w **Poufność**).
- **D (Denial of Service):** wyczerpanie zasobów lub blokada konta (uderza w **Dostępność**).
- **E (Elevation of Privilege):** przejście ze zwykłego użytkownika do uprawnień administratora/jądra (łamie **Least Privilege**).

</div>
</details>

---

### <span class="header-koala"><span>🦾</span><span>🐨</span><span>🦾</span></span> Co masz wynieść z tej lekcji:

- **Asymetria:** atakujący szuka jednego najtańszego wejścia przez Granicę Zaufania.
- **Równowaga CIA:** przesadna Poufność potrafi zabić Dostępność, a ciche naruszenie Integralności bywa najgroźniejsze.
- **Równanie ryzyka:** _**ryzyko**_ rośnie dopiero na styku podatności, zagrożenia i cennego zasobu.
- **Redukcja powierzchni:** usuwaj zbędne wejścia, wtyczki i uprawnienia administratora.

<data-gate>
  <data-sortable-list title="Ułóż etapy profesjonalnego audytu stacji roboczej">
    <item data-correct="3">Spisanie podatności (otwarte USB, konto admina, stare wtyczki)</item>
    <item data-correct="1">Określenie chronionych zasobów i priorytetowego filaru CIA</item>
    <item data-correct="4">Redukcja powierzchni ataku bez niszczenia Dostępności pracy</item>
    <item data-correct="2">Wyznaczenie Granicy Zaufania (którędy wchodzą obce dane)</item>
  </data-sortable-list>
</data-gate>

---

## 🛡️ Poligon: Cyber Wyzwanie (Sandbox)

Przejmij audyt stacji działu księgowości. Zamknij krytyczne wektory przekraczające Granicę Zaufania, zachowując 100% Dostępności narzędzi księgowej, i wskaż główny wektor zdalnego włamania.

<data-malware-sandbox scenario="m0-l1"></data-malware-sandbox>

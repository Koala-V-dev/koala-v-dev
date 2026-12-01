# Etyka, granice prawa i zasada sandboxa

Profesjonalnego specjalistę cyberbezpieczeństwa od przestępcy nie odróżniają narzędzia, lecz **pisemny zakres uprawnień (Scope)** oraz **szczelna izolacja piaskownicy (Sandbox)**.

Przetestuj cztery codzienne sytuacje w detektorze prawa karnego poniżej i zobacz, dlaczego „tylko sprawdziłem `?id=105` z ciekawości” łamie prawo:

<data-cyber-viz mode="law-boundary"></data-cyber-viz>

| Przepis KK | Zakres czynu zabronionego | Przykładowe naruszenie |
| :--- | :--- | :--- |
| **_art. 267 KK_** | Nieuprawniony dostęp do informacji | Zmiana parametru `?id=105` (`GET` żądanie otwarcia cudzej strony), przełamanie hasła, podsłuch Wi-Fi. |
| **_art. 268 i 268a KK_** | Niszczenie lub blokowanie danych | Usunięcie plików, szyfrowanie dysku, zablokowanie konta. |
| **_art. 269a KK_** | Zakłócenie pracy systemu lub sieci | Atak DoS/DDoS lub zawieszenie serwera agresywnym skanerem. |
| **_art. 269b KK_** | Narzędzia przystosowane do przestępstwa | Tworzenie lub udostępnianie malware albo baz wykradzionych haseł. |

> [!IMPORTANT]
> Chcesz nauczyć się metodycznego czytania przepisów karnych krok po kroku? Zajrzyj do lekcji [Algorytm interpretacji przepisu](/courses/prawo-polska/) w kursie o polskim prawie.

---

## 📋 Kontrakt Operacyjny (RoE) i Responsible Disclosure

Legalne testy wymagają pisemnego kontraktu **Rules of Engagement (RoE)**. Kliknij elementy infrastruktury na interaktywnej mapie poniżej, aby odróżnić **In-Scope** od **Out-of-Scope**:

<data-cyber-viz mode="roe-scope-map"></data-cyber-viz>

Gdy trafisz na lukę przypadkiem (bez skanowania), zastosuj **Responsible Disclosure**: natychmiast przerwij sprawdzanie, zanotuj URL i zgłoś błąd przez `/.well-known/security.txt` albo **CERT Polska** (`incydent.cert.pl`).

<data-gate>
  <data-connection-matcher title="Dopasuj działanie do jego oceny prawno-etycznej">
    <item left="Skaner podatności na stronie sklepu bez umowy, w dobrych intencjach" right="Naruszenie prawa: brak pisemnej zgody (Scope / RoE)"></item>
    <item left="Test na staging.klient.pl w oknie 22:00-02:00 zgodnie z umową" right="Działanie legalne: mieści się w In-Scope i oknie czasowym"></item>
    <item left="Przypadkowe odkrycie błędu, przerwanie działań i zgłoszenie do CERT Polska" right="Prawidłowa procedura Responsible Disclosure"></item>
    <item left="Test bramki płatności zewnętrznej firmy podpiętej do sklepu klienta" right="Przekroczenie Out-of-Scope: ryzyko odpowiedzialności karnej"></item>
    <item left="Test przeciążeniowy na własnym odizolowanym serwerze domowym" right="Działanie legalne: pełna własność bez wpływu na osoby trzecie"></item>
  </data-connection-matcher>
</data-gate>

---

## 📦 Zasada sandboxa: cztery mosty ucieczki z VM

Domyślna maszyna wirtualna (VirtualBox/VMware) jest ustawiona pod wygodę, a nie pod izolację malware. Przełączaj **cztery mosty ucieczki** poniżej i kliknij **„Detonuj próbkę”**, aby zobaczyć, którędy złośliwy kod ucieka na komputer gospodarza:

<data-cyber-viz mode="vm-bridges"></data-cyber-viz>

### 💿 Jak bezpiecznie wnieść próbkę do odizolowanej VM?

Skoro sieć, Shared Folders i schowek są wyłączone, próbkę przekazuje się **jednokierunkowo tylko do odczytu**: pakujesz ją w archiwum `.zip` na hasło (`infected`), zapisujesz jako obraz płyty **`.iso`** i podpinasz do VM jako wirtualny napęd CD/DVD.

> [!WARNING]
> **Mechanizmy Anti-VM:** nowoczesny malware potrafi wykryć środowisko wirtualne (np. `VBoxGuestAdditions` lub małą liczbę rdzeni CPU) i celowo uśpić swój ładunek, udając czysty program.

---

<details class="deep-dive">
<summary>
<span class="deep-dive-title">🔬 Pod maską: Wirtualizacja sprzętowa (Ring -1 / VT-x / EPT), anatomia VM Escape i znamiona art. 267 KK</span>
<span class="deep-dive-badge">ISOLATION ARCHITECTURE</span>
</summary>
<div class="deep-dive-content">

<h4>1. Jak procesor izoluje maszynę wirtualną (Ring -1 i EPT)</h4>
Współczesne procesory x86-64 (Intel VT-x / AMD-V) wprowadzają sprzętowy podział na tryb **VMX Root** (potocznie nazywany **Ring -1**, w którym działa hiperwizor) oraz **VMX Non-Root** (gdzie działa cały system gościa: jego własne jądro Ring 0 i aplikacje Ring 3).

Pamięć RAM gościa jest izolowana sprzętowo za pomocą dwupoziomowego tłumaczenia adresów **EPT (Extended Page Tables / SLAT)**: system wewnątrz VM widzi wyłącznie wyznaczony fragment fizycznego RAM-u, a każda próba wykonania uprzywilejowanej instrukcji sprzętowej wywołuje pułapkę **VM-Exit**, przekazującą natychmiast kontrolę hiperwizorowi.

<h4>2. Skąd biorą się luki VM Escape?</h4>
Skoro procesor izoluje pamięć sprzętowo, dlaczego w historii dochodziło do głośnych ataków **VM Escape**? Słabym ogniwem nie jest sam krzem, lecz **kod emulujący urządzenia peryferyjne** (wirtualna karta graficzna 3D, kontroler USB, stacja dyskietek, karta sieciowa VirtIO) działający jako zwykły proces na komputerze hoście. Błąd przepełnienia bufora w emulatorze takiego urządzenia pozwala kodowi z wnętrza VM nadpisać pamięć procesu hiperwizora na hoście. Stąd twarda zasada laboratoriów: wyłączać akcelerację 3D i zbędne wirtualne urządzenia (USB/Audio) oraz zawsze aktualizować hiperwizor.

<h4>3. Analiza znamion art. 267 § 1 Kodeksu karnego</h4>
Przepis penalizuje uzyskanie bez uprawnienia dostępu do informacji nieprzeznaczonej dla sprawcy poprzez *„otwarcie zamkniętego pisma, podłączenie się do sieci telekomunikacyjnej lub przełamanie albo ominięcie elektronicznego, magnetycznego, informatycznego lub innego szczególnego jej zabezpieczenia”*.

Z perspektywy wykładni kluczowe są dwa wnioski:
- **Charakter formalny (bezskutkowy):** przestępstwo jest dokonane w momencie uzyskania dostępu — nie jest wymagane wyrządzenie szkody majątkowej ani skopiowanie danych.
- **Ominięcie vs błąd publiczny:** nawet słaba kontrola dostępu (np. brak autoryzacji obiektu przy ręcznej zmianie `?id=104` na `?id=105`) bywa w praktyce orzeczniczej kwalifikowana jako świadome ominięcie zabezpieczenia logicznego. Jedyną pewną tarczą prawną jest wcześniejsza zgoda właściciela (kontratyp zgody dysponenta dobrem) wyrażona w **Rules of Engagement**.

</div>
</details>

---

### <span class="header-koala"><span>🦾</span><span>🐨</span><span>🦾</span></span> Co masz wynieść z tej lekcji:

- **Brak zgody to przestępstwo:** ominięcie zabezpieczenia bez umowy podlega pod **_art. 267 KK_** nawet bez szkody finansowej.
- **Kontrakt RoE:** sprawdzaj In-Scope, Out-of-Scope, okno czasowe i zakazane techniki.
- **Responsible Disclosure:** przypadkowy błąd zgłaszaj przez `security.txt` lub **CERT Polska** (`incydent.cert.pl`).
- **Cztery zamknięte mosty VM:** sieć Internal-Isolated, wyłączone Shared Folders i Clipboard oraz czysty **Snapshot**.

<data-gate>
  <data-sortable-list title="Ułóż bezpieczną procedurę przygotowania VM przed analizą próbki">
    <item data-correct="4">Wyłącz Shared Folders, Shared Clipboard oraz Drag and Drop</item>
    <item data-correct="1">Zainstaluj czysty system gościa (Guest) i zaktualizuj hiperwizor</item>
    <item data-correct="6">Wnieś próbkę na obrazie ISO tylko do odczytu, zbadaj ją i przywróć Snapshot</item>
    <item data-correct="3">Przełącz sieć z Bridged/NAT na Internal-Isolated lub odłącz kartę</item>
    <item data-correct="5">Zapisz czysty Snapshot przed uruchomieniem próbki</item>
    <item data-correct="2">Upewnij się, że na maszynie gościa nie ma żadnych Twoich prywatnych danych</item>
  </data-sortable-list>
</data-gate>

---

## 🛡️ Poligon: Cyber Wyzwanie (Sandbox)

Zatwierdź wyłącznie legalne zadania z umowy Rules of Engagement, zamknij wszystkie 4 mosty ucieczki w konfiguratorze VM i uruchom test izolacji, aby zdobyć finałową flagę Modułu 0.

<data-malware-sandbox scenario="m0-l5"></data-malware-sandbox>

> [!TIP]
> **Poligon TryHackMe (opcjonalnie):** Chcesz poćwiczyć podstawy na żywej maszynie w przeglądarce? Sprawdź darmowy pokój „Pre Security: Intro to Cyber Security” na platformie TryHackMe.

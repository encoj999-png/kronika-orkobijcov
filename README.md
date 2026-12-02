# Kronika Orkobijcov

Webová kniha s naším D&D príbehom. Otvorí sa súborom `index.html`.

## Úprava priamo v knihe

Pod knihou je tlačidlo **Upraviť**. Otvorí panel, v ktorom môžeš:

- **Kapitoly:** meniť text, názov a označenie kapitoly, pridať novú kapitolu, posúvať a mazať kapitoly, pridávať obrázky (s popisom a určením, za ktorým odsekom sú).
- **Kniha:** zmeniť názov, podnázov, venovanie a text na poslednej strane.
- **Mapa:** pridávať a upravovať miesta na mape. Vyber miesto v zozname a klikni do mapy, kam ho chceš presunúť.
- **Uložiť:** odoslať zmeny na GitHub alebo stiahnuť upravený `pribeh.js`.

Tlačidlo **Zobraziť v knihe** zmenu hneď ukáže a uloží ju v tvojom prehliadači. Ostatní ju uvidia až po uložení na GitHub.

### Uloženie na GitHub priamo z knihy

Raz si vytvor prístupový token:

1. Na GitHube otvor **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Pri *Repository access* vyber len repozitár s kronikou.
3. V *Permissions → Repository permissions* nastav **Contents** na **Read and write**.
4. Token skopíruj do záložky **Uložiť** v editore (políčko *Prístupový token*). Nikomu ho neposielaj.

Potom stačí kliknúť **Uložiť na GitHub**. Nové obrázky sa nahrajú do priečinka `obrazky/` a text do `pribeh.js`. Stránka sa obnoví do 1–2 minút.

Každý hráč, ktorý má dopisovať, si môže vytvoriť vlastný token. Repozitár mu musíš sprístupniť cez **Settings → Collaborators**.

## Ručná úprava

Všetko, čo sa číta, je v súbore **`pribeh.js`**. Návod je priamo na jeho začiatku.

## Zverejnenie zadarmo na GitHub Pages

1. Založ si účet na github.com a vytvor nový verejný repozitár, napr. `kronika-orkobijcov`.
2. Klikni **Add file → Upload files** a pretiahni tam celý obsah tohto priečinka
   (index.html, pribeh.js, priečinky css, js, fonts, obrazky). Potvrď **Commit changes**.
3. V repozitári otvor **Settings → Pages**, pri *Source* zvoľ **Deploy from a branch**,
   vetva **main**, priečinok **/(root)** a ulož.
4. O minútu-dve bude kniha na adrese `https://<tvoje-meno>.github.io/kronika-orkobijcov/`.

Listovanie: knižnica page-flip (MIT licencia). Písma: EB Garamond a Cinzel (SIL Open Font License).
Mapa je vlastná kresba, nakreslená priamo v kóde (js/mapa.js).

/*
  KRONIKA ORKOBIJCOV – obsah knihy
  ================================
  Tu je celý príbeh. Kniha sa z neho poskladá sama (aj počet strán a obsah).
  Najjednoduchšie je upravovať ho priamo v knihe tlačidlom „Upraviť“.

  AKO PRIDAŤ KAPITOLU RUČNE
  1. Skopíruj poslednú kapitolu (od { po },) a vlož ju na koniec zoznamu kapitoly.
  2. Zmeň cislo, nazov a text. Odseky oddeľ prázdnym riadkom.
     *slová v hviezdičkách* budú kurzívou.
  3. Obrázky ulož do priečinka obrazky/ a pridaj ich do zoznamu obrazky:
       { subor: "obrazky/k17a.jpg", popis: "Popis pod obrázkom", poOdseku: 0 }
     poOdseku: 0 = hneď pod nadpisom, 3 = za tretím odsekom.

  MAPA
  Miesta na mape sú dole v časti mapa. x ide zľava doprava (0–1400),
  y zhora nadol (0–1000). stav: "navstivene" alebo "zname".
  znak (nepovinné): "mesto", "hrad", "veza", "drak", "nic".
  strana (kam ide nápis): "vpravo", "vlavo", "hore", "dole".
*/

window.KRONIKA = {
  nazov: "Kronika Orkobijcov",
  podnazov: "Príbeh z Mečového pobrežia",
  venovanie: "Spísané podľa záznamov družiny, ktorá vyšla z Fendelinu: Freya, Merlina, Oscara, Helrixen a Thalie.",
  zaver: "Príbeh pokračuje…",
  kapitoly: [
  {
    cislo: "Kapitola prvá",
    nazov: "Štyria pod jednou strechou",
    obrazky: [
      { subor: "obrazky/k01a.jpg", popis: "Štyria cudzinci pri jednom stole v hostinci vo Fendeline", poOdseku: 3 },
      { subor: "obrazky/k01b.jpg", popis: "Starosta Herbert za škárou dverí", poOdseku: 6 }
    ],
    text: `
Na Mečovom pobreží, kde sa zelené pahorky zvažujú k temným lesom, leží dedinka Fendelin. Ženy tam vešajú bielizeň medzi domami, deti sa naháňajú okolo studne a starci pod dubom na námestí s nekonečnou trpezlivosťou rozoberajú počasie, dane i hlúposť mladých. Nik by nepovedal, že práve v takom pokojnom kúte sveta sa začne príbeh, o ktorom sa raz bude rozprávať pri ohni. Napriek tomu sa tak stalo. V jeden obyčajný deň prišli do Fendelinu štyria pocestní, každý sám, každý z inej strany sveta a každý s vlastnou ťarchou na pleciach.

Ako prvý sa na prašnej ceste zjavil trpaslík Oscar. Mal mohutnú hruď, hustú bradu a pri každom kroku mu na chrbte brnkala zbraň o pancier. Nemieril nikam zvlášť, no jedno vedel isto: podľa trpasličej múdrosti sa každý poriadny plán začína pivom. Zamieril preto rovno do hostinca na kraji námestia.

Vo vnútri voňalo pečené mäso, z kúta sa ozývala lutna a nad stolmi visel dym z fajok. Voľné miesto sa našlo už len pri jednom stole. Sedela tam vysoká elfka v tmavom plášti, so smaragdovými očami a lukom menom Elringard pri boku. Na pleci sa jej v svetle sviečok vlnilo tetovanie draka. Volala sa Helrixen. Vedľa nej, taký drobný, že ho Oscar spočiatku vôbec nezbadal, si gnóm Merlin mlčky odhrýzal z bochníka chleba. Jeho bystré oči sledovali celú miestnosť a nič im neušlo.

„Zdá sa, že sme sem prišli z podobných dôvodov,“ prelomila napokon ticho Helrixen. Rozhovor ukázal, že nikto z nich nie je tunajší. Všetkých sem priviedla tá istá túžba po zlate, dobrodružstve a možno aj po troche slávy. Elfka sa už dlhší čas pokúšala zostaviť družinu a jej pohľad sa zastavil na vzdialenom stole. Sedel tam vysoký muž s dlhými strieborno-žltými vlasmi a bledou tvárou, odetý do červenej a zelenej, akoby vystúpil z rozprávky. Keď zbadal, že sa naňho díva, iba nadvihol obočie a pozdravil ju pohárom. Helrixen neváhala a o chvíľu ho priviedla k stolu. Bol to Frey. S ním bola družina úplná, hoci ešte nikto z nich netušil, ako pevne sa ich osudy práve zviazali.

Hneď na druhý deň sa štvorica vybrala preskúmať dedinu. Pri radnici natrafili na drevenú nástenku a na nej na tri pergameny podpísané jedným menom: Herbert Vestička. Prvý prosil, aby niekto varoval bylinkárku Adabru Gwynnovú, ktorá žila osamote v mlyne na kopci Svárov. Druhý hľadal odvážlivcov, ktorí by vyhľadali trpaslíkov kopajúcich v starých ruinách a upozornili ich na nebezpečenstvo. Tretí volal dobrodruhov do Gnómgardu, kde vraj gnómovia vyrábali vynálezy schopné premôcť aj draka. Všetky tri listy totiž spájalo jedno: v okolí sa usadil biely drak.

Okoloidúci dedinčan im prezradil, že Herbert je starosta, a ukázal im jeho dom. Zaklopali. Dlho sa nedialo nič, až sa napokon ozval neistý hlas a dvere sa pootvorili na tenkú štrbinu. Starosta sa draka bál tak veľmi, že nevychádzal z domu, hoci ho nikdy poriadne nevidel. Zazrel vraj iba jeho tieň, no aj to mu úplne stačilo. Pomoc však potreboval, a tak cez štrbinu sľúbil odmenu za každú splnenú úlohu.

Pre štyroch cudzincov, ktorí sa poznali sotva deň, to bol dostatočný dôvod. Kopec Svárov a trpasličie vykopávky ležali rovnakým smerom, preto sa rozhodli spojiť obe úlohy do jednej cesty. Najprv varujú bylinkárku na kopci, potom budú pokračovať k trpaslíkom. Tak sa ešte v to ráno vydali na svoje prvé spoločné dobrodružstvo.
`
  },
  {
    cislo: "Kapitola druhá",
    nazov: "Mantikora pri mlyne",
    obrazky: [
      { subor: "obrazky/k02a.jpg", popis: "Boj s mantikorou pri Adabrinom mlyne", poOdseku: 2 },
      { subor: "obrazky/k02b.jpg", popis: "Ráno bez Merlina", poOdseku: 5 }
    ],
    text: `
Chodník ku kopcu Svárov viedol lesom, kde sa koruny stromov skláňali tak nízko, že tvorili tunel z lístia. Vládlo v ňom také ticho, že počuli vlastné kroky. Preťal ho až výkrik. Nebol to vietor ani nočný dravec, ale ľudský hlas, zalknutý strachom, ktorý volal o pomoc.

Keď vybehli z lesa, uvideli kamenný mlyn a pred ním tvora z najhorších rozprávok. Mal krídla netopiera, trup leva, chvost hustý od ostňov a tvár, ktorá sa až nepríjemne podobala na ľudskú. Mantikora trhala pazúrmi dvere a vrhala sa proti starým trámom. Na balkóne nad ňou stála Adabra a kričala z plných pľúc.

Helrixen sa nikoho nepýtala na názor. Napla luk, šíp zasvišťal vzduchom a boj sa začal skôr, než sa ostatní stihli dohodnúť, kto bude stáť kde. Mantikora sa vzniesla do vzduchu a metala na nich ostne z chvosta, ktoré sa zarážali do zeme ako šípy. Rany ju iba rozzúrili. Bol to prvý boj, v ktorom sa štvorica učila bojovať ako jeden celok. Frey kryl Merlinovi chrbát, kým sa gnóm snažil dostať zbraňou pod brucho šelmy. Helrixenine šípy ju spomaľovali a Oscar napokon našiel slabé miesto pod krídlom. Mantikora sa naposledy mykla a zrútila sa do trávy. Nad kopcom zavládlo ticho, ktoré prerušoval len ťažký dych štyroch bojovníkov.

Adabra vyšla na prah s úľavou v očiach. Ošetrila im rany a darovala im liečivé elixíry vlastnej výroby so sľubom, že ďalšie im rada predá. Keď jej však navrhli, aby s nimi odišla do bezpečia, iba pokrútila hlavou. Mlyn bol jej domovom a neplánovala ho opustiť. Aby sa nevrátili s prázdnymi rukami, podpísala im listinu, ktorá potvrdzovala splnenú úlohu.

Pri rozhovore s Merlinom a Freyom im bylinkárka povedala niečo, čo im potom nedalo spávať. Mantikora by vraj nikdy dobrovoľne neopustila svoju jaskyňu v horách. Ak sa tak stalo, muselo ju odtiaľ vyhnať čosi väčšie a nebezpečnejšie. Nikto to slovo nevyslovil nahlas, no všetci štyria mysleli na to isté: drak.

Noc strávili pri ohni pred mlynom. Keď sa ráno prebudili pri vyhasnutom ohnisku, zistili, že už nie sú štvoricou. Merlinova prikrývka bola prázdna a jeho veci zmizli. Gnóm odišiel bez slova a bez stopy. Hľadali ho aj volali, no les mlčal. Nechali mu preto odkaz, kam majú namierené, a pokračovali k trpasličím vykopávkam už len traja.
`
  },
  {
    cislo: "Kapitola tretia",
    nazov: "Chrám chamtivého boha",
    obrazky: [
      { subor: "obrazky/k03a.jpg", popis: "Socha s drahokamovými očami", poOdseku: 3 },
      { subor: "obrazky/k03b.jpg", popis: "Merlinov skok do kaňonu", poOdseku: 4 }
    ],
    text: `
Po dlhom putovaní sa pred nimi otvoril hlboký kaňon. Na jeho konci sa do skaly zarezávali mohutné kamenné dvere dávneho chrámu, zasväteného Abbathorovi, trpasličiemu bohu chamtivosti. Pred vchodom stáli dvaja trpaslíci, Blyšťa a Norbus, zaprášení až po obočie a s lopatami v rukách. Keď ich dobrodruhovia varovali pred drakom, trpaslíci súhlasili, že sa stiahnu do Fendelinu. Mali však jednu prosbu. V útrobách chrámu sa usadili nezvaní hostia a niekto ich musel vyhnať. Oscar, Frey a Helrixen sa na seba pozreli, pokrčili plecami a zapálili fakle.

Chrám dýchal dávnym tajomstvom. Na stenách sa ťahali reliéfy bytostí posadnutých zlatom, v jednej zo síní stála krvavá krstiteľnica a oltáre obrastala pleseň, ktorá v svetle fakieľ slabo svietila. V jednej z posledných miestností sa v tieni pohla beztvará masa. Za ňou druhá a tretia. Zo všetkých strán sa k nim plazili slizy a ich kyselina leptala kameň pod nohami. Sekery sa do nich zabárali ako do cesta a šípy v nich jednoducho mizli. Rozhodol až Frey. Z jeho dlaní vyšľahol oheň a slizy sa pod plameňmi rozpadli na bublajúcu kašu.

Za zavaleným priechodom, ktorý odpratávali niekoľko hodín, našli sochu. Do očí mala vsadené drahokamy, ktoré sa v svetle fakle trblietali ako požiar. Oscar odolával presne tak dlho, ako dokáže trpaslík odolávať drahokamom, teda vôbec. Ledva sa jeho prsty dotkli kameňa, socha zarachotila a zrútila sa na nich. Z trosiek sa vyhrabali s modrinami po celom tele a s jasným poučením: v chráme boha chamtivosti sa chamtivosť neopláca. Vďační trpaslíci im napokon darovali dva vysielacie kamene, cez ktoré si mohli poslať krátku správu aj na veľkú diaľku.

Ešte ani nevyšli z kaňonu, keď ich prepadla banda orkov. Presila bola väčšia, než sa komukoľvek páčilo, a boj sa začal vyvíjať zle. Vtom sa zo skaly nad nimi ozval známy hlas a do kaňonu zoskočila malá postava. Nebol to najelegantnejší skok v dejinách Mečového pobrežia, ale bol účinný. Merlin sa vrátil a orkovia začali padať jeden po druhom.

Keď bolo po všetkom, gnóm urobil niečo, čo ostatných zarazilo. Jedného z padlých orkov krátkou modlitbou prebral k životu len preto, aby ho mohol vypočúvať. Pýtal sa ho na klan a na veliteľa, ktorého hľadal, no ork zaryto mlčal. Merlin si vtedy vyhrnul rukáv a niečo mu ukázal. Ostatní zazreli len matný obrys tetovania, ktoré na ňom nikdy predtým nevideli.

Oscar sa chcel pozrieť zblízka a skúsil gnómovi rukáv vyhrnúť sám. Merlin mu to nedovolil a v jeho očiach sa mihlo čosi, čo jasne hovorilo, že si to zapamätá. Helrixen celú situáciu vyriešila po svojom. Za to, že ich nechal samých v lese, mu vylepila poriadnu facku. Oscar sa o to pokúsil tiež, ale gnóm bol rýchlejší. Na všetky otázky o tetovaní odpovedal Merlin iba tajomným úsmevom.

Vo Fendeline ich opäť čakala zatvorená brána starostovho domu. Tentoraz sa s nimi Herbert rozprával cez kľúčovú dierku, akoby aj štrbina vo dverách bola pre draka príliš veľká. Odmenu vyplatil bez reptania, no o víťazstve nad drakom nechcel ani počuť. Mantikora podľa neho drakom nebola a ten skutočný stále krúžil niekde nad horami. Cez dierku im preto podal poslednú úlohu z nástenky. Mali sa vydať do Gnómgardu a získať od tamojších vynálezcov zbraň, ktorá by na draka stačila. Družina sa o odmenu podelila aj s Merlinom a večer sa rozišla do izieb. Gnóm sa šiel uložiť skôr ako ostatní a tajomstvo svojho tetovania si odniesol so sebou.
`
  },
  {
    cislo: "Kapitola štvrtá",
    nazov: "Kráľ, ktorý videl tiene",
    obrazky: [
      { subor: "obrazky/k04a.jpg", popis: "Most pri vodopáde v Gnómgarde", poOdseku: 2 },
      { subor: "obrazky/k04b.jpg", popis: "Mimik v sklade", poOdseku: 5 }
    ],
    text: `
Ráno pripravila raňajky Helrixen a družina sa po nich vydala do Gnómgardu. Pochodovali kamenistou krajinou a presne na poludnie stáli pod vysokým horským masívom. Z jeho úbočia sa s hukotom valil vodopád a v skalách okolo sa černali drobné jaskynné otvory. Za nimi sa skrývalo podzemné mesto skalných gnómov, preslávených svojimi čarovnými vynálezmi.

Gnómovia ich privítali nedôverčivými pohľadmi. Trvalo dlho, kým ich Merlin presvedčil a jedného z nich získal za sprievodcu ku kráľom. Cesta viedla po úzkom moste ponad priepasť pri vodopáde. Frey usúdil, že nastala ideálna chvíľa na žart, a práve keď po moste kráčal Merlin, začal ho rozhojdávať. Gnóm zavrávoral nad hlbinou, no udržal sa. V duchu si to však Freyovi starostlivo zapísal.

Za mostom ich zastavili dvaja gnómovia, Fibblestib a Dabbledob. Znepokojene im pošepkali, že kráľ Korboz zošalel a jeho brat, kráľ Nerkli, zmizol spolu s gnómami Orrynom a Varynom. Korboz sa vraj zamkol v kráľovskej komnate a nikomu neotváral. Merlin sa s ním napokon rozprával cez dvere. Kráľ mu roztraseným hlasom tvrdil, že po meste sa plazí niečo, čo mení podobu. Raz je to živý koberec, inokedy čosi, čo pľuje kyselinu. Brata považoval za mŕtveho a dvere nechcel otvoriť nikomu. Merlin mu preto s pokojným svedomím zaklamal, že je pri nich úplne sám.

Družina zvolila lesť. Kým jedni zamestnávali Korboza pri hlavných dverách, druhí sa tajným vchodom z trónnej siene dostali do kráľovskej komnaty. Vystrašeného kráľa sa podarilo upokojiť a ukázalo sa, že Nerkli žije. Korbozova úzkosť však nebola výmyslom. Po chodbách Gnómgardu naozaj čosi chodilo.

Prehľadali haly, dielne aj tmavé kúty, v ktorých sa krčili vyľakaní gnómovia. Napokon to našli v sklade. Na prvý pohľad obyčajná truhlica, na druhý tlama plná zubov. Mimik. Boj bol krátky a tvrdý. Oscarova sila a dobrá súhra družiny ho zložili skôr, než stihol kohokoľvek zožrať.

Vďační králi im vydali vynálezy, pre ktoré prišli, a Merlin si odniesol hodinový amulet, jemne tikajúci gnómsky zázrak. V ten deň získal aj jeden z vysielacích kameňov a tešil sa z neho ako dieťa z novej hračky. Počas cesty si však všimol ešte jednu vec. Helrixen nosila pri sebe malú krabičku a starostlivo ju skrývala pred zrakmi ostatných. Merlin sa jej na ňu chcel opýtať. Vždy sa však našiel dôvod odložiť to na inokedy, a tak otázka zostala nevyslovená.
`
  },
  {
    cislo: "Kapitola piata",
    nazov: "Tábor, ktorý zmĺkol",
    obrazky: [
      { subor: "obrazky/k05a.jpg", popis: "Ankhegovia z podzemia", poOdseku: 4 },
      { subor: "obrazky/k05b.jpg", popis: "Goblin so zelenými očami", poOdseku: 7 }
    ],
    text: `
Návrat z Gnómgardu oslavovala družina v hostinci. Merlin oslavoval po svojom: odobral sa na izbu so štyrmi pivami naraz a podlaha sa pod ním potom chvíľu hojdala. Spal však ako neviniatko. Ráno im starosta Herbert vyplatil päťdesiat zlatých za gnómske vynálezy. S úsmevom, aký sa veriteľom nepáči, im hneď ponúkol ďalšiu prácu, tentoraz za sto.

Pred Bartenovým proviantom ich čakal voz plný zásob na celý mesiac a v záprahu vôl menom Vincent. Zásoby mali odviezť do drevorubačského tábora, ktorý viedol Herbertov brat. Drevo bolo v tých časoch vzácnejšie než kedykoľvek predtým. Sopka Hotenow vybuchla a zničila Neverwinter, ktorý sa teraz pomaly dvíhal z popola. Po ceste sa dozvedeli aj o Sokolovom loveckom zámočku, bezpečnom mieste uprostred lesa. Ešte nedávno ten les sužovali goblini z kmeňa Cragmaw.

Cesta trvala dva dni. Jej najväčším nepriateľom bol diviak, ktorého rozumne odohnali. Merlin si po ceste privolal veveričku a kúzlo sa mu vydarilo tak, ako sa vydarí raz za celý život. Veverička skutočne prišla, chvíľu si ho premeriavala, a potom sa vyšplhala päť stôp vysoko na strom, kde aj zostala. Helrixen ho pre istotu zhodila na zem so slovami, že ho aj tak nikto nechce. Merlin to považoval za hlboko nespravodlivé.

Tábor ich privítal mŕtvym tichom. Nepočuli sekery ani piesne drevorubačov, len vietor v korunách stromov. Na zemi sa černali škvrny zaschnutej krvi. Keď začali opatrne prehľadávať okolie, zem sa pod nimi pohla. Z hliny sa vyhrabali obrovské tvory s pancierom a kusadlami ostrými ako kosa. Ankhegovia útočili zo zálohy, mizli pod zemou a pľuli kyselinu. Družina bojovala chrbtom k chrbtu, kým sa posledné monštrum nezvalilo v kŕčoch.

To najhoršie však prišlo až po boji. Helrixen si v piesku všimla stopy po telách, ktoré niekto ťahal po zemi. Drevorubačov, ktorí tu pracovali, odvliekli ankhegovia do svojich tunelov.

Jediná nepoškodená budova skrývala posledného živého. Za barikádou sedel Tibor Vestička, správca tábora a starostov brat, okrúhly ako on a vystrašený ešte viac. Porozprával im, že sa v okolí nedávno objavili poloorkovia, ktorí prichádzali od východu. Podľa neho mohli stáť za náhlym príchodom ankhegov aj za tým, čo sa dialo v Zelenom lese. Po krátkom zjednávaní im sľúbil stodvadsaťpäť zlatých, ak celú vec vyriešia. Zásoby mu nechali pred dverami a poradili mu, aby sa znova zabarikádoval. Ráno sa vydali na východ popri rieke.

Po dlhom putovaní narazili na dvojicu hobgoblinov. Helrixenin šíp preletel cez polovicu lesa a Freyove horiace ruky dokončili zvyšok. Bolo to rýchle a nepekné. Vtom si v tráve všimli drobnú postavu. Bol to goblin, ale nie obyčajný. Oči mu žiarili chorobne zeleným svetlom a rovnaké svetlo vychádzalo z noža v jeho pošve. Snažili sa z neho niečo dostať, no on poznal iba jedno slovo a kričal ho stále dookola: „PERIL! PERIL! PERIL!“ Netrvalo dlho a v mukách zomrel. Merlin si vzal jeho meč. To zvláštne slovo však zostalo v lese visieť ako zlé znamenie.
`
  },
  {
    cislo: "Kapitola šiesta",
    nazov: "Pod Sokolovou strechou",
    obrazky: [
      { subor: "obrazky/k06a.jpg", popis: "Príchod k Sokolovmu zámočku", poOdseku: 0 },
      { subor: "obrazky/k06b.jpg", popis: "Kŕdeľ stríg", poOdseku: 4 }
    ],
    text: `
Noc sa do lesa vkrádala rýchlejšie, než by si želali. Za kamenným mostom cez úzku rieku sa z hmly vynoril opevnený dvor. Hlavná dvojpodlažná budova z dreva a kameňa mala strmú strechu a vedľa nej sa týčila hranatá veža zo sivého kameňa. Okolo sa ťahala drevená palisáda, dosť vysoká na divú zver, no nie na armádu. Pri dubových dverách vrátnice visel zvon. Bol to Sokolov lovecký zámoček.

Otvoril im sluha Pel a uviedol ich do hlavnej siene. Na stenách tam namiesto jelenieho parožia viseli orkské hlavy, vystavené ako trofeje. Majiteľ domu, Sokol, ich pohostil a nechal ich vyspať sa v suchu. Jeho pohostinnosť však mala svoju cenu. Rozprával o klane Mnohošípov, ktorý sa po jeho krajine potĺkal čoraz častejšie, a o búrkach, ktoré sa objavovali častejšie, než by bolo prirodzené. Desať míľ na juhovýchod vraj stojí stará fara, v ktorej sa usadili orkovia. Ak ju vyčistia, odmení ich elfími čižmami. Družina súhlasila bez veľkého váhania.

Ráno ich čakala správa, ktorá ich zarazila viac než akýkoľvek ork. Helrixen zmizla. Jej lôžko bolo prázdne, nikto ju nevidel odchádzať a nezanechala po sebe ani slovo. Elfka, ktorá v hostinci vo Fendeline družinu založila, sa vytratila ako hmla nad riekou. Na pátranie nemali čas. Sokola poprosili, aby ju za nimi poslal, ak sa vráti, a s tromi dávkami jedla v batohoch vyrazili.

Po piatich míľach sa z hmly vyrojil kŕdeľ stríg. Tieto tvory vyzerajú ako prerastené komáre s nôžkami ako klepetá, štyrmi krídlami a ihlovitým zobákom, ktorým sa zahryznú do obete a cicajú jej krv. Jedna striga je odporná, celý kŕdeľ je smrteľný. Merlin si ich neskôr starostlivo zapísal do svojho bestiára.

Našťastie mal Frey dobrý deň. Zdvihol ruky a jeho mágia rozmetala strigy jednu po druhej. Sedem padlo pod jeho kliatbami, ôsma pod Oscarovou zbraňou. Zvyšok cesty prešiel bez prekážok. Napokon sa pred nimi z lesa vynorila stará fara, zahalená do ticha, ktoré pripomínalo zadržaný dych pred búrkou.
`
  },
  {
    cislo: "Kapitola siedma",
    nazov: "Fara Búrkového pána",
    obrazky: [
      { subor: "obrazky/k07a.jpg", popis: "„KLOP, KLOP.“", poOdseku: 3 },
      { subor: "obrazky/k07b.jpg", popis: "Barikáda za tajnými dverami", poOdseku: 8 }
    ],
    text: `
Bolo pravé poludnie, no na zahmlenej čistine to nebolo poznať. Fara stála na kamenných základoch uprostred lesa, drevená, rozpadnutá a zarastená brečtanom. Okolo nej sa ťahali záhony tekvíc takých krásnych, že by sa za ne nemusel hanbiť žiaden jarmok, a medzi nimi sa pásli divé svine. Nad vchodom visel balkón a do dvojitých dverí bola vyrezaná diviačia hlava. Všetko pôsobilo opustene. Merlin vyčaroval z lesa rev medveďa, ktorý tam nebol, a svine sa rozpŕchli na všetky strany. Frey medzitým pragmaticky nazbieral z tekvíc semienka, pretože aj hrdina musí niečo jesť.

Oscar s Merlinom odhrnuli brečtan z okien a nazreli dnu. Uvideli poloorka s drevenou palicou, ktorý jedol čosi zhnité. Okolo neho stálo deväť stromov, ktoré do domu nepatrili, pretože boli živé. Poloork mrmlal modlitbu v orkskom jazyku a Merlin jej rozumel: „Mocný Talos! Búrka povstaň, hrmi a spaľuj! Nepriatelia padnú, blesky udria! Oheň hnevu a skazy sa blíži!“ Talos, Búrkový pán a boh skazy, zvolával svojich verných k rituálu, ktorý mal privolať búrku. Bolo jasné, že treba konať rýchlo.

Plán znel jednoducho. Frey a Merlin pôjdu hlavným vchodom, Oscar počká pri okne a na znamenie zaútočí zo zálohy. Pri prechode farou začuli z horného poschodia orkské hlasy. Minuli zarastenú studňu, z ktorej vyrastal strom, a prišli k dverám, ktoré už dávno neexistovali. Zostal z nich iba prázdny rám. Frey vyzval Merlina, nech zaklope. Merlin nezaváhal ani na okamih. Kladivom trikrát udrel do rámu neexistujúcich dverí a hlasno, zreteľne oznámil: „KLOP, KLOP.“

Boj vypukol okamžite. Oscar sa vrhol do miestnosti a jedným kolotočom zoťal štyri stromy naraz. Padol aj poloork, ktorý mal na zápästí tetovanie troch bleskov. Rovnaké tri blesky boli nakreslené aj na podlahe. Bol to znak Talosa. Pri mŕtvom našli mapu so Sokolovým zámočkom, farou a akýmsi monumentom. Merlin si vzal jeho drevenú palicu, hoci nevedel, na čo slúži.

V ďalšej miestnosti stáli staré knižnice s elfskými knihami. Medzi nimi Merlin objavil vrecúško prachu zneviditeľnenia. Keď si s Freyom vzali po jednej knihe, jedna z nich čírou náhodou otvorila tajné dvere. Viedli na poschodie do pánskej spálne, odkiaľ pokračovali ďalšie dvere neznámo kam.

Frey sa prihlásil ako dobrovoľník. Vraj bol zo všetkých najmenej nápadný, čo je pri jeho červeno-zelenom odeve pozoruhodné tvrdenie. Prach ho urobil neviditeľným a do vrecka dostal vysielací kameň. Hneď za dverami uvidel strigy visiace zo stropu ako netopiere. Okamžite to cez kameň nahlásil a štyrmi slovami minul jedinú správu, ktorú kameň v ten deň dokázal preniesť. To však Frey nevedel. Pokračoval v prieskume a horlivo do kameňa hlásil každý nový objav, každé dvere a každý krok. Kameň mlčal ako hrob. Oscar sa zatiaľ pohodlne usadil na posteli a Merlin zápasil s kozubom, obaja neviditeľní a obaja v blaženej nevedomosti.

Frey sa dostal až do poslednej miestnosti. Sedelo v nej sedem orkov a jeden z nich ho takmer prezradil. Nasledovala chvíľa nemúdrych činov, na ktoré Frey neskôr radšej nespomínal. Sťažka sa vrátil k ostatným práve vo chvíli, keď kúzlo neviditeľnosti vyprchalo.

Strigy neváhali ani okamih. V mračne krídel sa hrnuli na nich a cicali krv všade, kde sa dalo. Trojica sa zabarikádovala za tajnými dverami. Oscar predvádzal s dverami všetky triky, aké poznal, Merlin strieľal cez škáry a Frey prepadol čistej, vznešenej hystérii. Za dverami bzučalo a škrabalo a nikto nevedel, kto vydrží dlhšie.
`
  },
  {
    cislo: "Kapitola ôsma",
    nazov: "Cudzinka z hmly",
    obrazky: [],
    text: `
Dlhšie vydržali strigy. Keď sa prvé dosky barikády začali lámať, trojica sa rozhodla pre jediné, čo jej zostávalo. Prerazili si cestu von a utekali do lesa, kým im sily stačili. Zastavili sa až hlboko medzi stromami, zadýchaní, zakrvavení a bez nádeje. Fara zostala v rukách nepriateľa, Helrixen bola preč a na ďalší boj nemali silu. Prvý raz od Fendelinu si mysleli, že sú stratení.

Vtom sa medzi stromami pohla postava. Kráčala pokojne a bez strachu, štíhla, s lukom na chrbte a dlhými vlasmi. Zďaleka vyzerala ako elfka a srdcia všetkých troch poskočili. Helrixen sa vrátila! Postava sa však priblížila a radosť vystriedalo prekvapenie. Nebola to Helrixen. Pred nimi stála neznáma elfka s hnedými vlasmi zapletenými do vrkoča a s jastrabom na pleci.

„Volám sa Thalia,“ povedala a jastrab na jej pleci si ich zvedavo premeral. „A toto je Orrin.“ Prichádzala z drevorubačského tábora. Poslal ju Tibor Vestička, ktorý jej porozprával o všetkom, čo sa v lese dialo, aj o trojici dobrodruhov, ktorí sa vybrali na východ. Družina sa predstavila a pri malom ohni sa rozprúdil rozhovor. Rýchlo sa však stočil k tomu, čo ich čakalo doslova za chrbtom. Fara stála len kúsok odtiaľ a orkovia v nej boli stále nažive.

Dohodli sa, že orkov musia vylákať von a pobiť jedného po druhom. Na lákanie mali odborníka. Keď sa opatrne priblížili k fare, Frey, či už chtiac alebo nechtiac, zakričal tak, že ho počul celý les. Orkovia vybehli z budovy ako sršne z rozbitého hniezda.

Strhol sa veľký boj a od začiatku nebol vyrovnaný. Orkovia boli silní a rozzúrení a jeden hrdina za druhým padal do trávy. Úprimne povedané, v ten deň mohol príbeh Orkobijcov aj skončiť. Freyovi sa však v poslednej chvíli podarilo zneviditeľniť. Ležal bez pohnutia, kým orkovia neprestali hľadať a nestiahli sa späť do fary. Potom sa doplazil k svojim druhom a jedného po druhom ich vytrhol z náruče smrti.

Bolo jasné, že potrebujú lepší plán. Fara bola pre orkov pevnosťou a v otvorenom boji pri nej nemali šancu. Napadlo ich preto vylákať orkov ďaleko od ich úkrytu, až k Sokolovmu zámočku. Tam im mohol pomôcť Sokol so svojimi ľuďmi a hradbami.

Lesť vyšla. Orkovia sa dali vylákať a prenasledovali družinu lesom až k zámočku. Skôr než stihli zavolať Sokola, naskytla sa im však príležitosť, akú nemohli prepásť. Orkovia sa roztiahli, unavení a neopatrní, a družina udrela. Tentoraz boli na rade oni a ani jeden ork z toho lesa neodišiel.

Noc strávili v Sokolovom zámočku. Pri večeri sa od pána domu dozvedeli, že ich práca sa ešte neskončila. Orkovia, ktorí sužovali jeho krajinu, mali kedysi základňu v Icespire Hold, vysoko v horách. Kňazi z fary boli s nimi spojení a chystali temný rituál v Hromovom kruhu, neďaleko odtiaľ. Ak sa im podarí, nad celým krajom sa rozpúta búrka, akú nikto nepamätá. Ráno sa preto Orkobijci, ako sa čoskoro začali nazývať, vydali smerom k Hromovému kruhu.
`
  },
  {
    cislo: "Kapitola deviata",
    nazov: "Diviačie srdce",
    obrazky: [
      { subor: "obrazky/k08a.jpg", popis: "Pasca s diviačím srdcom", poOdseku: 1 },
      { subor: "obrazky/k08b.jpg", popis: "Yargaš a neviditeľný zlodej", poOdseku: 5 }
    ],
    text: `
Les smerom k Hromovému kruhu bol iný než ten, ktorý poznali. Stromy stáli tesnejšie, vzduch bol ťažký a z diaľky sa ozývalo dunenie, hoci obloha nad nimi bola zatiaľ jasná. Neprešli ani hodinu, keď Thalia zdvihla ruku a zastavila ich. Uprostred chodníka ležala magická pasca. V jej strede na plochom kameni pulzovalo diviačie srdce, obkolesené žiariacimi runami. Bolo to znamenie Gortoka, hoci to meno im vtedy ešte nič nehovorilo. Spoločnými silami pascu zneškodnili a srdce prestalo biť.

Netrvalo dlho a v diaľke zavyli vlci. Šesť šedých tieňov sa prehnalo pomedzi stromy tak blízko, že cítili ich pach. Družina sa pritisla k zemi v kroví a zadržala dych. Vlci prebehli okolo a zmizli v lese.

Pri ohorenom strome uprostred čistiny sa im však skryť nepodarilo. Zem sa pod ich nohami zachvela a z nej vyrazili korene, ktoré sa zvíjali ako hady a ovíjali sa im okolo členkov. Kým sa ich podarilo rozsekať a vymaniť sa, mali všetci odreté nohy a zrýchlený dych.

Ešte sa ani nestihli spamätať, keď sa za Oscarom z lesa vynorilo sedem orkov. Viedol ich poloork Yargaš, Talosov pustovník z Hromového kruhu. O družine vedeli všetko, aj to, čo sa stalo na fare. Vyzvonil im to jeden z pustovníkov, ktorý sa po lese pohyboval v podobe diviaka.

Yargaš sa na začiatku boja sám premenil na obrovského diviaka a v tejto podobe aj zahynul. Stihol zasadiť jediný úder klami. Frey sa medzitým zneviditeľnil a pustil sa do najodvážnejšieho vreckového zlodejstva v dejinách Mečového pobrežia. Orkom kradol liečivé elixíry spoza opaskov a priamo uprostred boja ich rozdával svojim druhom. Merlin vypil mocný lektvar, ktorý patril Yargašovi, a Oscar sa vzopäl v plnej sláve paladina. Piatich orkov naraz zachvátil strach.

Nad Hromovým kruhom sa medzitým zbiehali mračná. „Yargaš je mŕtvy!“ zakričal jeden z orkov. „Stiahnime sa! Už to začalo, nemá zmysel bojovať. Osud ich aj tak dostihne.“ Traja sa dali na útek. Jedného sa pokúsil zastaviť Merlin. Chvíľu sa pretláčali, kto koho zhodí na zem, až kým sa orkovi nevrhol k tvári Orrin a Thalia ho nedorazila. Ďalšieho neviditeľný Frey jednoducho podkopol, až sa natiahol do machu. Oscar sa za utekajúcimi rozbehol tiež a zjavne sa rozhodol, že kladivo použije až ako poslednú možnosť. Po jednom orkovi hodil ľahké kladivo, po druhom štít. Keby mohol, hodil by po nich aj topánky.

Posledného orka chytili živého a trochou klamstva z neho dostali, čo vedel. Talosových pustovníkov bolo päť. Jeden žil na fare, traja v Hromovom kruhu, medzi nimi aj Yargaš, a posledný v Búrkovej veži severne od Leilonu. Potom už ork hovoril len o búrke. „Aj tak sa nevyhnete tomu, čo je dané!“ zasyčal, skôr než naposledy zavrel oči.

Kým zbierali korisť, nad lesom zahrmelo prvý raz. Nebolo jej veľa, no všetko hovorilo o tom, komu orkovia slúžili. Našli hrstku mincí, striebornú sošku diviaka, amulet s vypreparovaným prasačím kopytom a koženú zbroj s kapucňou z diviačej hlavy, ktorá v boji pôsobila desivo. Každý z družiny mal teraz pri sebe elixír alebo dva. Mohli ich potrebovať skôr, než si mysleli.
`
  },
  {
    cislo: "Kapitola desiata",
    nazov: "Hromový kruh",
    obrazky: [
      { subor: "obrazky/k09a.jpg", popis: "Príchod Gortoka", poOdseku: 4 },
      { subor: "obrazky/k09b.jpg", popis: "Pád kamenného oblúka", poOdseku: 5 }
    ],
    text: `
Ráno o desiatej stáli stále pri ohorenom strome. Búrka v diaľke silnela a začínalo popŕchať. Mŕtvych orkov pozbierali, vyzliekli a poukladali k stromu. Potom ich spálili, aby ich les nemusel tráviť sám. Ich zbrane, osem obojručných sekier, osem oštepov a päť brnení, ukryli neďaleko pod iným stromom. Boli poškodené, no zlato je zlato a na spiatočnej ceste sa po ne chceli vrátiť.

Hromový kruh stál na kopci vysokom dvadsať sáhov. Na jeho vrchole sa proti čiernej oblohe týčil kruh kamenných oblúkov. Pršalo a blesky trhali nebo na kusy. Medzi kameňmi tancovali dvaja poloorkovia spolu s vetváčmi, živými drevami s pažami ako konáre. V strede kruhu ležal mŕtvy jeleň. Rituál sa už začal.

Práve tam, na úpätí kopca, si družina dala meno, ktoré jej zostalo: Orkobijci. Plán mal dve polovice. Oscar s Merlinom mali nepriateľov odlákať, Frey s Thaliou prekaziť rituál. Merlin sa, nie po prvý raz v tomto príbehu, ocitol na nesprávnom mieste v nesprávny čas. Udrel doňho blesk a takmer ho zabil na mieste. Thalia sa medzitým postavila pred stromové bytosti a zakričala: „Hej, poďte sem, vy paličky!“ Paličky prišli.

Rituál sa zastaviť nepodarilo. Uprostred kruhu sa niečo zvírilo a z búrky vystúpil Gortok, obrovský diviak, ktorému po štetinách behali blesky. Prvé, čo urobil, bolo, že roztrhal vlastného vyvolávača, Talosovho pustovníka, ktorý ho privolal. Frey sa udatne rozhodol pre strategický ústup na najväčšiu možnú vzdialenosť. Pri behu zakopol o tajný poklop ukrytý v tráve a neúmyselne odhalil skrýšu, ktorá tam čakala celé roky.

Oscar, Thalia a Merlin medzitým vymysleli plán. Thalia s Oscarom zviazali Gortokovi nohy povrazom a Merlin sa mu postavil do cesty, aby ho vylákal ku kamennému oblúku. Diviak sa rozbehol, potkol sa o povraz a hlavou narazil do kameňa. Oblúk, starý ako sám kopec, sa zakýval a zrútil. Obrovský kameň dopadol presne tam, kam mal, a Gortokovi rozdrvil hlavu. Bytosť z búrky sa rozplynula ako dym a na mokrej tráve po nej zostali len tri vylámané zuby.

Búrka sa potom pomaly uťahovala. Orkobijci stáli na vrchole kopca, premoknutí, ohorení a ešte stále živí. Pod kopcom sa černali vchody do jaskýň, no na ne už nemali silu. Vrátili sa radšej k poklopu, ktorý objavil Frey. Pod ním našli malú skrýšu a v nej amulety v podobe zvierat, vyrezávané s takou zručnosťou, že sa zdalo, akoby sa hýbali. Rozdelili si ich medzi sebou. Potom si sadli pod kamene, ktoré ešte stáli, a čakali na ďalšie ráno.
`
  },
  {
    cislo: "Kapitola jedenásta",
    nazov: "Hviezdy nad lesom",
    obrazky: [
      { subor: "obrazky/k10a.jpg", popis: "Príbehy pri ohni pod kométou", poOdseku: 1 },
      { subor: "obrazky/k10b.jpg", popis: "Zranený kentaur Xanth", poOdseku: 6 }
    ],
    text: `
Po búrke prišla jasná noc. Družina zapálila oheň v závetrí kamenného kruhu a nad nimi sa rozprestrela obloha taká hviezdnatá, akú vidno len po daždi. Dlho nikto nehovoril. Potom sa ticho prelomilo a pod hviezdami nad Hromovým kruhom si po prvý raz rozpovedali, kto vlastne sú.

Začal Frey. Jeho dedo mu kedysi rozprával, že v deň, keď sa narodil, sa na oblohe zjavila červená kométa. Vraj to bol padlý anjel, ktorý sa zrútil z nebies. Frey odvtedy veril, že je predurčený na niečo veľké. Na severe krajiny zabil zemana, v ktorom podľa vlastných slov videl čisté zlo, a odvtedy uteká pred trestom. Fendelin mal byť len zastávkou na ceste k väčšiemu cieľu. Keď sa ho spýtali, aký ten cieľ je, pozrel sa do plameňov a celkom vážne povedal, že by sa rád stal kráľom. Najskôr asi v Letohrade. Nikto sa nezasmial, a to bolo možno najznepokojivejšie zo všetkého.

Thalia rozprávala tichšie. Jej príbeh bol smutnejší, než by človek čakal od elfky, ktorá stromy volá paličkami. Aj ona prišla o niekoho blízkeho a aj za jej stratou stáli orkovia. Viac nepovedala a nikto sa nevypytoval. Stačilo to, ako sa pri tých slovách dívala do tmy.

Merlin ju počúval veľmi pozorne. Na padajúcich anjelov neveril, ale v tú noc začal pripúšťať, že osud možno skutočne existuje. Jeho minulosť sa totiž Thaliinej podobala až príliš. Aj jemu orkovia zabili veľmi blízkeho človeka. Navonok tvrdil, že je s tým vyrovnaný, no jeho činy hovorili niečo iné. Veril, že jeho poslaním je vyhubiť každého jedného orka a zbaviť svet bytostí, ktoré vedia iba drancovať a zabíjať. Stopy minulosti ho priviedli až na Mečové pobrežie, kde sa podozrivo hemžili príslušníci klanu Mnohošípov.

Oscar mlčal. Pokojne si vypočul všetky tri príbehy, prihodil do ohňa polienko a pohladil si bradu. Jeho minulosť zostala ukrytá pod ňou aj v tú noc.

Ráno sa vrátili do Sokolovho zámočku a odtiaľ sa vydali k drevorubačskému táboru. Ešte pred polovicou cesty si Merlin všimol krv na zemi, na kríkoch aj na konároch. Stopa ich zaviedla hlbšie do lesa na malú čistinku. Pod jedným zo stromov tam ležal tvor so štyrmi nohami a dlhým chlpatým chvostom, napoly kôň a napoly muž. Zranený kentaur.

Volal sa Xanth. Postavili okolo neho tábor a Merlin s Thaliou sa vybrali na lov. Merlin sa z neho vrátil skôr ako zberateľ, so zeleninou a ovocím, ale bez mäsa. Xanth smeroval k Dračej mohyle, kde si chcel nájsť nový domov. Ten starý mu zničili orkovia a Talosovi vyvolávači. Keď sa ho opýtali, kde presne žil, ukázalo sa, že to bol Hromový kruh. Orkobijci mu rozpovedali, čo sa tam stalo, a že orkovia ani pustovníci tam už nie sú. Kentaur dlho mlčal. Napokon sa rozhodol, že sa vráti a pokúsi sa nájsť svojich bratov zo stáda. Pre raz to bola dobrá správa, ktorú družina niekomu priniesla.

V drevorubačskom tábore ich čakal Tibor, namyslený a bezradný zároveň. Merlin si od neho vzal zmluvu o vyplatení zákazky a tovar mu neodovzdal, kým sa nedohodnú. V tábore našli aj stopu draka, obriu a ohorenú. Tibor ho vraj videl na vlastné oči a drak sa ho pokúšal vyňuchať. Napokon podpísali zmluvu, podľa ktorej im Tibor vo Fendeline doplatí päťdesiattri zlatých zo stodvadsiatich piatich, ktoré im dlhoval. Po večeri, ktorá tentoraz nepatrila k najchutnejším, sa uložili na spánok. Čakala ich dvojdňová cesta do Fendelinu a spolu s nimi mal cestovať aj jeden otravný, okrúhly Vestička.
`
  },
  {
    cislo: "Kapitola dvanásta",
    nazov: "Víno v Roklišskom hrade",
    obrazky: [
      { subor: "obrazky/k11a.jpg", popis: "Budenie Oscara", poOdseku: 2 },
      { subor: "obrazky/k11b.jpg", popis: "Kultisti vo vinnom sklade", poOdseku: 8 }
    ],
    text: `
Cesta lesom do Fendelinu sa vliekla ako Tiborove reči. Merlin s Freyom ulovili srnku a večer pri ohni sa Tibor rozhovoril. Rozprával o Pánskej jednote, spolku najväčších miest Mečového pobrežia, ktorý vyslal z Letohradu do Fendelinu muža menom Sildar Zimohrad. Sildar tam mal založiť vyslanectvo a dať veci do poriadku. Vraj trénuje mladých a za dedinou postavil novú strelnicu. Pred rokom sužovali Fendelin Červené plášte, no to je už minulosť. Drevorubačský tábor dodáva drevo do Letohradu a Letohrad na oplátku pomôže Fendelinu, keď bude v núdzi. Tibor sám chcel na staré kolená bývať v zámku vo Fendeline, opraviť ho a žiť tam ako pán. Nikto mu to nevyhováral.

Ráno o šiestej, v zimnom šere, vstal prvý Merlin a zobudil Freya, ktorý bol zvyknutý skôr na postele než na mach. Frey s Thaliou potom budili Oscara. Trvalo to dvadsať minút kopania a búchania, kým sa trpaslík pohol. Bol chorý, a tak sa viezol na voze medzi zásobami a sníval o teplom pive.

Orrin z výšky zbadal čosi, čo im z cesty unikalo. Len štvrť hodiny od nich sa z lesa týčili kamenné veže. Bol to hrad Cragmaw, ktorý miestni volajú Roklišský hrad. Oscar a Frey sa ho vybrali preskúmať. Merlin s Thaliou medzitým piekli mäso, pretože Thalia chcela Freyovi dokázať, že nie je zbytočná. Ich nedávna hádka sa ešte celkom nevyparila.

Merlin pri ohni nespúšťal oči z voza. Zásoby sa mu už nejaký čas zdali podozrivo tenké a teraz pochopil prečo. Tibor, ktorý sa tváril, že spí, potajomky siahal do vriec a ujedal z ich jedla, akoby patrilo jemu. Gnóm ho prichytil s plnými ústami. Tibor sa začervenal, zamrmlal čosi o slabosti a zvyšok večera sa vriec ani nedotkol.

V hrade narazili Oscar s Freyom na gricka, červovitého tvora s chápadlami okolo hlavy a zobákom v ich strede. Po boji našli zvitok so zvláštnym znakom. Rovnaký znak nosili na brneniach aj mŕtvi goblini, ktorí ležali v hradných chodbách. Znak mal zrejme magický pôvod, a tak bude treba vyhľadať nejakého mága. Medzi troskami objavili aj malý poklad. Za ním sa do tmy zvažovali schody, zatarasené trámami a kameňmi.

Na druhý deň sa k hradu vrátili všetci. Najprv museli uvoľniť cestu. Dvadsať minút ťahali a odvaľovali trámy, kým sa schodisko otvorilo. Dvere na jeho konci odomkli kľúčom, ktorý medzi troskami našla Thalia. Za nimi sa nachádzal vinný sklad, a zjavne nie opustený. Na zaprášených fľašiach Dračieho červeného boli otlačené čerstvé prsty. Niekto tu bol, a možno tu ešte stále je. V bedničke ležali mesačné slivky, ktoré rastú iba v noci pod mesiacom, a zelené tŕnisté jablká. Frey si strčil do tašky tri fľaše vína.

Podzemie bolo bludiskom chodieb a miestností. Družina preskúmala aj záchod a pri tej príležitosti viedla odbornú debatu o tom, čo sa v ňom nachádza. Potom Frey začal na Merlina zvyšovať hlas. Bolo to zbytočné a hlavne hlasné.

Krik vylákal najmenej troch dračích kultistov z Hromostromu. Družina sa z toho vykecala, ako sa len dalo. Frey pritom omylom rozbil jednu fľašu, na ktorej štítku stálo Zelené z Hromostromu, a tak radšej rýchlo zmizli von. Keď sa obzreli, v okne hradu stál jeden z kultistov a hľadel za nimi. V podzemí za sebou nechali aj zvláštnu studňu, ktorá žiarila zeleno-modrým svetlom a o ktorej zatiaľ nevedeli nič.

Oscarovi na voze všetko vysvetlili. Cestovali až do večera, kým nedošli na kraj lesa. Noc bola chladná a do Fendelinu im zostával už len jeden deň.
`
  },
  {
    cislo: "Kapitola trinásta",
    nazov: "Deň vo Fendeline",
    obrazky: [
      { subor: "obrazky/k13a.jpg", popis: "Na farme tety Olšovej", poOdseku: 9 }
    ],
    text: `
Na poludnie sa dostali na Trojkaneckú stezku. Cestou sa rozprávali o tom, čo bude, keď dorazia do Fendelinu, no jasno v tom mali len Thalia a Merlin. Frey si s láskou prezeral posledné dve fľaše, Letohradské biele a Dračie červené, a plánoval, za koľko ich predá. Oscar o svojej minulosti prezradil len toľko, že sa kdesi čosi stalo a že tam už nie je vítaný. Ktosi si spomenul, že Sokol je známy vinár, čo vysvetľovalo mnohé.

Vtom sa za nimi ozval dupot. Okolo nich v plnom cvale preletel rytier s erbom troch vločiek na modrom poli, erbom Letohradu. Ani sa neobzrel a zmizol smerom k mestu. O šiestej večer dorazili do Fendelinu.

U Bartenovho proviantu bolo už zatvorené, no Elmar Barten tam ešte bol. Vrátili mu voz aj vola Vincenta, ktorý bol možno najspoľahlivejším členom celej výpravy. Potom sa prvýkrát stretli so Sildarom Zimohradom. Večer sa stal malý zázrak: Herbert Vestička ich pustil k sebe domov. Nie ku kľúčovej dierke, ale skutočne dnu.

Tibor rozpovedal o svojom stretnutí s drakom a Herbert im vyplatil dvadsaťsedem zlatých. Ďalších dvadsaťšesť im sľúbil, keď z Gnómgardu prinesú magický predmet na boj s drakom, a za doručenie zásob pridal sto. Zvyšok im mal vysvetliť Sildar. V hostinci u Kameníka si objednali dve pivá, štyri poháre na víno, tri sliepky a štyri izby. Frey zaplatil dva zlaté, aby smeli piť vlastné víno, a Oscar sa za neho tak hanbil, že mu jednu vrazil. V tú noc všetci pocítili, ako v nich rastie sila.

Ráno sa každý vybral inou cestou. Frey si vzal vodu a s ťažkou hlavou vyšiel von. Na námestí pomohol žobrákovi, starému elfovi s vozíkom, ktorý predával jablká zo sadu za dedinou. Merlin si medzitým prisadol k raňajkám manželského páru. Jareth pracoval v bani aj v lese a starostu nemal rád. Jeho žena Sariel ho zakaždým zastavila, keď sa chcel rozpovedať o politike. Oscar si dal raňajky s pivom a Thalia sa vytratila neznámo kam.

Hostinský Tobi Kamenník im vymenoval, kto v dedine potrebuje pomoc. Bol to starosta, Sildar, Garaela, istý ujo pri sade a pán v hostinci, ktorému sa stratila krava menom Petúnia. Frey sa medzitým pokúsil zapriadať rozhovor so ženami pri vedľajšom stole. Vyplašil ich tak dôkladne, že ho začali považovať za úchyla. Družina sa zhodla, že pomôže dedine s drakom a starostovi so všetkým ostatným. Oscar na znak súhlasu urobil rukami zvláštne gesto a privolal ducha kozy.

U Bartena si prezreli elixíry a Merlin mu predal Granocovu palicu za dvanásť zlatých. V obchode Leví štít predali orkskú výzbroj pani Line Šedivej. Frey ju pri tom očaroval kúzlom a dohodol si s ňou rande na pozajtra. To bol problém, pretože kúzla vyprchajú. Merlin situáciu zatiaľ zachránil. Presvedčil Linu, že Frey to všetko robil len z lásky, aby si ju získal. Lina to zatiaľ prijala.

V Hornickej zmenárni ich privítala žena s ostrým hlasom, Halia Trnistá. Vymenili u nej korisť za zlato a Merlin odtiaľ odchádzal s pocitom, že sa sem musí neskôr vrátiť sám. Prečo, to zatiaľ nevedel nikto.

Frey sa medzitým zatúlal na farmu, kde gazdovala malá hobitka Kvelinda Olšová so synom Kapríkom a jediným koňom na prácu. Pomáhal jej trhať burinu a pritom sa jej radil, ako slušne odmietnuť Linu. Ona o Sildarovi hovorila len dobre, ako o milom pánovi, ktorý verbuje mladých a stavia obranu dediny. Neskôr prišli aj ostatní. Keď Olšová zbadala Thaliu, rozjasnila sa jej tvár. Poznali sa, Kaprík sa tešil a Thalia sa usmievala tak, ako ju družina ešte nevidela. Všetci potom spolu okopávali zemiaky. Teda takmer všetci. Oscar sa iba prizeral.

Oscar totiž medzitým vypátral muža, ktorému ušla krava. Volal sa Irden a bol sluhom na statku pri Zaječí. Petúnia bola pre jeho pána nenahraditeľná a stratila sa pred týždňom. Ak ju nájdu, môžu si od jeho pána kúpiť kone. Do Zaječí to však bolo niekoľko dní cesty a čas sa krátil. Teta Olšová im ponúkla svojho koňa. Thalia protestovala, pretože nechcela, aby sa mu niečo stalo, no Olšová jej dôverovala a koňa im požičala aj tak.
`
  },
  {
    cislo: "Kapitola štrnásta",
    nazov: "Znak na koži nepriateľa",
    obrazky: [
      { subor: "obrazky/k12a.jpg", popis: "Facka pred Levím štítom", poOdseku: 3 },
      { subor: "obrazky/k14b.jpg", popis: "Rovnaké tetovanie", poOdseku: 7 },
      { subor: "obrazky/k14c.jpg", popis: "„Kde je Thral?!“", poOdseku: 12 }
    ],
    text: `
Sildar Zimohrad ich prijal vo svojej pracovni na radnici. Rozložil pred nimi nákres balisty, obrovskej kuše na kolesách, ktorú bolo treba vyzdvihnúť v Gnómgarde a dopraviť do dediny. Mal pre nich aj druhú úlohu. V Mečovom pohorí, medzi trpasličími vykopávkami a Gnómgardom, stojí stará opustená pevnosť zvaná Sekírová tvrz. Treba ju vyčistiť, aby sa v nej Fendelinčania mali kam ukryť, keď príde najhoršie. Ponúkol za to stopäťdesiat zlatých a mapu, ktorú si vzal Frey.

Cestou do hostinca dostal Frey od ostatných dôraznú prednášku o rande a o dobrom mene. Ak svoj sľub nedodrží, dozvie sa to celá dedina. V hostinci Thalia po prvý raz siahla po tvrdom a Oscar prehral v kockách pätnásť zlatých.

Frey sa zatiaľ vybral kúpiť pre Linu víno, aby neprišiel s prázdnymi rukami. V Levom štíte však nikto neotváral. Klopal raz, klopal druhý raz, potom prešľapoval pred dverami ako školák. Zvony odbili piatu. Vtom sa vzadu zabuchli dvere a spoza rohu vyšla Lina. Frey sa narovnal, nasadil najkrajší úsmev, aký mal, a začal hovoriť. Kúzlo z predchádzajúceho dňa však už dávno vyprchalo a Lina si zrazu pamätala všetko. Kým Frey dohovoril prvú vetu, vlepila mu takú facku, že sa zvalil do prachu aj s fľašou v ruke.

Rande sa napriek tomu konalo. V hostinci sedel Frey oproti Line s červeným odtlačkom dlane na líci a snažil sa tváriť, že je všetko v najlepšom poriadku. Rozhovor viazol, ticho bolo čoraz dlhšie a Lina sa dívala skôr na dvere než naňho. Zachránil ho, ako inak, Merlin. S pomocou istej ochotnej slečny z vedľajšieho stola obrátil celý večer na smiech. Frey z neho odišiel s rozbitou pýchou, ale aspoň so živou kožou.

Na druhý deň sa vydali s Irdenom do Zaječí. Statok tam patril Veľkému Alfonzovi Kalazorovi, bývalému šerifovi. Jeho farma Máslovka bola známa maslom v tvare lebiek a Petúnia bola jediná krava, ktorú mal na jeho výrobu. Máslovka leží severne od Zaječí, šesťdesiat míľ od Fendelinu. Jedného rána tam našli otvorenú bránu a po Petúnii ani stopy.

Na úsvite tretieho dňa dorazili do Zaječí, starého a poničeného mesta. Na námestí sa pásli tri neosedlané kone, ktoré nemali čo robiť tak ďaleko od domova. Merlin jedného chytil, ostatné ušli. Na koži mali vypálené písmená VAK, iniciály ich majiteľa.

Do ranča to bolo ešte niekoľko hodín. Keď doň dorazili, privítalo ich ticho a mŕtvoly. Pred domom ležali sluhovia aj orkovia. Rany na orkoch zodpovedali zbraniam rozhádzaným okolo, sluhovia sa teda bránili do posledného dychu. Alfonz, starý šedivý muž s hladko oholenou tvárou, medzi nimi nebol. Vtedy si Merlin všimol čosi, z čoho mu stuhla krv v žilách. Mŕtvi orkovia mali na koži tetovanie, presne to isté, ktoré nosil on sám.

Oscar a Thalia sa vybrali cez verandu do domu. Merlin zamieril k dvierkam do pivnice, na ktorých visela roztrhnutá reťaz so zámkou. Za nimi sa do tmy zvažovali kamenné schody. S fakľou v ruke zostupoval nadol a Frey ho nasledoval. Vtom sa dom nad nimi rozozvučal bojom. Pätnásť orkov padlo raz-dva a Orkobijci si svoje meno zaslúžili znova.

Jedného z orkov Merlin vrátil k životu, aby ho mohol vypočuť. Ork rozprával o Veľkom Thralovi, vodcovi klanu Mnohošípov. Thral a jeho klan kedysi sídlili v pevnosti na Icespire Peak. Vyhnal ich odtiaľ drak, ktorý si z pevnosti urobil brloh. Podľa orka to bola tá najzúrivejšia vec, akú kedy ork videl. Viac Merlin počuť nepotreboval. Orkovi podrezal hrdlo a od Freya si vzal vysielací kameň.

Alfonza našli živého a jeho vďaka bola veľkorysá. Frey dostal mitrilovú drôtenú zbroj, ľahkú ako hodváb a tvrdú ako skala. Po hodine hľadania našiel aj Petúniu. Pri orkoch objavili zvitok s mapou Mečového pobrežia. V horách na nej bolo zakreslené X: Icespire Peak. Drak.

Telá orkov aj obyvateľov ranča spálili a večer strávili v Alfonzovom dome. Thalia, Frey a Merlin si za päťdesiatšesť zlatých kúpili kone so sedlom a uzdou. Alfonz im daroval štyri maslá v tvare lebky a prezradil im legendu. Päť míľ južne od Zaječí stojí svätyňa Savrasa, boha veštenia a osudu. Vraj v nej leží ukrytý poklad, prinesený kedysi zo Zaječí. Mnohí ho hľadali, sám Alfonz tiež, no nikto nikdy nič nenašiel.

Cesta späť cez Zaječí trvala dve hodiny. Svätyňa stála na úpätí Mečového pohoria. Bol to starý kamenný chrám, z polovice rozpadnutý, so zvonicou na streche. A bol plný orkov. Oscar vyvalil mreže a Merlin bezhlavo zakričal: „Kde je Thral?!“ Frey naňho zreval, nech drží hubu, a pokúsil sa zoslať kúzlo. Vtedy zistil, že v novej mitrilovej zbroji čarovať nevie. Merlin chytil jedného z orkov a zopakoval otázku. Ork sa zaškeril: „Thral je tvoja nočná mora. Je všade.“ Merlin ho zabil a pred nimi sa otvorila cesta do svätyne.
`
  },
  {
    cislo: "Kapitola pätnásta",
    nazov: "Hlas Savrasa",
    obrazky: [
      { subor: "obrazky/k15a.jpg", popis: "Zlatý zvon", poOdseku: 2 },
      { subor: "obrazky/k15b.jpg", popis: "Tri vízie", poOdseku: 7 }
    ],
    text: `
Prvá skupina orkov nebola posledná. Svätyňa bola pre Mnohošípov dôležitejšia, než si mysleli, a z jej kútov sa vyrojila ďalšia skupina, potom tretia a napokon štvrtá. Boj trval dlho a bol tvrdý. Elixíry mizli jeden za druhým a Oscarov štít bol na konci posiaty ryhami od sekier. Keď padol posledný ork, Orkobijci sa ledva držali na nohách. Zvíťazili však.

Až potom vstúpili do budovy. Vo vnútri bolo ticho a šero, v ktorom sa vznášal prach stáročí. Hľadali dlho, prehľadali každý výklenok, každý kameň a každú škáru v podlahe. Poklad z Alfonzovej legendy však nebol ukrytý pod zemou, ako si všetci mysleli. Visel celý čas nad ich hlavami. Zvon na streche svätyne, na ktorý sa nikto nepozrel dvakrát, bol z rýdzeho zlata.

Na ťahanie zvona cez polovicu kraja nemali silu ani čas. Ukryli ho preto pri kozube, starostlivo ho zamaskovali a nechali ho tam na lepšie časy. Potom si ľahli k ohňu a dlho odpočívali.

V tichých múroch svätyne, kde boh osudu kedysi hovoril so svojimi veriacimi, po čase prehovoril znova. Prišli tri vízie a každá bola temnejšia ako tá predchádzajúca.

Prvá hovorila o drakovi. Ten, ktorý straší Fendelin, ktorý vyhnal orkov z Icespire Peak a ktorého stopu videli v drevorubačskom tábore, nie je obyčajný drak. Je to drak ľadový, bytosť zimy s dychom, ktorý mrazí krv v žilách.

Druhá vízia ukázala horu a v nej srdce, ktoré bilo vrastené do skaly, akoby bola hora živá. Potom sa obraz zmenil na vežu. Plakala v nej žena a prosila o pomoc. Jedinou odpoveďou, ktorej sa jej dostávalo, bol výsmech kultistov.

Tretia vízia bola najhoršia. Ukázala obyvateľov krajiny zmutovaných a pretvorených, akoby ich niekto premenil vlastným snom. Bola to vízia mindflayerov, bytostí, ktoré podľa Merlina dokážu ovládať myseľ iných tvorov. Nikto o nich nevedel viac a nikto ani nechcel vedieť viac, než bolo nevyhnutné.

Keď sa z vízií prebrali, aj Frey už veril v draka. Kto Freya pozná, vie, že to nebol malý zázrak.
`
  },
  {
    cislo: "Kapitola šestnásta",
    nazov: "Kým príde zima",
    obrazky: [
      { subor: "obrazky/k16a.jpg", popis: "Balista pre Fendelin", poOdseku: 2 },
      { subor: "obrazky/k16b.jpg", popis: "Korisť z tábora pytliakov", poOdseku: 9 }
    ],
    text: `
Zo Savrasovej svätyne sa Orkobijci vracali iní, než do nej vstúpili. Vízie im nedávali pokoj a cestou do Fendelinu sa rozhodli konať. Ak má drak prísť, dedina musí byť pripravená. Vo Fendeline preto povedali Sildarovi o všetkom, čo videli. Sildar ich vypočul a zobral to vážne. Spoločne sa dohodli, že družina vyzdvihne v Gnómgarde balistu a cestou doplní zásoby.

Prvá zastávka bola u Adabry v mlyne. Jej elixíry stáli viac, než by si želali: mocný liečivý päťdesiat zlatých, obyčajný tridsať. Na policiach mala aj elixír zvieracieho priateľstva, elixír ohnivého dychu a elixír nezraniteľnosti za stoosemdesiat. V Gnómgarde ich čakala vylepšená balista, ktorá strieľala dvakrát za kolo, a k nej štyri strely. Objednali si aj zápalné šípy, hotové do troch dní, a hneď za ne zaplatili tridsať zlatých. Gnómovia vraj mali pre nich prichystané aj ďalšie zbrane proti drakovi. Herbert im za balistu doplatil sľúbených dvadsaťšesť zlatých.

Sildar medzitým pripravoval obranu. Posielal listy do Neverwintru a Pánskej jednote, verboval mužov a na veži radnice nechal strážiť dňom i nocou. Drak už v okolí páchal škody. Zaútočil aj na Máslovku, hoci tentoraz odniesol len pár kusov dobytka. Sildar ich poprosil ešte o jednu vec. Ak opravia vyhorený dom vo Fendeline a postavia v ňom strážnu vežu, dom zostane im. Orkobijci tak po prvý raz mali miesto, ktoré mohli nazvať svojím útočiskom.

Ak sa vízie plnia po poradí, čakalo ich veľa práce. Dedina musí byť pripravená na útok draka a jej obyvatelia musia mať kam ujsť. Potom sa treba draka zbaviť. Ďalej nájsť plačúcu ženu v podzemí Roklišského hradu, preskúmať vežu na pobreží, o ktorej hovoril Sildar, a zistiť, čo je tá záhadná studňa. Napokon sa dozvedieť čosi o mindflayeroch, hoci nikomu z nich sa do toho veľmi nechcelo.

Jedného rána dostali Thalia, Frey a Merlin od Sildara úlohu strážiť dvoch remeselníkov, ktorí sa vybrali do Zeleného lesa naťažiť drevo na opravu ich budúceho domu. Boli to trpaslík Theodin Železná sekera a človek Lomidrev. Les ležal smerom k Roklišskému hradu, no od neho ešte dosť ďaleko. Išli s vozom, s volom Vincentom a na vlastných koníkoch. Oscar zostal vo Fendeline, aby sa postaral o balistu.

V lese sa Merlin pustil do rozkladania kmeňov, kým Frey, Thalia a Orrin preskúmali okolie. Našli vychladnuté ohnisko a Orrin z výšky zbadal dva kilometre od nich akýsi tábor. Thalia poslala jastraba po Merlina a vydali sa tým smerom. Po pár krokoch sa Frey chytil do pasce, ktorá mu poranila nohu. Thalia ho vyslobodila a ranu mu zahojila. O kus ďalej ležala ďalšia pasca. Tú Thalia spustila zámerne, aby sa do nej už nikto nechytil.

Vtom sa pred nimi zjavil chlap s falošným úsmevom a za ním ďalší, s kušou v ruke. Donútili ich prísť do svojho tábora. Ležali tam kožušiny z najrôznejších zvierat, mnohé z nich určené na čierny trh. Pytliaci sa im vysmievali a napätie sa dalo krájať. Thalia bola celý čas rozhodená a nesústredená, akoby nebola vo vlastnej koži.

Jedna posmešná poznámka bola napokon priveľa. Thalia sa ozvala ostrejšie, než bolo rozumné, a pytliaci siahli po zbraniach. Kuša cvakla, strela prefrčala tesne popri Freyovom uchu a strhol sa boj. Pytliakov bolo viac, než by bolo férové. Frey sa im postavil s mečom v ruke a Thalia mu kryla chrbát. Jedného po druhom zrážali k zemi. Keď posledný z nich odhodil zbraň a dal sa na útek, v tábore zostali stáť len dvaja.

Korisť bola nevídaná. Tucet kožušín, drevená krabička s mincami, jedový náboj a pištoľ, zbraň, akú nikto z nich ešte nedržal v ruke. K tomu bezprsté rukavice, druhá krabička s mincou so symbolom Tymory, bohyne šťastia, mešec drahokamov v hodnote sto zlatých a šesťstenná kocka, ktorá vážila viac, než by taká malá kocka vážiť mala. Na kope ležali aj zbrane, medzi nimi kyjak vyrezaný do tvaru medveďa a pobitý ostrým kovom.

Keď bol tábor prehrabaný a korisť naložená, Thalia s Freyom sa chystali na odchod. Práve vtedy do tábora dorazil Merlin s Orrinom nad hlavou, pripravený na boj, ktorý sa skončil už dobrú chvíľu predtým.

Thalia však stále nebola celkom sama sebou. O tri dni sa má na okraji Zeleného lesa stretnúť s dávnym priateľom, ktorý jej vraj môže priniesť dôležité správy. Nad Fendelinom sa medzitým strážci na veži radnice dívajú na sever, kde v horách čaká ľadový drak. Zima sa blíži a príbeh Orkobijcov sa ešte zďaleka nekončí.
`
  }
  ],
  mapa: {
    miesta: [
      { nazov: "Fendelin", x: 790, y: 668, stav: "navstivene", znak: "mesto", strana: "vlavo" },
      { nazov: "Kopec Svárov", poznamka: "Adabrin mlyn", x: 800, y: 724, stav: "navstivene", strana: "vpravo" },
      { nazov: "Trpasličie vykopávky", x: 905, y: 772, stav: "navstivene", strana: "vpravo" },
      { nazov: "Gnómgard", x: 810, y: 782, stav: "navstivene", strana: "vlavo" },
      { nazov: "Drevorubačský tábor", x: 805, y: 440, stav: "navstivene", strana: "hore" },
      { nazov: "Sokolov zámoček", x: 930, y: 480, stav: "navstivene", znak: "hrad", strana: "dole" },
      { nazov: "Lesná fara", x: 1005, y: 522, stav: "navstivene", strana: "vpravo" },
      { nazov: "Hromový kruh", x: 1085, y: 392, stav: "navstivene", strana: "hore" },
      { nazov: "Roklišský hrad", x: 772, y: 532, stav: "navstivene", znak: "hrad", strana: "vlavo" },
      { nazov: "Savrasova svätyňa", x: 1182, y: 497, stav: "navstivene", strana: "dole" },
      { nazov: "Máslovka", x: 1190, y: 396, stav: "navstivene", strana: "vpravo" },
      { nazov: "Zaječí", x: 1170, y: 446, stav: "navstivene", znak: "mesto", strana: "vpravo" },
      { nazov: "Neverwinter", poznamka: "zničený sopkou", x: 350, y: 350, stav: "zname", znak: "mesto", strana: "vpravo" },
      { nazov: "Hora Hotenow", x: 498, y: 132, stav: "zname", znak: "nic", strana: "dole" },
      { nazov: "Hromostrom", poznamka: "dračí kultisti", x: 585, y: 368, stav: "zname", strana: "dole" },
      { nazov: "Icespire Peak", poznamka: "brloh ľadového draka", x: 1072, y: 650, stav: "zname", znak: "drak", strana: "vpravo" },
      { nazov: "Leilon", x: 548, y: 885, stav: "zname", znak: "mesto", strana: "vpravo" },
      { nazov: "Búrková veža", poznamka: "posledný Talosov pustovník", x: 500, y: 812, stav: "zname", znak: "veza", strana: "vpravo" },
      { nazov: "Axeholm", x: 690, y: 825, stav: "navstivene", znak: "hrad", strana: "vpravo" },
      { nazov: "Dračia mohyla", x: 492, y: 507, stav: "navstivene", strana: "vpravo" }
    ]
  }
};

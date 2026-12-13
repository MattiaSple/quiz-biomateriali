// Mappa concettuale del corso, scritta come schema a rientri.
// Riga lezione:  # ID | Nome | Titolo
// Riga capitolo: ## Titolo
// Riga concetto: (2 spazi per livello) - [relazione col padre] Titolo | descrizione | #id | > id1 id2
// Relazione, descrizione, #id (per i collegamenti) e > collegamenti sono facoltativi.
// I collegamenti valgono nei due sensi: basta scriverli da una parte.
const MAPPA_TESTO = `
# L1 | Lezione 1 | Introduzione, biocompatibilità e legami chimici

## Cos'è un biomateriale
- Biomateriale | Materia, naturale o artificiale, usata per risolvere uno specifico bisogno biomedico: non deve per forza essere sintetica. | #biomat
  - [è stato definito nel tempo] Definizioni storiche | Da «materia inerte da impiantare» a sostanza che dirige una terapia.
    - 1974 | Materia inerte progettata per essere impiantata e incorporata in un sistema vivente.
    - 1982 | Conta l'uso per un certo periodo, non l'impianto (anche la lente a contatto). Escluso il farmaco; origine naturale o sintetica.
    - 1986 | Sostanza non vivente usata per un dispositivo medico che interagisce con un tessuto vivente.
    - Williams | Sostanza ingegnerizzata che, controllando le interazioni con i sistemi viventi, dirige una procedura terapeutica o diagnostica.
  - [si è evoluto in] Tre generazioni | Si sovrappongono: i materiali bioinerti si usano ancora, ma si aggiungono bioattività e rigenerazione. | #generazioni
    - 1ª · Bioinerti | Interazione minima con l'organismo. | > bioinerte
    - 2ª · Bioattivi e riassorbibili | Bone bonding, riassorbimento, rilascio di farmaci, superfici rugose. | > bioattivo riassorb
    - 3ª · Rigenerativi | Segnali biochimici (fattori di crescita) che stimolano proliferazione, differenziazione e matrice extracellulare.
  - [appartiene a] Sei famiglie | Polimeri, metalli, ceramici, vetri, vetroceramici, materiali di origine biologica (es. valvola cardiaca di maiale decellularizzata).
  - [si presenta come] Forme | Massivo (bulk), poroso, composito, rivestimento (coating) quando la superficie deve essere diversa dal volume.
  - [deve essere] Requisiti di base | Utile a un progetto su tessuto vivente, producibile, caratterizzabile, biocompatibile.
- [i dispositivi servono a] Funzioni | Replace, Repair, Support, Regenerate, Monitor, Deliver.
  - Replace · sostituire | Sostituisce una struttura: protesi d'anca. | > anca
  - Repair · riparare | Stabilizza o ricollega tessuti: placca. | > fissazione
  - Support · sostenere | Assiste una funzione: stent.
  - Regenerate · rigenerare | Scaffold su cui cresce tessuto nuovo.
  - Monitor e Deliver | Sensori impiantabili; rilascio di farmaci.
- [esempio guida] Protesi d'anca | Stelo femorale in metallo, testina in ceramica o metallo, coppa in metallo o polietilene, inserto (fa da cartilagine) in ceramica o polietilene. | #anca | > stabilita famiglie
- [deve soddisfare insieme] Quattro gruppi di requisiti | Un materiale resistentissimo ma tossico non si può usare. | #requisiti
  - Requisiti biologici | Non tossico, biocompatibile. | > biocomp
  - Requisiti chimico-fisici | Resistenza a corrosione, stabilità chimica, superficie e bagnabilità, degradazione controllata. | > corrosione
  - Requisiti meccanici | Resistenza, rigidezza, usura, fatica. | > curva
  - Requisiti funzionali e tecnologici | Producibilità e riproducibilità, sterilizzazione, stabilità nello stoccaggio. | > sterilizzazione
- [problema] Variabilità dei tessuti | Cubetti d'acciaio danno tutti E ≈ 200 GPa; l'osso cambia da persona a persona: trabecolare qualche GPa, corticale decine di GPa.
  - [si risolve con] Taglie o patient-specific | Le taglie approssimano l'anatomia e permettono la produzione in serie; il patient-specific (TAC + stampa 3D) serve per casi come i tumori ossei. | > additive
- [si verifica con] Test pre-clinici e clinici | In vitro → su animali → clinici, insieme alla caratterizzazione chimico-fisica. | > certificazione

## Biocompatibilità, risposta dell'ospite e bioattività
- Biocompatibilità | Svolgere la funzione prevista con una risposta appropriata dell'ospite, in un'applicazione specifica. Non vuol dire «nessuna reazione». | #biocomp
  - [all'inizio era] Inerzia | Biocompatibile = inerte: tollerato senza conseguenze sulla funzionalità.
  - [si declina in] Tre compatibilità | Morfologica (forma e dimensioni), funzionale (funzioni simili), biologica (chimica e biologia).
  - [dipende da] Applicazione | Stent: sangue, trombosi, corrosione, fatica. Protesi d'anca: integrazione con l'osso, resistenza, usura, infiammazione.
  - [nel tempo richiede] Affidabilità | Stabilità chimica a lungo termine: niente corrosione (metalli), idrolisi o degradazione (polimeri). Caso Co-Cr metallo-metallo: frammenti nel sangue. | > corrosione metallosi degradazione
- [l'organismo reagisce con la] Risposta dell'ospite | È un'estensione della guarigione delle ferite: l'impianto è una ferita, quindi l'infiammazione è inevitabile.
  - [segue la] Sequenza | Infiammazione acuta → cronica → tessuto di granulazione → reazione al corpo estraneo → fibrosi (capsula fibrosa).
  - [obiettivo] Guarigione | Favorire proliferazione → rimodellamento → guarigione, evitando l'infezione.
  - [da evitare] Effetti dannosi | Citotossicità, emolisi (rottura dei globuli rossi, es. stent), mutagenicità, cancerogenicità.
  - [integrazione riuscita] Due condizioni | Biologica: tessuto normale all'interfaccia, non capsula. Meccanica: l'interfaccia regge i carichi del cammino.
- [classifica i materiali in] Risposta al materiale | «Reattivo» non vuol dire «dannoso».
  - Tossico | Uccide cellule e tessuto: va tenuto lontano dal corpo.
  - Bioinerte | Non succede nulla, al più uno strato fibroso. Alcuni metalli, allumina, zirconia, polietilene. | #bioinerte
  - Bioattivo | Induce un legame chimico con l'osso (osteogenesi): viene «saldato». | #bioattivo | > ha-bio
  - Bioriassorbibile | Scompare mentre il tessuto guarisce: fosfato tricalcico, acido polilattico, placca in magnesio. Conta la velocità. | #riassorb | > poliesteri
  - Biomimetico | Richiama risposte biochimiche con segnali biologici (fattori di crescita).
- [si lavora su] Scale | Organo → organo artificiale; tessuto → componente; cellula → biomateriale. Le scale sono collegate.
  - Tessuti fondamentali | Epiteliale, connettivo, muscolare, nervoso.
  - [esempio] Titanio nell'osso | Modulo più vicino all'osso e superficie rugosa: gli osteoblasti aderiscono e il carico passa all'osso. | > titanio

## Classificazione per applicazione e per proprietà
- Quattro criteri | Per applicazione, per proprietà, per legame chimico, per struttura. Nessuno è «quello giusto». | > legami
- [la causa delle proprietà sono le] Caratteristiche dei materiali | Struttura atomica (legame), struttura cristallina (ordine), microstruttura. Le caratteristiche sono la causa, le proprietà l'effetto. | #caratteristiche | > cristallini microstruttura
  - [determinano le] Proprietà | Meccaniche, elettriche, termiche, magnetiche, ottiche: la risposta a una sollecitazione.
- [per proprietà] Cinque famiglie | La classificazione più utile per chi progetta.
  - Metalli | Ferrosi, non ferrosi, superleghe. Resistenti e duttili, lavorabili, resistono allo shock termico. Densità 2,7–8 g/cm<sup>3</sup>. | #metalli | > metallico leghe
  - Ceramici | Al<sub>2</sub>O<sub>3</sub>, SiC, Si<sub>3</sub>N<sub>4</sub>. Duri, rigidi, refrattari, ma fragili. | #ceramici | > ionico sint-cer
  - Vetri e vetroceramici | Vetri amorfi (passano dal liquido), vetroceramici parzialmente cristallini. Fragili, lavorabili solo a caldo. | > amorfi
  - Polimeri | Organici (carbonio), spesso non cristallini, densità spesso &lt; 1 g/cm<sup>3</sup>. Legami forti nelle catene, deboli tra le catene. | > polimero
  - Compositi | Matrice + seconda fase (rinforzo). Il nome viene dalla matrice. | > composito
- [si confrontano con la] Curva sforzo-deformazione | σ = F/A ed ε = ΔL/L<sub>0</sub>: la curva non dipende più dal provino. | #curva | > tre-curve
  - Modulo elastico E | Pendenza del tratto lineare: più è ripida, più il materiale è rigido.
  - Snervamento e plasticità | Oltre lo snervamento la deformazione resta: capacità di deformarsi senza rompersi.
  - Area sotto la curva | Energia assorbita: più è ampia, più il materiale è duttile e tenace.
  - Metallo, ceramico, polimero | Ceramico rigido che si rompe a fine tratto lineare; metallo che snerva; polimero con curva che si impenna.
- [esempio] Osso come composito | Collagene (assorbe energia) + idrossiapatite (rigidezza): insieme meglio di ciascuno. | > osso-comp

## Legame metallico e ionico
- Classificazione per legame | Solidi metallici, ionici, covalenti, molecolari. Metallico e ionico non sono direzionali; covalente sì. | #legami
- Legame metallico | Elettroni di valenza in comune in un «mare di elettroni» che tiene insieme gli ioni positivi. | #metallico | > metalli
  - [permette il] Massimo impacchettamento | Nessun vincolo di posizione: gli atomi stanno vicinissimi. | > celle
  - Conduttori | Il mare di elettroni si muove e porta corrente.
  - Opachi e riflettenti | Infiniti livelli energetici: assorbono e riemettono tutta la luce visibile.
  - Metalli duttili | Spostando un piano non si rompe nessun legame: il mare si ridistribuisce. | > dislocazioni
  - Forza variabile | K fonde a 63,5 °C, Ca a 851 °C; gli orbitali d dei metalli di transizione rafforzano il legame.
- Legame ionico | Elettroni ceduti dall'elemento elettropositivo a quello elettronegativo: cationi e anioni attratti per forze di Coulomb. | #ionico | > ceramici
  - Esempi | NaCl, KCl, AgCl, MgO, CaO: molti ceramici.
  - [la geometria dipende da] Rapporto r<sub>C</sub>/r<sub>A</sub> | 2 lineare (&lt; 0,155), 3 triangolare (0,155–0,225), 4 tetraedrica (0,225–0,414), 6 ottaedrica (0,414–0,732), 8 cubica (0,732–1). | #coord-ion | > str-ceramiche
  - Fragili | Lo scorrimento di un piano avvicina cariche uguali che si respingono: rottura improvvisa.
  - Isolanti da solidi | Conducono solo fusi o in soluzione, grazie agli ioni.
  - Colorati | Assorbono solo alcune frequenze.
  - Durezza e fusione | Ioni più vicini e più carichi → più duri e fusione più alta (MgO ≈ 2852 °C, NaCl ≈ 801 °C).

## Legame covalente, legami misti e solidi molecolari
- Legame covalente | Elettroni condivisi e fermi tra due atomi. È il più forte ed è direzionale. | #covalente
  - Proprietà | Durissimi, fusione altissima, isolanti, trasparenti e incolori, fragili (si rompono senza deformazione plastica).
  - Esempi | Diamante, grafite, quarzo, SiC, Si<sub>3</sub>N<sub>4</sub>.
  - [stessi atomi, proprietà opposte] Diamante e grafite | Diamante: rete 3D, durissimo e isolante. Grafite: strati legati da Van der Waals, si sfalda e conduce (elettroni π).
- [quasi sempre i legami sono] Legami misti | Più è grande la differenza di elettronegatività, più il legame è ionico.
  - Ionico-covalente | Ceramici (Al<sub>2</sub>O<sub>3</sub> ≈ 63% ionico, SiO<sub>2</sub> ≈ 51%), GaAs, ZnS.
  - Metallico-covalente | Si, Ge.
  - Metallico-ionico | Intermetallici come Al-Co, Fe-Zn.
- Solidi molecolari | Molecole con legami covalenti interni, tenute insieme da deboli forze di Van der Waals. | #molecolari
  - Proprietà | Teneri e a bassa fusione (iodio). Le proprietà meccaniche dipendono dai legami deboli, quelle elettriche e ottiche dai legami forti.
  - [stesso schema dei] Polimeri come catene | Legami forti dentro la catena, deboli tra le catene. | > polimero
- [riassunto] Dal legame alle proprietà | Metalli opachi e riflettenti, ionici colorati, covalenti trasparenti. Legame forte + direzionalità o repulsione → rigido, duro, fragile.

# L2 | Lezione 2 | Struttura cristallina, difetti, diffusione e leghe

## Solidi amorfi e cristallini, Bravais, Miller
- Solidi amorfi | Solo ordine locale (angoli e distanze di legame). Rammolliscono gradualmente: si lavorano a caldo, come il vetro di Murano. | #amorfi
- Solidi cristallini | Ordine a lungo raggio: una cella elementare ripetuta in tutte le direzioni. | #cristallini
  - [si descrive con la] Cella elementare | Lati a, b, c e angoli α, β, γ.
  - [ne esistono] 7 sistemi cristallini | Dal cubico (a = b = c, angoli retti) al triclino: una perdita progressiva di simmetria.
  - [con le varianti diventano] 14 reticoli di Bravais | Semplice, a corpo centrato, a facce centrate, a basi centrate dove ammesse.
  - Atomi per cella | Vertice 1/8, faccia 1/2, centro 1: CCC = 2, CFC = 4. | > celle
- Indici di Miller | Direzioni [uvw] tra quadre, piani (hkl) tra tonde: reciproci delle intercette ridotti ai più piccoli interi.
  - Esempi | [100] spigolo, [110] diagonale di faccia, [111] diagonale del cubo.
- Isotropia e anisotropia | Monocristallo anisotropo; policristallo con grani orientati a caso isotropo (metalli e ceramici di solito). | #anisotropia | > fibre-disp
- Temperatura | Gli atomi vibrano attorno a posizioni medie; oltre la fusione il materiale non si usa come solido.

## Coordinazione, impacchettamento e polimorfismo
- Tre parametri | Numero di coordinazione N<sub>c</sub> (primi vicini), atomi per cella A<sub>c</sub>, fattore di impacchettamento F<sub>i</sub> = A<sub>c</sub>·V<sub>a</sub>/V<sub>c</sub>.
- Celle dei metalli | Nascono dal legame metallico non direzionale. | #celle | > metallico
  - CCC (BCC) | N<sub>c</sub> 8, A<sub>c</sub> 2, F<sub>i</sub> 0,68. Contatto lungo la diagonale del cubo. Fe α, Cr, W, Mo.
  - CFC (FCC) | N<sub>c</sub> 12, A<sub>c</sub> 4, F<sub>i</sub> 0,74. Contatto lungo la diagonale della faccia. Cu, Al, Au, Ni, Ag.
  - EC (HCP) | N<sub>c</sub> 12, A<sub>c</sub> 6, F<sub>i</sub> 0,74. Ti α, Mg, Zn, Cd, Co.
  - [entrambe da] Strati compatti | CFC: sequenza ABCABC (periodo 3). EC: ABAB (periodo 2).
- Strutture ceramiche | Contano rapporto tra le cariche, dimensioni degli ioni e direzionalità del legame. | #str-ceramiche | > coord-ion
  - Esempi | NaCl (coordinazione 6), CsCl (8), blenda ZnS (4, tetraedri), perovskite con tre specie di atomi.
- Polimorfismo | Stessa composizione, struttura diversa (es. al variare della temperatura), quindi proprietà diverse. | #polimorfismo
  - Allotropia | Per gli elementi. Ferro: CCC → CFC → CCC (α, γ, δ). Titanio: α EC → β CCC. | > fec titanio
  - Isomorfismo | Il contrario: materiali diversi con la stessa struttura.
- Interstizi | Il 26–32% del volume è vuoto e può ospitare atomi piccoli. | > sol-solide diffusione

## Difetti cristallini
- Difetti | Puntuali, lineari, superficiali, di volume. Controllandoli si ottengono proprietà nuove. | #difetti
- Difetti puntuali | Coinvolgono uno o pochi atomi.
  - Vacanze | Siti vuoti. Crescono in modo esponenziale con T (N<sub>V</sub> = N·e<sup>−Q<sub>V</sub>/kT</sup>) e permettono la diffusione. | #vacanze | > diffusione
  - Interstiziali | Atomi negli spazi tra gli atomi del reticolo (autointerstiziali se dello stesso elemento).
  - Atomi sostituzionali | Un atomo di altro tipo occupa un sito: base delle soluzioni solide. | > sol-solide
  - Nei ceramici | Schottky (vacanza anionica + cationica) e Frenkel (vacanza + catione interstiziale) mantengono la neutralità.
- Dislocazioni (difetti lineari) | A spigolo e a vite. Il loro moto produce la deformazione plastica dei metalli. | #dislocazioni | > rafforzamento
- Difetti superficiali | Superficie libera e bordi di grano: atomi con legami insoddisfatti, più reattivi. | #bordi | > corrosione
  - Metallografia | Lucidatura a specchio + attacco chimico: i bordi di grano diventano visibili.
- Difetti di volume | Vuoti, cricche, inclusioni, precipitati. Nei ceramici innescano la rottura fragile. | > sint-cer
- Mono e policristalli | Il policristallo ha grani (tipicamente μm) separati da bordi; il monocristallo non ha bordi ed è anisotropo.

## Diffusione e applicazioni biomediche
- Diffusione | Movimento di atomi allo stato solido, per moltissimi salti successivi. | #diffusione
  - [serve] Due condizioni | Un posto libero vicino e abbastanza energia (attivata dalla temperatura).
  - Diffusione per vacanze | Atomi di taglia simile si scambiano con le vacanze. | > vacanze
  - Interstiziale | Atomi piccoli (H, C, N, O). Più veloce: gli interstizi sono molti più delle vacanze.
  - Percorsi rapidi | Bordi di grano e superfici, zone già disordinate.
  - Interdiffusione | Coppia Cu-Ni: ognuno diffonde nell'altro, con gradienti opposti.
- [si sfrutta per] Applicazioni | Tutte avvengono senza fondere.
  - Sinterizzazione | Polveri compattate e scaldate si saldano formando colli. | #sinter | > polveri sint-cer
  - Diffusion bonding | Pressione + temperatura uniscono due pezzi; uno strato di ossido lo impedisce.
  - Crescita del grano | I grani grandi crescono a spese dei piccoli.
  - Indurimento superficiale del titanio | L'ossigeno diffonde e indurisce uno strato sottile (≈ 700 VHN); il cuore resta tenace. | > tratt-sup

## Leghe, soluzioni solide e diagrammi di fase
- Leghe | Al metallo si aggiungono altri elementi (anche il C) perché da puro è troppo tenero o si corrode. | #leghe | > famiglie
- Soluzioni solide | Il soluto entra nel reticolo del solvente senza cambiarlo, fino al limite di solubilità. | #sol-solide
  - Sostituzionali | Atomi simili per dimensione e carica: Cu-Ni, Ag-Au.
  - Interstiziali | Atomi piccoli (H, B, N, C): il C nel Fe γ.
- Fase e componente | Fase: regione con stessa struttura e composizione. Una lega a più elementi può essere monofasica.
- Diagrammi di fase binari | Composizione in ascissa, temperatura in ordinata, pressione fissa, all'equilibrio. | #diagrammi | > eutettico
  - Isomorfo Cu-Ni | Miscibilità totale: tra liquidus e solidus coesistono liquido e solido.
  - Eutettico Pb-Sn | A 183 °C: L → α + β. La solvus è il limite di solubilità allo stato solido.
  - Regola della leva | Frazione di una fase = braccio opposto / lunghezza della linea coniugata. | #leva
- Metalli in campo biomedico | Modulo e snervamento alti, duttili, resistenti a fatica; viscoelasticità trascurabile a 37 °C. Curva vera e ingegneristica.

## Dispositivi di fissazione ortopedici
- Dispositivi di fissazione | Stabilizza la frattura e sostiene l'osso finché torna a portare il 100% del carico: non sostituisce niente. | #fissazione
  - Fissatore esterno | Barra esterna collegata all'osso da viti; si toglie a guarigione.
  - Placca e viti | Appoggiata sulla superficie dell'osso; di solito resta.
  - Chiodo endomidollare | Dentro il canale midollare della diafisi; tipico nelle fratture di femore degli anziani.
- Osso lungo | Epifisi: guscio corticale + trabecolare. Diafisi: guscio corticale attorno al canale midollare (il midollo non porta carico).
- [poiché restano nel corpo servono] Materiali per la fissazione | Acciai resistenti alla corrosione e trattamenti superficiali. | > corrosione tratt-sup

# L3 | Lezione 3 | Diagrammi di fase, leghe biomediche, lavorazioni e corrosione

## Diagrammi binari, eutettico e leva
- Perché servono i diagrammi | Tutti i metalli nascono dal fuso: il percorso di raffreddamento decide quali grani si formano e quindi le proprietà. | > diagrammi
- Tre casi | Dipendono dalla solubilità tra i due componenti.
  - Miscibilità completa | Due curve, liquidus e solidus, con in mezzo liquido + solido.
  - Immiscibilità completa | Le fasi solide sono A puro e B puro; quattro regioni.
  - Solubilità parziale | Soluzioni solide α e β, curve di solvus; l'isoterma eutettica copre solo un tratto.
- Reazione eutettica | L → α + β a temperatura costante (arresto termico). La composizione eutettica ha la fusione più bassa. | #eutettico
  - Ipo e ipereutettiche | Prima la fase primaria (grani tondeggianti), poi l'eutettico (lamellare).
  - Casi A–D | Solo α; α con precipitati β (attraversa la solvus); ipoeutettica; eutettica.
- Regola della leva | Estremi della linea coniugata = composizioni delle fasi; braccio opposto / linea intera = quantità. | > leva
- Microstrutture di solidificazione | Grani primari, eutettico lamellare, precipitati: microstrutture diverse, proprietà diverse. | > microstruttura

## Leghe biomediche e diagramma ferro-carbonio
- Tre famiglie biomediche | Acciai inox: osteosintesi e strumenti. Co-Cr-Mo: superfici articolari. Titanio: parti a contatto con l'osso. | #famiglie | > fissazione cobalto titanio anca
- Diagramma Fe-Fe<sub>3</sub>C | Si studia ferro-cementite, perché la cementite si decompone lentissimamente. | #fec | > polimorfismo
  - Fasi | Ferrite α (CCC, pochissimo C), austenite γ (CFC, fino a ≈ 2,14% C a 1147 °C), ferrite δ, cementite Fe<sub>3</sub>C (6,67% C).
  - Acciai e ghise | Acciai sotto ≈ 2% di C, ghise sopra. Interessano gli acciai.
  - Eutettoide | γ (0,8% C) → α + Fe<sub>3</sub>C a ≈ 723 °C: la perlite, lamelle di ferrite e cementite. | #perlite
  - Ipo e ipereutettoidici | Ferrite (poco C) o cementite (molto C) proeutettoide + perlite.
  - Eutettico 4,3% | Ledeburite: non interessa il biomedico.

## Leghe di alluminio e di titanio
- Alluminio | Leggero (2,7 g/cm<sup>3</sup>), duttile, conduttore. Bauxite → allumina → elettrolisi. Meccanicamente insufficiente per il biomedico.
- Titanio | ≈ 4,5 g/cm<sup>3</sup>, nono elemento della crosta. Da rutilo e ilmenite, con processi costosi. | #titanio | > bioattivo
  - Polimorfismo del titanio | α EC a bassa temperatura, β CCC ad alta. | > polimorfismo
  - Titanio CP (gradi 1–4) | Più ossigeno → più resistenza e durezza. Grado 2 è il compromesso. Basta per l'odontoiatria.
  - Ti-6Al-4V (ASTM F136) | Lega α-β: Al stabilizza α, V stabilizza β. Usatissima nelle protesi per le parti a contatto con l'osso.
  - Modulo ≈ 105 GPa | Circa metà di acciaio e Co-Cr: più vicino all'osso.
  - Rafforzamento del titanio | Dimensione del grano, elementi interstiziali, temperatura. | > rafforzamento

## Leghe di cobalto ed estrazione dei metalli
- Leghe Co-Cr-Mo | Resistono a usura, fatica e corrosione: per le superfici articolari. | #cobalto
  - Quattro leghe | Stellite 21 (F75, da getto), Stellite 25 (F90, lavorata, con Ni), Co-Cr-Mo F799 (lavorata), MP35N (F562).
  - Composizione | Cr → corrosione (ossido Cr<sub>2</sub>O<sub>3</sub>); Mo e C rinforzano; carburi di cromo (Cr<sub>23</sub>C<sub>6</sub>).
  - FCC ↔ HCP | Anche il cobalto cambia reticolo; a temperatura ambiente ci sono di solito entrambe le fasi.
  - Carburi grossi | Riducono la vita a fatica e graffiano la controparte: usura.
  - Metallosi | Accoppiamento metallo-metallo: ioni e particelle in circolo. Oggi in gran parte abbandonato. | #metallosi | > ioni
- Protesi di ginocchio | Componente femorale in Co-Cr che sfrega su un inserto in polietilene, piatto tibiale. | > biopolimeri
- Estrazione dei metalli | Altoforno: il CO riduce l'ossido di ferro → ghisa → affinazione → colata in lingotti o nella forma del pezzo.

## Protesi d'anca cementate e press-fit
- Stabilità primaria | Meccanica e immediata: se all'inizio la protesi si muove, l'impianto fallisce. | #stabilita | > anca
- Stabilità secondaria | Integrazione biologica che si costruisce nel tempo. | > bioattivo
- Cementata | Il cemento osseo (PMMA) fa da colla; poco martellamento. Per osso scarso o poco denso. | > biopolimeri
- Press-fit | Interferenza calcolata, stelo martellato: la compressione stimola l'osso. Per osso di buona qualità.
- [la scelta dipende dalla] Qualità dell'osso | Osso debole: martellarlo rischia di spaccarlo, quindi cemento.

## Processi tecnologici dei metalli
- Formatura plastica | Sfrutta la duttilità: forgiatura, laminazione, estrusione, trafilatura. | #formatura | > metalli
- Fusione | In sabbia, in stampo, pressofusione, cera persa (Stellite 21, steli), colata continua.
- Metallurgia delle polveri | Atomizzazione → compattazione → sinterizzazione. Per metalli poco duttili e ad alta fusione; superfici porose per l'osso. | #polveri | > sinter
- Additive manufacturing | SLS, DMLS, SLM, EBM: forme complesse e porosità controllata, per pochi pezzi. | #additive
- Asportazione di truciolo | Tornitura, fresatura, CNC: precisione e dettagli, partendo da un pieno.
- Saldatura | Unisce componenti già fatti.

## Meccanismi di rafforzamento dei metalli
- Rafforzamento dei metalli | Tutti ostacolano il moto delle dislocazioni: lo snervamento sale, la duttilità cala. | #rafforzamento | > dislocazioni
  - Affinamento del grano | I bordi di grano fermano le dislocazioni: grano più fine, snervamento più alto.
  - Incrudimento | La deformazione plastica moltiplica le dislocazioni (Frank-Read), che si ostacolano a vicenda.
  - Soluzione solida | Atomi estranei distorcono il reticolo e frenano le dislocazioni. | > sol-solide
  - Seconda fase dispersa | Particelle disperse bloccano le dislocazioni. | > particelle
  - Martensite | Struttura di tempra, durissima. | > termici
- Microstruttura | È il legame tra lavorazione e proprietà finali; dipende dal percorso di raffreddamento. | #microstruttura

## Trattamenti termici e superficiali
- Trattamenti termici | Riscaldamento e raffreddamento controllati di un pezzo solido. Decidono temperatura e velocità. | #termici | > fec
  - Ricottura | Raffreddamento lentissimo in forno: struttura di equilibrio, tensioni eliminate, incrudimento cancellato (ricristallizzazione).
  - Normalizzazione | Raffreddamento in aria calma: ancora struttura di equilibrio.
  - Tempra | Raffreddamento rapidissimo: martensite (C intrappolato), dura e fragile.
  - Rinvenimento | Riscaldamento moderato dopo la tempra: martensite meno fragile. Tempra + rinvenimento = bonifica.
  - Curve TTT e CCT | Trasformazioni nel tempo, fuori equilibrio: più veloce il raffreddamento, più dura la struttura.
- Trattamenti superficiali | Per usura, fatica e corrosione: il cuore resta tenace. | #tratt-sup | > diffusione
  - Per diffusione | Cementazione (C), nitrurazione (N), carbonitrurazione, calorizing (Al), chromizing (Cr).
  - Tempra superficiale | Solo lo strato esterno diventa martensite.
  - Finiture | Sabbiatura, passivazione. Superfici articolari lisce, superfici a contatto con l'osso ruvide.

## Corrosione e confronto tra i metalli
- Corrosione elettrochimica | Reazione anodica (il metallo si ossida e cede elettroni) + reazione catodica, in un elettrolita: i fluidi del corpo. | #corrosione | > bordi
  - Condizione | E<sub>c</sub> − E<sub>a</sub> &gt; 0: dice se può avvenire, non quanto in fretta. Nel corpo pH ≈ 7.
  - Passivazione | Strato di ossido compatto e aderente: per questo Ti, Ta, Al, Cr salgono molto nella scala pratica.
  - Legge di Faraday | Massa persa = I·t·M/(n·F): anche correnti piccole, in anni, contano.
- Forme | Galvanica (due metalli diversi), interstiziale, pitting, intergranulare, fretting, sotto sforzo, a fatica, dealloying.
- Ioni tossici | Ni dermatiti, Co anemia, Cr ulcere, Al Alzheimer ed epilessia, V tossico: sono gli elementi delle leghe. | #ioni
- Confronto tra i metalli | Acciaio ≈ 7,9 g/cm<sup>3</sup> e 200 GPa; Co-Cr ≈ 8 e 195 GPa ma più resistente; titanio metà densità e modulo, il migliore contro la corrosione. | > famiglie

# L4 | Lezione 4 | Polimeri e materiali compositi

## Ripasso: sinterizzazione
- Sinterizzazione dei ceramici | I ceramici non si formano plasticamente: polvere compattata e scaldata, si formano i colli per diffusione. | #sint-cer | > sinter ceramici
  - [va completata] Porosità | I pori residui innescano cricche e il pezzo è fragile: vanno chiusi.
  - [nei metalli invece] Porosità utile | Superfici porose sinterizzate (coppa con microsfere) per l'osteointegrazione. | > polveri

## Polimeri: definizione e struttura
- Polimero | Macromolecola fatta di unità ripetute (monomeri), ad alto peso molecolare. Organico. | #polimero | > molecolari
  - Omopolimeri e copolimeri | Copolimeri: random, alternati, a blocchi, a innesto.
  - Lineari, ramificati, reticolati | Il reticolato è una rete 3D di legami covalenti tra catene, ottenuta con un cross-linker. | > termoind
  - Cristallinità | Da 0 (amorfo) verso 1. Catene regolari; di solito semicristallini, con zone cristalline e amorfe.
  - [si progetta] Su misura | Cambiando un gruppo laterale si ottiene un polimero diverso (tailored).
- Viscoelasticità | Modello molla (restituisce) + smorzatore (dissipa): lo smorzatore è lo scorrimento delle catene. I reticolati non sono viscoelastici. | > creep

## Polimerizzazione e pesi molecolari
- Polimerizzazione | Il ponte tra monomeri e polimero.
  - Addizione (a catena) | Un iniziatore apre il doppio legame; il monomero si aggiunge intero; poche catene molto lunghe. La coordinazione è un sottotipo (UHMWPE).
  - Condensazione (a stadi) | Gruppi funzionali che reagiscono liberando una piccola molecola (nylon + acqua). Con più gruppi funzionali → reticolati.
- Grado di polimerizzazione | DP = quanti monomeri per catena: più alto, migliori proprietà meccaniche.
- Pesi molecolari | M<sub>N</sub> (ogni catena conta una volta) e M<sub>W</sub> ≥ M<sub>N</sub>. Polidispersità PDI = M<sub>W</sub>/M<sub>N</sub>.

## Proprietà meccaniche e viscoelasticità
- Tre curve | Fragile, plastico (snervamento, strizione che si propaga), elastomero. | #tre-curve | > curva
- Effetto della velocità | A strain rate alto il polimero è più rigido e resistente. Alzare la temperatura ≈ abbassare la velocità.
- Creep e rilassamento | Creep: carico costante, la deformazione cresce. Rilassamento: deformazione costante, lo sforzo cala. | #creep
- Isteresi | Lo scarico segue una curva più bassa: l'area è energia dissipata.
- Transizione vetrosa T<sub>g</sub> | Vetroso → gommoso → fluido. L'amorfo cambia gradualmente; il semicristallino risente meno della T<sub>g</sub>. | #tg
- Come si deforma | Le catene si srotolano, scorrono e si allineano; alla fine si caricano i legami covalenti.

## Termoplastici, termoindurenti, elastomeri
- Termoplastici | Legami deboli tra le catene: scaldando fondono, si riformano e si riciclano. | #termopl
- Termoindurenti | Rete 3D covalente: insolubili e infusibili, duri e fragili; scaldati si decompongono. | #termoind
- Elastomeri | Poco reticolati (vulcanizzazione: ponti di zolfo): grandi deformazioni recuperate.
- [non è un confine netto] Eccezioni | Kevlar (termoplastico rigidissimo) e gomma naturale.

## Processi tecnologici dei polimeri
- [la scelta dipende da] Termoplastico o termoindurente | Il termoplastico fonde e torna solido; il termoindurente si disgrega. | > termopl termoind
  - Per termoplastici | Estrusione (sezione costante), iniezione (grandi serie), soffiaggio e vacuum moulding (pezzi cavi), compressione, fusione diretta.
  - Per termoindurenti | Solo fusione diretta e compressione, prima della reticolazione.
- Machining | Asportazione sotto la T<sub>g</sub>, tenendo freddo il pezzo. Finitura buona ma non eccellente. | > tg

## Biodegradazione, sterilizzazione, polimeri biomedicali
- Biodegradazione | Alterazione nel corpo: chimica (idrolisi, ossidazione…), fisica (rigonfiamento…), meccanica. Parte dalla superficie. | #degradazione | > riassorb
- Sterilizzazione | Calore secco, vapore (autoclave), chimica, raggi gamma (dal Co-60). Ogni metodo può alterare il polimero. | #sterilizzazione
  - Casi storici | Zirconia sterilizzata a caldo e UHMWPE ai raggi gamma fallirono: conta tutto il processo prima dell'impianto.
- Certificazione | Caratterizzazione, in vitro, in vivo, trial clinici, certificazione (FDA o CE, ente notificato). | #certificazione
- Polimeri biomedicali | Pochi additivi e pochi residui di monomero. | #biopolimeri
  - UHMWPE | Coppette acetabolari e inserti; limiti: creep e ossidazione.
  - PMMA | Cemento osseo: entra pastoso e indurisce a 37 °C. Fragile (T<sub>g</sub> alta). | > stabilita
  - PTFE | Non trombogenico; si lavora per sinterizzazione.
  - Poliuretani | Segmenti rigidi e morbidi; cardiovascolari.
  - Poliesteri | Emocompatibili e bioriassorbibili; per strutture temporanee. | #poliesteri

## Compositi: matrice, fase dispersa, interfaccia
- Composito | Combinazione tridimensionale di almeno due materiali insolubili, con un'interfaccia distinta. | #composito
  - Matrice | Fase continua e maggioritaria: tiene insieme, distribuisce il carico, fissa la temperatura massima.
  - Fase dispersa | Particelle, fibre, whiskers, piastrine. Può servire anche a radiopacità, bioattività, rilascio di farmaci.
  - Interfaccia | Deve trasmettere il carico: un legame chimico è molto più forte.
- Compositi naturali | Osso (collagene + apatite), legno, bambù. | #osso-comp

## Proprietà, classificazione e particelle
- Regola delle miscele | Proprietà come media pesata sulle frazioni di volume (es. Cu-W). Non vale per tutte le proprietà.
- Classificazione | Rinforzati con particelle, rinforzati con fibre, strutturali (laminati e sandwich).
- Rinforzo a particelle | Particelle equiassiche (dimensioni simili nelle tre direzioni): il meccanismo dipende dalla dimensione. | #particelle
  - Grandi | Portano parte del carico.
  - Per dispersione (0,01–0,1 μm) | Bloccano le dislocazioni, come le seconde fasi nei metalli. | > rafforzamento

## Compositi rinforzati con fibre
- Fibre | Le fibre portano il carico, la matrice dà forma e lo ripartisce. Dipende da dimensione, direzione, materiale, forma.
  - Disposizione delle fibre | Corte casuali, corte allineate, continue allineate (fortemente anisotrope), tessuto. | #fibre-disp | > anisotropia
  - Lunghezza | Le estremità non trasmettono carico: fibre lunghe rinforzano meglio.
- Tipi di fibre | Vetro (economica), carbonio (prestazioni, fragile e costosa), Kevlar (urti, debole a compressione), UHMWPE/Spectra (bassa fusione). Whiskers monocristallini; fili metallici.
- Osso gerarchico | Dal collagene con nanocristalli di HA agli osteoni: un composito su più scale. | > osso-comp

## Processi e applicazioni biomediche
- Processi | Fibre corte e particelle: iniezione, compressione, estrusione. Fibre lunghe: pultrusione, filament winding, prepreg.
- Applicazioni | Cemento osseo PMMA con HA o fibre; placche e viti PEEK/CF; protesi d'arto in epossidica con CF; scaffold; tendini e legamenti.
  - HA e biovetro | Particelle per la bioattività, non per la resistenza. | #ha-bio | > bioattivo
  - Criterio di progetto | Le proprietà devono corrispondere al tessuto sostituito, anche nell'anisotropia.
`;

// Fili conduttori tra le lezioni: catene di concetti (id definiti sopra).
const FILI = [
  { t: "Dal legame alle proprietà", d: "Il tipo di legame decide la struttura, la struttura la microstruttura, e da lì le proprietà.",
    passi: ["legami", "celle", "difetti", "microstruttura", "curva"] },
  { t: "Diffusione e sinterizzazione", d: "Lo stesso fenomeno allo stato solido torna in tre lezioni.",
    passi: ["vacanze", "diffusione", "sinter", "polveri", "sint-cer"] },
  { t: "Dislocazioni e resistenza", d: "Ostacolare le dislocazioni rende più resistente un metallo, ma meno duttile.",
    passi: ["metallico", "dislocazioni", "rafforzamento", "particelle"] },
  { t: "Polimorfismo e trattamenti", d: "Ferro e titanio cambiano reticolo con la temperatura: è la base dei trattamenti termici.",
    passi: ["polimorfismo", "fec", "perlite", "termici"] },
  { t: "La protesi d'anca", d: "Il filo che lega materiali, fissaggio e biocompatibilità.",
    passi: ["anca", "famiglie", "titanio", "cobalto", "biopolimeri", "stabilita"] },
  { t: "Stabilità nel corpo", d: "Biocompatibilità nel tempo: corrosione dei metalli e degradazione dei polimeri.",
    passi: ["biocomp", "corrosione", "ioni", "degradazione", "sterilizzazione"] },
  { t: "Legami forti e deboli", d: "Lo stesso schema spiega solidi molecolari, polimeri e termoplastici.",
    passi: ["molecolari", "polimero", "termopl", "termoind"] },
];

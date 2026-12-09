/* Përkthimi në anglisht i faqes (SQ ↔ EN).
   Faqja shkruhet në shqip; kur zgjidhet EN, çdo tekst që shfaqet përkthehet këtu
   (fjali të plota, ose me modele për tekstet me numra). Zgjedhja ruhet në shfletues. */
(function(){
const MONTHS_SQ=['janar','shkurt','mars','prill','maj','qershor','korrik','gusht','shtator','tetor','nëntor','dhjetor'];
const MONTHS_EN=['January','February','March','April','May','June','July','August','September','October','November','December'];
const MSH_SQ=['jan','shk','mar','pri','maj','qer','kor','gus','sht','tet','nën','dhj'];
const MSH_EN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

/* fjali të plota */
const D={
'Kalkulatori i kompensimit – Abdi Ibrahim':'Compensation calculator – Abdi Ibrahim',
'Kompensimi Abdi Ibrahim':'Abdi Ibrahim Compensation',
'Asgjë nuk ruhet në këtë faqe: çdo gjë mbetet në file-in që shkarkon.':'Nothing is stored on this page: everything stays in the file you download.',
'Distributori':'Distributor','Distributori:':'Distributor:','Muaji':'Month','Kursi me rimb.':'Rate (reimb.)','Kursi pa rimb.':'Rate (non-reimb.)',
'⟲ Reset':'⟲ Reset','Fillo nga e para: fshin shitjet, Excel-in e distributorit dhe zbritjen shtesë':'Start over: clears the sales, the distributor Excel and the additional discount',
'– zgjidh –':'– select –','Të gjithë':'All',
'Cross-check':'Cross-check','Faturat':'Invoices','Llogaritja':'Calculation','Llogaritjen':'the Calculation','Shitjet':'Sales','Kontrolli':'Checks','Produktet & CIF':'Products & CIF','Rregullat':'Rules',
/* cross-check */
'Cross-check i Excel-it të distributorit':"Cross-check of the distributor's Excel",
'1) Zgjidh distributorin dhe muajin lart. 2) Ngarko raportin e shitjeve te skeda "Shitjet". 3) Ngarko këtu Excel-in e kompensimit që të dërgoi distributori. Faqja krahason çdo produkt: sasinë, çmimin, zbritjen, kursin, CIF-in, dhe rillogarit kompensimin me shitjet reale dhe me kursin zyrtar, duke mbajtur CIF Net të faturës së distributorit.':
 '1) Select the distributor and month at the top. 2) Upload the sales report in the "Sales" tab. 3) Upload here the compensation Excel the distributor sent you. The page compares each product (quantity, price, discount, exchange rate, CIF) and recalculates the compensation with the real sales and the official exchange rate.',
'Excel-i i distributorit':"Distributor's Excel",'Totali sipas distributorit':"Distributor's total",'Rillogaritur me shitjet':'Recalculated from sales','Rillogaritur pas zbritjes':'Recalculated after discount',
'Zbritje mesatare shtesë':'Additional average discount','zbritet nga totali':'deducted from the total',
'Diferenca (distributori − rillogaritur pas zbritjes)':'Difference (distributor − recalculated after discount)',
'Krahasimi për produkt':'Comparison by product',
'Renditur nga diferenca më e madhe. "Rillogaritur" = shitjet e raportit (sasia, çmimi pa skonto, zbritja reale) + kursi lart + CIF Net nga faturat e blerjes (skeda Faturat); kur faturat nuk janë ngarkuar, merret CIF Net i Excel-it të distributorit.':
 'Sorted by largest difference. "Recalculated" = the report\'s sales (quantity, price before discount, actual discount) + the rate above + CIF Net from the purchase invoices (Invoices tab); when no invoices are loaded, the CIF Net of the distributor\'s Excel is used.',
'Produkti':'Product','Sasia Excel':'Qty Excel','Sasia raport':'Qty report','Çmimi LEK Excel':'Price LEK Excel','Çmimi LEK raport':'Price LEK report','Zbr. Excel':'Disc. Excel','Zbr. raport':'Disc. report',
'Kursi Excel':'Rate Excel','CIF Gross Excel':'CIF Gross Excel','CIF sipas faturës HQ':'CIF per HQ invoice','CIF Net Excel':'CIF Net Excel','Fatura':'Invoice','Kompensimi Excel €':'Compensation Excel €','Rillogaritur €':'Recalculated €','Diferenca €':'Difference €','Vërejtje':'Notes',
'TOTALI':'TOTAL','Shkarko Excel':'Download Excel','Printo / PDF':'Print / PDF','Pastro':'Clear','zgjidh file':'choose file','zgjidh file-in':'choose the file','Asnjë file ende':'No file yet',
'Ka shitje, por mungon në Excel-in e distributorit':"Has sales but missing from the distributor's Excel",'Në Excel, por nuk ka shitje në raport':'In the Excel but no sales in the report',
'Mungon nr. i faturës':'Invoice number missing','Shitur me disa çmime':'Sold at several prices','Kthime më shumë se shitje (sasi negative)':'More returns than sales (negative quantity)',
'Excel-i ka vetëm çmimin në €':'The Excel has the price in € only','Excel-i s\'ka nr. fature: fatura e fundit HQ e këtij produkti':"The Excel has no invoice number: this product's latest HQ invoice",
'Fatura e fundit HQ (Excel-i s\'ka nr. fature)':'Latest HQ invoice (the Excel has no invoice number)','Kursi i nënkuptuar: çmimi LEK i raportit ÷ çmimi € i Excel-it':"Implied rate: report LEK price ÷ Excel € price",
'e fundit':'latest','Fatura e fundit':'Latest invoice','CIF (fatura e fundit)':'CIF (latest invoice)','CIF Net sipas faturës HQ':'CIF Net per HQ invoice',
'Shitjet u morën nga fleta "Shitje" brenda file-it të distributorit. Për një kontroll të pavarur, ngarko raportin e shitjeve te skeda "Shitjet".':
 'Sales were taken from the "Shitje" sheet inside the distributor\'s file. For an independent check, upload the sales report in the "Sales" tab.',
'Në fund të Excel-it distributori kërkon':'At the bottom of the Excel the distributor asks for',
'Ky ishte raporti i shitjeve dhe u ngarkua si i tillë. Tani zgjidh edhe Excel-in e kompensimit të distributorit.':"This was the sales report and was loaded as such. Now choose the distributor's compensation Excel too.",
'Nuk u gjet tabela e kompensimit. Duhen të paktën kolonat e produktit (Product / Artikulli), sasisë (Total Monthly Sales / Kuti), CIF Net ose CIF Gross, dhe "Total value to be compensated".':
 'The compensation table was not found. At least the product (Product / Artikulli), quantity (Total Monthly Sales / Kuti), CIF Net or CIF Gross and "Total value to be compensated" columns are needed.',
/* faturat */
'Faturat e blerjes së distributorëve':"Distributors' purchase invoices",
'Tërhiq këtu Excel-in e faturave, ose':'Drag the invoices Excel here, or','Asnjë faturë e ngarkuar.':'No invoices loaded.','Ngarko faturat për të parë panelin.':'Upload the invoices to see the dashboard.',
'Fshi faturat':'Delete invoices','Sipas distributorit':'By distributor','Sipas produktit':'By product','Blerjet neto (€) sipas muajit':'Net purchases (€) by month',
'Nr. fature':'Invoice no.','Data':'Date','Rreshta':'Lines','Kuti':'Boxes','Bruto €':'Gross €','Zbritja %':'Discount %','Neto €':'Net €','Produktet · CIF € → CIF Net €':'Products · CIF € → CIF Net €',
'Kërko (produkt, nr. fature, lot)':'Search (product, invoice no., batch)','Nga muaji':'From month','Deri në muajin':'To month','Shfaq të gjitha':'Show all',
'vetëm në këtë shfletues':'only in this browser',
'Shitjet e muajve të kaluar (për FIFO)':'Sales of previous months (for FIFO)','Ngarko raporte të kaluara':'Upload past reports',
'CIF Net llogaritet me FIFO: shitjet e muajve të mëparshëm zbriten nga importet sipas radhës, importi më i vjetër shitet i pari. Që të dalë saktë, duhen raportet e shitjeve të çdo muaji që nga importi i parë i produktit. Çdo raport që ngarkon te Shitjet ruhet këtu vetë; raportet e vjetra mund t\'i ngarkosh të gjitha njëherësh (muaji merret nga datat ose nga emri i file-it). Ruhen vetëm në këtë shfletues.':
 "CIF Net is calculated with FIFO: sales of previous months are deducted from the imports in order, the oldest import is sold first. For accurate results you need the sales reports of every month since the product's first import. Every report you upload in Sales is saved here automatically; old reports can be uploaded all at once (the month is taken from the dates or from the file name). They are kept only in this browser.",
'Ende pa histori. Çdo raport shitjesh që ngarkon (me distributorin dhe muajin) ruhet këtu vetë.':'No history yet. Every sales report you upload (with distributor and month) is saved here automatically.',
'Fshi':'Delete','Mungon raporti i këtij muaji':"This month's report is missing",'Duke lexuar… (një databazë e madhe mund të dojë disa sekonda)':'Reading… (a large database may take a few seconds)',
/* llogaritja */
'Llogaritja për produkt':'Calculation by product','Totali i llogaritur':'Calculated total','Totali për kompensim':'Total to compensate','Produkte që kompensohen':'Products compensated','Produkte me vërejtje':'Products with notes',
'CIF Gross €':'CIF Gross €','Zbritja e faturës %':'Invoice discount %','CIF Net €':'CIF Net €','Rimb.':'Reimb.','Çmimi pa skonto LEK':'Price before discount LEK','Çmimi pa skonto':'Price before discount','Kursi':'Rate','Çmimi WS €':'WS price €','Zbritja mesatare':'Average discount','Zbr. mes.':'Avg disc.','Zbritja mes.':'Avg disc.',
'WS Net €':'WS Net €','Fitimi/kuti €':'Profit/box €','Sasia neto':'Net qty','Sasia e shitur':'Qty sold','Fitim/Humbje €':'Profit/Loss €','15% Fitim vlerë €':'15% profit value €','15%/kuti €':'15%/box €','Për kompensim €':'To compensate €','Statusi':'Status',
'Kompensohet':'Compensated','Përjashtuar':'Excluded','Pa shitje':'No sales','Skonto 0–0.9%':'Discount 0–0.9%','Fitim ≥ 15%':'Profit ≥ 15%',
'Skonto 0–0.9% – nuk kompensohet':'Discount 0–0.9% – not compensated','Fitim ≥ 15% – nuk kompensohet':'Profit ≥ 15% – not compensated','Përjashtuar nga kompensimi':'Excluded from compensation',
'Produkt tenderi – nuk kompensohet':'Tender product – not compensated','OnceAir nuk kompensohet (asnjë distributor)':'OnceAir is not compensated (any distributor)','Ornisid nuk kompensohet (asnjë distributor)':'Ornisid is not compensated (any distributor)',
'Lista 2026':'2026 list','Excel-i i distributorit':"Distributor's Excel",'Fatura HQ (Excel)':'HQ invoice (Excel)','Fatura e fundit HQ':'Latest HQ invoice',
'Për kompensim = 15% × WS Net € × Sasia neto − (WS Net € − CIF Net €) × Sasia neto. Nuk kompensohen: produktet me skonto totale nga 0 deri 0.9% dhe ato me fitim 15% ose më shumë. Kur kthimet janë më shumë se shitjet, sasia neto del negative dhe llogaritja bëhet me minus. Vlerat negative përfshihen në total.':
 'To compensate = 15% × WS Net € × Net qty − (WS Net € − CIF Net €) × Net qty. Not compensated: products with a total discount of 0 to 0.9% and those with a profit of 15% or more. When returns exceed sales, the net quantity is negative and the calculation is done with a minus. Negative values are included in the total.',
'Nuk ka shitje. Shko te':'No sales. Go to','për t\'i ngarkuar.':'to upload them.',
'Ruaj për miratim':'Save for approval','Ruaj (shkarko file-in për miratim)':'Save (download the file for approval)','Shkarkohet një file Excel me llogaritjen. Dërgoje me email te Abdi Ibrahim; ata e hapin në këtë faqe duke e ngarkuar te Shitjet.':
 'An Excel file with the calculation is downloaded. Email it to Abdi Ibrahim; they open it on this page by uploading it in Sales.',
'Shënime':'Notes','Shënime për Abdi Ibrahim':'Notes for Abdi Ibrahim','Miratimi':'Approval','Miratoi (emri)':'Approved by (name)','Miratoi (Abdi Ibrahim):':'Approved by (Abdi Ibrahim):','Firma: ______________________':'Signature: ______________________',
'Mirato dhe shkarko file-in e miratuar':'Approve and download the approved file','Kthe me vërejtje':'Return with notes','Mbyll file-in':'Close file','dhe dërgoje file-in te Abdi Ibrahim':'and send the file to Abdi Ibrahim',
'1. Zgjidh distributorin dhe muajin':'1. Select the distributor and month','2. Ngarko shitjet':'2. Upload the sales','3. Kontrollo':'3. Check','4. Ruaj për miratim':'4. Save for approval','llogaritjen dhe vërejtjet':'the calculation and notes',
/* shitjet */
'Ngarko shitjet e muajit':"Upload the month's sales",'Ngarko raportin e shitjeve të muajit ashtu siç e nxjerr sistemi juaj (rresht për rresht, me kthimet dhe bonuset). Faqja e njeh vetë formatin dhe i grupon shitjet sipas produktit.':
 "Upload the month's sales report as your system exports it (line by line, with returns and bonuses). The page recognises the format and groups the sales by product.",
'Tërhiq këtu file-in Excel/CSV me shitjet, ose':'Drag the Excel/CSV sales file here, or','Zgjidh distributorin lart djathtas para se të ngarkosh.':'Select the distributor at the top right before uploading.',
'Ose kopjo tabelën nga Excel (bashkë me titujt) dhe ngjite këtu:':'Or copy the table from Excel (with headers) and paste it here:','Lexo tekstin e ngjitur':'Read pasted text','Provo me shembullin (Asgeto, Korrik 2026)':'Try the example (Asgeto, July 2026)',
'Raporti i shitjeve':'Sales report','Nuk ka shitje të ngarkuara.':'No sales loaded.','Fleta':'Sheet','Vlera bruto':'Gross value','Vlera neto':'Net value','Vlera bruto LEK (pa kthime)':'Gross value LEK (excl. returns)','Vlera bruto LEK neto':'Net gross value LEK','Zbritja LEK neto':'Net discount LEK','Zbritje €':'Discount €',
'Asgeto: raporti me kolonat Description, Invoiced Quantity, Amount, Discount Amount, Vendor (llogariten vetëm rreshtat ABDIIBRAHIM PH1).':'Asgeto: report with columns Description, Invoiced Quantity, Amount, Discount Amount, Vendor (only ABDIIBRAHIM PH1 lines are counted).',
'Trimed: eksporti "Detajet" (fleta Export) me kolonat Artikulli - Pershkrimi, Sasia, Vlera Bruto, Zbritja.':'Trimed: the "Detajet" export (Export sheet) with columns Artikulli - Pershkrimi, Sasia, Vlera Bruto, Zbritja.',
'Zgjidh fillimisht distributorin lart djathtas, pastaj ngarko raportin.':'First select the distributor at the top right, then upload the report.',
'Nuk u gjet tabela e shitjeve në këtë file. Ngarko raportin e shitjeve të distributorit (Asgeto, Trimed ose Intermed).':"No sales table was found in this file. Upload the distributor's sales report (Asgeto, Trimed or Intermed).",
'Merren vetëm rreshtat me Vendor "ABDIIBRAHIM PH1".':'Only lines with Vendor "ABDIIBRAHIM PH1" are counted.',
/* kontrolli */
'Kontrolli i çmimeve dhe sasive':'Price and quantity checks','Krahaso me file-in e muajit të kaluar (opsionale):':"Compare with last month's file (optional):",'Zgjidh file-in e ruajtur':'Choose the saved file','Prag ndryshimi sasie (%)':'Quantity change threshold (%)',
'Asnjë vërejtje.':'No notes.','Ngarko shitjet fillimisht.':'Upload the sales first.','Zbritja ndryshoi':'Discount changed','I ri këtë muaj':'New this month','Çmimi ndryshoi':'Price changed',
/* produktet */
'Lista e produkteve dhe CIF':'Product and CIF list','Kodi SAP':'SAP code','Me rimbursim':'Reimbursed','Tender':'Tender','Produktet e tenderit nuk kompensohen':'Tender products are not compensated',
'Çmimi net/kuti LEK (raport)':'Net price/box LEK (report)','Çmimi net/kuti € (raport)':'Net price/box € (report)','Emri në shitje':'Name in sales','– pa lidhje ende –':'– not linked yet –',
'Hyr si admin':'Log in as admin','Hyrja e adminit':'Admin login','Hyr':'Log in','Dil':'Log out','Admin:':'Admin:','Anulo':'Cancel','Anulo ndryshimet':'Discard changes','Publiko ndryshimet':'Publish changes','↻ Rifresko listën':'↻ Refresh list','↻ Rifresko':'↻ Refresh',
'Ngjit token-in e GitHub (fine-grained, vetëm për repon "kompensimi", leje "Contents: Read and write"). Token-i mbahet vetëm në këtë faqe sa është e hapur dhe nuk ruhet askund.':
 'Paste the GitHub token (fine-grained, only for the "kompensimi" repo, permission "Contents: Read and write"). The token is kept only on this page while it is open and is not stored anywhere.',
'Lista nuk u lexua dot nga GitHub. Provo përsëri pas pak.':'The list could not be read from GitHub. Try again shortly.',
'Për të publikuar, hyr si admin me token-in e GitHub. Ndryshimet e tua mbeten.':'To publish, log in as admin with the GitHub token. Your changes are kept.',
/* rregullat */
'Rregullat e kompensimit':'Compensation rules',
'Nuk kompensohen':'Not compensated',
'Çmimi LEK = çmimi i shitjes pa skonto për 1 kuti nga raporti; nëse produkti është shitur me disa çmime të ndryshme, merret mesatarja e këtyre çmimeve':'Price LEK = the selling price before discount for 1 box from the report; if the product was sold at several different prices, the average of those prices is taken',
'Për çdo rresht të raportit gjendet çmimi pa skonto për kuti. Nëse produkti ka':'For each line of the report the price per box before discount is found. If the product has','një çmim':'one price',', merret ai; nëse ka':', that price is used; if it has','disa çmime të ndryshme':'several different prices',', merret':', the calculator takes','mesatarja e këtyre çmimeve':'the average of those prices',
'(secili çmim llogaritet një herë, pavarësisht sa kuti u shitën me të).':'(each price counts once, regardless of how many boxes were sold at it).',
'P.sh. Tarden te Trimed në tetor u shit me 120.00 dhe me 90.00 → çmimi = (120.00 + 90.00) ÷ 2 = 105.00.':'E.g. Tarden at Trimed in October sold at 120.00 and at 90.00 → price = (120.00 + 90.00) ÷ 2 = 105.00.',
'Si llogaritet çmimi i wholesaler (WS)':'How the wholesaler (WS) price is calculated',
'Hapi 1 – Çmimi LEK për 1 kuti (pa skonto).':'Step 1 – Price in LEK for 1 box (before discount).',
'Për çdo rresht të raportit gjendet çmimi pa skonto për kuti, dhe merret':'For each line of the report the price per box before discount is found, and the calculator takes',
'çmimi që del më shpesh sipas sasisë':'the most frequent price by quantity',', kurrë mesatarja.':', never the average.',
'Çmimi për kuti':'Price per box','Asgeto (formati i ri)':'Asgeto (new format)','Asgeto (formati i vjetër)':'Asgeto (old format)','kolona "Unit Price LCY"':'the "Unit Price LCY" column',
'raporti ka vetëm vlerën neto, prandaj çmimi pa skonto merret si çmimi më i lartë për kuti me të cilin u shit produkti atë muaj':'the report has only the net value, so the price before discount is taken as the highest price per box the product sold at that month',
'P.sh. nëse 900 kuti u shitën me 120.00 dhe 100 me 118.00, çmimi është 120.00.':'E.g. if 900 boxes were sold at 120.00 and 100 at 118.00, the price is 120.00.',
'Hapi 3 – WS Net € = WS € × (1 − zbritja mesatare).':'Step 3 – WS Net € = WS € × (1 − average discount).',
'Zbritja mesatare është e gjithë muajit për produktin: zbritja totale LEK ÷ vlera bruto totale LEK, e saktë pa rrumbullakim.':"The average discount is the product's whole month: total discount LEK ÷ total gross value LEK, exact and not rounded.",
'Shembull – Demax 10mg, Asgeto nëntor (me rimbursim): Çmimi LEK 2,152.20 → WS € = 2,152.20 ÷ 96.5 = 22.30 → zbritja mesatare 47.91% → WS Net € = 22.30 × (1 − 0.4791) = 11.62.':'Example – Demax 10mg, Asgeto November (reimbursed): Price LEK 2,152.20 → WS € = 2,152.20 ÷ 96.5 = 22.30 → average discount 47.91% → WS Net € = 22.30 × (1 − 0.4791) = 11.62.',
'Te "Llogaritja" këto shihen në kolonat "Çmimi pa skonto LEK", "Kursi", "Çmimi WS €", "Zbr. mes." dhe "WS Net €".':'In "Calculation" these appear in the columns "Price before discount LEK", "Rate", "WS price €", "Avg disc." and "WS Net €".',
'Zbritja Excel':'Discount Excel','Zbritja raport':'Discount report','Kursi zyrtar':'Official rate','TOTALI PAS ZBRITJES':'TOTAL AFTER DISCOUNT','Zbritja e faturës':'Invoice discount','15% Fitim/kuti €':'15% profit/box €',
'Klienti':'Customer','Lot':'Batch','Material':'Material','CIF €':'CIF €','Zbritja €':'Discount €','Nr. rreshtash':'No. of lines','Sasia neto (me kthime)':'Net qty (incl. returns)','Sasia e shitur (pa kthime)':'Qty sold (excl. returns)',
'Janar':'January','Shkurt':'February','Mars':'March','Prill':'April','Maj':'May','Qershor':'June','Korrik':'July','Gusht':'August','Shtator':'September','Tetor':'October','Nëntor':'November','Dhjetor':'December',
'Kursi pa rimbursim paracaktohet 95.84 (me rimbursim 96.5); të dy mund të ndryshohen lart.':'The non-reimbursed rate defaults to 95.84 (reimbursed 96.5); both can be changed at the top.',
'Distributori nuk e ka kompensuar këtë produkt':'The distributor did not compensate this product','Tabelë e përmbledhur':'Summary table','Përputhet':'Matches','Diferencë €':'Difference €',
'Miratuar':'Approved','Në pritje të miratimit.':'Awaiting approval.','Në pritje të miratimit':'Awaiting approval','KTHYER ME VËREJTJE':'RETURNED WITH NOTES','Dërguar më':'Sent on','Shënim nga distributori':'Note from the distributor',
'Diferenca vjen nga ndryshimi i CIF-eve ose i kurseve që nga momenti kur distributori e llogariti. Llogaritja më poshtë është me të dhënat aktuale.':'The difference comes from changes in CIFs or exchange rates since the distributor calculated it. The calculation below uses the current data.',
'TOTALI PËR KOMPENSIM (pas zbritjes)':'TOTAL TO COMPENSATE (after discount)','Çmimi pa skonto LEK (1 kuti)':'Price before discount LEK (1 box)','Çmimi më parë':'Previous price','Ndr. çmimi':'Price chg.','Sasia më parë':'Previous qty','Ndr. sasie':'Qty chg.','Zbr. më parë':'Previous disc.','Pa shitje këtë muaj':'No sales this month',
'Llogaritja dhe Cross-check i përdorin menjëherë. Që të mbeten edhe kur rihap faqen, kliko "Publiko ndryshimet".':'Calculation and Cross-check use them immediately. To keep them when you reopen the page, click "Publish changes".',
'Lista u ndryshua diku tjetër ndërkohë. Rifresko faqen dhe bëji ndryshimet përsëri.':'The list was changed elsewhere meanwhile. Refresh the page and make the changes again.',
'Rillogaritur me listën e fundit të CIF nga GitHub':'Recalculated with the latest CIF list from GitHub','Rillogaritur (lista nga GitHub nuk u lexua, u përdor ajo aktuale)':'Recalculated (the GitHub list could not be read, the current one was used)','Rillogaritur me ndryshimet e papublikuara te Produktet & CIF':'Recalculated with the unpublished changes in Products & CIF',
'Emri në Excel':'Name in Excel','Përshkrimi':'Description','Shfletuesi nuk lejoi ruajtjen; të dhënat vlejnë vetëm sa është e hapur faqja.':'The browser did not allow saving; the data is valid only while the page is open.',
'Të gjithë distributorët':'All distributors','Ky raport duket si':'This report looks like',', por distributori i zgjedhur është':', but the selected distributor is','. Kontrollo distributorin ose file-in.':'. Check the distributor or the file.',
'Ky është file-i i kompensimit të distributorit, prandaj u hap te':"This is the distributor's compensation file, so it was opened in",'(zgjidh distributorin lart).':'(select the distributor at the top).','te skeda Faturat.':'in the Invoices tab.',
'është file kompensimi dhe u hap te':'is a compensation file and was opened in','është raport shitjesh, por nuk u ngarkua: shiko mesazhin te':'is a sales report but was not loaded: see the message in',
'Nuk ka shitje. Shko te':'No sales. Go to','markë+dozë':'brand+dose','Po':'Yes','Jo':'No',
'Faturat nuk janë ngarkuar: ngarko Excel-in e faturave te skeda':'The invoices are not loaded: upload the invoices Excel in the tab',
'që të kontrollohen nr. i faturës, CIF-i dhe zbritja.':'so that the invoice no., CIF and discount are checked.','p.sh. Rivoksar ose 930010334':'e.g. Rivoksar or 930010334','CIF Net mes.':'Avg CIF Net','Zbr. fat.':'Inv. disc.','Këto rregulla i zbaton kalkulatori automatikisht te Llogaritja dhe Cross-check. Lista e produkteve të përjashtuara dhe e tenderit përditësohet vetë.':
 'The calculator applies these rules automatically in Calculation and Cross-check. The lists of excluded and tender products update automatically.',
'1. Formula (për çdo produkt, në total – jo për lot)':'1. Formula (per product, in total – not per batch)','2. Nuk kompensohen':'2. Not compensated','3. CIF Net që përdoret (FIFO)':'3. CIF Net used (FIFO)','4. Distributorët':'4. Distributors',
'CIF Net € = CIF Gross × (1 − zbritja e faturës)':'CIF Net € = CIF Gross × (1 − invoice discount)',
'Çmimi LEK = çmimi fiks pa skonto për 1 kuti nga raporti i shitjeve (çmimi që del më shpesh sipas sasisë, jo mesatarja)':'Price LEK = fixed price before discount for 1 box from the sales report (the most frequent price by quantity, not the average)',
'Zbritja mesatare = Zbritja LEK neto ÷ Vlera bruto LEK neto (e saktë, pa rrumbullakim)':'Average discount = Net discount LEK ÷ Net gross value LEK (exact, not rounded)',
'Fitimi % = (WS Net − CIF Net) ÷ WS Net':'Profit % = (WS Net − CIF Net) ÷ WS Net',
'Për kompensim € = 15% × WS Net × sasia neto − (WS Net − CIF Net) × sasia neto':'To compensate € = 15% × WS Net × net qty − (WS Net − CIF Net) × net qty',
'Sasia neto negative (kthime më shumë se shitje) llogaritet me minus':'A negative net quantity (more returns than sales) is calculated with a minus',
'Zbritja mesatare shtesë % (nëse vendoset) ul totalin përfundimtar':'The additional average discount % (if set) reduces the final total',
'Produktet me zbritje mesatare totale nga':'Products with a total average discount from','0% deri 0.9%':'0% to 0.9%','Produktet me fitim':'Products with a profit of','15% ose më shumë':'15% or more','(kompensimi = 0, jo negativ)':'(compensation = 0, not negative)',
'Produktet e tenderit':'Tender products','(të gjithë distributorët):':'(all distributors):','– ndryshohen te "Produktet & CIF", kolona Tender':'– changed in "Products & CIF", Tender column','– Të gjithë distributorët:':'– All distributors:','asnjë':'none',
'Importet (faturat HQ) radhiten sipas datës; importi më i vjetër shitet i pari. Shitjet e muajve të mëparshëm zbriten nga importet, dhe sasia e këtij muaji merr CIF Net të importit që po shitet.':
 "Imports (HQ invoices) are ordered by date; the oldest import is sold first. Sales of previous months are deducted from the imports, and this month's quantity takes the CIF Net of the import being sold.",
'Historiku i shitjeve ngarkohet te "Faturat" → "Shitjet e muajve të kaluar" (fleta Databasa ose raportet mujore). Muaj me të kuqe = mungojnë shitjet e atij muaji.':
 'The sales history is uploaded in "Invoices" → "Sales of previous months" (the Databasa sheet or the monthly reports). A month in red = that month\'s sales are missing.',
'Nëse FIFO nuk mund të aplikohet: (1) fatura HQ që citon Excel-i i distributorit, (2) CIF Net i Excel-it, (3) fatura e fundit HQ deri në muajin e shitjeve, (4) lista 2026.':
 "If FIFO cannot be applied: (1) the HQ invoice cited in the distributor's Excel, (2) the Excel's CIF Net, (3) the latest HQ invoice up to the sales month, (4) the 2026 list.",
'Llogaritja dhe Cross-check përdorin të njëjtin CIF Net.':'Calculation and Cross-check use the same CIF Net.',
'Asgeto: llogariten vetëm rreshtat me Vendor "ABDIIBRAHIM PH1". Pharma One trajtohet si Asgeto.':'Asgeto: only lines with Vendor "ABDIIBRAHIM PH1" are counted. Pharma One is treated as Asgeto.',
'Trimed dhe Intermed: kursi në Excel-in e tyre shpesh 95.84; rillogaritja përdor kursin zyrtar më lart.':'Trimed and Intermed: the rate in their Excel is often 95.84; the recalculation uses the official rate above.',
'me rimbursim,':'with reimbursement,','pa rimbursim':'without reimbursement','Burimi i CIF:':'CIF source:',
'lart djathtas':'at the top right','te skeda "Shitjet"':'in the "Sales" tab','Ngarko raportin e shitjeve te skeda':'Upload the sales report in the tab','ose shiko':'or see',
'në nr. fature, CIF, zbritje ose CIF Net.':'in invoice no., CIF, discount or CIF Net.',
'Libraria Excel nuk u ngarkua. Kontrollo internetin dhe rifresko faqen.':'The Excel library did not load. Check your internet and refresh the page.','Zgjidh muajin lart.':'Select the month at the top.','Zgjidh distributorin tënd lart.':'Select your distributor at the top.',
'Shkruaj emrin te "Miratoi".':'Write the name in "Approved by".','Shkruaj vërejtjet te "Shënime".':'Write the notes in "Notes".',
'Të fillohet nga e para?\n\nFshihen: raporti i shitjeve, Excel-i i distributorit (Cross-check), muaji dhe zbritja shtesë.\nMbeten: faturat e HQ dhe lista e produkteve & CIF.':
 'Start over?\n\nCleared: the sales report, the distributor Excel (Cross-check), the month and the additional discount.\nKept: the HQ invoices and the products & CIF list.',
'Ke ndryshime të papublikuara. Rifreskimi i fshin. Vazhdo?':'You have unpublished changes. Refreshing discards them. Continue?','Të fshihen të gjitha faturat e ngarkuara në këtë shfletues?':'Delete all invoices loaded in this browser?',
};

/* modele me numra / tekst të ndryshueshëm: [regex, zëvendësim] */
const P=[
[/^(\d+) produkte kanë vërejtje\.$/,'$1 products have notes.'],
[/^(\d+) me mospërputhje$/,'$1 mismatched'],
[/^U lexuan (\d+) produkte\. Vazhdo te$/,'$1 products read. Continue to'],
[/^U shtuan (\d+) rreshta faturash\.$/,'$1 invoice lines added.'],
[/^Faturat: u kontrolluan (\d+) rreshta\.(.*)$/,(m,a,b)=>`Invoices: ${a} lines checked.`+(b?' '+(tr(b.trim())||b.trim()):'')],
[/^Nr\. fature, CIF, zbritja dhe CIF Net përputhen\.$/,'Invoice no., CIF, discount and CIF Net match.'],
[/^Shfaq të gjitha \((\d+)\)$/,'Show all ($1)'],
[/^Fitim ([\d.,-]+)% ≥ 15% – nuk kompensohet$/,'Profit $1% ≥ 15% – not compensated'],
[/^Skonto (-?[\d.,]+)% \(0–0\.9%\) – nuk kompensohet$/,'Discount $1% (0–0.9%) – not compensated'],
[/^Sasia: Excel (.+), raporti (.+)$/,'Quantity: Excel $1, report $2'],
[/^Zbritja: Excel (.+), raporti (.+)$/,'Discount: Excel $1, report $2'],
[/^Çmimi: Excel (.+), raporti (.+)$/,'Price: Excel $1, report $2'],
[/^Kursi: Excel (.+), zyrtar (.+)$/,'Rate: Excel $1, official $2'],
[/^CIF: Excel (.+), fatura (.+)$/,'CIF: Excel $1, invoice $2'],
[/^faturë HQ (.+)$/,'HQ invoice $1'],
[/^Fatura (\S+) nuk gjendet te faturat e blerjes$/,'Invoice $1 not found in the purchase invoices'],
[/^CIF Net Excel ([\d.]+), fatura e fundit HQ (\S+): ([\d.]+) \(CIF ([\d.]+) −(\d+)%\)$/,'CIF Net Excel $1, latest HQ invoice $2: $3 (CIF $4 −$5%)'],
[/^CIF Net ([\d.]+) nga fatura e fundit (\S+) \((.+)\), zbritja (\d+)%$/,'CIF Net $1 from the latest invoice $2 ($3), discount $4%'],
[/^CIF Net nga lista 2026 \((.+)\), nuk u gjet faturë$/,'CIF Net from the 2026 list ($1), no invoice found'],
[/^FIFO s'u aplikua: mungojnë shitjet e (.+)$/,(m,a)=>'FIFO not applied: missing sales for '+mshort(a)],
[/^FIFO: CIF Net ([\d.]+) \((.+)\), Excel ([\d.]+)$/,(m,a,b,c)=>`FIFO: CIF Net ${a} (${fifoLbl(b)}), Excel ${c}`],
[/^(@?)(Burimi: )?FIFO: (.+)$/,(m,at,src,b)=>(src?'Source: ':'')+'FIFO: '+fifoLbl(b)],
[/^Burimi: (.+)$/,(m,a)=>'Source: '+(tr(a)||a)],
[/^Fatura e fundit (\S+)( · pa FIFO \(mungojnë (\d+) muaj\))?$/,(m,a,b,n)=>`Latest invoice ${a}`+(b?` · no FIFO (${n} months missing)`:'')],
[/^Fatura (\d{6,})$/,'Invoice $1'],
[/^(\d+) fatura · (\d+) rreshta · (.+) – (.+) · përditësuar (.+)$/,(m,a,b,c,d,e)=>`${a} invoices · ${b} lines · ${mshort(c)} – ${mshort(d)} · updated ${e}`],
[/^Distributori: (.+)$/,'Distributor: $1'],
[/^Kompensimi Abdi Ibrahim – (.*) · (.+)$/,(m,a,b)=>`Abdi Ibrahim Compensation – ${a} · ${b==='(pa muaj)'?'(no month)':mlong(b)}`],
[/^\(pas zbritjes ([\d.,]+)% nga totali € ([\d.,]+)\)\. Me të njëjtën zbritje, rillogaritja jep$/,'(after a $1% discount on the total € $2). With the same discount, the recalculation gives'],
[/^(.+) · fleta "(.+)" · (.+) · (\d+) produkte$/,(m,a,b,c,d)=>`${a} · sheet "${b}" · ${tr(c)||c} · ${d} products`],
[/^(.+) · fleta "Shitje" \(brenda file-it të distributorit\)( · (\d+) produkte)?$/,(m,a,b,d)=>`${a} · "Shitje" sheet (inside the distributor's file)`+(b?` · ${d} products`:'')],
[/^· (.+) · fleta "Shitje" \(brenda file-it të distributorit\)$/,"· $1 · \"Shitje\" sheet (inside the distributor's file)"],
[/^· (.+) · fleta "(.+)" · (.+)$/,(m,a,b,c)=>`· ${a} · sheet "${b}" · ${tr(c)||c}`],
[/^(.+) · fleta "(.+)" · (\d+) rreshta$/,'$1 · sheet "$2" · $3 lines'],
[/^(.*?)\s*U lanë jashtë (\d+) rreshta \(([\d.,]+) copë\) me vendor tjetër\.$/,(m,a,b,c)=>(a?(tr(a)||a)+' ':'')+`${b} lines (${c} units) with another vendor were left out.`],
[/^Gabim formule: me të dhënat e tyre del ([\d.,-]+), jo ([\d.,-]+)$/,'Formula error: with their own data it gives $1, not $2'],
[/^Fatura (\S+) nuk e ka këtë produkt$/,'Invoice $1 does not contain this product'],
[/^Nuk ka fatura për (.+) te skeda Faturat\.$/,'No invoices for $1 in the Invoices tab.'],[/^Nuk ka fatura për$/,'No invoices for'],
[/^U shtuan (\d+) rreshta faturash(, (\d+) ishin ngarkuar më parë dhe u anashkaluan)?\.?$/,(m,a,b,c)=>`${a} invoice lines added`+(b?`, ${c} were already loaded and skipped`:'')+'.'],
[/^Nuk u lexua: (.*)$/,'Not read: $1'],
[/^(.+) është raport shitjesh dhe u ngarkua te$/,'$1 is a sales report and was loaded in'],
[/^\((\d+) produkte, € ([\d.,]+)\)\.$/,'($1 products, € $2).'],
[/^Kthyer me vërejtje nga (.+)$/,'Returned with notes by $1'],[/^— dërguar më (.+)$/,'— sent on $1'],[/^(.+) – dërguar më (.+)$/,'$1 – sent on $2'],
[/^\(ndryshuar më (.+)\)$/,'(changed on $1)'],[/^Lista u rifreskua nga GitHub(.*)\.$/,(m,a)=>'The list was refreshed from GitHub'+a.replace('ndryshuar më','changed on')+'.'],
[/^(.+): fleta Databasa s'ka rreshta për Trimed, Intermed ose Pharmaone$/,'$1: the Databasa sheet has no lines for Trimed, Intermed or Pharmaone'],
[/^(.+): (zgjidh distributorin lart|nuk u gjet muaji|nuk u gjet raport shitjesh)$/,(m,a,b)=>a+': '+({'zgjidh distributorin lart':'select the distributor at the top','nuk u gjet muaji':'month not found','nuk u gjet raport shitjesh':'no sales report found'})[b]],
[/^Cross-check kompensimi – (.*) · (.+)$/,(m,a,b)=>`Compensation cross-check – ${a} · ${mlong(b)}`],
[/^Excel: (.+) · Raporti: (.+)$/,(m,a,b)=>`Excel: ${a} · Report: ${tr(b)||b}`],
[/^Zbritje mesatare shtesë ([\d.,]+)%$/,'Additional average discount $1%'],
[/^Hapi 2 – WS € = Çmimi LEK ÷ kursi$/,'Step 2 – WS € = Price LEK ÷ rate'],
[/^\(([\d.]+) me rimbursim, ([\d.]+) pa rimbursim\)\.$/,'($1 with reimbursement, $2 without).'],
[/^\(të gjithë distributorët\): (.*)$/,(m,a)=>'(all distributors): '+prodName(a)],
[/^Raporti Asgeto \((.+)\)$/,'Asgeto report ($1)'],[/^Raporti Trimed \((.+)\)$/,'Trimed report ($1)'],[/^Raporti Intermed(.*)$/,'Intermed report$1'],
[/^Abdi Ibrahim – Discount Rates 2026 \(CIF 2026 dhe zbritja 2026\)( · ndryshuar nga admini më (.+))?$/,(m,a,d)=>'Abdi Ibrahim – Discount Rates 2026 (2026 CIF and 2026 discount)'+(a?` · changed by admin on ${d}`:'')],
[/^(\d+) ndryshime: (.*)$/,'$1 changes: $2'],
[/^Kursi: (.+) me rimbursim, (.+) pa rimbursim$/,'Rate: $1 with reimbursement, $2 without'],
[/^WS Net € = \(Çmimi LEK ÷ kursi\) × \(1 − zbritja mesatare\) · kursi:$/,'WS Net € = (Price LEK ÷ rate) × (1 − average discount) · rate:'],
[/^Ngarko Excel-in e faturave \((.+)\)\. Mund të ngarkosh çdo muaj vetëm faturat e reja: faqja i shton te të tjerat dhe nuk i dyfishon\. Faturat ruhen$/,'Upload the invoices Excel ($1). Each month you can upload only the new invoices: the page adds them to the others without duplicating. Invoices are kept'],
[/^, në kompjuterin tënd, dhe nuk publikohen online\. Te Cross-check, çdo rresht i Excel-it të distributorit kontrollohet me këto fatura: nr\. i faturës, CIF-i, zbritja dhe CIF Net\.$/,", on your computer, and are not published online. In Cross-check, every line of the distributor's Excel is checked against these invoices: invoice no., CIF, discount and CIF Net."],
[/^\. CIF Gross, zbritja e faturës dhe rimbursimi mund të ndryshohen direkt në tabelë\.(.*)$/,'. CIF Gross, invoice discount and reimbursement can be changed directly in the table. The net price per box comes from the uploaded sales report (net value ÷ net quantity); it shows in red when below CIF Net. The "Name in sales" column shows how the product is linked to the distributors\' reports.'],
[/^U ruajtën: (.*)$/,(m,a)=>'Saved: '+a.replace(/(\b[a-zë]{3}) (\d\d)\b/g,(x,mm,y)=>mshort(mm+' '+y)).replace(/nga Excel-i i kompensimit/g,'from the compensation Excel')],
[/^U lanë jashtë \(s'janë distributorët tanë\): (.*)$/,"Left out (not our distributors): $1"],
[/^([a-zë]{3}) (\d\d) mungon$/,(m,a,b)=>mshort(a+' '+b)+' missing'],
[/^([a-zëA-ZË]{3}) (\d\d)( ×)?$/,(m,a,b,c)=>{ const r=mshort(a+' '+b); return r===a+' '+b?null:r+(c||''); }],
[/^(janar|shkurt|mars|prill|maj|qershor|korrik|gusht|shtator|tetor|nëntor|dhjetor) (\d{4})$/i,(m,a,b)=>mlong(a+' '+b)],
[/^(Janar|Shkurt|Mars|Prill|Maj|Qershor|Korrik|Gusht|Shtator|Tetor|Nëntor|Dhjetor)$/,(m,a)=>MONTHS_EN[MONTHS_SQ.indexOf(a.toLowerCase())]],
[/^U publikuan (\d+) ndryshime\. Tani vlejnë sa herë hapet faqja\.$/,'$1 changes published. They now apply every time the page opens.'],
[/^Të publikohen (\d+) ndryshime\? Do të vlejnë sa herë hapet faqja\.$/,'Publish $1 changes? They will apply every time the page opens.'],
[/^Të fshihen shitjet e (.+) për (.+)\?$/,(m,a,b)=>`Delete the sales of ${mshort(a)} for ${b}?`],
[/^Gabim në leximin e file-it: (.*)$/,'Error reading the file: $1'],
[/^Publikimi dështoi: (.*)$/,'Publishing failed: $1'],
[/^Nuk u hap dot: (.*)$/,'Could not open: $1'],
[/^Distributor i panjohur: (.*)$/,'Unknown distributor: $1'],
[/^− € ([\d.,]+)$/,'− € $1'],
[/^(.+) nuk kompensohet \(asnjë distributor\)$/,'$1 is not compensated (any distributor)'],
[/^(.+) nuk kompensohet për (.+)$/,'$1 is not compensated for $2'],
];
function mshort(s){ return String(s).replace(/\b([a-zëA-ZË]{3})\b/g,(x)=>{ const i=MSH_SQ.indexOf(x.toLowerCase()); return i<0?x:MSH_EN[i]; }); }
function mlong(s){ return String(s).replace(/\b(janar|shkurt|mars|prill|maj|qershor|korrik|gusht|shtator|tetor|nëntor|dhjetor)\b/gi,(x)=>MONTHS_EN[MONTHS_SQ.indexOf(x.toLowerCase())]); }
function fifoLbl(s){ return s.replace(/ kuti × /g,' boxes × ').replace(/\(mbi importet\)/g,'(above imports)').replace(/\(blerje në HQ para (.+?)\)/g,(m,a)=>`(HQ purchase before ${/^\d{4}$/.test(a)?a:mshort(a)})`); }
/* emrat e produkteve: vetëm forma farmaceutike */
const FORMS=[[/Film tabl\./g,'Film-coated tab.'],[/Tabl\. gastrorez\./g,'Gastro-resistant tab.'],[/Gastrorez\. tabl\./g,'Gastro-resistant tab.'],[/Tabl\. çlirim të zgjatur/g,'Prolonged-release tab.'],[/Film tabl\. çlirim të zgjatur/g,'Prolonged-release film-coated tab.'],
 [/Tabl\. për t'u përtypur/g,'Chewable tab.'],[/Tabl\. dispersuese/g,'Dispersible tab.'],[/Tabl\. shkumëzuese/g,'Effervescent tab.'],[/Tabl\. vaginale/g,'Vaginal tab.'],[/Ovula vaginale/g,'Vaginal ovules'],[/Tabl\./g,'Tab.'],
 [/Kaps\. inhalim/g,'Inhalation caps.'],[/Kaps\./g,'Caps.'],[/Spraj hundësh/g,'Nasal spray'],[/Spraj oral/g,'Oral spray'],[/Xhel/g,'Gel'],[/Tretësirë orale/g,'Oral solution'],[/Tretësirë gargarë/g,'Gargle solution'],
 [/Injeksion/g,'Injection'],[/Pika orale/g,'Oral drops'],[/Granula pediatrike/g,'Paediatric granules'],[/qeskë/g,'sachets'],[/\+ inhalator/g,'+ inhaler'],[/doza/g,'doses']];
function prodName(s){ let r=s; for(const [a,b] of FORMS) r=r.replace(a,b); return r; }

const cache=new Map();
function tr(s){
  if(s==null) return null; const k=String(s); if(cache.has(k)) return cache.get(k);
  const t=k.trim(); let r=null;
  if(!t) r=null;
  else if(D[t]!=null) r=D[t];
  else if(t.includes('; ')){ const parts=t.split('; '), tp=parts.map(x=>tr(x)); if(tp.some(x=>x!=null)) r=parts.map((x,i)=>tp[i]==null?x:tp[i]).join('; '); }
  else { for(const [re,rep] of P){ if(re.test(t)){ const v=typeof rep==='function'?t.replace(re,rep):t.replace(re,rep); if(v!=null && v!=='null'){ r=v; break; } } }
    if(r==null && / – /.test(t)){ const v=prodName(t); if(v!==t) r=v; }
    if(r==null && /\bmuaj\b|\bkuti\b/.test(t)){ r=null; } }
  if(r==null && t.includes('; ')){ const parts=t.split('; '), tp=parts.map(x=>tr(x)); if(tp.some(x=>x!=null)) r=parts.map((x,i)=>tp[i]==null?x:tp[i]).join('; '); }
  const out = r==null ? null : k.replace(t,r);
  cache.set(k,out); return out;
}
window.trEN=tr;

let LANG='sq'; try{ LANG=localStorage.getItem('abdi_lang')||'sq'; }catch(e){}
const ORIG=new WeakMap(), ORIGA=new WeakMap(), DONE=new WeakMap();
function doText(n){
  if(LANG!=='en'){ if(ORIG.has(n) && DONE.get(n)===n.nodeValue){ n.nodeValue=ORIG.get(n); } return; }
  if(DONE.get(n)===n.nodeValue) return;
  const p=n.parentElement; if(!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName) || p.closest('[data-notr]')) return;
  const v=tr(n.nodeValue); if(v!=null && v!==n.nodeValue){ ORIG.set(n,n.nodeValue); n.nodeValue=v; DONE.set(n,v); }
}
function doAttrs(el){
  for(const a of ['title','placeholder']){ if(!el.hasAttribute || !el.hasAttribute(a)) continue;
    const m=ORIGA.get(el)||{}; const cur=el.getAttribute(a);
    if(LANG!=='en'){ if(m[a] && m[a].en===cur){ el.setAttribute(a,m[a].sq); } continue; }
    if(m[a] && m[a].en===cur) continue;
    const v=tr(cur); if(v!=null && v!==cur){ m[a]={sq:cur,en:v}; ORIGA.set(el,m); el.setAttribute(a,v); } }
}
function walk(root){
  if(!root) return;
  if(root.nodeType===3){ doText(root); return; }
  if(root.nodeType!==1 && root.nodeType!==9 && root.nodeType!==11) return;
  if(root.nodeType===1) doAttrs(root);
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);
  let n; while(n=w.nextNode()){ if(n.nodeType===3) doText(n); else doAttrs(n); }
}
let busy=false;
const mo=new MutationObserver(ms=>{ if(busy||LANG!=='en') return; busy=true;
  try{ for(const m of ms){ if(m.type==='characterData') doText(m.target); else if(m.type==='attributes') doAttrs(m.target); else m.addedNodes.forEach(walk); } } finally{ busy=false; } });
function apply(){
  busy=true; try{ walk(document.body); document.title = LANG==='en' ? (tr(document.title)||document.title) : (ORIG_TITLE||document.title); } finally{ busy=false; }
  document.documentElement.lang = LANG==='en'?'en':'sq';
  const b=document.getElementById('btnLang'); if(b){ b.textContent = LANG==='en'?'SQ':'EN'; b.title = LANG==='en'?'Shqip':'English'; }
}
let ORIG_TITLE='';
function setLang(l){ LANG=l; try{ localStorage.setItem('abdi_lang',l); }catch(e){} apply(); }
window.setLang=setLang;
/* mesazhet alert / confirm */
const _a=window.alert.bind(window), _c=window.confirm.bind(window);
window.alert=m=>_a(LANG==='en'?(tr(m)||m):m);
window.confirm=m=>_c(LANG==='en'?(tr(m)||m):m);
/* Excel-et që shkarkohen: titujt dhe tekstet përkthehen kur faqja është në anglisht */
function hookXlsx(){ if(!window.XLSX||!XLSX.utils||XLSX.utils._trHooked) return !!(window.XLSX&&XLSX.utils&&XLSX.utils._trHooked);
  const f=XLSX.utils.aoa_to_sheet; XLSX.utils.aoa_to_sheet=function(aoa,...rest){ if(LANG==='en'&&Array.isArray(aoa)&&!JSON.stringify(aoa.slice(0,3)).match(/KOMPENSIMI_DATA|Nr\. rreshtash/)) aoa=aoa.map(r=>Array.isArray(r)?r.map(c=>typeof c==='string'?(tr(c)||c):c):r); return f.call(this,aoa,...rest); };
  XLSX.utils._trHooked=true; return true; }
function init(){
  ORIG_TITLE=document.title;
  const box=document.querySelector('header .controls');
  if(box && !document.getElementById('btnLang')){ const b=document.createElement('button'); b.id='btnLang'; b.className='noprint'; b.style.fontWeight='700'; b.onclick=()=>setLang(LANG==='en'?'sq':'en'); box.appendChild(b); }
  mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['title','placeholder']});
  apply();
  if(!hookXlsx()){ const iv=setInterval(()=>{ if(hookXlsx()) clearInterval(iv); },500); setTimeout(()=>clearInterval(iv),30000); }
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();

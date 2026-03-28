// ============================================================
// SAMPLE DATA – AI Legal Knowledge Assistant (AK) Prototype
// Czech law firm, 10 users, Kleos-integrated
// ============================================================

export interface User {
  id: string;
  name: string;
  role: "partner" | "senior" | "junior" | "paralegal";
  email: string;
  avatar: string;
  kleosAccess: string[]; // Matter IDs the user can see
  isDataSteward?: boolean;
}

export interface Client {
  id: string;
  name: string;
  ico: string;
  sector: string;
}

export interface Matter {
  id: string;
  clientId: string;
  title: string;
  area: string;
  status: "active" | "closed" | "archived";
  ethicalWall: boolean;
  assignedUsers: string[];
  documentCount: number;
}

export interface Document {
  id: string;
  title: string;
  matterId: string;
  clientId: string;
  type: "docx" | "pdf" | "msg";
  path: string;
  createdDate: string;
  validationStatus: "gold" | "final" | "draft" | "pending";
  contentPreview: string;
  relevanceScore?: number;
  tags: string[];
  author: string;
}

export interface SearchResult {
  document: Document;
  snippet: string;
  score: number;
  citation: string;
  highlights: string[];
}

export interface RiskItem {
  id: string;
  type: "missing_clause" | "contradiction" | "outdated_reference" | "non_standard";
  severity: "high" | "medium" | "low";
  description: string;
  suggestion: string;
  sourceDocId: string;
  goldStandardId: string;
}

export interface AuditEntry {
  id: string;
  userId: string;
  action: "search" | "view" | "download" | "risk_analysis" | "gold_standard_update";
  timestamp: string;
  details: string;
  matterId?: string;
  documentId?: string;
}

// ---- USERS ----
export const users: User[] = [
  { id: "u1", name: "JUDr. Martin Novák", role: "partner", email: "novak@ak.cz", avatar: "MN", kleosAccess: ["m1","m2","m3","m4","m5","m6","m7","m8"], isDataSteward: false },
  { id: "u2", name: "Mgr. Petra Dvořáková", role: "partner", email: "dvorakova@ak.cz", avatar: "PD", kleosAccess: ["m1","m3","m5","m7","m8"] },
  { id: "u3", name: "JUDr. Tomáš Horák", role: "senior", email: "horak@ak.cz", avatar: "TH", kleosAccess: ["m2","m4","m6","m8"] },
  { id: "u4", name: "Mgr. Jana Svobodová", role: "senior", email: "svobodova@ak.cz", avatar: "JS", kleosAccess: ["m1","m2","m5","m6"] },
  { id: "u5", name: "Mgr. Lukáš Černý", role: "junior", email: "cerny@ak.cz", avatar: "LČ", kleosAccess: ["m1","m3","m5"], isDataSteward: true },
  { id: "u6", name: "Mgr. Kateřina Malá", role: "junior", email: "mala@ak.cz", avatar: "KM", kleosAccess: ["m2","m4","m7"] },
  { id: "u7", name: "Mgr. Ondřej Veselý", role: "junior", email: "vesely@ak.cz", avatar: "OV", kleosAccess: ["m3","m6","m8"] },
  { id: "u8", name: "Bc. Eva Procházková", role: "paralegal", email: "prochazkova@ak.cz", avatar: "EP", kleosAccess: ["m1","m2","m3"] },
  { id: "u9", name: "JUDr. Pavel Kříž", role: "senior", email: "kriz@ak.cz", avatar: "PK", kleosAccess: ["m4","m5","m7","m8"] },
  { id: "u10", name: "Mgr. Tereza Nová", role: "junior", email: "nova@ak.cz", avatar: "TN", kleosAccess: ["m1","m6","m8"] },
];

// ---- CLIENTS ----
export const clients: Client[] = [
  { id: "c1", name: "ACME Industries s.r.o.", ico: "12345678", sector: "Průmysl" },
  { id: "c2", name: "TechCorp a.s.", ico: "87654321", sector: "Technologie" },
  { id: "c3", name: "Stavby Praha s.r.o.", ico: "11223344", sector: "Stavebnictví" },
  { id: "c4", name: "MediPharm Group a.s.", ico: "55667788", sector: "Farmacie" },
  { id: "c5", name: "GreenEnergy Czech s.r.o.", ico: "99887766", sector: "Energetika" },
];

// ---- MATTERS (SPISY) ----
export const matters: Matter[] = [
  { id: "m1", clientId: "c1", title: "Akvizice závodu Brno", area: "M&A", status: "active", ethicalWall: false, assignedUsers: ["u1","u4","u5","u8","u10"], documentCount: 47 },
  { id: "m2", clientId: "c1", title: "Pracovněprávní spor – Kolektivní smlouva", area: "Pracovní právo", status: "active", ethicalWall: false, assignedUsers: ["u3","u4","u6","u8"], documentCount: 23 },
  { id: "m3", clientId: "c2", title: "Licenční smlouva SaaS platform", area: "IT právo", status: "active", ethicalWall: true, assignedUsers: ["u1","u2","u5","u7","u8"], documentCount: 31 },
  { id: "m4", clientId: "c2", title: "GDPR Compliance Audit", area: "Ochrana dat", status: "active", ethicalWall: true, assignedUsers: ["u3","u6","u9"], documentCount: 18 },
  { id: "m5", clientId: "c3", title: "Veřejná zakázka – Most Litoměřice", area: "Veřejné zakázky", status: "active", ethicalWall: false, assignedUsers: ["u1","u2","u4","u5","u9"], documentCount: 56 },
  { id: "m6", clientId: "c4", title: "Registrace léčivého přípravku", area: "Regulatorní právo", status: "active", ethicalWall: true, assignedUsers: ["u3","u4","u7","u10"], documentCount: 34 },
  { id: "m7", clientId: "c4", title: "Obchodní spor – dodávka API", area: "Obchodní právo", status: "closed", ethicalWall: false, assignedUsers: ["u1","u2","u6","u9"], documentCount: 42 },
  { id: "m8", clientId: "c5", title: "EIA – Větrný park Vysočina", area: "Environmentální právo", status: "active", ethicalWall: false, assignedUsers: ["u1","u2","u3","u7","u9","u10"], documentCount: 29 },
];

// ---- DOCUMENTS ----
export const documents: Document[] = [
  // M1 – Akvizice závodu Brno
  { id: "d1", title: "Due Diligence Report – Závod Brno", matterId: "m1", clientId: "c1", type: "docx", path: "/spisy/ACME/akvizice-brno/DD_Report_Final.docx", createdDate: "2024-11-15", validationStatus: "gold", contentPreview: "Zpráva o právní prověrce (due diligence) závodu ACME Industries v Brně. Analýza vlastnických vztahů, zástavních práv, věcných břemen a smluvních závazků. Identifikovány 3 rizikové oblasti: nezapsané věcné břemeno na parcele č. 1234/5, probíhající pracovněprávní spor s bývalým zaměstnancem a nevypořádaný ekologický závazek z roku 2019.", tags: ["due diligence", "akvizice", "nemovitosti"], author: "JUDr. Martin Novák" },
  { id: "d2", title: "SPA – Share Purchase Agreement (draft v3)", matterId: "m1", clientId: "c1", type: "docx", path: "/spisy/ACME/akvizice-brno/SPA_v3_draft.docx", createdDate: "2024-12-01", validationStatus: "draft", contentPreview: "Smlouva o převodu obchodního podílu společnosti ACME Brno s.r.o. Kupní cena stanovena na základě enterprise value dle znaleckého posudku. Podmínky uzavření (conditions precedent) zahrnují: souhlas ÚOHS, vypořádání ekologického závazku a uzavření nové kolektivní smlouvy.", tags: ["SPA", "akvizice", "obchodní podíl"], author: "Mgr. Jana Svobodová" },
  { id: "d3", title: "Právní posouzení – Zástavní práva", matterId: "m1", clientId: "c1", type: "pdf", path: "/spisy/ACME/akvizice-brno/zastavni_prava_posouzeni.pdf", createdDate: "2024-10-20", validationStatus: "final", contentPreview: "Analýza zástavních práv váznoucích na nemovitostech závodu Brno. Identifikováno celkem 5 zástavních práv ve prospěch Komerční banky, a.s. Doporučení: vyžádat kvitanci a provést výmaz před closing.", tags: ["zástavní právo", "nemovitosti", "banka"], author: "Mgr. Lukáš Černý" },

  // M2 – Pracovněprávní spor
  { id: "d4", title: "Žaloba o neplatnost výpovědi", matterId: "m2", clientId: "c1", type: "docx", path: "/spisy/ACME/pracovni-spor/zaloba_neplatnost_vypovedi.docx", createdDate: "2024-09-10", validationStatus: "gold", contentPreview: "Žaloba k Okresnímu soudu v Brně o určení neplatnosti výpovědi z pracovního poměru dle § 69 zákoníku práce. Žalobce namítá, že výpověď dle § 52 písm. c) ZP je neplatná z důvodu nedodržení nabídkové povinnosti dle § 73a ZP.", tags: ["žaloba", "výpověď", "zákoník práce"], author: "JUDr. Tomáš Horák" },
  { id: "d5", title: "Vyjádření k žalobě – Pracovní spor", matterId: "m2", clientId: "c1", type: "docx", path: "/spisy/ACME/pracovni-spor/vyjadreni_k_zalobe.docx", createdDate: "2024-10-05", validationStatus: "final", contentPreview: "Vyjádření žalovaného (ACME Industries s.r.o.) k žalobě o neplatnost výpovědi. Argumentace: organizační změna byla řádně přijata rozhodnutím jednatele, nabídková povinnost nebyla dána, neboť zaměstnanec zastával pozici, pro kterou neexistovala jiná vhodná pracovní pozice.", tags: ["vyjádření", "pracovní spor", "organizační změna"], author: "Mgr. Kateřina Malá" },

  // M3 – Licenční smlouva SaaS
  { id: "d6", title: "Licenční smlouva – SaaS Platform (Gold Standard)", matterId: "m3", clientId: "c2", type: "docx", path: "/spisy/TechCorp/saas-licence/licencni_smlouva_GS.docx", createdDate: "2024-08-20", validationStatus: "gold", contentPreview: "Vzorová licenční smlouva pro poskytování SaaS služeb. Obsahuje ustanovení o SLA (99,5% dostupnost), odpovědnosti za škodu (cap na 12měsíční odměnu), escrow zdrojového kódu, právu na audit a mechanismu řešení sporů (rozhodčí řízení u Rozhodčího soudu při HK ČR).", tags: ["licenční smlouva", "SaaS", "SLA", "IT právo"], author: "JUDr. Martin Novák" },
  { id: "d7", title: "Příloha č. 3 – SLA a penalizace", matterId: "m3", clientId: "c2", type: "docx", path: "/spisy/TechCorp/saas-licence/priloha_3_SLA.docx", createdDate: "2024-08-25", validationStatus: "gold", contentPreview: "Detailní úprava Service Level Agreement. Definice dostupnosti, měření výkonnostních metrik, eskalační procedury a výpočet smluvních pokut. Kategorie incidentů: P1 (kritický, reakce do 1h), P2 (závažný, reakce do 4h), P3 (standardní, reakce do 8h).", tags: ["SLA", "smluvní pokuta", "incident management"], author: "Mgr. Ondřej Veselý" },

  // M4 – GDPR Audit
  { id: "d8", title: "GDPR Compliance Report – TechCorp", matterId: "m4", clientId: "c2", type: "pdf", path: "/spisy/TechCorp/gdpr-audit/GDPR_report_final.pdf", createdDate: "2024-07-15", validationStatus: "gold", contentPreview: "Komplexní audit zpracování osobních údajů dle Nařízení (EU) 2016/679. Identifikováno 12 procesů zpracování, z toho 3 vyžadují posouzení vlivu (DPIA). Hlavní zjištění: nedostatečné záznamy o činnostech zpracování dle čl. 30, chybějící smlouvy o zpracování se 2 subdodavateli.", tags: ["GDPR", "audit", "DPIA", "osobní údaje"], author: "JUDr. Tomáš Horák" },

  // M5 – Veřejná zakázka
  { id: "d9", title: "Nabídka do VZ – Most Litoměřice", matterId: "m5", clientId: "c3", type: "pdf", path: "/spisy/StavbyPraha/vz-most/nabidka_kompletni.pdf", createdDate: "2024-06-01", validationStatus: "final", contentPreview: "Kompletní nabídka do veřejné zakázky na rekonstrukci mostu v Litoměřicích. Nabídková cena: 187.500.000 Kč bez DPH. Kvalifikační předpoklady: reference na min. 3 srovnatelné stavby, certifikát ISO 9001 a ISO 14001, pojištění odpovědnosti min. 100 mil. Kč.", tags: ["veřejná zakázka", "nabídka", "stavebnictví"], author: "Mgr. Petra Dvořáková" },
  { id: "d10", title: "Námitky proti rozhodnutí zadavatele", matterId: "m5", clientId: "c3", type: "docx", path: "/spisy/StavbyPraha/vz-most/namitky_proti_rozhodnuti.docx", createdDate: "2024-08-10", validationStatus: "gold", contentPreview: "Námitky dle § 241 ZZVZ proti rozhodnutí zadavatele o vyloučení nabídky. Argumentace: zadavatel nesprávně posoudil referenční zakázku, neboť most přes Labe v Ústí nad Labem splňuje technické parametry srovnatelnosti dle zadávací dokumentace.", tags: ["námitky", "ZZVZ", "vyloučení nabídky"], author: "JUDr. Pavel Kříž" },

  // M6 – Registrace léčivého přípravku
  { id: "d11", title: "Žádost o registraci – Přípravek XR-200", matterId: "m6", clientId: "c4", type: "pdf", path: "/spisy/MediPharm/registrace/zadost_XR200.pdf", createdDate: "2024-05-15", validationStatus: "final", contentPreview: "Žádost o registraci léčivého přípravku XR-200 u SÚKL dle § 26 zákona č. 378/2007 Sb. Přípravek je generickým léčivým přípravkem (čl. 10 směrnice 2001/83/ES). Referenční přípravek: Originex 200 mg, registrační číslo EU/1/04/285/001.", tags: ["registrace", "SÚKL", "léčivý přípravek", "generikum"], author: "JUDr. Tomáš Horák" },

  // M7 – Obchodní spor
  { id: "d12", title: "Žaloba o zaplacení – Dodávka API", matterId: "m7", clientId: "c4", type: "docx", path: "/spisy/MediPharm/obchodni-spor/zaloba_zaplaceni.docx", createdDate: "2023-12-01", validationStatus: "gold", contentPreview: "Žaloba o zaplacení částky 4.250.000 Kč s příslušenstvím za dodávku API substance dle rámcové kupní smlouvy. Žalovaný v prodlení od 15.9.2023. Úrok z prodlení dle § 1970 OZ ve výši repo sazby ČNB + 8 procentních bodů.", tags: ["žaloba", "zaplacení", "kupní smlouva", "API"], author: "Mgr. Petra Dvořáková" },
  { id: "d13", title: "Rozsudek OS Praha 2 – sp. zn. 15C 123/2023", matterId: "m7", clientId: "c4", type: "pdf", path: "/spisy/MediPharm/obchodni-spor/rozsudek_OS_Praha2.pdf", createdDate: "2024-04-20", validationStatus: "gold", contentPreview: "Rozsudek Obvodního soudu pro Prahu 2: žalobě se vyhovuje v plném rozsahu. Žalovaný je povinen zaplatit žalobci částku 4.250.000 Kč s úrokem z prodlení a náhradu nákladů řízení ve výši 285.000 Kč. Soud konstatoval, že dodávka byla řádně provedena a reklamace byla uplatněna opožděně.", tags: ["rozsudek", "obchodní spor", "náhrada nákladů"], author: "Mgr. Kateřina Malá" },

  // M8 – EIA Větrný park
  { id: "d14", title: "Posouzení vlivů – EIA Větrný park", matterId: "m8", clientId: "c5", type: "pdf", path: "/spisy/GreenEnergy/eia-vetrny-park/posouzeni_vlivu_EIA.pdf", createdDate: "2024-09-01", validationStatus: "final", contentPreview: "Dokumentace EIA dle zákona č. 100/2001 Sb. pro záměr výstavby větrného parku na Vysočině (12 turbín, celkový výkon 48 MW). Posouzení vlivů na krajinný ráz, ptačí populace (zejm. orel mořský) a hlukové limity. Závěr: záměr je přijatelný za podmínky dodržení 23 kompenzačních opatření.", tags: ["EIA", "větrný park", "životní prostředí"], author: "Mgr. Tereza Nová" },
  { id: "d15", title: "Odvolání proti zamítavému stanovisku MŽP", matterId: "m8", clientId: "c5", type: "docx", path: "/spisy/GreenEnergy/eia-vetrny-park/odvolani_MZP.docx", createdDate: "2024-11-20", validationStatus: "draft", contentPreview: "Odvolání proti zamítavému závaznému stanovisku Ministerstva životního prostředí k záměru EIA. Namítáme procesní vady: nedostatečné vypořádání se s posudkem zpracovatele, který záměr hodnotil pozitivně, a nezohlednění aktualizované studie hlukového zatížení z října 2024.", tags: ["odvolání", "MŽP", "EIA", "správní řízení"], author: "JUDr. Pavel Kříž" },

  // Extra documents for richer data
  { id: "d16", title: "Vzorová smlouva o zpracování osobních údajů", matterId: "m4", clientId: "c2", type: "docx", path: "/spisy/TechCorp/gdpr-audit/vzorova_smlouva_zpracovani.docx", createdDate: "2024-07-20", validationStatus: "gold", contentPreview: "Vzorová smlouva dle čl. 28 GDPR mezi správcem a zpracovatelem. Obsahuje ustanovení o technických a organizačních opatřeních, subzpracovatelích, přeshraničním předávání a povinnostech při porušení zabezpečení osobních údajů (notifikace do 24h).", tags: ["GDPR", "smlouva o zpracování", "zpracovatel"], author: "JUDr. Tomáš Horák" },
  { id: "d17", title: "Interní směrnice – Organizační změny", matterId: "m2", clientId: "c1", type: "docx", path: "/spisy/ACME/pracovni-spor/smernice_organizacni_zmeny.docx", createdDate: "2024-01-15", validationStatus: "final", contentPreview: "Interní směrnice ACME Industries pro provádění organizačních změn a nadbytečnosti zaměstnanců. Postup: rozhodnutí orgánu, identifikace dotčených pozic, posouzení nabídkové povinnosti, projednání s odborovou organizací, doručení výpovědi.", tags: ["směrnice", "organizační změna", "výpověď"], author: "Mgr. Jana Svobodová" },
  { id: "d18", title: "Analýza – Odpovědnost za vady SaaS", matterId: "m3", clientId: "c2", type: "docx", path: "/spisy/TechCorp/saas-licence/analyza_odpovednost_vady.docx", createdDate: "2024-09-05", validationStatus: "final", contentPreview: "Právní analýza odpovědnosti poskytovatele SaaS služeb za vady. Rozbor judikatury: NS 23 Cdo 2032/2020 (odpovědnost za funkčnost cloudu), SDEU C-128/11 (kvalifikace smlouvy). Doporučení: explicitní vymezení funkcionality v SLA, limitace odpovědnosti.", tags: ["odpovědnost", "vady", "SaaS", "judikatura"], author: "Mgr. Ondřej Veselý" },
];

// ---- SEARCH RESULTS (pre-built for demo queries) ----
export const demoSearchResults: Record<string, SearchResult[]> = {
  "výpověď organizační změna": [
    { document: documents[3], snippet: "...výpověď dle § 52 písm. c) ZP je neplatná z důvodu nedodržení nabídkové povinnosti dle § 73a ZP...", score: 0.96, citation: "Žaloba o neplatnost výpovědi, str. 3, odst. 2", highlights: ["výpověď", "organizační změna", "nabídková povinnost"] },
    { document: documents[4], snippet: "...organizační změna byla řádně přijata rozhodnutím jednatele, nabídková povinnost nebyla dána...", score: 0.91, citation: "Vyjádření k žalobě, str. 2, odst. 4", highlights: ["organizační změna", "nabídková povinnost"] },
    { document: documents[16], snippet: "...postup: rozhodnutí orgánu, identifikace dotčených pozic, posouzení nabídkové povinnosti...", score: 0.85, citation: "Interní směrnice, čl. 5.2", highlights: ["organizační změna", "nabídková povinnost"] },
  ],
  "SLA smluvní pokuta cloud": [
    { document: documents[6], snippet: "...Kategorie incidentů: P1 (kritický, reakce do 1h), P2 (závažný, reakce do 4h)...", score: 0.94, citation: "Příloha č. 3 – SLA, čl. 4.1", highlights: ["SLA", "smluvní pokuta", "incident"] },
    { document: documents[5], snippet: "...SLA (99,5% dostupnost), odpovědnosti za škodu (cap na 12měsíční odměnu)...", score: 0.89, citation: "Licenční smlouva SaaS, čl. 8.3", highlights: ["SLA", "odpovědnost", "dostupnost"] },
    { document: documents[17], snippet: "...explicitní vymezení funkcionality v SLA, limitace odpovědnosti...", score: 0.82, citation: "Analýza odpovědnosti za vady, str. 7", highlights: ["SLA", "odpovědnost", "vady"] },
  ],
  "GDPR zpracování osobních údajů": [
    { document: documents[7], snippet: "...identifikováno 12 procesů zpracování, z toho 3 vyžadují posouzení vlivu (DPIA)...", score: 0.97, citation: "GDPR Compliance Report, kap. 3.1", highlights: ["GDPR", "zpracování", "DPIA"] },
    { document: documents[15], snippet: "...smlouva dle čl. 28 GDPR mezi správcem a zpracovatelem. Notifikace do 24h...", score: 0.93, citation: "Vzorová smlouva, preambule", highlights: ["GDPR", "zpracovatel", "notifikace"] },
  ],
  "due diligence nemovitosti": [
    { document: documents[0], snippet: "...nezapsané věcné břemeno na parcele č. 1234/5, probíhající pracovněprávní spor...", score: 0.95, citation: "DD Report, kap. 4 – Nemovitosti", highlights: ["due diligence", "věcné břemeno", "nemovitosti"] },
    { document: documents[2], snippet: "...5 zástavních práv ve prospěch Komerční banky. Doporučení: vyžádat kvitanci...", score: 0.88, citation: "Právní posouzení zástavních práv, str. 2", highlights: ["zástavní právo", "nemovitosti"] },
  ],
};

// ---- RISK ANALYSIS RESULTS ----
export const demoRiskResults: RiskItem[] = [
  { id: "r1", type: "missing_clause", severity: "high", description: "Chybí ustanovení o limitaci odpovědnosti za nepřímé škody", suggestion: "Doplnit čl. 8.4: \"Poskytovatel neodpovídá za ušlý zisk, ztrátu dat ani nepřímé škody přesahující...\". Viz Gold Standard: Licenční smlouva SaaS, čl. 8.3.", sourceDocId: "d2", goldStandardId: "d6" },
  { id: "r2", type: "contradiction", severity: "high", description: "Smluvní pokuta v čl. 12 (0,05% denně) je v rozporu s judikaturou NS 23 Cdo 2032/2020", suggestion: "Snížit na 0,01% denně nebo max. 10% z celkové ceny. Viz rozsudek OS Praha 2 sp.zn. 15C 123/2023.", sourceDocId: "d2", goldStandardId: "d12" },
  { id: "r3", type: "outdated_reference", severity: "medium", description: "Odkaz na § 261 ObchZ (zrušen k 1.1.2014), správně § 1746 odst. 2 OZ", suggestion: "Nahradit odkaz: \"ve smyslu § 1746 odst. 2 zákona č. 89/2012 Sb., občanský zákoník\"", sourceDocId: "d2", goldStandardId: "d6" },
  { id: "r4", type: "non_standard", severity: "medium", description: "Rozhodčí doložka odkazuje na ad hoc rozhodce, ne na stálý rozhodčí soud", suggestion: "Upravit dle Gold Standard: \"Spory budou rozhodovány v rozhodčím řízení u Rozhodčího soudu při HK ČR a AK ČR podle jeho Řádu.\"", sourceDocId: "d2", goldStandardId: "d6" },
  { id: "r5", type: "missing_clause", severity: "low", description: "Chybí mechanismus automatické indexace ceny (inflační doložka)", suggestion: "Zvážit doplnění inflační doložky vázané na index CPI ČSÚ pro smlouvy s dobou trvání > 2 roky.", sourceDocId: "d2", goldStandardId: "d6" },
];

// ---- AUDIT LOG ----
export const auditLog: AuditEntry[] = [
  { id: "a1", userId: "u1", action: "search", timestamp: "2024-12-20T09:15:00Z", details: "Hledání: \"due diligence nemovitosti zástavní práva\"", matterId: "m1" },
  { id: "a2", userId: "u5", action: "gold_standard_update", timestamp: "2024-12-20T10:30:00Z", details: "Schválení Gold Standard: Licenční smlouva SaaS", documentId: "d6" },
  { id: "a3", userId: "u3", action: "view", timestamp: "2024-12-20T11:00:00Z", details: "Zobrazení dokumentu: GDPR Compliance Report", documentId: "d8", matterId: "m4" },
  { id: "a4", userId: "u4", action: "risk_analysis", timestamp: "2024-12-20T14:00:00Z", details: "Aktivní analýza: SPA draft v3 vs. Gold Standards", documentId: "d2", matterId: "m1" },
  { id: "a5", userId: "u2", action: "search", timestamp: "2024-12-20T15:30:00Z", details: "Hledání: \"SLA smluvní pokuta cloud služby\"", matterId: "m3" },
  { id: "a6", userId: "u6", action: "view", timestamp: "2024-12-20T16:45:00Z", details: "Zobrazení dokumentu: Žaloba o neplatnost výpovědi", documentId: "d4", matterId: "m2" },
  { id: "a7", userId: "u1", action: "download", timestamp: "2024-12-19T08:00:00Z", details: "Stažení: Rozsudek OS Praha 2", documentId: "d13", matterId: "m7" },
  { id: "a8", userId: "u7", action: "search", timestamp: "2024-12-19T09:20:00Z", details: "Hledání: \"EIA větrný park kompenzační opatření\"", matterId: "m8" },
  { id: "a9", userId: "u9", action: "risk_analysis", timestamp: "2024-12-19T11:15:00Z", details: "Aktivní analýza: Námitky VZ vs. Gold Standards", documentId: "d10", matterId: "m5" },
  { id: "a10", userId: "u10", action: "view", timestamp: "2024-12-19T13:00:00Z", details: "Zobrazení: Odvolání proti MŽP", documentId: "d15", matterId: "m8" },
  { id: "a11", userId: "u5", action: "gold_standard_update", timestamp: "2024-12-18T10:00:00Z", details: "Schválení Gold Standard: Námitky VZ Most", documentId: "d10" },
  { id: "a12", userId: "u8", action: "search", timestamp: "2024-12-18T14:30:00Z", details: "Hledání: \"akvizice obchodní podíl SPA\"", matterId: "m1" },
];

// ---- DASHBOARD STATS ----
export const dashboardStats = {
  totalDocuments: 280,
  indexedDocuments: 267,
  goldStandards: 8,
  activeMatters: 7,
  searchesToday: 34,
  avgResponseTime: "1.2s",
  ethicalWallBlocks: 12,
  pendingValidation: 15,
  usersActive: 9,
  riskAnalysesThisWeek: 7,
};

// Helper: get client name by ID
export function getClientName(clientId: string): string {
  return clients.find(c => c.id === clientId)?.name ?? "Neznámý klient";
}

// Helper: get matter by ID
export function getMatter(matterId: string): Matter | undefined {
  return matters.find(m => m.id === matterId);
}

// Helper: get user by ID
export function getUser(userId: string): User | undefined {
  return users.find(u => u.id === userId);
}

// Helper: get documents by matter
export function getDocumentsByMatter(matterId: string): Document[] {
  return documents.filter(d => d.matterId === matterId);
}

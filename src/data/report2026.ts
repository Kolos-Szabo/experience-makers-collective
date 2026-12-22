/**
 * Raport de activitate 2026 — text și fotografii preluate din raportul oficial (PDF).
 * Nu adăuga informații care nu apar în raport.
 */
import { reportMedia, type ReportMediaKey } from "@/data/report2026-media";

export type ReportPhoto = { src: string; w: number; h: number; alt: string };

function ph(key: ReportMediaKey, alt: string): ReportPhoto {
  return { ...reportMedia[key], alt };
}

export type Report2026Activity = {
  kind: "activity";
  n: number;
  id: string;
  category: string;
  title: string;
  /** Titlul scurt folosit în cuprinsul raportului. */
  tocTitle: string;
  tocDate: string;
  place: string;
  date: string;
  tags?: string[];
  stat?: { value: string; label: string };
  paragraphs: string[];
  photos: ReportPhoto[];
  quote?: string;
};

export type Report2026Feature = {
  kind: "feature";
  id: string;
  category: string;
  title: string;
  tocTitle: string;
  tocDate: string;
  paragraphs: string[];
  steps: string[];
  note: string;
  photos: ReportPhoto[];
};

export type Report2026Stats = {
  kind: "stats";
  id: string;
  stats: { value: string; label: string }[];
};

export type Report2026Entry = Report2026Activity | Report2026Feature | Report2026Stats;

export const report2026Cover = ph(
  "coperta",
  "Echipa și participanții Experience for All, aliniați pe o pajiște de munte, sub un cer cu nori",
);

export const report2026Tagline = "Fiecare copil merită să descopere lumea.";
export const report2026Values = ["Curaj", "Încredere", "Bucurie", "Descoperire"];

export const report2026Intro = {
  eyebrow: "Despre acest raport",
  title: "Un an plin de experiențe noi",
  paragraphs: [
    "Raportul de față adună activitățile desfășurate în 2026 în cadrul programului „Experience for All” pentru copiii și adolescenții din casele familiale din Sfântu Gheorghe, Întorsura Buzăului și Bodza: escaladă, scufundări, înot, ateliere creative, drumeții și tabere. Fiecare activitate a avut același scop: să le oferim copiilor ocazia de a încerca ceva nou.",
    "Astfel de experiențe le dau copiilor șansa de a-și depăși temerile, de a prinde încredere în propriile forțe și de a descoperi lucruri noi despre ei înșiși. Vă mulțumim că ne sunteți alături.",
  ],
  stats: [
    { value: "18", label: "Activități organizate" },
    { value: "ian – dec", label: "Un an de experiențe noi" },
    { value: "EFA Coin", label: "Sistem nou din octombrie" },
  ],
};

export const report2026Partners = {
  eyebrow: "Mulțumiri",
  title: "Partenerii noștri din 2026",
  text: "Experiențele din acest raport au fost posibile datorită partenerilor și susținătorilor care ne-au fost alături pe tot parcursul anului. Mulțumim din suflet!",
  main: {
    label: "Partener principal",
    image: ph("parteneri-principali", "Siglele partenerilor principali: Conta, WSA Group și Mymed Center"),
  },
  support: {
    label: "Parteneri de susținere",
    image: ph(
      "parteneri-sustinere",
      "Siglele partenerilor de susținere din 2026, între care TeamAdventure.ro, Auconsys, Visit Covasna, Zamat, Lala Camp, D4ti Barber Shop, Milbon, Elite Running, D-Toys, Rovi, Wolf Adventures și Pro Drive Team",
    ),
  },
};

export const report2026Entries: Report2026Entry[] = [
  {
    kind: "activity",
    n: 1,
    id: "activitatea-1",
    category: "Sport · Curaj",
    title: "Program de escaladă",
    tocTitle: "Program de escaladă",
    tocDate: "6 ianuarie",
    place: "Casa Familială nr. 2 · Sfântu Gheorghe",
    date: "6 ianuarie 2026",
    paragraphs: [
      "Pentru unii dintre copii, escalada a fost o experiență complet nouă. Cu emoție și mult curaj, au încercat traseele și au descoperit că, pas cu pas, pot ajunge mai sus decât și-au imaginat.",
    ],
    photos: [
      ph("01-a", "Un câine negru stă pe saltea, în sala de escaladă"),
      ph("01-b", "Copil cățărându-se pe peretele de escaladă cu prize colorate"),
      ph("01-c", "Tânăr urcând pe peretele de escaladă, deasupra unui alt participant"),
    ],
    quote: "Fiecare urcare a însemnat o mică victorie.",
  },
  {
    kind: "activity",
    n: 2,
    id: "activitatea-2",
    category: "Apă · Descoperire",
    title: "Program de scufundări",
    tocTitle: "Program de scufundări",
    tocDate: "31 ianuarie",
    place: "Casa Familială nr. 2 · Sfântu Gheorghe",
    date: "31 ianuarie 2026",
    paragraphs: [
      "O activitate de inițiere în scufundări la piscină. Sub îndrumarea instructorilor, copiii și adolescenții au descoperit echipamentul de scufundare și au făcut, pas cu pas, primii pași sub apă.",
    ],
    photos: [
      ph("02-a", "Instructor ajutând un participant cu echipament de scufundare, la marginea bazinului"),
      ph("02-b", "Doi scafandri înotând sub apă, în bazin"),
    ],
    quote: "Merită să descopere lumea din cât mai multe perspective.",
  },
  {
    kind: "activity",
    n: 3,
    id: "activitatea-3",
    category: "Sport · Încredere",
    title: "Cursuri de înot",
    tocTitle: "Cursuri de înot – Întorsura Buzăului",
    tocDate: "14 martie",
    place: "Casa Familială nr. 2 · Întorsura Buzăului",
    date: "14 martie 2026",
    paragraphs: [
      "La cursurile de înot, învățarea s-a îmbinat cu joaca și buna dispoziție. Prin exerciții practice, copiii și adolescenții s-au simțit tot mai încrezători și mai confortabili în apă.",
    ],
    photos: [ph("03-a", "Copii și instructori în bazinul acoperit, la cursul de înot")],
  },
  {
    kind: "activity",
    n: 4,
    id: "activitatea-4",
    category: "Creativitate",
    title: "Creativitate și culoare",
    tocTitle: "Creativitate și culoare – atelier artistic",
    tocDate: "4 aprilie",
    place: "Atelier artistic · Casa Familială nr. 2 · Întorsura Buzăului",
    date: "4 aprilie 2026",
    paragraphs: [
      "Un atelier artistic plin de culoare, în care copiii și adolescenții și-au exprimat imaginația și au descoperit bucuria de a crea lucruri cu propriile mâini.",
    ],
    photos: [
      ph("04-a", "Mâini de copil lucrând la o figurină din plastilină, pe un desen colorat"),
      ph("04-b", "Masă de lucru cu creioane colorate, hârtie și lucrări realizate la atelier"),
    ],
  },
  {
    kind: "activity",
    n: 5,
    id: "activitatea-5",
    category: "Abilități practice",
    title: "Atelier de reparat biciclete",
    tocTitle: "Atelier de reparat biciclete",
    tocDate: "25 aprilie",
    place: "Casa Familială nr. 2 · Întorsura Buzăului",
    date: "25 aprilie 2026",
    paragraphs: [
      "Un atelier practic în care copiii au învățat cum se întrețin și cum se repară bicicletele. Și-au dezvoltat îndemânarea și au învățat prin practică, într-o atmosferă plăcută.",
    ],
    photos: [
      ph("05-a", "Participant lucrând pe iarbă la o bicicletă, cu scule în jur"),
      ph("05-b", "Detaliu cu pinioanele și schimbătorul unei biciclete"),
    ],
  },
  {
    kind: "activity",
    n: 6,
    id: "activitatea-6",
    category: "Sport · Joacă",
    title: "Curs de înot",
    tocTitle: "Curs de înot – Casa Familială nr. 1",
    tocDate: "25 aprilie",
    place: "Casa Familială nr. 1 · Întorsura Buzăului",
    date: "25 aprilie 2026",
    paragraphs: [
      "O zi plină de bucurie și emoții, mai ales pentru cei care au pășit pentru prima dată într-o piscină. Printr-o abordare bazată pe experiență și joc, copiii au prins curaj, au râs și s-au încurajat unii pe alții.",
      "Curiozitatea și joaca au transformat emoțiile de la început în încredere și entuziasm.",
    ],
    photos: [ph("06-a", "Copii cu aripioare de înot la marginea bazinului acoperit")],
  },
  {
    kind: "activity",
    n: 7,
    id: "activitatea-7",
    category: "Natură · Relaxare",
    title: "O zi de relaxare și descoperire la Dalnic",
    tocTitle: "O zi de relaxare și descoperire la Dalnic",
    tocDate: "24 iunie",
    place: "Casa Familială nr. 1 · Întorsura Buzăului",
    date: "24 iunie 2026",
    paragraphs: [
      "O zi recreativă la Dalnic: activități în aer liber, jocuri interactive și o plimbare prin sat, unde am descoperit împreună obiectivele turistice din zonă.",
    ],
    photos: [
      ph("07-a", "Copii așezați pe treptele de piatră ale unui monument din sat"),
      ph("07-b", "Copii jucându-se împreună cu o sfoară, lângă un foișor de lemn"),
    ],
  },
  {
    kind: "activity",
    n: 8,
    id: "activitatea-8",
    category: "Natură · Tradiții",
    title: "O zi plină de descoperiri la Dalnic",
    tocTitle: "O zi plină de descoperiri la Dalnic",
    tocDate: "22 iulie",
    place: "Casa Familială nr. 2 · Bodza",
    date: "22 iulie 2026",
    paragraphs: [
      "O vizită la biserică, unde copiii au aflat despre istoria și tradițiile locului, și o vizită la o stupină, unde au descoperit lumea albinelor și rolul lor în natură.",
    ],
    photos: [
      ph("08-a", "Copii și însoțitori la o masă lungă de lemn, văzuți de sus"),
      ph("08-b", "Grupul în fața bisericii albe din sat"),
      ph("08-c", "Apicultor în costum de protecție lucrând lângă un stup"),
    ],
  },
  {
    kind: "activity",
    n: 9,
    id: "activitatea-9",
    category: "Aventură · Natură",
    title: "Tabără la Dalnic",
    tocTitle: "Tabără la Dalnic",
    tocDate: "18–20 august",
    place: "Casa Familială nr. 2 · Sfântu Gheorghe",
    date: "18–20 august 2026",
    tags: ["Plimbări cu căruța", "Scufundări", "Campare în cort", "Vânătoare de comori"],
    paragraphs: [
      "O tabără plină de experiențe inedite: plimbări cu căruța, activități de scufundări, campare în cort și o aventură de vânătoare de comori cu detectorul de metale. Voie bună, descoperiri și amintiri frumoase.",
    ],
    photos: [
      ph("09-a", "Copii și adulți pe câmp, la căutarea de comori cu detectorul de metale"),
      ph("09-b", "Participanți adunați la mese, în curtea taberei"),
      ph("09-c", "Copii și însoțitori lângă foc, sub un copac"),
      ph("09-d", "Tineri în costume de neopren pe ponton, înainte de scufundare"),
    ],
  },
  {
    kind: "activity",
    n: 10,
    id: "activitatea-10",
    category: "Aventură · Adrenalină",
    title: "Aventură off-road în inima naturii",
    tocTitle: "Aventură off-road în inima naturii",
    tocDate: "24 august",
    place: "Casa Familială nr. 2 · Sfântu Gheorghe",
    date: "24 august 2026",
    paragraphs: [
      "O aventură off-road în pădure, plină de adrenalină și descoperiri. Pentru mulți copii a fost o noutate: au ajuns în locuri în care nu mai fuseseră și s-au bucurat de peisajele pădurii.",
    ],
    photos: [
      ph("10-a", "Mașină de teren pe un drum de creastă, cu participanți alături"),
      ph("10-b", "Mașini de teren oprite pe o pajiște, la marginea pădurii de brazi"),
    ],
  },
  {
    kind: "activity",
    n: 11,
    id: "activitatea-11",
    category: "Surpriză · Scufundări",
    title: "Scufundări gratuite pentru David",
    tocTitle: "Scufundări gratuite pentru David",
    tocDate: "26 august",
    place: "Dalnic",
    date: "26 august 2026",
    paragraphs: [
      "O experiență specială de scufundări, oferită unui băiat în funcție de dorința lui de a descoperi ceva nou.",
    ],
    photos: [ph("11-a", "Instructor pregătind un băiat echipat pentru scufundare, în apa lacului")],
    quote: "Fiecare copil merită să își descopere pasiunile.",
  },
  {
    kind: "feature",
    id: "efa-coin",
    category: "Nou · Din octombrie 2026",
    title: "Introducerea sistemului EFA Coin",
    tocTitle: "Introducerea sistemului EFA Coin",
    tocDate: "octombrie",
    paragraphs: [
      "Un instrument educațional prin care îi ajutăm pe copii să înțeleagă, practic, valoarea banilor, a efortului și a responsabilității.",
      "Copiii câștigă EFA Coins prin implicare în activități educative, rezultate școlare mai bune, abilități practice și obiective stabilite împreună cu educatorii. Monedele pot fi folosite pentru anumite experiențe și activități ale asociației.",
    ],
    steps: ["Câștigă EFA Coins", "Economisesc", "Accesează experiențe"],
    note: "Îi învățăm pe copii să economisească și să facă alegeri responsabile, fără a condiționa vreodată accesul la nevoile de bază, educație sau sprijin.",
    photos: [ph("efa-coin", "Monede EFA Coin argintii și portocalii, pe o tavă")],
  },
  {
    kind: "activity",
    n: 12,
    id: "activitatea-12",
    category: "Drumeție · Natură",
    title: "Drumeție de la Előpatak la Șugaș Băi",
    tocTitle: "Drumeție de la Előpatak la Șugaș Băi",
    tocDate: "4 octombrie",
    place: "Casa Familială nr. 2 · Sfântu Gheorghe",
    date: "4 octombrie 2026",
    tags: ["~20 km parcurși împreună"],
    paragraphs: [
      "O drumeție pe traseul dintre Előpatak și Șugaș Băi, cu vreme frumoasă și peisaje minunate. La final, am făcut focul și am copt slănină, o experiență tradițională în aer liber.",
    ],
    photos: [
      ph("12-a", "Grup de drumeți cu rucsacuri, pe o potecă la marginea pădurii"),
      ph("12-b", "Participanți în jurul unui foc, coacând slănină"),
      ph("12-c", "Participanți la o masă de picnic, în lumina soarelui"),
    ],
  },
  {
    kind: "activity",
    n: 13,
    id: "activitatea-13",
    category: "Drumeție · Comori",
    title: "Drumeție, trasee și căutare de comori",
    tocTitle: "Drumeție, trasee și căutare de comori",
    tocDate: "29 oct. și 1 nov.",
    place: "Casa Familială nr. 2 · Întorsura Buzăului",
    date: "29 octombrie și 1 noiembrie 2026",
    tags: ["Cu sprijinul Lala Camp", "Zona Buzăiel"],
    paragraphs: [
      "O drumeție de planificare și recunoaștere a traseelor în pădurea din apropierea orașului, cu un atelier de căutare de comori cu detectoare de metale. Activitatea s-a desfășurat în zona Buzăiel, cu sprijinul Lala Camp.",
    ],
    photos: [],
  },
  {
    kind: "activity",
    n: 14,
    id: "activitatea-14",
    category: "Munte · Binefacere",
    title: "Drumeție în Munții Ciucaș",
    tocTitle: "Drumeție în Munții Ciucaș, cu workshopuri",
    tocDate: "14 noiembrie",
    place: "Casa Familială nr. 2 · Înt. Buzăului",
    date: "14 noiembrie 2026",
    stat: { value: "2", label: "Workshopuri la altitudine" },
    tags: ["Respirație", "Stretching", "Munții Ciucaș"],
    paragraphs: [
      "O drumeție în Munții Ciucaș, cu două workshopuri în aer liber: respirație și stretching, susținute pe munte de antrenorul personal Rétyi Jonathan.",
    ],
    photos: [
      ph("14-a", "Participanți așezați pe iarbă, cu stâncile Munților Ciucaș în fundal"),
      ph("14-b", "Grup de drumeți pe o pajiște alpină acoperită de brumă"),
      ph("14-c", "Drumeți pe creastă, cu munții în depărtare"),
    ],
    quote: "Pot să încerc. Pot să reușesc. Pot să descopăr ceva nou.",
  },
  {
    kind: "stats",
    id: "ziua-19-decembrie",
    stats: [
      { value: "4", label: "Programe într-o singură zi" },
      { value: "12", label: "Voluntari implicați" },
      { value: "22", label: "Copii la scufundări" },
    ],
  },
  {
    kind: "activity",
    n: 15,
    id: "activitatea-15",
    category: "Scufundări · Școală",
    title: "Scufundări pentru elevii școlii Nicolae Bălcescu",
    tocTitle: "Scufundări – Școala Nicolae Bălcescu",
    tocDate: "19 decembrie",
    place: "Întorsura Buzăului · 11:00–12:00",
    date: "19 decembrie 2026",
    stat: { value: "8", label: "Copii participanți" },
    paragraphs: [
      "Elevi din familii defavorizate de la Școala Nicolae Bălcescu au avut ocazia să încerce scufundările la piscina din Întorsura Buzăului.",
    ],
    photos: [
      ph("15-a", "Instructor în bazin, alături de un copil cu mască de scufundare"),
      ph("15-b", "Participant cu mască și echipament de scufundare, în bazin"),
    ],
  },
  {
    kind: "activity",
    n: 16,
    id: "activitatea-16",
    category: "Scufundări · Casa familială",
    title: "Scufundări – Casa Familială nr. 2",
    tocTitle: "Scufundări – Casa Familială nr. 2",
    tocDate: "19 decembrie",
    place: "Întorsura Buzăului · 13:00–15:00",
    date: "19 decembrie 2026",
    stat: { value: "9", label: "Copii participanți" },
    paragraphs: [
      "Nouă copii din Casa Familială nr. 2 din Întorsura Buzăului, împreună cu însoțitorii lor, au participat la programul de scufundări.",
    ],
    photos: [
      ph("16-a", "Instructor dând indicații unei participante, în bazin"),
      ph("16-b", "Instructor ajutând o participantă cu echipamentul de scufundare, în apă"),
    ],
  },
  {
    kind: "activity",
    n: 17,
    id: "activitatea-17",
    category: "Scufundări · Casa familială",
    title: "Scufundări – Casa Familială nr. 1",
    tocTitle: "Scufundări – Casa Familială nr. 1",
    tocDate: "19 decembrie",
    place: "Întorsura Buzăului · 15:00–17:00",
    date: "19 decembrie 2026",
    stat: { value: "5", label: "Copii participanți" },
    paragraphs: [
      "Cinci copii din Casa Familială nr. 1 din Întorsura Buzăului au participat la programul de scufundări.",
    ],
    photos: [ph("17-a", "Participant cu echipament de scufundare înotând sub apă, în bazin")],
  },
  {
    kind: "activity",
    n: 18,
    id: "activitatea-18",
    category: "Motivație · Inspirație",
    title: "Panel motivațional cu Eduard Grosu",
    tocTitle: "Panel motivațional cu Eduard Grosu",
    tocDate: "19 decembrie",
    place: "Întorsura Buzăului · 17:00–20:00",
    date: "19 decembrie 2026",
    stat: { value: "54×", label: "Campion național" },
    paragraphs: [
      "O discuție de tip panel cu Eduard Grosu, ciclist olimpic și de 54 de ori campion național. Temele principale: motivația, perseverența, atingerea succesului și rolul ambiției.",
    ],
    photos: [ph("18-a", "Copii și adulți așezați în cerc într-o cameră, la discuția de tip panel")],
  },
];

export const report2026Year = {
  eyebrow: "2026 · Momente",
  title: "Un an în imagini",
  image: ph("un-an-in-imagini", "Colaj cu fotografii din activitățile anului 2026"),
};

export const report2026Video = {
  eyebrow: "2026 · Video",
  title: "Vezi filmul nostru",
  kicker: "Scanează și privește",
  subtitle: "Experiența, în mișcare",
  text: "Îndreaptă camera telefonului spre codul QR și urmărește un scurt videoclip cu momente din activitățile noastre.",
  /** Adresa din codul QR al raportului. */
  url: "https://youtube.com/shorts/6Q1NZQsDOnY?feature=share",
  banner: ph("film", "Echipa și participanții Experience for All, pe o pajiște de munte"),
  qr: ph("cod-qr", "Cod QR către videoclipul Experience for All"),
};

export const report2026Closing = {
  eyebrow: "Experience for All · 2026",
  title: "Vă mulțumim!",
  text: "Fiecare zâmbet, fiecare pas și fiecare amintire din aceste pagini există datorită celor care cred în misiunea noastră. Vă mulțumim că ne sunteți alături și că ne ajutați să le oferim copiilor ocazia de a descoperi, de a învăța și de a visa mai departe.",
  photos: [
    ph("final-a", "Copii jucându-se împreună cu o sfoară, lângă un foișor de lemn"),
    ph("final-b", "Tineri în costume de neopren pe ponton"),
    ph("final-c", "Copii și însoțitori lângă foc, sub un copac"),
  ],
  signoff: "Împreună, pas cu pas.",
};

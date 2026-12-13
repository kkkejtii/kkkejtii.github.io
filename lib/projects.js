/**
 * Realizacje — wyłącznie prawdziwe projekty Katarzyny Kołodziej.
 *
 * ZASADA: żadnej liczby bez pokrycia. Pole `results` podaje SKALĘ
 * (ile salonów, ile profili, ile odcinków) — nigdy wyników kampanii,
 * których nie da się obronić na rozmowie. Jeśli dojdą potwierdzone
 * wyniki, dopisz je tutaj i tylko tutaj.
 */

export const projects = [
  {
    slug: 'pracownie-optyczne',
    title: 'Tworzenie contentu',
    subtitle: 'Komunikacja sieci kilkudziesięciu salonów',
    brand: 'Pracownie Optyczne',
    year: '2026',
    categories: ['Marketing', 'Social Media'],
    featured: true,
    aspect: '3/4',
    bg: 'linear-gradient(150deg, #C4A882 0%, #8B6B55 40%, #2C1A10 100%)',
    image: '/work/salon.jpg',
    imagePosition: '50% 30%',
    accentColor: '#C4A882',
    summary:
      'Marketing i content ogólnopolskiej sieci salonów optycznych: profil główny marki, profile lokalne, kampanie Meta i raportowanie.',
    story:
      'Największym wyzwaniem nie jest pojedyncza kampania, tylko utrzymanie jednej marki w kilkudziesięciu niezależnie prowadzonych kanałach. Treści powstają zarówno centralnie, jak i w salonach, a moją rolą jest spiąć to w spójną całość.',
    strategy:
      'Plan treści dla marki i profili lokalnych, scenariusze i montaż rolek, kampanie Meta na formularze kontaktowe, miesięczny raport aktywności profili stanowiący podstawę rozliczenia zespołu.',
    results: [
      { metric: '~84', label: 'salony w sieci' },
      { metric: '~50', label: 'profili lokalnych' },
      { metric: '8', label: 'postów/mies. na profil' },
      { metric: '2026', label: 'od marca' },
    ],
    gallery: [
      { aspect: '1/1', bg: 'linear-gradient(160deg, #D4B896 0%, #8B6B55 100%)' },
      { aspect: '4/5', bg: 'linear-gradient(150deg, #C4A882 0%, #2C1A10 100%)' },
    ],
  },
  {
    slug: 'automatyzacja-n8n',
    title: 'Automatyzacja odpowiedzi',
    subtitle: 'AI pisze, człowiek zatwierdza',
    brand: 'Projekt własny',
    year: '2026',
    categories: ['Automatyzacja', 'AI'],
    featured: true,
    aspect: '1/1',
    bg: 'linear-gradient(200deg, #EDE8E1 0%, #C4B49A 50%, #5A3D2B 100%)',
    image: '/work/n8n.jpg',
    imagePosition: '20% 30%',
    accentColor: '#5A3D2B',
    summary:
      'Workflow, który co 15 minut zbiera komentarze z kilkudziesięciu profili, generuje odpowiedź modelem AI, wysyła ją do akceptacji na Slacku i publikuje po zatwierdzeniu.',
    story:
      'Projekt zbudowany i opłacony przeze mnie, poza godzinami pracy, żeby nauczyć się integracji narzędzi AI. Najtrudniejsze nie było postawienie automatu, tylko spisanie zasad: co wolno odpowiedzieć, czego nigdy, kiedy zaprosić klienta do salonu zamiast tłumaczyć w komentarzu.',
    strategy:
      'n8n uruchomiony lokalnie, aplikacja deweloperska Meta z uprawnieniami do stron, token długożyciowy, model AI na bazie własnej bazy zasad, bot i kanał akceptacji na Slacku. Żadna odpowiedź nie publikuje się bez kliknięcia człowieka.',
    results: [
      { metric: '48', label: 'podpiętych stron' },
      { metric: '15 min', label: 'cykl sprawdzania' },
      { metric: '100%', label: 'odpowiedzi po akceptacji' },
      { metric: 'n8n', label: 'Meta API · Claude · Slack' },
    ],
    gallery: [
      { aspect: '1/1', bg: 'linear-gradient(145deg, #EDE8E1 0%, #C4B49A 100%)' },
      { aspect: '4/3', bg: 'linear-gradient(160deg, #D4C4B0 0%, #5A3D2B 100%)' },
    ],
  },
  {
    slug: 'akademia-contentu',
    title: 'Akademia Contentu',
    subtitle: 'Szkolenie dla twórców marki',
    brand: 'Pracownie Optyczne',
    year: '2026',
    categories: ['Szkolenia', 'Content Creation'],
    featured: true,
    aspect: '4/5',
    bg: 'linear-gradient(170deg, #FFFFFF 0%, #F3EFE9 100%)',
    image: '/work/akademia.jpg',
    imagePosition: '50% 50%',
    accentColor: '#C4A882',
    summary:
      'Autorski program szkoleniowy dla kilkudziesięciu osób z salonów, które prowadzą lokalne profile marki — w większości bez doświadczenia w marketingu.',
    story:
      'Brief brzmiał: dwa posty tygodniowo, w tym jedno wideo, od ludzi, którzy nigdy nie otworzyli Canvy. Program musiał zejść do poziomu „wyczyść obiektyw, nagrywaj tylnym aparatem”, nie tracąc przy tym nic z jakości.',
    strategy:
      'Sześć odcinków wideo: logo na własnych zdjęciach w Canvie, generowanie grafik gotowymi promptami, branding grafik, montaż rolek w CapCut i Edits, nagrywanie dobrego materiału oraz obowiązkowe zastrzeżenia prawne. Scenariusze, nagrania ekranu i publikacja na firmowej platformie e-learningowej.',
    results: [
      { metric: '6', label: 'odcinków wideo' },
      { metric: '1', label: 'autorka: scenariusz i nagranie' },
      { metric: 'LMS', label: 'ścieżka rozwoju' },
      { metric: 'PL', label: 'zasięg ogólnopolski' },
    ],
    gallery: [
      { aspect: '1/1', bg: 'linear-gradient(130deg, #C4B49A 0%, #3D2519 100%)' },
      { aspect: '3/4', bg: 'linear-gradient(155deg, #F7F3EE 0%, #8B6B55 100%)' },
    ],
  },
  {
    slug: 'produkcja-rolek',
    title: 'Produkcja rolek',
    subtitle: 'Scenariusz, reżyseria, montaż',
    brand: 'Pracownie Optyczne',
    year: '2026',
    categories: ['Content Creation', 'Video'],
    featured: true,
    aspect: '3/4',
    bg: 'linear-gradient(140deg, #BEC4B0 0%, #8E9A80 50%, #4A5238 100%)',
    image: '/work/rolki.jpg',
    imagePosition: '50% 30%',
    accentColor: '#8E9A80',
    summary:
      'Prowadzenie produkcji wideo dla trojga twórców: piszę scenariusze, oni nagrywają, ja montuję i pilnuję jednego stylu.',
    story:
      'To nie jest „robienie rolek”, tylko prowadzenie małej produkcji. Różni ludzie, różne salony, różne kamery — a na wyjściu ma być jedna marka.',
    strategy:
      'Miesięczny podział tematów między twórców, scenariusze z hookiem i CTA, montaż, kalendarz publikacji oraz comiesięczny pakiet contentowy ze scenariuszami i konceptami postów.',
    results: [
      { metric: '3', label: 'twórców w zespole' },
      { metric: '~10', label: 'rolek miesięcznie' },
      { metric: '4+4', label: 'koncepty wideo i statyczne' },
      { metric: '1', label: 'spójny styl' },
    ],
    gallery: [
      { aspect: '9/16', bg: 'linear-gradient(150deg, #BEC4B0 0%, #4A5238 100%)' },
      { aspect: '9/16', bg: 'linear-gradient(170deg, #8E9A80 0%, #2C1A10 100%)' },
    ],
  },
  {
    slug: 'magazyn-trendy',
    title: 'Magazyn „Trendy”',
    subtitle: 'Trend research i projekt wydania',
    brand: 'Pracownie Optyczne',
    year: '2026',
    categories: ['Content Creation', 'Print'],
    featured: true,
    aspect: '4/3',
    bg: 'linear-gradient(150deg, #EFE7DB 0%, #C9B79B 50%, #6B563E 100%)',
    image: '/work/trendy.jpg',
    imagePosition: '50% 40%',
    accentColor: '#C9B79B',
    summary:
      'Wydanie jesień–zima 2026 wewnętrznego magazynu branżowego sieci salonów optycznych. Prowadziłam je od koncepcji redakcyjnej po finalny layout.',
    story:
      'Numer stoi na pięciu trendach sezonu w optyce — od researchu rynku po przełożenie ich na konkretne oprawy dostępne w salonach. Magazyn ma robić dwie rzeczy naraz: inspirować i uczyć o produkcie, bez zamiany w katalog.',
    strategy:
      'Koncepcja redakcyjna i research, analiza pięciu trendów i zestawienie ich z ofertą sieci, teksty, projekt graficzny i layout całego wydania. Osobno współpraca z dostawcą: materiały wizualne, dane produktowe i insighty branżowe wchodzące do numeru. Wydanie spinam z autorską serią wideo „Opraw się dobrze”.',
    results: [
      { metric: '5', label: 'trendów sezonu' },
      { metric: '2×', label: 'wydania w roku' },
      { metric: 'A–Z', label: 'koncepcja, treść, layout' },
    ],
    gallery: [
      { aspect: '3/4', bg: 'linear-gradient(145deg, #EFE7DB 0%, #6B563E 100%)' },
      { aspect: '4/3', bg: 'linear-gradient(160deg, #C9B79B 0%, #3A2E21 100%)' },
    ],
  },
  {
    slug: 'ulotka-dane',
    title: 'Każdy zawód widzi świat inaczej',
    subtitle: 'Materiał edukacyjny oparty na danych',
    brand: 'Pracownie Optyczne',
    year: '2026',
    categories: ['Content Creation', 'Print'],
    featured: false,
    aspect: '3/4',
    bg: 'linear-gradient(150deg, #E8EEF6 0%, #9FB4CE 50%, #1B2F55 100%)',
    image: '/work/ulotka.jpg',
    imagePosition: '50% 35%',
    accentColor: '#1B2F55',
    summary:
      'Ulotka, która zamiast obiecywać promocję tłumaczy, jak różne zawody obciążają wzrok — i dopiero na tym gruncie pokazuje ofertę.',
    story:
      'Zaczęłam od pytania, co odbiorca ma z tego materiału wynieść, a nie od tego, co marka chce sprzedać. Dane zrobiły resztę: im konkretniejsza statystyka, tym mniej trzeba przekonywać.',
    strategy:
      'Research źródeł statystycznych i publikacji branżowych, selekcja i interpretacja danych pod narrację marketingową (tu przydały się studia socjologiczne), a następnie treść i koncepcja wizualna ulotki — od nagłówka po layout.',
    results: [],
    gallery: [
      { aspect: '3/4', bg: 'linear-gradient(145deg, #E8EEF6 0%, #1B2F55 100%)' },
    ],
  },
  {
    slug: 'moya-matcha',
    title: 'Moya Matcha',
    subtitle: 'Content wideo i zdjęciowy',
    brand: 'Moya Matcha',
    year: '2025',
    categories: ['Content Creation', 'Gastronomia'],
    featured: false,
    aspect: '4/5',
    bg: 'linear-gradient(160deg, #C7D6B8 0%, #7E9A6B 50%, #2F3D26 100%)',
    image: '/work/moya.jpg',
    imagePosition: '50% 35%',
    accentColor: '#7E9A6B',
    summary:
      'Rolki i zdjęcia dla warszawskiej marki gastronomicznej — lifestyle, produkt i atmosfera lokalu.',
    story:
      'Materiał robiony tak, żeby wyglądał jak codzienność miejsca, a nie jak sesja reklamowa. Taki content zostaje w głowie i ściąga ludzi do lokalu.',
    strategy: 'Zdjęcia produktowe i lifestyle, rolki pionowe, materiał pod publikację na profilu marki.',
    results: [],
    gallery: [
      { aspect: '4/5', bg: 'linear-gradient(140deg, #C7D6B8 0%, #2F3D26 100%)' },
      { aspect: '1/1', bg: 'linear-gradient(165deg, #7E9A6B 0%, #1F2A19 100%)' },
    ],
  },
  {
    slug: 'medicine-retail',
    title: 'Medicine',
    subtitle: 'Kierownik zmiany i visual merchandising',
    brand: 'Medicine',
    year: '2022–2025',
    categories: ['Retail', 'Visual Merchandising'],
    featured: false,
    aspect: '1/1',
    bg: 'linear-gradient(175deg, #E6DED4 0%, #A89078 50%, #403226 100%)',
    image: '/photo.webp',
    imagePosition: '50% 20%',
    accentColor: '#A89078',
    summary:
      'Trzy lata w sieci odzieżowej: zespół, ekspozycja, lay-out sklepu i codzienna praca na danych sprzedażowych.',
    story:
      'Zanim zaczęłam robić marketing, prowadziłam sklep. Dlatego patrzę na kampanię od strony tego, co dzieje się na sali sprzedaży, a nie tylko na ekranie.',
    strategy:
      'Zarządzanie zespołem 6–10 osób, standardy ekspozycji w oparciu o wyniki sprzedaży i sezonowość, planowanie lay-outu, eventy w salonie i pop-up store’y, analiza konwersji, ATV i rotacji w Power BI.',
    results: [
      { metric: '6–10', label: 'osób w zespole' },
      { metric: '3 lata', label: 'w sieci odzieżowej' },
      { metric: 'Power BI', label: 'analiza sprzedaży' },
      { metric: 'VM', label: 'ekspozycja i lay-out' },
    ],
    gallery: [
      { aspect: '3/4', bg: 'linear-gradient(150deg, #E6DED4 0%, #403226 100%)' },
      { aspect: '4/3', bg: 'linear-gradient(135deg, #A89078 0%, #2A2119 100%)' },
    ],
  },
  {
    slug: 'aplikacje',
    title: 'Capibaila i HealthMate AI',
    subtitle: 'Dwie zbudowane i opublikowane aplikacje',
    brand: 'Projekty własne',
    year: '2026',
    categories: ['Produkt', 'AI'],
    featured: false,
    aspect: '4/3',
    bg: 'linear-gradient(145deg, #D8CFE4 0%, #9183A8 50%, #2E2738 100%)',
    image: '/photo-2.webp',
    imagePosition: '50% 30%',
    accentColor: '#9183A8',
    summary:
      'Aplikacja do nauki hiszpańskiego z maskotką kapibarą oraz interaktywny prototyp aplikacji dietetycznej. Obie doprowadzone do działającej, opublikowanej wersji.',
    story:
      'Dwie aplikacje to już nie przypadek, tylko sposób pracy: od pomysłu i storyboardu do czegoś, co da się otworzyć w przeglądarce — bez zespołu programistów.',
    strategy:
      'Koncepcja produktu, storyboard, identyfikacja wizualna, budowa z użyciem narzędzi AI i publikacja pod publicznym adresem.',
    results: [],
    gallery: [
      { aspect: '4/3', bg: 'linear-gradient(150deg, #D8CFE4 0%, #2E2738 100%)' },
      { aspect: '1/1', bg: 'linear-gradient(165deg, #9183A8 0%, #1C1824 100%)' },
    ],
  },
];

export const allCategories = [
  'Wszystkie',
  ...Array.from(new Set(projects.flatMap((p) => p.categories))).sort((a, b) =>
    a.localeCompare(b, 'pl')
  ),
];

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}

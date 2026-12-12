import { SITE_EMAIL } from '../../../lib/site';

export const metadata = {
  title: 'Content dla salonów optycznych — Katarzyna Kołodziej',
  description:
    'Rolki i posty dla salonów optycznych. Prowadzę content sieci kilkudziesięciu salonów — te same materiały robię dla pojedynczych gabinetów.',
};

/* ───────────────────────────────────────────────────────────────
   ROLKI — podmień `src` na nazwy plików wrzuconych do /public/lp/.
   Dopóki `src` jest puste, w tym miejscu rysuje się ramka z opisem.
   ─────────────────────────────────────────────────────────────── */
const reels = [
  {
    src: '/lp/prezent.mp4',
    poster: '/lp/prezent.jpg',
    label: 'Okulary na prezent',
    brand: 'Pracownie Optyczne',
  },
  {
    src: '/lp/poradnik.mp4',
    poster: '/lp/poradnik.jpg',
    label: 'Poradnik nagrany w salonie',
    brand: 'Pracownie Optyczne',
  },
  {
    src: '/lp/oprawy.mp4',
    poster: '/lp/oprawy.jpg',
    label: 'Dobór opraw',
    brand: 'Pracownie Optyczne',
  },
  {
    src: '/lp/kulisy.mp4',
    poster: '/lp/kulisy.jpg',
    label: 'Kulisy: tak powstaje rolka',
    brand: 'Pracownie Optyczne',
  },
];

/* ───────────────────────────────────────────────────────────────
   PAKIETY — ceny są propozycją, zmieniasz je tutaj jedną liczbą.
   Celowo sprzedajemy produkcję, nie prowadzenie profilu.
   ─────────────────────────────────────────────────────────────── */
const packages = [
  {
    name: 'Start',
    price: 'od 900 zł',
    unit: 'jednorazowo',
    forWhom: 'Dla salonu, który dopiero zaczyna',
    items: [
      'Zdjęcia witryny, wnętrza i gabinetu',
      '2 rolki',
      'Opis profilu',
      '10 gotowych tematów na kolejne tygodnie',
    ],
    featured: false,
  },
  {
    name: 'Stały content',
    price: '1200 zł',
    unit: 'miesięcznie, umowa na 3 miesiące',
    forWhom: 'Dla salonu, który chce publikować regularnie',
    items: [
      'Jedna sesja w salonie co miesiąc',
      '4 rolki i 15 zdjęć',
      'Napisane teksty do każdego materiału',
      'Kalendarz publikacji',
      'Krótkie podsumowanie, co zadziałało',
    ],
    featured: true,
  },
  {
    name: 'Sesja',
    price: 'od 1500 zł',
    unit: 'jednorazowo',
    forWhom: 'Dla salonu, który chce najpierw sprawdzić efekt',
    items: [
      'Jeden przyjazd, 2–3 godziny',
      '4 rolki i 15 zdjęć',
      'Napisane teksty do każdego materiału',
      'Gotowe w 5 dni roboczych',
    ],
    featured: false,
  },
];

const steps = [
  {
    n: '01',
    title: 'Rozmowa',
    body: 'Dwadzieścia minut. Pytam, co sprzedajecie najlepiej, kto do was przychodzi i czego próbowaliście do tej pory.',
  },
  {
    n: '02',
    title: 'Zdjęcia i nagrania',
    body: 'Przyjeżdżam do salonu na jedną sesję. Nagrywam materiał na kilka tygodni publikacji — oprawy, gabinet, ludzi, detale.',
  },
  {
    n: '03',
    title: 'Gotowe posty',
    body: 'Dostajecie zmontowane rolki i posty z napisanym tekstem, gotowe do wrzucenia. Nie musicie niczego dorabiać.',
  },
];

function Reel({ src, poster, label, brand }) {
  return (
    <figure
      style={{
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        minWidth: 0,
        flex: '0 0 clamp(210px, 60vw, 330px)',
        scrollSnapAlign: 'start',
      }}
    >
      <div
        style={{
          aspectRatio: '9 / 16',
          borderRadius: 'var(--r-lg)',
          overflow: 'hidden',
          background: 'var(--charcoal)',
          position: 'relative',
        }}
      >
        {src ? (
          <video
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            autoPlay
            preload="none"
            aria-label={`${label} — ${brand}`}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 20,
              textAlign: 'center',
              border: '1px dashed rgba(246,243,238,0.35)',
              borderRadius: 'var(--r-lg)',
              color: 'rgba(246,243,238,0.6)',
              fontSize: 12,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            miejsce na rolkę
          </div>
        )}
      </div>
      <figcaption style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span className="t-subheading" style={{ fontSize: 15, color: 'var(--off-white)' }}>
          {label}
        </span>
        <span className="t-caption" style={{ color: 'rgba(246,243,238,0.55)' }}>
          {brand}
        </span>
      </figcaption>
    </figure>
  );
}

export default function OptykaLanding() {
  return (
    <main>
      {/* ── 01 · HERO ─────────────────────────────────────────── */}
      <section className="section-dark" style={{ paddingTop: 'clamp(64px, 10vw, 120px)', paddingBottom: 'clamp(48px, 7vw, 80px)' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <p className="t-label" style={{ color: 'var(--gold-muted)' }}>
            Dla salonów optycznych
          </p>
          <h1
            className="t-display"
            style={{
              fontSize: 'clamp(38px, 7vw, 76px)',
              color: 'var(--off-white)',
              maxWidth: '16ch',
              textWrap: 'balance',
            }}
          >
            Rolki, które pokazują wasz salon tak, jak wygląda naprawdę
          </h1>
          <p className="t-hero-sub" style={{ color: 'rgba(246,243,238,0.72)', maxWidth: '52ch' }}>
            Prowadzę content sieci kilkudziesięciu salonów optycznych w całej Polsce. Dokładnie te same
            materiały robię dla pojedynczych gabinetów, które chcą wyglądać w sieci jak marka, a nie jak
            ogłoszenie.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 4 }}>
            <a className="btn-primary" style={{ background: 'var(--off-white)', color: 'var(--warm-black)', borderColor: 'var(--off-white)' }} href="#kontakt">
              Napisz do mnie
            </a>
            <a className="btn-ghost-inv" href="#rolki">
              Zobacz rolki
            </a>
          </div>
        </div>
      </section>

      {/* ── 02 · ROLKI ────────────────────────────────────────── */}
      <section className="section-dark" id="rolki" style={{ paddingTop: 0, paddingBottom: 'clamp(72px, 10vw, 120px)' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              gap: 16,
              overflowX: 'auto',
              scrollSnapType: 'x mandatory',
              paddingBottom: 8,
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {reels.map((r) => (
              <Reel key={r.label} {...r} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 03 · DLA KOGO ─────────────────────────────────────── */}
      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <p className="t-label">Dla kogo</p>
          <h2 className="t-heading" style={{ fontSize: 'clamp(26px, 4vw, 42px)', maxWidth: '22ch' }}>
            Dla salonu, w którym nikt nie ma czasu robić Instagrama
          </h2>
          <div className="t-body" style={{ maxWidth: '62ch', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <p>
              Optyka sprzedaje się na oczach. Ludzie przychodzą do salonu, bo zobaczyli oprawę, która im
              się spodobała, albo kogoś, kto wygląda w niej dobrze. Tego nie da się pokazać zdjęciem
              produktowym z katalogu dostawcy.
            </p>
            <p>
              Pracuję z salonami, które mają dobry towar i dobrą obsługę, a w sieci wyglądają na
              przypadkowe. Zwykle nie dlatego, że nikt nie próbował — tylko dlatego, że robienie
              contentu po godzinach, telefonem, między pacjentami, po prostu nie działa.
            </p>
          </div>
        </div>
      </section>

      {/* ── 04 · JAK TO WYGLĄDA ───────────────────────────────── */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <p className="t-label">Jak to wygląda</p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 24,
            }}
          >
            {steps.map((s) => (
              <div
                key={s.n}
                style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }}
              >
                <span className="t-label t-gold">{s.n}</span>
                <h3 className="t-subheading" style={{ fontSize: 20 }}>
                  {s.title}
                </h3>
                <p className="t-body" style={{ fontSize: 15 }}>
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 05 · DOWÓD ────────────────────────────────────────── */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <p className="t-label">Dla kogo już to robię</p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 20,
            }}
          >
            <div className="card-premium" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <h3 className="t-subheading" style={{ fontSize: 19 }}>
                Pracownie Optyczne
              </h3>
              <p className="t-body" style={{ fontSize: 15 }}>
                Sieć salonów optycznych w całej Polsce. Prowadzę content marki i profili lokalnych —
                rolki, posty, kampanie, szkolenia dla zespołów w salonach.
              </p>
            </div>
            <div className="card-premium" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <h3 className="t-subheading" style={{ fontSize: 19 }}>
                Moya Matcha
              </h3>
              <p className="t-body" style={{ fontSize: 15 }}>
                Warszawska marka gastro. Content wideo i zdjęciowy.
              </p>
            </div>
            <div className="card-premium" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <h3 className="t-subheading" style={{ fontSize: 19 }}>
                Varsobagel / Bisou
              </h3>
              <p className="t-body" style={{ fontSize: 15 }}>
                Warszawska marka gastro. Content wideo i zdjęciowy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 06 · ZAKRES ───────────────────────────────────────── */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <p className="t-label">Zakres współpracy</p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: 20,
              alignItems: 'start',
            }}
          >
            {packages.map((p) => (
              <div
                key={p.name}
                className="card-premium"
                style={{
                  padding: 26,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                  minWidth: 0,
                  border: p.featured ? '1.5px solid var(--gold)' : undefined,
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {p.featured && <span className="t-label t-gold">Najczęściej wybierany</span>}
                  <h3 className="t-subheading" style={{ fontSize: 21 }}>
                    {p.name}
                  </h3>
                  <p className="t-caption">{p.forWhom}</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span
                    className="t-display"
                    style={{ fontSize: 30, lineHeight: 1.1, fontVariantNumeric: 'tabular-nums' }}
                  >
                    {p.price}
                  </span>
                  <span className="t-caption">{p.unit}</span>
                </div>
                <ul
                  style={{
                    margin: 0,
                    padding: 0,
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 7,
                  }}
                >
                  {p.items.map((it) => (
                    <li key={it} className="t-body" style={{ fontSize: 14.5, lineHeight: 1.45 }}>
                      {it}
                    </li>
                  ))}
                </ul>
                <a
                  className={p.featured ? 'btn-primary' : 'btn-secondary'}
                  href="#kontakt"
                  style={{ marginTop: 'auto', textAlign: 'center' }}
                >
                  Napisz do mnie
                </a>
              </div>
            ))}
          </div>
          <p className="t-caption" style={{ maxWidth: '62ch' }}>
            Ceny netto. Pakiety obejmują produkcję materiałów — nie obejmują moderacji profilu ani
            odpisywania na wiadomości i komentarze.
          </p>
        </div>
      </section>

      {/* ── 07 · KONTAKT ──────────────────────────────────────── */}
      <section className="section-dark section" id="kontakt">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <h2
            className="t-heading"
            style={{ fontSize: 'clamp(28px, 5vw, 48px)', color: 'var(--off-white)', maxWidth: '18ch' }}
          >
            Napiszcie, zanim zrobicie kolejny post z katalogu
          </h2>
          <p className="t-body" style={{ color: 'rgba(246,243,238,0.7)', maxWidth: '52ch' }}>
            Odpowiadam tego samego dnia. Pierwsza rozmowa nic nie kosztuje i nie zobowiązuje.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <a
              className="btn-primary"
              style={{ background: 'var(--off-white)', color: 'var(--warm-black)', borderColor: 'var(--off-white)' }}
              href={`mailto:${SITE_EMAIL}?subject=Content%20dla%20salonu%20optycznego`}
            >
              {SITE_EMAIL}
            </a>
            <a className="btn-ghost-inv" href="https://www.instagram.com/kkkejtii/" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </div>
          <p className="t-caption" style={{ color: 'rgba(246,243,238,0.45)', paddingTop: 8 }}>
            Katarzyna Kołodziej · Warszawa i okolice, wyjazdowo cała Polska
          </p>
        </div>
      </section>
    </main>
  );
}

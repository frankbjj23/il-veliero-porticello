/* GitHub Pages serves the original local photographs directly, without an image optimizer. */
/* eslint-disable @next/next/no-img-element */
import { mapsUrl, reviews, siteUrl, writeReviewUrl } from "./venue";

const menu = [
  {
    id: "panini",
    title: "Panini",
    note: "Preparati al momento",
    items: [
      ["Cartoccio", "Prosciutto cotto, mozzarella", "€4"],
      ["Hot Dog", "Wurstel", "€3"],
      ["Topolino", "Prosciutto cotto, wurstel, mozzarella", "€5"],
      ["Caprese", "Pomodoro, mozzarella, basilico", "€4"],
      ["Veliero", "Tonno, crudo, mozzarella, pomodoro", "€6"],
      ["Primavera", "Mozzarella, lattuga, tonno, pomodoro", "€6"],
      ["Salmone", "Salmone, limone, rucola", "€7"],
      ["Gourmet", "Lattuga amalgamata con gamberetti e surimi", "€7"],
      ["Porchetta", "Porchetta, cipolla", "€6"],
      ["Salsiccia", "Salsiccia, cipolla, lattuga", "€6"],
      ["Pistacchioso", "Mortadella, Philadelphia, granella di pistacchio", "€7"],
      ["Trentino", "Speck, scamorza, ciliegino", "€6"],
      ["Hamburger", "Hamburger, bacon, pomodoro, lattuga, cheddar", "€8"],
      ["Hamburger XXXL", "Doppio hamburger, doppio cheddar, lattuga, cipolla caramellata", "€10"],
    ],
  },
  {
    id: "sfizi",
    title: "Stuzzichini",
    note: "Da condividere",
    items: [
      ["Bruschetta salmone", "Philadelphia, rucola, salmone", "€7"],
      ["Bruschetta Imperiale", "Paté di pesce spada, salmone, tonno, uova di tonno, alici marinate", "€8"],
      ["Bruschetta al pomodoro", "", "€4"],
      ["Bruschetta al paté", "", "€4"],
      ["Bruschetta bufala, funghi, crudo", "", "€6"],
    ],
  },
  {
    id: "insalate",
    title: "Insalatone",
    note: "Fresche e complete",
    items: [
      ["Veliero con tonno", "", "€10"],
      ["Marinara con salmone", "", "€10"],
      ["Campagnola con verdure", "", "€10"],
      ["Insalata con pollo", "", "€10"],
    ],
  },
  {
    id: "cocktail",
    title: "Cocktail",
    note: "Classici vista mare",
    items: [
      ["Americano", "Bitter, vermouth rosso, soda", "€7"],
      ["Negroni", "Bitter Campari, vermouth rosso, gin", "€7"],
      ["Caipiroska", "Vodka liscia, soda, limone, zucchero di canna", "€7"],
      ["Cuba Libre", "Rum bianco, succo di limone, cola", "€7"],
      ["Tequila Sunrise", "Tequila, succo d’ananas, granita", "€7"],
      ["Cosmopolitan", "Vodka, Cointreau, mirtillo, limone", "€7"],
      ["Gin Fizz", "Gin, limone, sciroppo di zucchero, soda", "€7"],
      ["Margarita", "Tequila, Cointreau, limone", "€7"],
      ["Mimosa", "Spumante, succo d’arancia", "€7"],
      ["Mojito", "Rum bianco, menta, zucchero di canna, soda", "€7"],
      ["Nick", "Vodka, vodka pesca, triple sec, lime, prosecco", "€7"],
    ],
  },
  {
    id: "bar",
    title: "Caffetteria & bibite",
    note: "Dalla colazione all’aperitivo",
    items: [
      ["Caffè", "", "€1,50"],
      ["Caffè decaffeinato", "", "€2"],
      ["Caffè al ginseng", "", "€2"],
      ["Caffè corretto", "", "€2"],
      ["Cappuccino", "", "€2,50"],
      ["Cioccolata calda", "", "€4"],
      ["Granita limone", "", "€3"],
      ["Acqua naturale / frizzante", "", "€1"],
      ["San Bitter / Crodino", "", "€3"],
      ["Succo di frutta", "Vari gusti", "€3"],
      ["Bibite in lattina", "Coca-Cola, aranciata, Sprite, chinotto, tè", "€2"],
    ],
  },
  {
    id: "birre",
    title: "Birre",
    note: "Bottiglia",
    items: [
      ["Ichnusa 33 cl", "", "€4"],
      ["Messina 33 cl", "", "€4"],
      ["Corona", "", "€4"],
      ["Heineken 33 cl", "", "€3"],
      ["Beck’s 33 cl", "", "€3"],
      ["Tennent’s 33 cl", "", "€4"],
      ["Ceres 33 cl", "", "€4"],
    ],
  },
];

function Brand() {
  return (
    <a className="brand" href="#home">
      <span className="wheel" aria-hidden="true" />
      <span>IL VELIERO<small>BAR · PANINERIA · DRINKERIA</small></span>
      <span className="sr-only">Torna all’inizio</span>
    </a>
  );
}

function GuestReviews() {
  return (
    <section className="reviews" id="recensione" aria-labelledby="review-title">
      <div className="reviewGrid">
        <div className="reviewIntro">
          <h2 className="eyebrow gold" id="review-title">Recensioni Google</h2>
          <p className="reviewHeading">Dicono di noi</p>
          <a className="inlineLink" href={mapsUrl} target="_blank" rel="noreferrer">
            Vedi su Google Maps <span aria-hidden="true">↗</span>
          </a>
        </div>
        {reviews.map(({ author, lang, quote }) => (
          <figure className="review" key={author}>
            <span className="stars" aria-hidden="true">★★★★★</span>
            <blockquote lang={lang}>“{quote}”</blockquote>
            <figcaption>
              <strong>{author}</strong> · Google<span className="sr-only">, 5 stelle su 5</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="reviewInvite">
        <p>Sei stato al Veliero? Racconta la tua esperienza.</p>
        <a className="inlineLink" href={writeReviewUrl} target="_blank" rel="noreferrer">
          Scrivi una recensione su Google <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div id="home">
      <a className="skip" href="#menu">Vai al menu</a>
      <header className="topbar">
        <Brand />
        <nav aria-label="Navigazione principale">
          <a href="#menu">Menu</a>
          <a href="#recensione">Recensioni</a>
          <a href="#terrazza">Terrazza</a>
          <a href="#contatti">Contatti</a>
        </nav>
        <a className="call" href="tel:+393276204411">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M3 4q0-2 2-2h3l2 6-3 2q2 5 7 7l2-3 6 2v3q0 2-2 2C11 21 3 13 3 4Z" />
          </svg>
          Chiama
        </a>
      </header>

      <main>
        <section className="hero">
          <img src="/terrace-hero.jpg" fetchPriority="high" alt="La terrazza de Il Veliero con vista sul mare" width="720" height="1280" />
          <div className="heroShade" />
          <div className="heroContent">
            <p className="eyebrow">Porticello · Santa Flavia</p>
            <h1>Il mare,<br /><em>al tuo tavolo.</em></h1>
            <p className="intro">Colazione, panini e aperitivi in terrazza, sul lungomare di Porticello.</p>
            <div className="heroActions">
              <a className="button primary" href="#menu">Scopri il menu <span aria-hidden="true">↓</span></a>
              <a className="button ghost" href="tel:+393276204411">Prenota · 327 620 4411</a>
            </div>
            <a className="reviewsLink" href="#recensione">
              <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 3h12a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-8l-6 4v-5a4 4 0 0 1-2-3V7a4 4 0 0 1 4-4Z" />
                <path strokeLinecap="round" strokeWidth="2.5" d="M7 10.5h.1m4.9 0h.1m4.9 0h.1" />
              </svg>
              Leggi le recensioni Google <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <GuestReviews />

        <section className="menuSection" id="menu">
          <div className="sectionHeading">
            <div>
              <p className="eyebrow blue">Da bere & da mangiare</p>
              <h2>Il nostro menu</h2>
            </div>
            <p>Scegli una categoria per vedere ingredienti e prezzi.</p>
          </div>

          <nav className="categoryNav" aria-label="Categorie del menu">
            {menu.map((category) => (
              <a key={category.id} href={`#${category.id}`}>
                {category.id === "bar" ? "Bar" : category.title}
              </a>
            ))}
          </nav>

          <div className="menuGrid">
            {[menu.slice(0, 3), menu.slice(3)].map((column) => (
              <div className="menuColumn" key={column[0].id}>
                {column.map((category) => (
                  <article className="menuCard" id={category.id} key={category.id}>
                    <div className="menuCardHead">
                      <div>
                        <p>{category.note}</p>
                        <h3>{category.title}</h3>
                      </div>
                      <a href="#menu" aria-label="Torna alle categorie del menu">↑</a>
                    </div>
                    <div className="menuItems">
                      {category.items.map(([name, description, price]) => (
                        <div className="menuItem" key={name}>
                          <div><h4>{name}</h4>{description && <p>{description}</p>}</div>
                          <strong>{price}</strong>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
          <p className="menuNote">I prezzi e la disponibilità possono variare. Per allergeni o esigenze alimentari, chiedi al nostro staff.</p>
        </section>

        <section className="terrace" id="terrazza">
          <div className="terraceCopy">
            <p className="eyebrow gold">Una pausa tutta siciliana</p>
            <h2>Il posto giusto<br />per <em>rallentare.</em></h2>
            <p>Una terrazza luminosa davanti al mare di Porticello. Fermati per un caffè, resta per il tramonto.</p>
            <a className="textLink" href="#contatti">Vieni a trovarci <span>→</span></a>
          </div>
          <div className="photoGrid">
            <img loading="lazy" className="photoTall" src="/spritz-sea.jpg" alt="Uno spritz sulla terrazza con il mare sullo sfondo" width="720" height="1280" />
            <img loading="lazy" src="/terrace-1.jpg" alt="Tavoli all'aperto de Il Veliero" width="720" height="1280" />
            <img loading="lazy" src="/terrace-2.jpg" alt="Vista dalla terrazza verso il lungomare" width="719" height="1280" />
          </div>
        </section>

        <section className="qrCard">
          <div className="qrFrame">
            <img
              loading="lazy"
              src="/il-veliero-qr-v2.png"
              alt={`Codice QR per aprire ${siteUrl}`}
              width="1200"
              height="1200"
            />
          </div>
          <div>
            <p className="eyebrow gold">Codice QR</p>
            <h2>Il menu sul telefono.</h2>
            <p>
              Inquadra il codice con la fotocamera del telefono per vedere menu,
              foto e contatti.
            </p>
            <a className="qrDownload" href="/il-veliero-qr-v2.png" download="il-veliero-qr-v2.png">
              Scarica il codice QR ↓
            </a>
            <a className="qrOpen" href="/il-veliero-qr-v2.png" target="_blank" rel="noreferrer">
              Apri il QR ↗
            </a>
          </div>
        </section>

        <section className="visit" id="contatti">
          <div className="visitPhoto">
            <img loading="lazy" src="/menu-cover.jpg" alt="Il menu originale de Il Veliero" width="960" height="1280" />
          </div>
          <div className="visitContent">
            <p className="eyebrow gold">Ti aspettiamo</p>
            <h2>Ci vediamo<br />al <em>Veliero.</em></h2>
            <div className="contactRows">
              <div><span>Indirizzo</span><p>Via Francesco Zizzo, 41<br />90017 Porticello, PA</p></div>
              <div><span>Orari</span><p><a href={mapsUrl} target="_blank" rel="noreferrer">Consulta gli orari su Google Maps ↗</a></p></div>
              <div><span>Telefono</span><p><a href="tel:+393276204411">327 620 4411</a></p></div>
            </div>
            <div className="visitActions">
              <a className="button primary goldButton" href="tel:+393276204411">Chiama ora</a>
              <a className="button ghost light" href={mapsUrl} target="_blank" rel="noreferrer">Apri la mappa</a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <Brand />
        <div className="footerDetails">
          <p>Porticello, Sicilia · <a href="tel:+393276204411">327 620 4411</a></p>
          <p className="footerCredit">
            Sito realizzato da{" "}
            <a
              href="https://franksmithlll.com/"
              target="_blank"
              rel="author noreferrer"
            >
              Frank Smith III, web developer del New Jersey
            </a>
          </p>
        </div>
        <a href="#home">Torna su ↑</a>
      </footer>
    </div>
  );
}

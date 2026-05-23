const millets = [
  {
    name: "Little Millet",
    use: "Porridge, dosa batter, kanji, rice replacement",
    note: "Light, versatile grain for balanced daily meals.",
  },
  {
    name: "Foxtail Millet",
    use: "Upma, dosa, khichdi, breakfast bowls",
    note: "High-protein pantry staple with a clean, mild taste.",
  },
  {
    name: "Barnyard Millet",
    use: "Light dinners, kanji, soft breakfast dishes",
    note: "Quick-cooking millet with a gentle texture.",
  },
  {
    name: "Kodo Millet",
    use: "Lunch bowls, traditional recipes, mixed millet meals",
    note: "Fibre-rich grain suited for filling everyday cooking.",
  },
  {
    name: "Brown Top Millet",
    use: "Mixed millet blends, fibre-forward cooking",
    note: "Dense, earthy millet selected for slow, steady meals.",
  },
  {
    name: "Pearl Millet - Bajra",
    use: "Rotis, porridges, high-energy breakfast",
    note: "Classic millet for hearty family nutrition.",
  },
  {
    name: "Sorghum - Jowar",
    use: "Flour, rotis, dosa mixes, porridge",
    note: "Mild gluten-free whole grain for staple cooking.",
  },
  {
    name: "Finger Millet - Ragi",
    use: "Malt, puttu, dosa, nourishing family meals",
    note: "Calcium-rich staple with strong local relevance.",
  },
  {
    name: "Proso Millet",
    use: "Breakfast bowls, snacks, quick-cooking meals",
    note: "Small grain with a clean finish and easy preparation.",
  },
  {
    name: "Red Jowar",
    use: "Flour mixes, rotis, hearty meals",
    note: "Red sorghum variety for filling, grain-forward dishes.",
  },
];

const gels = [
  {
    name: "Beetroot Gel",
    price: "Rs. 260",
    weight: "100 g",
    ingredients: "Aloe vera, beetroot extract",
    focus: "Moisturizing, sun-care comfort, acne-prone skin support, and gentle exfoliation.",
    use: "Apply a thin layer to clean skin. Dab onto acne-prone spots or use after shaving for a soothing feel.",
  },
  {
    name: "Rosemary Gel",
    price: "Rs. 295",
    weight: "100 g",
    ingredients: "Rosemary oil, rosemary extract",
    focus: "Scalp freshness, stronger-feeling hair, dandruff control, and smoother grooming.",
    use: "Massage gently into scalp and hair for best results. Suitable for regular hair-care routines.",
  },
  {
    name: "Shankupushpam Gel",
    price: "Rs. 290",
    weight: "100 g",
    ingredients: "Aloe vera, shankupushpam extract",
    focus: "Youthful-looking skin, elasticity, radiance, and cooling daily care.",
    use: "Apply to clean skin and massage lightly until absorbed. Use as part of morning or evening care.",
  },
  {
    name: "Saffron Manjishta Gel",
    price: "Rs. 340",
    weight: "100 g",
    ingredients: "Saffron, manjishta",
    focus: "Brightening care for uneven tone, blemish-prone skin, and dullness.",
    use: "Apply a small amount to clean skin with upward circular motions. Let it absorb fully.",
  },
  {
    name: "Papaya Gel",
    price: "Rs. 270",
    weight: "100 g",
    ingredients: "Aloe vera, papaya",
    focus: "Papain-enzyme care for radiance, gentle exfoliation, and pigmentation-prone skin.",
    use: "Massage onto clean skin using upward motions. Use daily as part of morning or evening care.",
  },
  {
    name: "Aloe Vera Gel",
    price: "Rs. 220",
    weight: "125 g",
    ingredients: "Aloe vera, rose water",
    focus: "Hydration, cooling comfort, after-sun care, and simple daily moisturizing.",
    use: "Apply a small amount to clean skin and massage until fully absorbed.",
  },
  {
    name: "Cucumber Gel",
    price: "Rs. 220",
    weight: "125 g",
    ingredients: "Aloe vera, cucumber extract",
    focus: "Refreshing hydration, cooling skin feel, and lightweight daily care.",
    use: "Apply onto cleansed skin and massage in circular motions for a fresh, cooling feel.",
  },
];

const assurances = [
  ["Unpolished millets", "Whole grains kept close to nature for everyday meals."],
  ["Zero chemicals", "Simple sourcing and practical pantry staples."],
  ["Traditional sourcing", "Selected for home cooking habits and family routines."],
  ["Organic care range", "Plant-led gel products with clear ingredients and usage."],
];

const wellnessPoints = [
  "Naturally gluten-free grains for traditional breakfasts and dinners.",
  "Fibre-forward meals that help support fullness and steady daily energy.",
  "Millet choices suited for dosa, puttu, kanji, upma, rotis, malt, and porridges.",
  "Clean personal-care gels built around aloe vera, botanicals, and simple usage routines.",
];

export default function Home() {
  return (
    <main>
      <header className="siteHeader">
        <a className="brand" href="#top" aria-label="Benu's Naturals home">
          <span className="brandMark">BN</span>
          <span>
            <strong>benu&apos;s naturals</strong>
            <small>Millet Factory Outlet</small>
          </span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#millets">Millets</a>
          <a href="#beauty">Beauty</a>
          <a href="#quality">Quality</a>
          <a href="#visit">Visit</a>
        </nav>
        <a className="callButton" href="tel:+919656604002">Call</a>
      </header>

      <section id="top" className="hero">
        <div className="heroCopy">
          <p className="eyebrow">Wellness through millets</p>
          <h1>benu&apos;s naturals</h1>
          <p>
            Unpolished Indian millets, traditional grains, and organic gel
            products for everyday food and personal care.
          </p>
          <div className="heroActions">
            <a className="primaryButton" href="#millets">Shop millets</a>
            <a className="secondaryButton" href="#beauty">Beauty care</a>
            <a className="secondaryButton" href="#visit">Contact outlet</a>
          </div>
        </div>
        <div className="heroPanel" aria-label="Product highlights">
          <div>
            <span>10</span>
            <p>Elite millets for everyday kitchens</p>
          </div>
          <div>
            <span>7</span>
            <p>Organic gel products for skin, scalp, and hair care</p>
          </div>
          <div>
            <span>100%</span>
            <p>Unpolished grains and plant-led care focus</p>
          </div>
        </div>
      </section>

      <section id="quality" className="assuranceBand" aria-label="Benu's Naturals quality promises">
        {assurances.map(([title, copy]) => (
          <div key={title}>
            <span>{title}</span>
            <strong>{copy}</strong>
          </div>
        ))}
      </section>

      <nav className="categoryTabs" aria-label="Product categories">
        <a href="#millets">
          <span>Millets</span>
          <small>Food and grains</small>
        </a>
        <a href="#beauty">
          <span>Beauty</span>
          <small>Skin, scalp, and hair care</small>
        </a>
      </nav>

      <section className="section contentBand">
        <div className="sectionIntro">
          <p className="eyebrow">Everyday wellness</p>
          <h2>Clean nutrition and plant-led daily care</h2>
          <p>
            Simple product information organized around ingredients, everyday
            uses, meal fit, and care routines.
          </p>
        </div>
        <div className="wellnessGrid">
          {wellnessPoints.map((point) => (
            <article key={point}>
              <span aria-hidden="true" />
              <p>{point}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="millets" className="section milletSection">
        <div className="sectionIntro">
          <p className="eyebrow">Ancient supergrains</p>
          <h2>10 elite millets for everyday kitchens</h2>
          <p>
            Naturally gluten-free whole grains for dosa, puttu, kanji, upma,
            malt, rotis, and balanced everyday meals.
          </p>
        </div>
        <div className="milletGrid">
          {millets.map((millet, index) => (
            <article key={millet.name} className="compactCard">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{millet.name}</h3>
              <p>{millet.note}</p>
              <small>{millet.use}</small>
            </article>
          ))}
        </div>
      </section>

      <section id="beauty" className="section gelSection">
        <div className="sectionIntro">
          <p className="eyebrow">Organic care range</p>
          <h2>Seven organic gel products</h2>
          <p>
            Skin, scalp, and hair-care gels with clear ingredients, net weight,
            usage guidance, and pricing.
          </p>
        </div>
        <div className="gelGrid">
          {gels.map((gel) => (
            <article key={gel.name} className="gelCard">
              <div className="gelCopy">
                <div>
                  <h3>{gel.name}</h3>
                  <p>{gel.focus}</p>
                </div>
                <dl>
                  <div>
                    <dt>Ingredients</dt>
                    <dd>{gel.ingredients}</dd>
                  </div>
                  <div>
                    <dt>Net wt.</dt>
                    <dd>{gel.weight}</dd>
                  </div>
                  <div>
                    <dt>MRP</dt>
                    <dd>{gel.price}</dd>
                  </div>
                  <div>
                    <dt>Use</dt>
                    <dd>{gel.use}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section rosemaryFeature">
        <div>
          <p className="eyebrow">Featured product</p>
          <h2>Rosemary Gel</h2>
          <p>
            Rosemary oil and extract support a fresh scalp feel, smoother hair,
            and regular grooming. Apply gently to scalp and hair for best results.
          </p>
          <a className="primaryButton" href="tel:+919656604002">Ask availability</a>
        </div>
        <div className="featureList" aria-label="Rosemary Gel details">
          <div>
            <span>Key actives</span>
            <strong>Rosemary oil and rosemary extract</strong>
          </div>
          <div>
            <span>Net weight</span>
            <strong>100 g</strong>
          </div>
          <div>
            <span>MRP</span>
            <strong>Rs. 295</strong>
          </div>
          <div>
            <span>Shelf life</span>
            <strong>Use within 12 months of MFD</strong>
          </div>
        </div>
      </section>

      <section id="visit" className="section visitSection">
        <div>
          <p className="eyebrow">Visit the outlet</p>
          <h2>Millet Factory Outlet</h2>
          <p>
            Call ahead for product availability, millet mixes, and gel product
            stock.
          </p>
        </div>
        <address>
          <a href="tel:+919656604002">+91 9656604002</a>
          <span>Millet Factory Outlet</span>
          <span>Unpolished grains and organic care products</span>
        </address>
      </section>

      <footer>
        <p>
          © 2026 Benu&apos;s Naturals. Product and wellness information is
          general in nature and is not a substitute for medical advice.
        </p>
      </footer>
    </main>
  );
}

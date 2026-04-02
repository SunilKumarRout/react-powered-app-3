import Header from "./components/Header";
import Card from "./components/card/Card";
import ThemeButton from "./components/theme/ThemeButton";
import ParticleBackground from "./components/Particlebackgroun"

function Section({ number, title, children }) {
  return (
    <section className="section-card">
      <div className="section-header">
        <span className="section-number">{number}</span>
        <h2 className="section-title">{title}</h2>
      </div>
      <div className="section-body">{children}</div>
    </section>
  );
}

function App() {
  return (
    <div className="app">
      {/* <ParticleBackground/> */}
      <Header />
      <main className="main-content">

        {/* Task 1 and 2 side by side ── */}
        <div className="grid-2col">

          <Section number="EX-1" title="CSS Modules Card">
            <p className="concept">
              Import <code>Card.module.css</code> as <code>styles</code>. Apply
              with <code>className={"{styles.container}"}. </code>
            </p>
            <Card />
            <Card
              title="Another Card 🛒"
              // description="Same component, same .container class — but completely isolated CSS. No global conflicts ever!"
              description="Same component "
              badge="⚡ 10 min delivery"
            />
          </Section>

          <Section number="EX-2" title="CSS Modules Theme Switcher">
            <p className="concept">
              Three module classes: <code>.base</code> always applied.
              <code> .light</code> or <code>.dark</code> toggled via{" "}
              <code>useState</code>. Click the button to switch!
            </p>
            <ThemeButton />
          </Section>

        </div>


      </main>
    </div>
  );
}

export default App;



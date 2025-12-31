import React from "react";
import "../../syps.css";
import logo from "../../assets/AppIcon.png"

export default function Home() {


  return (
    <div className="page">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="navbar">
          <img src={logo} alt="Syps" />
        </div>
        <h1 className="title">SYPS 247</h1>
        <p className="subtitle">
          SYPS 247 is the ultimate free social drinking + party challenge game. Pick a category,
          add your friends, get random prompts, complete the challenge —
          <span className="bold"> or drink!</span>
        </p>

        <div className="download-buttons">
          <a href="#" className="btn ios">Free iOS Download </a>
          <a href="#" className="btn android">Free Android Download </a>
        </div>
      </section>

      {/* CATEGORY SHOWCASE */}
      <section className="categories">
        <h2 className="section-title">5 Categories. 5 Vibes.</h2>
        <p className="section-sub">
          Whether you're breaking the ice or going full chaos mode — there's a category for every mood.
        </p>

        <div className="cat-grid">
          <div className="cat-card dirty">Dirty</div>
          <div className="cat-card ice">Icebreaker</div>
          <div className="cat-card ladies">Ladies' Night</div>
          <div className="cat-card boys">Boys Being Boys</div>
          <div className="cat-card love">Love Affair</div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2 className="section-title">What Makes SYPS 247 Special?</h2>

        <div className="grid">
          <div className="card">
            <h3>🔥 Random Player Selection</h3>
            <p>SYPS 247 chooses who answers next — no backing out.</p>
          </div>

          <div className="card">
            <h3>🎯 Challenges & Questions</h3>
            <p>Each round delivers dares, truths, or tasks based on your selected category.</p>
          </div>

          <div className="card">
            <h3>🍻 Miss = You Drink</h3>
            <p>Can’t answer? Won’t answer? Failed the dare? Take a drink.</p>
          </div>

          <div className="card">
            <h3>👥 Group Prompts</h3>
            <p>Some questions involve the entire group — chaos guaranteed.</p>
          </div>

          <div className="card full">
            <h3>🎰 Drink Roulette</h3>
            <p>
              Spin to see who drinks next. Completely random. Completely hilarious.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how">
        <h2 className="section-title">How It Works</h2>
        <div className="steps">
          <div className="step">
            <span className="step-num">1</span>
            <p>Add all players to the game.</p>
          </div>
          <div className="step">
            <span className="step-num">2</span>
            <p>Select one of the 5 categories.</p>
          </div>
          <div className="step">
            <span className="step-num">3</span>
            <p>SYPS 247 randomly selects a player & a question/challenge.</p>
          </div>
          <div className="step">
            <span className="step-num">4</span>
            <p>Get ready to drink!</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Ready to Turn Up the Night?</h2>
        <p>Download SYPS 247 and transform any hangout into a legendary experience.</p>

        <div className="download-buttons">
          <a href="#" className="btn ios">Free iOS Download</a>
          <a href="#" className="btn android">Free Android Download</a>
        </div>

        <div className="footer">
          <p  onClick={() => {
    window.location.href = "/privacy-policy";
        }}
  >Privacy Policy</p>
          <p onClick={() => window.location.href = "/terms"}>Terms & Conditions</p>

        </div>
        <p style={{marginTop: '3rem'}}>
  © {new Date().getFullYear()} Narroway LLC. All rights reserved.
</p>


      </section>
    </div>
  );
}
import React from "react";
import "./privacy.css"; // reuse same styling

import logo from "../../assets/AppIcon.png";

export default function TermsAndConditions() {
  return (
    <div className="privacy-page">
      <div className="privacy-container">
        <div className="privacy-navbar">
          <img
            src={logo}
            alt="SYPS Free Game"
            onClick={() => {
              window.location.href = "/";
            }}
          />

          <p
            onClick={() => {
              window.location.href = "/";
            }}
          >
            Back
          </p>
        </div>

        <h1>Terms & Conditions</h1>
        <p className="effective-date">Effective Date: {new Date().toLocaleDateString()}</p>

        <section>
          <p>
            These Terms and Conditions ("Terms") govern your use of the SYPS 247 mobile application
            and related services. By accessing or using SYPS 247, you agree to be bound by these Terms.
            If you do not agree, please do not use the app.
          </p>
        </section>

        <section>
          <h2>Age Requirement</h2>
          <p>
            You must be <strong>21 years of age or older</strong> to use SYPS 247. By using the app,
            you confirm that you meet this legal age requirement.
          </p>
        </section>

        <section>
          <h2>Responsible Use</h2>
          <p>
            SYPS 247 is intended for entertainment purposes only. While the app may include drinking
            prompts or challenges, users are encouraged to play responsibly and know their limits.
          </p>
          <p>
            You should never feel pressured to consume alcohol. Participation in any activity
            within the app is entirely voluntary.
          </p>
        </section>

        <section>
          <h2>Health & Safety Disclaimer</h2>
          <p>
            Excessive alcohol consumption can be harmful to your health. SYPS 247 does not encourage
            excessive drinking and is not a substitute for personal judgment.
          </p>
          <p>
            <strong>SYPS 247 is not liable for any injury, illness, damage, loss, or legal consequences</strong>
            that may occur as a result of alcohol consumption or misuse while using the app.
          </p>
        </section>

        <section>
          <h2>Limitation of Liability</h2>
          <p>
            By using SYPS 247, you agree that the creators, owners, and affiliates of the app shall not
            be held responsible or liable for any outcomes, damages, or incidents resulting from
            the use or misuse of the app.
          </p>
        </section>

        <section>
          <h2>Personal Responsibility</h2>
          <p>
            You are solely responsible for your actions while using SYPS 247. Always follow local laws
            regarding alcohol consumption and never drink and drive.
          </p>
        </section>

        <section>
          <h2>Changes to These Terms</h2>
          <p>
            SYPS 247 reserves the right to update or modify these Terms at any time. Any changes will
            be effective immediately upon posting.
          </p>
        </section>

        <section>
          <h2>Acceptance of Terms</h2>
          <p>
            By using SYPS 247, you acknowledge that you have read, understood, and agreed to these
            Terms and Conditions.
          </p>
        </section>
      </div>
    </div>
  );
}
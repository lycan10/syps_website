import React from "react";
import "./privacy.css";

import logo from "../../assets/AppIcon.png"

export default function PrivacyPolicy() {
  return (
    <div className="privacy-page">
      <div className="privacy-container">
        <div className="privacy-navbar">
          <img src={logo} alt="Syps Free Game" onClick={() => {
    window.location.href = "/";
  }} />

          <p onClick={() => {
    window.location.href = "/";
  }}>Back</p>

        </div>
        <h1>Privacy Policy</h1>
        <p className="effective-date">Effective Date: {new Date().toLocaleDateString()}</p>

        <section>
          <p>
            SYPS 247 ("we", "our", or "us") values your privacy. This Privacy Policy explains how
            information is handled when you use the SYPS mobile application and related website.
          </p>
        </section>

        <section>
          <h2>Information We Collect</h2>
          <p><strong>SYPS 247 does not collect, store, track, or sell any personal data.</strong></p>
          <ul>
            <li>No account creation required</li>
            <li>No names, emails, phone numbers, or contacts collected</li>
            <li>No location tracking</li>
            <li>No cookies, analytics, or tracking tools</li>
          </ul>
        </section>

        <section>
          <h2>How the App Works</h2>
          <p>
            Any names or inputs entered during gameplay are used only to power the game experience.
            This information is stored locally on your device and is never transmitted, saved,
            or shared.
          </p>
        </section>

        <section>
          <h2>Third-Party Services</h2>
          <p>
            SYPS 247 does not use or integrate with third-party services that collect user data.
          </p>
        </section>

        <section>
          <h2>Children’s Privacy</h2>
          <p>
            SYPS 247 does not knowingly collect any information from children under the age of 13.
            Since no personal data is collected, no child data is stored or processed.
          </p>
        </section>

        <section>
          <h2>Data Security</h2>
          <p>
            Because SYPS 247 does not collect or store personal data, there is no personal information
            at risk of unauthorized access, misuse, or breach.
          </p>
        </section>

        <section>
          <h2>Your Privacy Rights</h2>
          <p>
            As no personal data is collected, there is no data to access, modify, or delete.
            You may use SYPS 247 freely without submitting any personal information.
          </p>
        </section>

        <section>
          <h2>Changes to This Policy</h2>
          <p>
            If our data practices ever change, this Privacy Policy will be updated accordingly.
            Any updates will be reflected on this page.
          </p>
        </section>

        {/* <section>
          <h2>Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at:
          </p>
          <p className="contact">Email: support@syps.app</p>
        </section> */}
      </div>
    </div>
  );
}

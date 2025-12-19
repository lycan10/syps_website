import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "../src/Screens/home/Home.jsx";
import PrivacyPolicy from "../src/Screens/Privacy/PrivacyPolicyPage.jsx";
import TermsAndConditions from "./Screens/Privacy/TermsAndCondition.jsx";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<Home />} />

        {/* Privacy Policy */}
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />

        <Route path="/terms" element={<TermsAndConditions />} />


        {/* Fallback */}
        <Route
          path="*"
          element={
            <div style={{ color: "#fff", textAlign: "center", padding: "100px" }}>
              <h1>404</h1>
              <p>Page not found</p>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}
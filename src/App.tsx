import { PrivacyPolicy } from "./PrivacyPolicy"

export default function App() {
  return (
    <div className="shell">
      <header className="header">
        <h1>Insightly Spend</h1>
        <p className="tagline">Privacy policy for the Android application</p>
      </header>
      <main>
        <PrivacyPolicy />
      </main>
      <footer className="footer">
        <p>
          This page is hosted for Google Play and user transparency. Last updated:{" "}
          <time dateTime="2026-05-01">May 1, 2026</time>.
        </p>
      </footer>
    </div>
  )
}

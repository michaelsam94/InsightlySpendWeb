/**
 * Privacy policy for Insightly Spend (Android).
 */
const CONTACT_EMAIL = "michaelsam00@yahoo.com"

export function PrivacyPolicy() {
  return (
    <article className="policy">
      <p>
        This privacy policy describes how the mobile application{" "}
        <strong>Insightly Spend</strong> (“the App”), developed by Michael /
        Insightly Spend (“we”, “us”), handles information when you use the App on
        Android devices. It is intended to satisfy transparency expectations,
        including those reflected in the{" "}
        <a
          href="https://support.google.com/googleplay/android-developer/answer/9859455"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Play policy
        </a>{" "}
        and data safety disclosures.
      </p>

      <h2>Summary</h2>
      <p>
        Insightly Spend is designed as a <strong>local-first</strong> personal
        finance tool. Your budgets, transactions, categories, and related data are
        primarily stored <strong>on your device</strong> using Android’s local
        database (Room). We do not require you to create an account to use core
        features, and we do not operate our own backend servers that collect your
        financial records for this App.
      </p>

      <h2>Information the App processes</h2>
      <ul>
        <li>
          <strong>Financial data you enter:</strong> amounts, categories, notes,
          wallets/accounts, recurring rules, budget limits, and similar entries you
          choose to save in the App.
        </li>
        <li>
          <strong>Optional attachments:</strong> if you attach an image (for example
          a receipt), the App stores that file for display within the App according to
          Android storage rules.
        </li>
        <li>
          <strong>Preferences:</strong> settings such as currency, theme, language,
          or optional biometric lock preference are stored locally or via Android’s
          standard preference mechanisms on your device.
        </li>
      </ul>

      <h2>Permissions</h2>
      <p>The App may request the following permissions where applicable:</p>
      <ul>
        <li>
          <strong>Notifications (Android 13+):</strong> used only if you enable or
          the App triggers local alerts related to features such as budget reminders.
          You can revoke this permission in system settings.
        </li>
        <li>
          <strong>Biometric hardware:</strong> used only if you enable biometric
          unlock. Authentication is handled by the operating system on your device;
          we do not receive your fingerprints or face data.
        </li>
        <li>
          <strong>Camera / photos:</strong> used only when you choose to capture or
          pick a receipt image. We do not access your gallery broadly beyond what you
          explicitly select through the system picker where applicable.
        </li>
      </ul>

      <h2>On-device and automated processing</h2>
      <p>
        Summaries, charts, forecasts, or analytics shown in the App are computed{" "}
        <strong>on your device</strong> from your locally stored data where those
        features are implemented locally. No cloud account is required for those
        calculations.
      </p>

      <h2>Third-party services</h2>
      <p>
        The App does not sell your personal financial records. If future versions
        integrate third-party SDKs (for example crash reporting or analytics), this
        policy will be updated and the Play “Data safety” section will list them.
        Current builds focus on local storage; verify the{" "}
        <strong>Data safety</strong> form in Play Console for the exact declarations
        tied to each release.
      </p>

      <h2>Backups</h2>
      <p>
        Depending on your device and Android backup settings, Android may include App
        data in encrypted backups according to Google’s and your manufacturer’s
        policies. That process is controlled by the operating system, not by a custom
        Insightly Spend cloud backend.
      </p>

      <h2>Data retention and deletion</h2>
      <p>
        Data you enter remains on your device until you delete it inside the App or
        uninstall the App. Uninstalling typically removes local App data unless an
        OS-level backup restores it to a new install.
      </p>

      <h2>Children</h2>
      <p>
        The App is not directed at children under 13 (or the minimum age required in
        your jurisdiction). Do not use the App for children’s personal data unless you
        are the parent or guardian responsible for the device.
      </p>

      <h2>International users</h2>
      <p>
        Because processing is local to your device, your data stays where your phone
        stores it. If you relocate or change device locale, the same on-device rules
        apply.
      </p>

      <h2>Changes</h2>
      <p>
        We may update this policy when the App changes materially (new permissions,
        new data flows, or new third-party components). The “Last updated” date at
        the bottom of this page will change when revisions are published.
      </p>

      <h2>Contact</h2>
      <p>
        For privacy questions about Insightly Spend, contact:{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </article>
  )
}

import Link from "next/link";
import styles from "./privacy.module.css";

export default function PrivacyPolicy() {
  return (
    <main className={styles.container}>
      <nav className={styles.nav}>
        <Link id="link-back-home" href="/" className={styles.backLink}>← BACK TO GUILD</Link>
      </nav>
      
      <div className={`${styles.content} glass`}>
        <h1>Privacy Policy</h1>
        <p className={styles.updated}>Last updated: April 22, 2026</p>

        <p>Welcome to <strong>Solo Leveling Hunter</strong>. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our application and tell you about your privacy rights and how the law protects you.</p>

        <h2>1. The Data We Collect</h2>
        <p>While using our Application, we may collect certain personally identifiable information that can be used to contact or identify you (&quot;Personal Data&quot;). This includes:</p>
        <ul>
          <li><strong>Profile Information:</strong> Hunter Name, Profile Image, and Class.</li>
          <li><strong>Media Access:</strong> Images selected from your device or captured via camera for your profile.</li>
          <li><strong>Usage Data:</strong> Quest completion history, timer settings, and fitness activity logs.</li>
          <li><strong>Device Information:</strong> We may collect info about your mobile device for push notifications and system logs.</li>
        </ul>

        <h2>2. Hardware Permissions</h2>
        <p>To provide certain features, our Application requires access to your device's hardware:</p>
        <ul>
          <li><strong>Camera:</strong> Used solely to allow you to take a "Hunter Photo" for your in-app identification card. Photos taken are stored locally on your device.</li>
          <li><strong>Photo Library:</strong> Used to allow you to select an existing image for your profile.</li>
          <li><strong>Notifications:</strong> Used to send you Quest reminders and system alerts.</li>
        </ul>

        <h2>3. How We Use Your Data</h2>
        <p>We use the collected data for various purposes:</p>
        <ul>
          <li>To provide and maintain our Service (e.g., tracking your Hunter rank and quests).</li>
          <li>To notify you about changes to our Service.</li>
          <li>To provide push notifications for Quest reminders.</li>
          <li>To monitor the usage of our Service.</li>
        </ul>

        <h2>4. Storage of Data</h2>
        <p>Most of your data (like quests, Hunter stats, and profile images) is stored <strong>locally on your device</strong>. We do not transmit your private photos to external servers.</p>

        <h2>5. Third-Party Services</h2>
        <p>We may use third-party Service Providers to monitor and analyze the use of our Service, such as Google Analytics or Expo Services for push notifications. These third parties have access to your Personal Data only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.</p>

        <h2>6. Your Rights</h2>
        <p>You have the right to access, update, or delete the information we have on you. Since most data is stored locally, you can clear this data by clearing the app cache or uninstalling the application.</p>

        <h2>7. Changes to This Privacy Policy</h2>
        <p>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.</p>

        <h2>8. Contact Us</h2>
        <p>If you have any questions about this Privacy Policy, please contact us at: sololevelinghunter.app@gmail.com</p>
      </div>

      <footer className={styles.footer}>
        &copy; 2026 Solo Leveling Hunter. All rights reserved.
      </footer>
    </main>
  );
}

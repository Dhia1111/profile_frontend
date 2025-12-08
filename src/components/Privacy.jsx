import React from "react";
import { SectionWrapper } from "../hoc";

   function PrivacyPolicy() {
  return (
    <main className="privacy-page container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-10">
        Last updated: {new Date().toLocaleDateString()}
      </p>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3">1. Introduction</h2>
        <p className="leading-relaxed">
          This Privacy Policy explains how we collect, use, and protect your
          information when you use our website. By accessing this site, you
          agree to the practices described in this document.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3">2. Information We Collect</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Personal information (name, email, etc.) when you contact us</li>
          <li>Usage data such as pages visited and time spent on the site</li>
          <li>Technical data like browser type and device information</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3">3. How We Use Your Data</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>To provide and maintain our services</li>
          <li>To improve website performance and user experience</li>
          <li>To communicate important updates or support messages</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3">4. Cookies</h2>
        <p className="leading-relaxed">
          We may use cookies and similar tracking technologies to enhance your
          experience. You can disable cookies in your browser settings if you
          prefer not to allow them.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3">5. Data Protection</h2>
        <p className="leading-relaxed">
          We implement reasonable security measures to protect your personal
          information, but no online transmission is 100% secure.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3">6. Third-Party Services</h2>
        <p className="leading-relaxed">
          We may use trusted third-party tools that collect, monitor, and analyze
          information to help us improve our services.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3">7. Your Rights</h2>
        <p className="leading-relaxed">
          You have the right to request access, correction, or deletion of your
          personal data. You can contact us at any time to exercise these rights.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-3">8. Contact</h2>
        <p className="leading-relaxed">
          If you have any questions about this Privacy Policy, please contact us
          through the website contact form.
        </p>
      </section>
    </main>
  );
}

export default SectionWrapper(PrivacyPolicy,"PrivacyPolicy")

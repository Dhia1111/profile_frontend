import React from "react";
import { SectionWrapper } from "../hoc";

function PrivacyPolicy() {
  return (
    <SectionWrapper id='PrivacyPolicy'>
      <main className='mx-auto max-w-4xl'>
        <h1 className='text-4xl font-bold text-white'>Privacy Policy</h1>
        <p className='mb-10 mt-2 text-sm text-secondary'>
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <div className='space-y-8 text-[15px] leading-7 text-thertiary'>
          <section>
            <h2 className='mb-3 text-xl font-semibold text-white'>1. Introduction</h2>
            <p>
              This Privacy Policy explains how information is handled when you use this portfolio website. By accessing this site, you agree to the practices described here.
            </p>
          </section>

          <section>
            <h2 className='mb-3 text-xl font-semibold text-white'>2. Information We Collect</h2>
            <ul className='list-disc space-y-2 pl-6'>
              <li>Information you provide through the contact form, such as your name and email address.</li>
              <li>Basic usage data needed to keep the site working and secure.</li>
            </ul>
          </section>

          <section>
            <h2 className='mb-3 text-xl font-semibold text-white'>3. How We Use Your Data</h2>
            <ul className='list-disc space-y-2 pl-6'>
              <li>To respond to your message and discuss opportunities or projects.</li>
              <li>To maintain and improve the website.</li>
            </ul>
          </section>

          <section>
            <h2 className='mb-3 text-xl font-semibold text-white'>4. Third-Party Services</h2>
            <p>
              The contact form uses EmailJS to deliver messages. External links on this site, such as GitHub and LinkedIn, are governed by their own privacy policies.
            </p>
          </section>

          <section>
            <h2 className='mb-3 text-xl font-semibold text-white'>5. Your Rights</h2>
            <p>
              You may request access to, correction of, or deletion of the personal information you sent through the contact form.
            </p>
          </section>

          <section>
            <h2 className='mb-3 text-xl font-semibold text-white'>6. Contact</h2>
            <p>
              Questions about this policy can be sent to{" "}
              <a className='text-accent hover:underline' href='mailto:ddhia4198@gmail.com'>
                ddhia4198@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </main>
    </SectionWrapper>
  );
}

export default PrivacyPolicy;

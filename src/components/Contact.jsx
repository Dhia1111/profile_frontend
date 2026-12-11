import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";

const emailAddress = "ddhia4198@gmail.com";
const linkedInUrl = "https://www.linkedin.com/in/dhia-eddine-06a659310";
const githubUrl = "https://github.com/dhia1111";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: "Dhia",
          from_email: form.email,
          to_email: import.meta.env.VITE_APP_MYEMAIL,
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setLoading(false);
          alert("Thank you. I will get back to you as soon as possible.");
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          alert("Something went wrong. Please try again or email me directly.");
        }
      );
  };

  return (
    <SectionWrapper id='contact'>
      <div className='flex flex-col-reverse gap-8 xl:flex-row'>
        <div className='flex-[0.85] rounded-2xl border border-white/10 bg-black-100 p-8'>
          <p className={styles.sectionSubText}>Get in touch</p>
          <h3 className={`${styles.sectionHeadText} mt-2`}>Contact.</h3>

          <form ref={formRef} onSubmit={handleSubmit} className='mt-10 flex flex-col gap-6'>
            <label className='flex flex-col'>
              <span className='mb-3 text-sm font-medium text-white-100'>Your name</span>
              <input
                type='text'
                name='name'
                value={form.name}
                onChange={handleChange}
                placeholder='Jane Doe'
                required
                className='rounded-lg border border-white/10 bg-tertiary px-5 py-4 text-white-100 outline-none placeholder:text-secondary'
              />
            </label>

            <label className='flex flex-col'>
              <span className='mb-3 text-sm font-medium text-white-100'>Your email</span>
              <input
                type='email'
                name='email'
                value={form.email}
                onChange={handleChange}
                placeholder='you@example.com'
                required
                className='rounded-lg border border-white/10 bg-tertiary px-5 py-4 text-white-100 outline-none placeholder:text-secondary'
              />
            </label>

            <label className='flex flex-col'>
              <span className='mb-3 text-sm font-medium text-white-100'>Your message</span>
              <textarea
                rows={6}
                name='message'
                value={form.message}
                onChange={handleChange}
                placeholder='Tell me about the role or project.'
                required
                className='rounded-lg border border-white/10 bg-tertiary px-5 py-4 text-white-100 outline-none placeholder:text-secondary'
              />
            </label>

            <button
              type='submit'
              className='w-fit rounded-lg bg-accent px-8 py-3 text-sm font-semibold text-primary transition-colors hover:bg-accent-strong'
            >
              {loading ? "Sending..." : "Send message"}
            </button>
          </form>
        </div>

        <div className='flex-1 rounded-2xl border border-white/10 bg-tertiary p-8'>
          <p className={styles.sectionSubText}>Direct contact</p>
          <h3 className='mt-3 text-2xl font-semibold text-white'>Let&apos;s talk.</h3>
          <p className='mt-4 max-w-md text-sm leading-7 text-secondary'>
            For backend roles, freelance work, or questions about SubFlow, the fastest way to reach me is email.
          </p>

          <div className='mt-8 space-y-4'>
            <a
              href={`mailto:${emailAddress}`}
              className='block rounded-xl border border-white/10 bg-black-100 p-4 transition-colors hover:border-accent'
            >
              <span className='block text-xs uppercase tracking-[0.16em] text-secondary'>Email</span>
              <span className='mt-1 block break-all text-white-100'>{emailAddress}</span>
            </a>

            <a
              href={linkedInUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='block rounded-xl border border-white/10 bg-black-100 p-4 transition-colors hover:border-accent'
            >
              <span className='block text-xs uppercase tracking-[0.16em] text-secondary'>LinkedIn</span>
              <span className='mt-1 block break-all text-white-100'>
                linkedin.com/in/dhia-eddine-06a659310
              </span>
            </a>

            <a
              href={githubUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='block rounded-xl border border-white/10 bg-black-100 p-4 transition-colors hover:border-accent'
            >
              <span className='block text-xs uppercase tracking-[0.16em] text-secondary'>GitHub</span>
              <span className='mt-1 block break-all text-white-100'>github.com/dhia1111</span>
            </a>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;

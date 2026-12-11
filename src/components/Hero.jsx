import { styles } from "../styles";

const Hero = () => {
  return (
    <section className='relative flex min-h-[100svh] w-full items-center overflow-hidden'>
      <div className='pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-accent/5' />

      <div
        className={`relative mx-auto flex w-full max-w-7xl flex-col justify-center pt-28 pb-24 ${styles.paddingX}`}
      >
        <div className='flex items-start gap-5'>
          <div className='mt-2 hidden flex-col items-center sm:flex'>
            <div className='h-3 w-3 rounded-full bg-accent' />
            <div className='accent-gradient h-64 w-px' />
          </div>

          <div className='max-w-4xl'>
            <p className={`${styles.sectionSubText} mb-4`}>Software Engineer · .NET & Backend</p>

            <h1 className={styles.heroHeadText}>
              Hi, I&apos;m <span className='text-accent'>Dhia Eddine</span>
            </h1>

            <p className={`${styles.heroSubText} mt-6 max-w-3xl`}>
              I build reliable backend systems, multi-tenant SaaS platforms, and secure payment flows with ASP.NET Core, PostgreSQL, and React. Featured work: SubFlow.
            </p>

            <div className='mt-9 flex flex-wrap gap-3'>
              <a
                href='#projects'
                className='rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-accent-strong'
              >
                View projects
              </a>
              <a
                href='#contact'
                className='rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-white-100 transition-colors hover:border-accent hover:text-accent'
              >
                Get in touch
              </a>
            </div>

            <p className='mt-8 text-sm text-secondary'>
              Bachelor&apos;s Degree in Physics · Energy Physics · 2021–2025
            </p>
          </div>
        </div>
      </div>

      <div className='absolute bottom-7 left-1/2 hidden -translate-x-1/2 text-xs uppercase tracking-[0.24em] text-secondary sm:block'>
        Scroll
      </div>
    </section>
  );
};

export default Hero;

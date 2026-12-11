import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";

const ServiceCard = ({ title, description, icon }) => (
  <div className='flex min-h-[220px] w-full flex-col justify-between rounded-2xl border border-white/10 bg-tertiary p-6 sm:w-[260px]'>
    <img src={icon} alt='' aria-hidden='true' className='h-12 w-12 object-contain' />

    <div className='mt-8'>
      <h3 className='text-lg font-semibold text-white'>{title}</h3>
      <p className='mt-2 text-sm leading-6 text-secondary'>{description}</p>
    </div>
  </div>
);

const About = () => (
  <SectionWrapper id='about'>
    <div>
      <p className={styles.sectionSubText}>Introduction</p>
      <h2 className={`${styles.sectionHeadText} mt-2`}>Overview.</h2>
    </div>

    <p className='mt-6 max-w-3xl text-[17px] leading-8 text-thertiary'>
      I&apos;m a software engineer focused on backend development with .NET. I design REST APIs, data models, and multi-tenant systems that stay understandable as they grow. My work spans SubFlow, a subscription SaaS platform, and secure e-commerce systems built with ASP.NET Core 8, PostgreSQL, and React. My Energy Physics background adds a disciplined, analytical approach to modeling complex problems.
    </p>

    <p className='mt-5 max-w-3xl text-sm leading-7 text-secondary'>
      I&apos;m interested in backend and full-stack roles where clean architecture, reliable data, and thoughtful delivery matter.
    </p>

    <div className='mt-12 flex flex-wrap gap-5'>
      {services.map((service) => (
        <ServiceCard key={service.title} {...service} />
      ))}
    </div>
  </SectionWrapper>
);

export default About;

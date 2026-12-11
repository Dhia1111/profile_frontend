import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";

const ExperienceCard = ({ title, company_name, date, points }) => (
  <article className='rounded-2xl border border-white/10 bg-tertiary p-7 sm:p-8'>
    <div className='flex flex-wrap items-baseline justify-between gap-3'>
      <h3 className='text-xl font-semibold text-white'>{title}</h3>
      <p className='text-xs uppercase tracking-[0.16em] text-secondary'>{date}</p>
    </div>
    <p className='mt-2 text-sm text-accent'>{company_name}</p>

    <ul className='mt-6 space-y-3'>
      {points.map((point) => (
        <li key={point} className='flex gap-3 text-[15px] leading-7 text-secondary'>
          <span className='mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent' />
          {point}
        </li>
      ))}
    </ul>
  </article>
);

const Experience = () => (
  <SectionWrapper id='experience'>
    <div className='text-center'>
      <p className={styles.sectionSubText}>What I have built</p>
      <h2 className={`${styles.sectionHeadText} mt-2`}>Selected Work.</h2>
    </div>

    <div className='mt-12 grid gap-6 lg:grid-cols-2'>
      {experiences.map((experience) => (
        <ExperienceCard key={experience.title} {...experience} />
      ))}
    </div>
  </SectionWrapper>
);

export default Experience;

import { styles } from "../styles";
import { education } from "../constants";
import { SectionWrapper } from "../hoc";

const Education = () => (
  <SectionWrapper id='education'>
    <div>
      <p className={styles.sectionSubText}>Background</p>
      <h2 className={`${styles.sectionHeadText} mt-2`}>Education.</h2>
    </div>

    <div className='mt-10 grid gap-6 rounded-2xl border border-white/10 bg-tertiary p-7 sm:p-9 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12'>
      <div>
        <p className='text-sm font-semibold uppercase tracking-[0.18em] text-accent'>
          {education.period}
        </p>
        <h3 className='mt-4 text-2xl font-semibold text-white'>{education.degree}</h3>
        <p className='mt-1 text-lg text-secondary'>{education.focus}</p>
        <p className='mt-6 max-w-xl text-[16px] leading-8 text-thertiary'>
          {education.summary}
        </p>
      </div>

      <div className='border-t border-white/10 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0'>
        <h4 className='text-sm font-semibold uppercase tracking-[0.16em] text-secondary'>
          Relevant coursework
        </h4>
        <ul className='mt-5 space-y-3'>
          {education.coursework.map((course) => (
            <li key={course} className='flex items-center gap-3 text-white-100'>
              <span className='h-1.5 w-1.5 rounded-full bg-accent' />
              {course}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </SectionWrapper>
);

export default Education;

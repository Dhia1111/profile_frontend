import { styles } from "../styles";
import { skillGroups } from "../constants";
import { SectionWrapper } from "../hoc";

const SkillGroup = ({ title, items }) => (
  <div className='rounded-2xl border border-white/10 bg-tertiary p-6'>
    <h3 className='text-base font-semibold text-white'>{title}</h3>
    <ul className='mt-5 flex flex-wrap gap-2'>
      {items.map((item) => (
        <li
          key={item}
          className='rounded-full bg-white/5 px-3 py-1.5 text-sm text-secondary'
        >
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const Skills = () => (
  <SectionWrapper id='skills'>
    <div>
      <p className={styles.sectionSubText}>Toolkit</p>
      <h2 className={`${styles.sectionHeadText} mt-2`}>Skills.</h2>
    </div>

    <p className='mt-6 max-w-3xl text-[17px] leading-8 text-thertiary'>
      Backend-first, with enough frontend and delivery experience to take a feature from API to interface.
    </p>

    <div className='mt-12 grid gap-5 sm:grid-cols-2'>
      {skillGroups.map((group) => (
        <SkillGroup key={group.title} {...group} />
      ))}
    </div>
  </SectionWrapper>
);

export default Skills;

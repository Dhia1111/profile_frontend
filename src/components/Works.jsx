import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";

const ProjectCard = ({
  name,
  description,
  tags,
  image,
  source_code_link,
  featured,
}) => (
  <article
    className={`w-full rounded-2xl border border-white/10 bg-tertiary p-5 ${
      featured ? "lg:p-6" : "sm:w-[360px]"
    }`}
  >
    <div className='relative w-full overflow-hidden rounded-xl'>
      <img
        src={image}
        alt={`${name} preview`}
        className={`w-full object-cover ${featured ? "h-[260px]" : "h-[220px]"}`}
      />

      <a
        href={source_code_link}
        target='_blank'
        rel='noopener noreferrer'
        aria-label={`View ${name} source code on GitHub`}
        className='absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/90 transition-colors hover:bg-accent'
      >
        <img src={github} alt='' aria-hidden='true' className='h-1/2 w-1/2 object-contain' />
      </a>
    </div>

    <div className='mt-5'>
      <div className='flex flex-wrap items-center gap-3'>
        <h3 className='text-xl font-semibold text-white'>{name}</h3>
        {featured && (
          <span className='rounded-full bg-accent/15 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent'>
            Featured
          </span>
        )}
      </div>
      <p className='mt-3 text-sm leading-7 text-secondary'>{description}</p>
    </div>

    <div className='mt-5 flex flex-wrap gap-2'>
      {tags.map((tag) => (
        <span
          key={`${name}-${tag.name}`}
          className={`rounded-full px-3 py-1.5 text-xs font-medium ${tag.color}`}
        >
          {tag.name}
        </span>
      ))}
    </div>
  </article>
);

const Works = () => (
  <SectionWrapper id='projects'>
    <div>
      <p className={styles.sectionSubText}>Portfolio</p>
      <h2 className={`${styles.sectionHeadText} mt-2`}>Projects.</h2>
    </div>

    <p className='mt-6 max-w-3xl text-[17px] leading-8 text-thertiary'>
      Two projects that show how I approach backend architecture, data modeling, secure payments, and clean delivery.
    </p>

    <div className='mt-12 flex flex-wrap gap-7'>
      {projects.map((project) => (
        <ProjectCard key={project.name} {...project} />
      ))}
    </div>
  </SectionWrapper>
);

export default Works;

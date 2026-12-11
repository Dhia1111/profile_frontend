import { styles } from "../styles";

const SectionWrapper = ({ id, children }) => (
  <section className={`${styles.padding} relative z-0 mx-auto max-w-7xl`}>
    <span className='hash-span' id={id} aria-hidden='true' />
    {children}
  </section>
);

export default SectionWrapper;

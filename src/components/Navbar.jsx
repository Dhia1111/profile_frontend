import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

import { styles } from "../styles";
import { navLinks } from "../constants";
import { logo, menu, close } from "../assets";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass = (id) =>
    `border-b-2 pb-1 text-sm font-medium transition-colors ${
      active === id
        ? "border-accent text-white"
        : "border-transparent text-secondary hover:text-white"
    }`;

  return (
    <nav
      className={`${styles.paddingX} fixed top-0 z-20 w-full py-5 ${
        scrolled ? "border-b border-white/10 bg-primary/95 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className='mx-auto flex w-full max-w-7xl items-center justify-between gap-6'>
        <Link
          to='/'
          className='flex items-center gap-3'
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          <img src={logo} alt='' aria-hidden='true' className='h-9 w-9 rounded-full object-contain' />
          <span className='flex flex-col leading-tight'>
            <span className='text-base font-semibold text-white'>Dhia Eddine</span>
            <span className='hidden text-xs text-secondary sm:block'>Software Engineer</span>
          </span>
        </Link>

        <ul className='hidden list-none items-center gap-6 md:flex'>
          {navLinks.map((nav) => (
            <li key={nav.id}>
              <HashLink
                to={`/#${nav.id}`}
                className={linkClass(nav.id)}
                onClick={() => setActive(nav.id)}
              >
                {nav.title}
              </HashLink>
            </li>
          ))}
          <li>
            <Link
              to='/PrivacyPolicy'
              className={linkClass("PrivacyPolicy")}
              onClick={() => setActive("PrivacyPolicy")}
            >
              Privacy
            </Link>
          </li>
        </ul>

        <div className='flex flex-1 justify-end md:hidden'>
          <button
            type='button'
            aria-label={toggle ? "Close menu" : "Open menu"}
            aria-expanded={toggle}
            onClick={() => setToggle((current) => !current)}
            className='rounded-lg border border-white/10 p-2'
          >
            <img
              src={toggle ? close : menu}
              alt=''
              aria-hidden='true'
              className='h-6 w-6 object-contain'
            />
          </button>

          <div
            className={`${
              toggle ? "flex" : "hidden"
            } absolute right-4 top-20 w-56 flex-col rounded-xl border border-white/10 bg-black-100 p-5 shadow-2xl`}
          >
            <ul className='flex list-none flex-col gap-4'>
              {navLinks.map((nav) => (
                <li key={nav.id}>
                  <HashLink
                    to={`/#${nav.id}`}
                    className={linkClass(nav.id)}
                    onClick={() => {
                      setActive(nav.id);
                      setToggle(false);
                    }}
                  >
                    {nav.title}
                  </HashLink>
                </li>
              ))}
              <li>
                <Link
                  to='/PrivacyPolicy'
                  className={linkClass("PrivacyPolicy")}
                  onClick={() => {
                    setActive("PrivacyPolicy");
                    setToggle(false);
                  }}
                >
                  Privacy
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

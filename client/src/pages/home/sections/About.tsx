import { useId, useState, type MouseEvent } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import Container from "@/components/ui/Container";
import { assets } from "@/assets";
import { scrollToSection } from "@/lib/smoothScroll";

const sectionVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const imageVariants: Variants = {
  hidden: { opacity: 0, x: -36, scale: 0.97 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const featuredProjects = [
  { image: assets.gallery1, alt: "Pool and backyard lighting installed by Michel", rotation: -4 },
  { image: assets.gallery4, alt: "Recessed lighting in a residential kitchen", rotation: 2 },
  { image: assets.gallery12, alt: "Exterior lighting on a two-storey home", rotation: -3 },
];

const About = () => {
  const [showProjects, setShowProjects] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const reduceMotion = useReducedMotion();
  const tooltipId = useId();

  const goToGallery = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const gallery = document.getElementById("gallery");
    if (!gallery) return;
    event.preventDefault();
    setShowTooltip(false);
    gallery.focus({ preventScroll: true });
    scrollToSection(gallery, !!reduceMotion);
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#f7f8fb] dark:bg-[#0b1424] py-24 sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-72 w-72  bg-[#da1f27]/8 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80  bg-[#051a37]/8 dark:bg-white/5 blur-3xl" />
      </div>

      <Container>
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse" && !event.currentTarget.contains(document.activeElement)) {
              setShowProjects(false);
            }
          }}
          onBlur={(event) => {
            if (
              !event.currentTarget.contains(event.relatedTarget) &&
              window.matchMedia("(hover: hover)").matches
            ) setShowProjects(false);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setShowProjects(false);
              setShowTooltip(false);
            }
          }}
          className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16"
        >
          <motion.div variants={imageVariants} className="relative">
            <div className="absolute -left-4 -top-4 h-24 w-24 rounded-full border border-[#da1f27]/15 bg-[#da1f27]/8 blur-2xl sm:-left-6 sm:-top-6 sm:h-28 sm:w-28" />
            <div className="absolute -bottom-5 -right-5 h-24 w-24  border border-[#051a37]/12 dark:border-white/12 bg-[#051a37]/8 dark:bg-white/5 blur-2xl sm:-bottom-6 sm:-right-6 sm:h-32 sm:w-32" />

            <a
              href="#gallery"
              aria-label="View Michel’s project gallery"
              aria-describedby={tooltipId}
              onPointerEnter={(event) => {
                if (event.pointerType !== "touch") {
                  setShowProjects(true);
                  setShowTooltip(true);
                }
              }}
              onPointerLeave={() => setShowTooltip(false)}
              onFocus={() => {
                setShowProjects(true);
                setShowTooltip(true);
              }}
              onBlur={() => setShowTooltip(false)}
              onClick={goToGallery}
              className="group relative block w-full cursor-pointer border border-[#051a37]/8 dark:border-white/12 bg-white dark:bg-[#132238] p-3 text-left shadow-[0_22px_70px_rgba(5,26,55,0.10)] transition-shadow duration-300 hover:shadow-[0_26px_80px_rgba(5,26,55,0.16)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#da1f27] active:shadow-sm sm:p-4"
            >
              <div className="overflow-hidden ">
                <img
                  src={assets.aboutAvatar}
                  alt="Michel Pedroso, certified electrician at MPC Electrical Solutions"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
                />
              </div>

              <motion.span
                id={tooltipId}
                role="tooltip"
                aria-hidden={!showTooltip}
                initial={false}
                animate={{ opacity: showTooltip ? 1 : 0, y: reduceMotion || showTooltip ? 0 : 6 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
                style={{ pointerEvents: showTooltip ? "auto" : "none" }}
                className="absolute inset-x-0 top-6 z-10 mx-auto w-fit max-w-[calc(100%-3rem)] rounded-xl bg-[#da1f27] px-4 py-2.5 text-center text-sm font-semibold text-white shadow-lg sm:top-8"
              >
                Discover our work
                <span aria-hidden="true" className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#da1f27]" />
              </motion.span>
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="max-w-2xl">
            <span className="inline-flex rounded-full border border-[#da1f27]/15 bg-[#da1f27]/8 px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-[#da1f27] dark:text-rose-400 uppercase">
              About me
            </span>

            <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-[#051a37] dark:text-slate-100 sm:text-5xl lg:text-6xl">
              A trusted electrician
              <br />
              for your home
            </h2>

            <p className="mt-6 text-base leading-8 text-[#051a37]/70 dark:text-slate-300 sm:text-lg">
              I’m Michel Pedroso, a certified electrician with years of experience
              in residential and commercial electrical work. Through MPC
              Electrical Solutions, I help homeowners and businesses across
              Toronto and the GTA with safe, reliable installations, repairs,
              lighting, and electrical upgrades tailored to their needs.
            </p>

            <motion.p
              className="mt-4 text-base leading-8 text-[#051a37]/70 dark:text-slate-300 sm:text-lg"
              onViewportEnter={() => {
                if (window.matchMedia("(hover: none)").matches) setShowProjects(true);
              }}
              viewport={{ once: true, amount: 0.5 }}
            >
              I believe good service starts with listening. Whether you need a
              small repair or a larger installation, I take the time to understand
              your project, explain your options clearly, and pay attention to the
              details. My goal is to deliver quality workmanship while treating
              your home or business with care and respect, so you can feel
              confident in the work from start to finish.
            </motion.p>

            <motion.div
              aria-hidden={!showProjects}
              inert={!showProjects}
              initial={false}
              animate={{
                height: showProjects ? "auto" : 0,
                marginTop: showProjects ? 24 : 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="max-w-sm overflow-hidden"
            >
              <div className="grid grid-cols-3 gap-3 px-1 py-2 sm:gap-4">
                {featuredProjects.map((project, index) => (
                  <motion.a
                    key={project.image}
                    href="#gallery"
                    onClick={goToGallery}
                    aria-label={`View gallery: ${project.alt}`}
                    initial={false}
                    animate={{
                      opacity: showProjects ? 1 : 0,
                      x: reduceMotion || showProjects ? 0 : -16,
                      y: reduceMotion || showProjects ? 0 : 20,
                      scale: reduceMotion || showProjects ? 1 : 0.94,
                      rotate: reduceMotion ? 0 : showProjects ? project.rotation : 0,
                    }}
                    transition={{
                      duration: reduceMotion ? 0.15 : showProjects ? 0.6 : 0.25,
                      delay: reduceMotion || !showProjects ? 0 : index * 0.14,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block aspect-4/3 cursor-pointer overflow-hidden rounded-xl border-4 border-white bg-white dark:bg-[#132238] shadow-[0_8px_24px_rgba(5,26,55,0.13)] transition-shadow hover:shadow-[0_10px_28px_rgba(5,26,55,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#da1f27]"
                  >
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <div className=" border border-[#051a37]/8 dark:border-white/12 bg-white dark:bg-[#132238] px-5 py-4 shadow-[0_10px_30px_rgba(5,26,55,0.05)]">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#051a37]/45 dark:text-slate-400 uppercase">
                  Quality
                </p>
                <p className="mt-1 text-sm font-semibold text-[#051a37] dark:text-slate-100">
                  Safe and reliable solutions
                </p>
              </div>

              <div className=" border border-[#051a37]/8 dark:border-white/12 bg-white dark:bg-[#132238] px-5 py-4 shadow-[0_10px_30px_rgba(5,26,55,0.05)]">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#051a37]/45 dark:text-slate-400 uppercase">
                  Service
                </p>
                <p className="mt-1 text-sm font-semibold text-[#051a37] dark:text-slate-100">
                  Clear communication and care
                </p>
              </div>
            </div>

            <div className="mt-10 border-t border-[#051a37]/10 dark:border-white/12 pt-6">
              <p className="text-sm font-semibold text-[#051a37] dark:text-slate-100">
                MPC Electrical Solutions
              </p>
              <p className="mt-1 text-sm text-[#051a37]/55 dark:text-slate-400">
                Licensed & Residential Electrician
              </p>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};

export default About;

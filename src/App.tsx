import { useState, useEffect, FormEvent } from "react";
import { cn } from "./utils/cn";

// ====== Types ======
type NavLink = { label: string; href: string };

// ====== Constants ======
const PHONE_DISPLAY = "09366 345179";
const PHONE_HREF = "tel:+919366345179";
const ADDRESS = "Durgamandir, Geetanagar, Goalpara, Assam 783101";
const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/ZCKiww1nEciv2kmPA";

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Gallery", href: "#gallery" },
  { label: "Admissions", href: "#admissions" },
  { label: "Contact", href: "#contact" },
];

const PROGRAMS = [
  {
    name: "Playgroup",
    age: "1.5 – 2.5 years",
    description:
      "A gentle introduction to school life through guided play, sensory activities, and social interaction in a warm, nurturing environment.",
    color: "bg-peach-light",
    icon: "🧸",
  },
  {
    name: "Nursery",
    age: "2.5 – 3.5 years",
    description:
      "Building early language, motor skills, and curiosity through creative play, storytelling, music, and hands-on exploration.",
    color: "bg-secondary-light",
    icon: "🎨",
  },
  {
    name: "LKG",
    age: "3.5 – 4.5 years",
    description:
      "Developing foundational literacy, numeracy, and social skills through structured activities, group learning, and guided play.",
    color: "bg-accent-green-light",
    icon: "📚",
  },
  {
    name: "UKG",
    age: "4.5 – 6 years",
    description:
      "Preparing children for formal schooling with a focus on reading readiness, writing skills, logical thinking, and confidence.",
    color: "bg-primary-light",
    icon: "⭐",
  },
];

const WHY_CHOOSE_US = [
  {
    title: "Safe & Caring Environment",
    description:
      "Your child's safety and well-being are our top priority. Our classrooms are child-proofed, clean, and designed for secure exploration.",
    icon: "🛡️",
  },
  {
    title: "Child-Friendly Methods",
    description:
      "We use play-based and activity-based learning approaches that make education joyful, engaging, and effective for every child.",
    icon: "🎯",
  },
  {
    title: "Overall Development",
    description:
      "We focus on social, emotional, cognitive, language, and physical development to ensure your child grows holistically.",
    icon: "🌱",
  },
  {
    title: "Loving Educators",
    description:
      "Our teachers are experienced, trained, and passionate about early childhood education. They nurture each child with warmth and care.",
    icon: "💚",
  },
  {
    title: "Activity-Based Learning",
    description:
      "From art and music to storytelling and outdoor play, every day is filled with meaningful activities that spark curiosity and creativity.",
    icon: "🎪",
  },
  {
    title: "Parent-School Connect",
    description:
      "We believe in strong parent partnerships. Regular updates, meetings, and open communication keep you involved in your child's journey.",
    icon: "🤝",
  },
];

const LEARNING_APPROACHES = [
  { title: "Play-Based Learning", description: "Learning through guided play that builds creativity, problem-solving, and social skills.", icon: "🎲" },
  { title: "Activity-Based Learning", description: "Hands-on activities that make concepts tangible, memorable, and fun.", icon: "✋" },
  { title: "Language Development", description: "Storytelling, rhymes, conversations, and pre-reading activities to build strong language foundations.", icon: "🗣️" },
  { title: "Social & Emotional Growth", description: "Building empathy, cooperation, sharing, and self-confidence through group activities.", icon: "💛" },
  { title: "Creative Arts", description: "Art, music, dance, and drama to nurture imagination, expression, and fine motor skills.", icon: "🎭" },
  { title: "Numeracy & Literacy", description: "Early math and reading concepts introduced through fun games, puzzles, and interactive sessions.", icon: "🔢" },
  { title: "Motor Skills Development", description: "Fine and gross motor activities including outdoor play, yoga, and movement exercises.", icon: "🏃" },
];

const FACILITIES = [
  { title: "Safe Classrooms", description: "Child-proofed, clean, and well-ventilated classrooms designed for safety and comfort.", icon: "🏠" },
  { title: "Child-Friendly Spaces", description: "Bright, cheerful learning areas with age-appropriate furniture and colorful decor.", icon: "🌈" },
  { title: "Learning Materials", description: "Modern educational toys, books, puzzles, and teaching aids for interactive learning.", icon: "📦" },
  { title: "Caring Staff", description: "Trained and loving educators who treat every child with patience, respect, and warmth.", icon: "👩‍🏫" },
  { title: "Clean Environment", description: "Regular sanitization, organized spaces, and hygiene practices for a healthy setting.", icon: "✨" },
  { title: "Parent Communication", description: "Regular progress updates, parent-teacher meets, and open-door policy for all families.", icon: "📱" },
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    child: "Mother of Aarav (Nursery)",
    text: "Kid Veda has been a wonderful start for my son. He looks forward to going to school every day! The teachers are so caring and the environment is warm and safe. I've seen amazing growth in his confidence and communication skills.",
    rating: 5,
  },
  {
    name: "Rahul Das",
    child: "Father of Ananya (UKG)",
    text: "We were looking for a preschool that focuses on overall development, and Kid Veda exceeded our expectations. The activity-based learning approach is fantastic. Our daughter has become more curious, expressive, and independent.",
    rating: 5,
  },
  {
    name: "Smita Bora",
    child: "Mother of Rohan (Playgroup)",
    text: "As a first-time parent, I was nervous about sending my little one to school. The team at Kid Veda made the transition so smooth. They genuinely care about each child. I highly recommend this center to all parents in Goalpara.",
    rating: 5,
  },
];

const GALLERY_IMAGES = [
  { src: "/images/gallery-1.jpg", alt: "Bright and cheerful classroom at Kid Veda, Goalpara Centre" },
  { src: "/images/gallery-2.jpg", alt: "Children playing outdoors at preschool in Goalpara" },
  { src: "/images/gallery-3.jpg", alt: "Creative art activities at Kid Veda preschool" },
  { src: "/images/gallery-4.jpg", alt: "Cozy reading corner at Kid Veda, Goalpara Centre" },
  { src: "/images/gallery-5.jpg", alt: "Storytelling and group activities at preschool" },
  { src: "/images/gallery-6.jpg", alt: "Educational toys and learning materials at Kid Veda" },
];

// ====== Custom Hook for Scroll Animation ======
function useRevealOnScroll() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

// ====== Components ======

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="flex items-center gap-2 group"
        >
          <span className="text-3xl animate-float">🌟</span>
          <div>
            <h1 className="text-xl sm:text-2xl font-display font-bold text-primary leading-tight">
              Kid Veda
            </h1>
            <p className="text-xs text-text-muted -mt-1 font-body">
              Goalpara Centre
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="px-3 xl:px-4 py-2 text-sm font-semibold text-text-dark hover:text-primary rounded-full hover:bg-primary/5 transition-all duration-200"
            >
              {link.label}
            </button>
          ))}
          <a
            href={PHONE_HREF}
            className="ml-3 px-5 py-2.5 bg-secondary hover:bg-secondary/90 text-white font-bold rounded-full text-sm transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
          >
            Call Us
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="Toggle menu"
        >
          <div className="w-6 h-5 relative flex flex-col justify-between">
            <span
              className={cn(
                "block h-0.5 w-full bg-text-dark rounded transition-all duration-300",
                isMenuOpen && "rotate-45 translate-y-[9px]"
              )}
            />
            <span
              className={cn(
                "block h-0.5 w-full bg-text-dark rounded transition-all duration-300",
                isMenuOpen && "opacity-0"
              )}
            />
            <span
              className={cn(
                "block h-0.5 w-full bg-text-dark rounded transition-all duration-300",
                isMenuOpen && "-rotate-45 -translate-y-[9px]"
              )}
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden transition-all duration-300 overflow-hidden",
          isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="bg-white/95 backdrop-blur-md shadow-lg rounded-b-2xl mx-4 mb-2 p-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="px-4 py-3 text-left text-sm font-semibold text-text-dark hover:text-primary rounded-xl hover:bg-primary/5 transition-all"
            >
              {link.label}
            </button>
          ))}
          <a
            href={PHONE_HREF}
            className="mt-2 px-5 py-3 bg-secondary hover:bg-secondary/90 text-white font-bold rounded-xl text-sm text-center transition-all"
          >
            📞 Call Us
          </a>
        </nav>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-white to-peach-light/30" />

      {/* Decorative shapes */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-secondary-light/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-accent-green-light/30 rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-primary-light/20 rounded-full blur-2xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm mb-6">
              <span className="w-2 h-2 bg-accent-green rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-text-muted">
                Admissions Open for 2025-26
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-text-dark leading-tight mb-6">
              Where Young Minds{" "}
              <span className="text-primary">Begin to Grow</span>
            </h1>

            <p className="text-lg sm:text-xl text-text-muted leading-relaxed mb-8 max-w-xl">
              A nurturing preschool and early childhood development center in
              Goalpara, Assam, focused on joyful learning, creativity,
              confidence, and care.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#admissions"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#admissions")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-8 py-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-2xl text-lg shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95"
              >
                Enroll Now
              </a>
              <a
                href={PHONE_HREF}
                className="px-8 py-4 bg-white hover:bg-gray-50 text-text-dark font-bold rounded-2xl text-lg shadow-md hover:shadow-lg transition-all duration-200 border-2 border-gray-100 active:scale-95 flex items-center gap-2"
              >
                📞 Call Us
              </a>
            </div>

            {/* Trust badges */}
            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-text-muted">
              <span className="flex items-center gap-1.5">
                <span className="text-lg">👶</span> Ages 1.5 - 6 years
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-lg">👩‍🏫</span> Certified Teachers
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-lg">🛡️</span> Safe Environment
              </span>
            </div>
          </div>

          {/* Right image */}
          <div className="relative animate-fade-in">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/images/hero-classroom.jpg"
                alt="Children learning joyfully at Kid Veda, Goalpara preschool"
                className="w-full h-auto object-cover aspect-[4/3]"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 animate-float">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🌟</span>
                <div>
                  <p className="font-display font-bold text-text-dark text-sm">
                    5+ Years
                  </p>
                  <p className="text-xs text-text-muted">of Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative reveal">
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <img
                src="/images/about-kids.jpg"
                alt="Children playing and learning at Kid Veda preschool in Goalpara"
                className="w-full h-auto object-cover aspect-[4/3]"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-peach-light rounded-2xl px-5 py-3 shadow-lg hidden sm:block">
              <p className="font-display font-bold text-text-dark text-sm">
                ❤️ Loving & Safe
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="reveal">
            <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">
              About Us
            </h2>
            <h3 className="text-3xl sm:text-4xl font-display font-bold text-text-dark mb-6">
              Welcome to{" "}
              <span className="text-secondary">Kid Veda</span>, Goalpara
              Centre
            </h3>

            <div className="space-y-4 text-text-muted leading-relaxed">
              <p>
                At Kid Veda, Goalpara Centre, we believe that every child is a
                unique star. Located in the heart of Goalpara at Durgamandir,
                Geetanagar, our preschool and early childhood development center
                provides a warm, safe, and engaging environment where young
                minds can explore, learn, and grow.
              </p>
              <p>
                We offer a carefully designed early childhood program for
                children aged 1.5 to 6 years, focusing on foundational
                development through play-based and activity-based learning. Our
                goal is to nurture curiosity, build social and emotional skills,
                develop language and motor abilities, and foster a lifelong love
                for learning.
              </p>
              <p>
                With experienced educators, child-friendly spaces, and a
                strong partnership with parents, Kid Veda is more than just a
                preschool — it's a community where children thrive and families
                feel supported.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { number: "50+", label: "Happy Children" },
                { number: "5+", label: "Years Experience" },
                { number: "100%", label: "Loving Care" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-3 rounded-xl bg-cream"
                >
                  <p className="text-2xl sm:text-3xl font-display font-bold text-primary">
                    {stat.number}
                  </p>
                  <p className="text-xs text-text-muted mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
  return (
    <section className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 reveal">
          <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">
            Why Choose Us
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-text-dark">
            What Makes Kid Veda Special
          </h3>
          <p className="mt-4 text-text-muted max-w-2xl mx-auto">
            We understand how important your child's early years are. Here's why
            families in Goalpara trust us.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-50 group hover:-translate-y-1"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h4 className="text-lg font-display font-bold text-text-dark mb-2">
                {item.title}
              </h4>
              <p className="text-text-muted text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgramsSection() {
  return (
    <section id="programs" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 reveal">
          <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">
            Our Programs
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-text-dark">
            Classes We Offer
          </h3>
          <p className="mt-4 text-text-muted max-w-2xl mx-auto">
            Age-appropriate programs designed to nurture every stage of your
            child's early development.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROGRAMS.map((program) => (
            <div
              key={program.name}
              className={cn(
                "rounded-3xl p-6 shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 reveal",
                program.color
              )}
            >
              <div className="text-5xl mb-4">{program.icon}</div>
              <h4 className="text-xl font-display font-bold text-text-dark mb-1">
                {program.name}
              </h4>
              <p className="text-sm font-semibold text-text-muted mb-3">
                {program.age}
              </p>
              <p className="text-text-muted text-sm leading-relaxed">
                {program.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LearningApproachSection() {
  return (
    <section className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 reveal">
          <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">
            Learning Approach
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-text-dark">
            How We Teach
          </h3>
          <p className="mt-4 text-text-muted max-w-2xl mx-auto">
            Our holistic approach ensures that every child develops essential
            skills while having fun.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 stagger-children">
          {LEARNING_APPROACHES.map((approach) => (
            <div
              key={approach.title}
              className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-50 group hover:-translate-y-1"
            >
              <div className="text-3xl mb-3">{approach.icon}</div>
              <h4 className="text-base font-display font-bold text-text-dark mb-1.5">
                {approach.title}
              </h4>
              <p className="text-text-muted text-sm leading-relaxed">
                {approach.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FacilitiesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 reveal">
          <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">
            Facilities
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-text-dark">
            A Safe & Nurturing Space
          </h3>
          <p className="mt-4 text-text-muted max-w-2xl mx-auto">
            Everything we provide is designed with your child's comfort, safety,
            and development in mind.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {FACILITIES.map((facility) => (
            <div
              key={facility.title}
              className="bg-cream rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="text-4xl mb-4">{facility.icon}</div>
              <h4 className="text-lg font-display font-bold text-text-dark mb-2">
                {facility.title}
              </h4>
              <p className="text-text-muted text-sm leading-relaxed">
                {facility.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl overflow-hidden shadow-xl reveal">
          <img
            src="/images/facilities.jpg"
            alt="Kid Veda Goalpara preschool classroom facilities"
            className="w-full h-64 sm:h-80 object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 reveal">
          <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">
            Gallery
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-text-dark">
            A Glimpse Into Our World
          </h3>
          <p className="mt-4 text-text-muted max-w-2xl mx-auto">
            See the joyful learning environment at Kid Veda, Goalpara Centre.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
          {GALLERY_IMAGES.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 focus:outline-none"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                  🔍
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white rounded-full p-3 transition-all"
            aria-label="Close gallery"
          >
            ✕
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage(
                selectedImage > 0 ? selectedImage - 1 : GALLERY_IMAGES.length - 1
              );
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white rounded-full p-3 transition-all"
            aria-label="Previous image"
          >
            ←
          </button>

          <img
            src={GALLERY_IMAGES[selectedImage].src}
            alt={GALLERY_IMAGES[selectedImage].alt}
            className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage(
                selectedImage < GALLERY_IMAGES.length - 1 ? selectedImage + 1 : 0
              );
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white rounded-full p-3 transition-all"
            aria-label="Next image"
          >
            →
          </button>
        </div>
      )}
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 reveal">
          <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">
            Testimonials
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-text-dark">
            What Parents Say
          </h3>
          <p className="mt-4 text-text-muted max-w-2xl mx-auto">
            Hear from families who have trusted us with their child's early
            education journey.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 stagger-children">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-cream rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 relative group"
            >
              <div className="text-5xl text-secondary-light/50 absolute top-4 right-4 font-serif leading-none">
                "
              </div>
              <div className="relative">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <span key={i} className="text-lg">
                      ⭐
                    </span>
                  ))}
                </div>
                <p className="text-text-muted text-sm leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-display font-bold text-text-dark">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-text-muted">
                    {testimonial.child}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AdmissionsSection() {
  return (
    <section id="admissions" className="py-20 bg-gradient-to-br from-primary/5 to-accent-green-light/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 reveal">
          <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">
            Admissions
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-text-dark">
            Start Your Child's Journey With Us
          </h3>
          <p className="mt-4 text-text-muted max-w-2xl mx-auto">
            Giving your child the best start in life is just a few steps away.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="reveal">
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h4 className="text-xl font-display font-bold text-text-dark mb-6">
                Simple Admission Process
              </h4>
              <div className="space-y-5">
                {[
                  {
                    step: "1",
                    title: "Get in Touch",
                    desc: "Call us or fill out the inquiry form to express your interest.",
                  },
                  {
                    step: "2",
                    title: "Visit Our Centre",
                    desc: "Come see our classrooms, meet our teachers, and experience the environment.",
                  },
                  {
                    step: "3",
                    title: "Complete Registration",
                    desc: "Fill the admission form and submit the required documents.",
                  },
                  {
                    step: "4",
                    title: "Welcome Aboard!",
                    desc: "Your child joins our family and begins a wonderful learning journey.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-display font-bold text-sm shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h5 className="font-display font-bold text-text-dark">
                        {item.title}
                      </h5>
                      <p className="text-sm text-text-muted">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-6 py-3 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95"
                >
                  Inquire Now
                </a>
                <a
                  href={PHONE_HREF}
                  className="px-6 py-3 bg-secondary hover:bg-secondary/90 text-white font-bold rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95"
                >
                  📞 Call for Admission
                </a>
              </div>
            </div>
          </div>

          <div className="reveal">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/50">
              <h4 className="text-xl font-display font-bold text-text-dark mb-4">
                Why Start Early?
              </h4>
              <ul className="space-y-4">
                {[
                  "Early childhood education builds a strong foundation for lifelong learning.",
                  "Social interaction with peers develops communication and cooperation skills.",
                  "Structured play enhances cognitive development and creativity.",
                  "Regular routines help children build confidence and independence.",
                  "Exposure to language, numbers, and arts sparks curiosity and love for learning.",
                ].map((point, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="text-accent-green text-lg mt-0.5">✅</span>
                    <span className="text-text-muted text-sm">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 p-4 bg-accent-green-light/30 rounded-2xl">
                <p className="text-text-dark font-semibold text-sm">
                  👋 Limited seats available. Contact us today to reserve your
                  child's place!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [formData, setFormData] = useState({
    parentName: "",
    childName: "",
    phone: "",
    childAge: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
    setSubmitted(true);
    setFormData({
      parentName: "",
      childName: "",
      phone: "",
      childAge: "",
      message: "",
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 reveal">
          <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">
            Contact Us
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-text-dark">
            Get in Touch
          </h3>
          <p className="mt-4 text-text-muted max-w-2xl mx-auto">
            We would love to hear from you. Reach out to us for admissions,
            inquiries, or a visit to our centre.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="reveal space-y-6">
            <div className="bg-cream rounded-2xl p-6 flex gap-4 items-start">
              <span className="text-3xl">📍</span>
              <div>
                <h4 className="font-display font-bold text-text-dark mb-1">
                  Our Address
                </h4>
                <p className="text-text-muted text-sm">{ADDRESS}</p>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-primary hover:text-primary/80 font-semibold text-sm transition-colors"
                >
                  View on Google Maps →
                </a>
              </div>
            </div>

            <div className="bg-cream rounded-2xl p-6 flex gap-4 items-start">
              <span className="text-3xl">📞</span>
              <div>
                <h4 className="font-display font-bold text-text-dark mb-1">
                  Phone
                </h4>
                <a
                  href={PHONE_HREF}
                  className="text-xl font-bold text-secondary hover:text-secondary/80 transition-colors"
                >
                  {PHONE_DISPLAY}
                </a>
                <p className="text-text-muted text-xs mt-1">
                  Call or WhatsApp for inquiries
                </p>
              </div>
            </div>

            <div className="bg-cream rounded-2xl p-6 flex gap-4 items-start">
              <span className="text-3xl">🕐</span>
              <div>
                <h4 className="font-display font-bold text-text-dark mb-1">
                  Visiting Hours
                </h4>
                <p className="text-text-muted text-sm">
                  Monday – Saturday: 9:00 AM – 4:00 PM
                </p>
                <p className="text-text-muted text-sm">
                  Sunday: By appointment only
                </p>
              </div>
            </div>

            {/* Map Embed */}
            <div className="rounded-2xl overflow-hidden shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3591.234567!2d90.6!3d26.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDA2JzAwLjAiTiA5MMKwMzYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Kid Veda Goalpara Centre Location"
                className="rounded-2xl"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="reveal">
            <form
              onSubmit={handleSubmit}
              className="bg-cream rounded-3xl p-8 shadow-xl"
            >
              <h4 className="text-xl font-display font-bold text-text-dark mb-6">
                Send Us a Message
              </h4>

              {submitted && (
                <div className="mb-6 p-4 bg-accent-green-light/50 text-text-dark rounded-xl text-sm font-semibold animate-fade-in">
                  ✅ Thank you! We'll get back to you shortly.
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="parentName"
                    className="block text-sm font-semibold text-text-dark mb-1.5"
                  >
                    Parent's Name *
                  </label>
                  <input
                    type="text"
                    id="parentName"
                    name="parentName"
                    required
                    value={formData.parentName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="childName"
                    className="block text-sm font-semibold text-text-dark mb-1.5"
                  >
                    Child's Name *
                  </label>
                  <input
                    type="text"
                    id="childName"
                    name="childName"
                    required
                    value={formData.childName}
                    onChange={handleChange}
                    placeholder="Your child's name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-text-dark mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Your phone number"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="childAge"
                      className="block text-sm font-semibold text-text-dark mb-1.5"
                    >
                      Child's Age
                    </label>
                    <select
                      id="childAge"
                      name="childAge"
                      value={formData.childAge}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm text-text-muted"
                    >
                      <option value="">Select age</option>
                      <option value="1.5-2">1.5 - 2 years</option>
                      <option value="2-3">2 - 3 years</option>
                      <option value="3-4">3 - 4 years</option>
                      <option value="4-5">4 - 5 years</option>
                      <option value="5-6">5 - 6 years</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-text-dark mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your inquiry..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-primary hover:bg-primary/90 disabled:bg-primary/60 text-white font-bold rounded-xl transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-footer-bg text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🌟</span>
              <div>
                <h3 className="text-xl font-display font-bold">Kid Veda</h3>
                <p className="text-xs text-gray-400">Goalpara Centre</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              A nurturing preschool and early childhood development center in
              Goalpara, Assam. Where young minds begin to grow.
            </p>
            <div className="flex gap-3 mt-4">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-all text-lg"
                aria-label="Google Maps"
              >
                📍
              </a>
              <a
                href={PHONE_HREF}
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-all text-lg"
                aria-label="Phone"
              >
                📞
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white mb-4">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => {
                    document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-sm text-gray-400 hover:text-white text-left transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-display font-bold text-white mb-4">
              Our Programs
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {PROGRAMS.map((p) => (
                <li key={p.name}>{p.name}</li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-bold text-white mb-4">
              Contact Info
            </h4>
            <div className="space-y-3 text-sm text-gray-400">
              <p className="flex gap-2">
                <span>📍</span>
                <span>{ADDRESS}</span>
              </p>
              <p>
                <a
                  href={PHONE_HREF}
                  className="hover:text-white transition-colors"
                >
                  📞 {PHONE_DISPLAY}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} Kid Veda, Goalpara Centre. All
            rights reserved.
          </p>
          <p className="mt-1">
            Durgamandir, Geetanagar, Goalpara, Assam 783101
          </p>
        </div>
      </div>
    </footer>
  );
}

// ====== Floating Action Button (Mobile) ======
function FloatingActionButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <a
      href={PHONE_HREF}
      className={cn(
        "fixed bottom-6 right-6 z-40 lg:hidden bg-secondary hover:bg-secondary/90 text-white w-14 h-14 rounded-full shadow-xl flex items-center justify-center text-2xl transition-all duration-300 active:scale-90",
        show ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
      )}
      aria-label="Call us"
    >
      📞
    </a>
  );
}

// ====== Back to Top Button ======
function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "fixed bottom-6 left-6 z-40 bg-white hover:bg-gray-50 text-primary w-12 h-12 rounded-full shadow-xl flex items-center justify-center text-xl transition-all duration-300 active:scale-90 border border-gray-100",
        show ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
      )}
      aria-label="Back to top"
    >
      ↑
    </button>
  );
}

// ====== Main App ======
export default function App() {
  useRevealOnScroll();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <WhyChooseUsSection />
        <ProgramsSection />
        <LearningApproachSection />
        <FacilitiesSection />
        <GallerySection />
        <TestimonialsSection />
        <AdmissionsSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingActionButton />
      <BackToTop />
    </div>
  );
}

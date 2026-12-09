"use client";

import { useEffect, useState } from "react";
import ShinyText from "@/components/ShinyText";
import ScrollReveal from "@/components/ScrollReveal";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

import { motion, Variants } from "motion/react";

export default function Home() {
  const [showNavbar, setShowNavbar] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [certFilter, setCertFilter] = useState<"all" | "google" | "other">("all");

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const allProjects = [
    {
      title: 'Application Security & Defensive Engineering Homelab',
      description: 'Dokumentasi hands-on security research mengenai kerentanan OWASP Web (SQLi & XSS), analisis Web Application Firewall (SafeLine WAF), dan implementasi secure coding.',
      image: 'https://opengraph.githubassets.com/1/rizqhnif/appsec-homelab',
      tags: ['AppSec', 'Cybersecurity', 'OWASP', 'WAF'],
      link: 'https://github.com/rizqhnif/appsec-homelab'
    },
    {
      title: 'Safe Shipping Services Website',
      description: 'Forwarder Website for safe shipping services.',
      image: '/forwarder-pic.png',
      tags: ['Website', 'Shipping', 'Forwarding'],
      link: 'https://forwarder-projects.vercel.app'
    },
    {
      title: 'Cyber Attack and Defense Simulation',
      description: 'Simulasi serang Cyber menggunakan javaFx dan memahami konsep algoritma BFS dan DFS.',
      image: '/cyber-pict.png',
      tags: ['Cybersecurity', 'Java', 'Algorithms'],
      link: 'https://github.com/rizqhnif/cyber-attack-defense-simulator'
    },
    {
      title: 'Google Cybersecurity Project - Coursera',
      description: 'Project pembelajaran dari Coursera Google Cybersecurity Professional Certificate.',
      image: '/gugel-cyber-pict.png',
      tags: ['Google', 'Cybersecurity', 'Learning Journeys'],
      link: 'https://github.com/rizqhnif/google-cybersecurity-portfolio'
    },
    {
      title: 'Podcast Konflik Pembangunan Rumah Ibadah GBI Perpul Karawaci',
      description: 'Proyek podcast bersama Pradita University yang membahas konflik pembangunan rumah ibadah GBI Perpul Karawaci dari sudut pandang toleransi dan dialog sosial.',
      tags: ['YouTube', 'Podcast', 'Pradita University'],
      link: 'https://youtu.be/X_RomNJGOLc?si=J8-JWDHrp-OPPg3F'
    },
    {
      title: 'Videografis Konflik Gereja Gerendeng Pulo Karawaci',
      description: 'Proyek videografis edukatif yang mengulas kronologi dan dinamika konflik Gereja Gerendeng Pulo Karawaci secara visual dan informatif.',
      tags: ['YouTube', 'Videografis', 'Education'],
      link: 'https://youtu.be/ttrcgPh1J58?si=Er3tJTUKuXI-KXWU'
    },
    {
      title: 'Podcast Video',
      description: 'Proyek podcast edukatif yang mengangkat isu stereotip Islam di TikTok untuk meningkatkan kesadaran akan pentingnya berpikir kritis terhadap konten media sosial.',
      tags: ['YouTube', 'CapCut', 'Education'],
      link: 'https://youtu.be/TswgKie_-_4?si=sfCzIXBkI-041WsA'
    },
    {
      title: 'Video Inforgafis Animasi',
      description: 'Proyek edukatif berupa video animasi yang mengangkat isu stereotip Islam di TikTok.',
      tags: ['Animation', 'CapCut', 'Education'],
      link: 'https://youtu.be/HhcY3ht6SIY?si=KibaCqUZlJh2fpWJ'
    }
  ];

  const getYouTubeThumbnail = (url?: string) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    if (match && match[2].length === 11) {
      return `https://img.youtube.com/vi/${match[2]}/hqdefault.jpg`;
    }
    return null;
  };

  const initialLimit = isMobile ? 3 : 4;
  const displayedProjects = showAll ? allProjects : allProjects.slice(0, initialLimit);

  // Data Experience - Silakan ganti gambar, judul, dan deskripsi di sini
  const experiences = [
    {
      id: 1,
      title: "Pradita Future Expert",
      role: "3rd Place — Video Content Competition",
      thumbnail: "juara-rame.png",
      images: ["juara-rame.png", "/juara.png"], // Tambahkan banyak path gambar di sini
      description: "Berhasil meraih Juara 3 dalam kompetisi pembuatan video kreatif Pradita Future Expert yang bertujuan untuk memperkenalkan dan mengomunikasikan Pradita Values secara menarik. Melalui lomba ini, saya dan tim mengasah kemampuan storytelling, produksi video, dan penyampaian pesan kreatif."
    },
    {
      id: 2,
      title: "DIGIFEST 2025",
      role: "Pemkot Tangerang",
      thumbnail: "/digifest-1.png",
      images: ["/digifest-1.png", "/digifest-2.png", "/digifest-3.png"], // Tambahkan banyak path gambar di sini
      description: "Digifest 2025 adalah bagian dari Cisadane Digital Festival 2025, festival tahunan kolaboratif yang diselenggarakan oleh Pemerintah Kota Tangerang.  Acara ini menggabungkan budaya tradisional dan inovasi digital di sepanjang bantaran Sungai Cisadane dengan tema 'Celebrating The River, Flowing The Future'.  Digifest hadir sebagai wadah bagi pelaku industri digital, UMKM, dan masyarakat untuk mengeksplorasi teknologi, kreativitas, dan hiburan. Pada festival ini kami ber-4 diajak dosen untuk meenjaga stand da"
    },
    {
      id: 3,
      title: "INDOCOMTECH",
      role: "Pemeran Teknologi",
      thumbnail: "/komtek-1.png",
      images: ["/komtek-1.png", "/komtek-3.png", "/komtek-2.png"], // Tambahkan banyak path gambar di sini
      description: "Indocomtech 2025 adalah pameran teknologi konsumen terbesar di Indonesia yang diselenggarakan oleh Yayasan Apkomindo Indonesia (YAI) bersama Satue Event. Acara ini menampilkan berbagai produk dan inovasi teknologi terbaru dari berbagai perusahaan terkemuka di industri teknologi, termasuk perangkat elektronik, gadget, perangkat lunak, dan solusi teknologi lainnya. Pada festival ini saya dan kelompok saya jadi mendapatkan ilmu baru tentang teknologi terbaru, tren industri, dan peluang kolaborasi dengan para profesional di bidang teknologi."
    },
    {
      id: 4,
      title: "bluAmbassador",
      role: "BCA Digital",
      thumbnail: "/bluAmbassador.png",
      images: ["/bluAmbassador.png", "/bluAmbassador-2.png"], // Tambahkan banyak path gambar di sini
      description: "bluAmbassador merupakan program brand ambassador mahasiswa dari blu by BCA Digital yang berfokus pada pengembangan keterampilan komunikasi, personal branding, dan content creation melalui berbagai aktivitas kampanye digital serta promosi layanan perbankan digital kepada mahasiswa."
    },
    {
      id: 5,
      title: "JKT Go Crazy Puas Festival",
      role: "KOL & Matcharista — AFTERMATCHA",
      thumbnail: "/aftermatcha-2.jpg",
      images: ["/aftermatcha-2.jpg", "/aftermatcha-1.jpg", "/aftermatcha-3.jpg"],
      description: "Diundang langsung oleh owner AFTERMATCHA pada event JKT Go Crazy Puas Festival di Kemang Village sebagai KOL (Key Opinion Leader) sekaligus Matcharista. Selain membuat konten vlog untuk memperkenalkan brand dan keseruan acara sebagai fashion & lifestyle content creator, saya juga turun langsung meracik dan menyajikan minuman matcha kepada para pengunjung di booth."
    }
  ];

  const certificates = [
    {
      id: "tools-linux-sql",
      title: "Tools of the Trade: Linux and SQL",
      issuer: "Google · Coursera",
      type: "Course Certificate",
      category: "google" as const,
      date: "Jun 5, 2026",
      image: "/certificates/tools-of-the-trade-linux-sql.png",
      pdf: "/certificates/tools-of-the-trade-linux-sql.pdf",
      verifyUrl: "https://coursera.org/verify/OWMI9UJZPI85",
      description: "Menguasai fondasi sistem operasi Linux, penggunaan command-line interface (CLI), manajemen file dan hak akses, serta kueri SQL untuk analisis data keamanan siber."
    },
    {
      id: "pradifest-2026",
      title: "Fasilitator Pradifest 2026",
      issuer: "Pradita University",
      type: "Appreciation Certificate",
      category: "other" as const,
      date: "May 7, 2026",
      image: "/certificates/pradifest-2026.png",
      pdf: "/certificates/pradifest-2026.pdf",
      verifyUrl: null,
      description: "Sertifikat apresiasi resmi dari Rektor Pradita University atas partisipasi dan kontribusi aktif sebagai fasilitator dalam menyukseskan kegiatan Pradifest 2026."
    },
    {
      id: "connect-and-protect",
      title: "Connect and Protect: Networks and Network Security",
      issuer: "Google · Coursera",
      type: "Course Certificate",
      category: "google" as const,
      date: "Apr 5, 2026",
      image: "/certificates/connect-and-protect.png",
      pdf: "/certificates/connect-and-protect.pdf",
      verifyUrl: "https://coursera.org/verify/1D2NPYE62JA6",
      description: "Mempelajari arsitektur jaringan komputer, protokol TCP/IP, konfigurasi firewall dan VPN, serta teknik deteksi dan mitigasi ancaman keamanan jaringan."
    },
    {
      id: "play-it-safe",
      title: "Play It Safe: Manage Security Risks",
      issuer: "Google · Coursera",
      type: "Course Certificate",
      category: "google" as const,
      date: "Mar 10, 2026",
      image: "/certificates/play-it-safe.png",
      pdf: "/certificates/play-it-safe.pdf",
      verifyUrl: "https://coursera.org/verify/1CQL3DHAN59D",
      description: "Mendalami manajemen risiko keamanan siber, framework NIST CSF, pelaksanaan audit keamanan, serta pemanfaatan SIEM dan playbook respons insiden."
    },
    {
      id: "command-line-linux",
      title: "Command Line in Linux",
      issuer: "Coursera Project Network",
      type: "Project Certificate",
      category: "other" as const,
      date: "Mar 9, 2026",
      image: "/certificates/command-line-in-linux.png",
      pdf: "/certificates/command-line-in-linux.pdf",
      verifyUrl: "https://coursera.org/verify/VZJB6I2B480B",
      description: "Proyek praktik langsung mengoperasikan terminal Linux untuk navigasi direktori, manipulasi file, manajemen proses, dan otomasi perintah dasar."
    },
    {
      id: "foundations-cybersecurity",
      title: "Foundations of Cybersecurity",
      issuer: "Google · Coursera",
      type: "Course Certificate",
      category: "google" as const,
      date: "Mar 3, 2026",
      image: "/certificates/foundations-of-cybersecurity.png",
      pdf: "/certificates/foundations-of-cybersecurity.pdf",
      verifyUrl: "https://coursera.org/verify/BRF93PIIQ3PY",
      description: "Memahami dasar-dasar keamanan informasi, peran analis keamanan siber, etika profesi, serta pengenalan ancaman, kerentanan, dan tools keamanan modern."
    }
  ];

  const filteredCertificates =
    certFilter === "all"
      ? certificates
      : certificates.filter((cert) => cert.category === certFilter);

  // Animation variants for Apple-like reveal
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.2, 0, 0.2, 1] }
    }
  };

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      if (menuOpen) return;
      if (window.scrollY > lastScrollY && window.scrollY > 100) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      lastScrollY = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  return (
    <main className="portfolio-page">
      {/* NAVBAR CONTAINER */}
      <nav className={`nav-container ${showNavbar ? "show-nav" : "hide-nav"}`}>
        <div className="nav-content">
          <div className="nav-logo">
            <a href="#hero">Rizqhnif</a>
          </div>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#work">Experience</a>
            <a href="#project">Project</a>
            <a href="#certificates">Certificates</a>
            <a href="#contact">Contact</a>
          </div>
          <button
            className="hamburger-btn"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(!menuOpen);
            }}
            aria-expanded={menuOpen}
            aria-label="Toggle mobile menu"
          >
            <span className="hamburger-bar bar-1"></span>
            <span className="hamburger-bar bar-2"></span>
            <span className="hamburger-bar bar-3"></span>
          </button>
        </div>
      </nav>

      {/* OVERLAY MENU MOBILE */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`} id="mobile-menu" onClick={() => setMenuOpen(false)}>
        <div className="mobile-menu-content" onClick={(e) => e.stopPropagation()}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#work" onClick={() => setMenuOpen(false)}>Experience</a>
          <a href="#project" onClick={() => setMenuOpen(false)}>Project</a>
          <a href="#certificates" onClick={() => setMenuOpen(false)}>Certificates</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>
      </div>

      {/* SEKSI HERO */}
      <section className="hero" id="hero">
        <div className="hero-stack">
          <img
            className="hero-portrait"
            src="/hanif.svg"
            alt="Portrait of Hanif"
            width={435}
            height={653}
            loading="eager"
          />
        </div>

        <div className="namaku">
          <h1 className="namaku-title">
            <ShinyText text="Hello, I'm Hanif!" />
          </h1>
          <p className="namaku-role">Cybersecurity Learner & Content Creator</p>
        </div>
      </section>

      {/* SEKSI ABOUT */}
      <section className="about-section" id="about">
        <div className="about-container">
          <div className="about-visual">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="about-image-wrapper"
            >
              <img src="/hanif-about.png" alt="Hanif" className="about-img" />
              <div className="about-status-tag">
                <span className="status-dot"></span>
                Open for Collaboration
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2 }}
              className="about-mini-card"
            >
              <h4>Tech Stack</h4>
              <div className="tech-tags">
                <span>Linux</span>
                <span>Next.js</span>
                <span>Cyber Security</span>
                <span>React</span>
                <span>Python</span>
                <span>JavaScript</span>
                <span>Node.js</span>
                <span>Git</span>
              </div>
            </motion.div>
          </div>

          <div className="about-content">
            <span className="about-kicker">About</span>
            <h2 className="about-title">About Me</h2>
            <div className="about-divider" aria-hidden="true"></div>
            <div className="about-text">
              <ScrollReveal
                baseOpacity={0.2}
                enableBlur
                blurStrength={10}
                textClassName="text-base tracking-tight md:text-lg md:tracking-wide"
              >
                Welcome to my personal website! I&apos;m Muhammad Rizqi Hanif, an IT student dedicated to continuous learning, structured problem-solving, and digital innovation. My tech journey started with a fascination for UI/UX, but as I explored deeper, I found my true passion in Cybersecurity. I love the challenge of dissecting complex systems, understanding how they function under the hood, and learning how to keep them secure. Currently, I am actively sharpening my knowledge through cybersecurity professional courses on Coursera. Beyond tech, I am also a Fashion Content Creator on TikTok, where I share styling ideas, outfit inspiration, and creative lifestyle content. Whenever I encounter complex bugs or creative challenges, my immediate instinct is to research deeply, leverage AI tools responsibly, and experiment until I find the best solution.
              </ScrollReveal>
              <div className="mt-6">
                <a
                  href="https://www.tiktok.com/@rizqhnif?_r=1&_t=ZS-9C2vJqVHLZI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 hover:border-white/50 text-sm font-medium text-white transition-all hover:bg-white/10"
                >
                  <span>TikTok @rizqhnif — Fashion Content</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEKSI EXPERIENCE */}
      <section className="experience-section" id="work">
        <div className="experience-shell">
          <div className="experience-intro">
            <span className="experience-kicker">Experience</span>
            <h2 className="experience-title">Experience</h2>
            <p className="experience-summary">
              Highlights of collaborations, competitions, and showcases where I sharpened my digital craft.
            </p>
          </div>
          <div className="experience-list">
            {experiences.map((exp) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="experience-card">
                      <img src={exp.thumbnail} alt={exp.title} className="experience-logo" />
                      <div className="experience-info">
                        <h3>{exp.title}</h3>
                        <p>{exp.role}</p>
                      </div>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="experience-dialog">
                    <div className="dialog-carousel-container">
                      <div className="dialog-carousel">
                        {exp.images.map((img, idx) => (
                          <img key={idx} src={img} alt={`${exp.title} ${idx}`} className="dialog-image" />
                        ))}
                      </div>
                      {exp.images.length > 1 && (
                        <div className="carousel-indicator">
                          <span>&rsaquo; swipe to see more</span>
                        </div>
                      )}
                    </div>
                    <DialogHeader>
                      <DialogTitle className="dialog-title">
                        {exp.title}
                      </DialogTitle>
                      <DialogDescription className="dialog-description">
                        {exp.description}
                      </DialogDescription>
                    </DialogHeader>
                  </DialogContent>
                </Dialog>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* SEKSI PROJECT */}
      <section className="project-section" id="project">
        <h2 className="experience-title">Selected Projects</h2>

        <div className="new-projects-grid">
          {displayedProjects.map((project, idx) => (
            <motion.div
              key={idx}
              className="new-project-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="new-project-image-container">
                {project.image ? (
                  <img src={project.image} alt={project.title} className="new-project-img" />
                ) : getYouTubeThumbnail(project.link) ? (
                  <img src={getYouTubeThumbnail(project.link)!} alt={project.title} className="new-project-img" />
                ) : (
                  <div className="new-project-placeholder">
                    <span>Project {idx + 1}</span>
                  </div>
                )}
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="new-project-link-overlay">
                    View Project ↗
                  </a>
                )}
              </div>
              <div className="new-project-info">
                <div className="new-project-tags">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="new-project-tag">{tag}</span>
                  ))}
                </div>
                <h3 className="new-project-title">{project.title}</h3>
                <p className="new-project-desc">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {!showAll && allProjects.length > initialLimit && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setShowAll(true)}
              className="px-8 py-3 bg-transparent border border-white/20 hover:border-white/50 rounded-full text-white transition-all cursor-pointer font-medium"
            >
              More Projects
            </button>
          </div>
        )}
      </section>

      {/* SEKSI CERTIFICATES */}
      <section className="certificates-section" id="certificates">
        <motion.div
          className="certificates-header"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <span className="certificates-kicker">Credentials</span>
          <h2 className="certificates-title">Certificates &amp; Credentials</h2>
          <p className="certificates-subtitle">
            Verified milestones from Google Cybersecurity courses, hands-on Linux projects, and campus leadership.
          </p>

          <div className="certificates-filters" role="tablist" aria-label="Filter certificates">
            <button
              type="button"
              role="tab"
              aria-selected={certFilter === "all"}
              className={`cert-filter-btn ${certFilter === "all" ? "active" : ""}`}
              onClick={() => setCertFilter("all")}
            >
              <span>All</span>
              <span className="cert-filter-count">{certificates.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={certFilter === "google"}
              className={`cert-filter-btn ${certFilter === "google" ? "active" : ""}`}
              onClick={() => setCertFilter("google")}
            >
              <span>Google Cybersecurity</span>
              <span className="cert-filter-count">
                {certificates.filter((c) => c.category === "google").length}
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={certFilter === "other"}
              className={`cert-filter-btn ${certFilter === "other" ? "active" : ""}`}
              onClick={() => setCertFilter("other")}
            >
              <span>Linux &amp; Campus</span>
              <span className="cert-filter-count">
                {certificates.filter((c) => c.category === "other").length}
              </span>
            </button>
          </div>
        </motion.div>

        <div className="certificates-grid">
          {filteredCertificates.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <Dialog>
                <DialogTrigger asChild>
                  <button type="button" className="cert-card">
                    <div className="cert-preview-frame">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="cert-preview-img"
                        loading="lazy"
                      />
                      <div className="cert-preview-overlay">
                        <span className="cert-preview-pill">Inspect Certificate ↗</span>
                      </div>
                    </div>

                    <div className="cert-card-body">
                      <div className="cert-meta-row">
                        <span className="cert-issuer-badge">
                          <span className="cert-verified-dot" aria-hidden="true" />
                          {cert.issuer}
                        </span>
                        <span className="cert-date">{cert.date}</span>
                      </div>

                      <h3 className="cert-card-title">{cert.title}</h3>

                      <div className="cert-card-footer">
                        <span className="cert-type-tag">{cert.type}</span>
                        <span className="cert-inspect-hint">
                          {cert.verifyUrl ? "Verified ↗" : "View PDF ↗"}
                        </span>
                      </div>
                    </div>
                  </button>
                </DialogTrigger>

                <DialogContent className="cert-dialog sm:max-w-3xl">
                  <div className="cert-dialog-stage">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="cert-dialog-img"
                    />
                  </div>

                  <div className="cert-dialog-badges">
                    <span className="cert-issuer-badge">
                      <span className="cert-verified-dot" aria-hidden="true" />
                      {cert.issuer}
                    </span>
                    <span className="cert-type-tag">{cert.type}</span>
                    <span className="cert-type-tag">{cert.date}</span>
                  </div>

                  <DialogHeader>
                    <DialogTitle className="dialog-title">
                      {cert.title}
                    </DialogTitle>
                    <DialogDescription className="dialog-description">
                      {cert.description}
                    </DialogDescription>
                  </DialogHeader>

                  <div className="cert-dialog-actions">
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cert-btn-primary"
                      >
                        Verify on Coursera ↗
                      </a>
                    )}
                    <a
                      href={cert.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cert.verifyUrl ? "cert-btn-secondary" : "cert-btn-primary"}
                    >
                      Open Official PDF ↗
                    </a>
                  </div>
                </DialogContent>
              </Dialog>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="experience-section" id="contact">
        <h2 className="experience-title">Get in Touch</h2>
        <div className="text-center">
          <p className="text-xl text-gray-400 mb-8">Yuk mutualan LinkedIn!</p>
          <a href="https://www.linkedin.com/in/muhammad-rizqi-hanif-8524a7346/" className="px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-colors">
            Connect on LinkedIn
          </a>
        </div>
      </section>

    </main>
  );
}

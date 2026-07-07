import Image from "next/image";
import styles from "./About.module.css";
import Link from "next/link";

export default function About() {
  const stats = [
    { number: "15+", label: "Years Experience" },
    { number: "10K+", label: "Happy Customers" },
    { number: "500+", label: "Luxury Cars Sold" },
    { number: "24/7", label: "Customer Support" },
  ];

  const team = [
    {
      name: "Alexander Mitchell",
      role: "Founder & CEO",
      image: "/images/team-1.jpg",
      bio: "With over 20 years in the automotive industry, Alexander founded Lewin Car with a vision to make luxury accessible.",
    },
    {
      name: "Sophia Laurent",
      role: "Head of Sales",
      image: "/images/team-2.jpg",
      bio: "Sophia brings 12 years of luxury retail experience, ensuring every client finds their perfect match.",
    },
    {
      name: "Marcus Chen",
      role: "Technical Director",
      image: "/images/team-3.jpg",
      bio: "A certified master technician, Marcus oversees our rigorous 150-point vehicle inspection process.",
    },
  ];

  const values = [
    {
      icon: "💎",
      title: "Excellence",
      description:
        "We never compromise on quality. Every vehicle in our showroom represents the pinnacle of automotive engineering.",
    },
    {
      icon: "🤝",
      title: "Integrity",
      description:
        "Honest pricing, transparent history reports, and no hidden fees — that's our promise to you.",
    },
    {
      icon: "❤️",
      title: "Passion",
      description:
        "We're car enthusiasts first. Our love for automobiles drives us to deliver exceptional experiences.",
    },
  ];

  return (
    <div className={styles.container}>
      {/* ========== Hero Section ========== */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.heroLabel}>Our Story</span>
          <h1 className={styles.heroTitle}>
            Redefining Luxury
            <br />
            <span className={styles.heroHighlight}>Since 2009</span>
          </h1>
          <p className={styles.heroDescription}>
            What started as a small showroom with just 5 cars has grown into one
            of the most trusted names in luxury automotive retail. Our journey
            is built on passion, trust, and an unwavering commitment to
            excellence.
          </p>
        </div>
        <div className={styles.heroImage}>
          <Image
            src="/images/about-hero.jpg"
            alt="Luxury car showroom"
            fill
            className={styles.heroImg}
            priority
          />
        </div>
      </section>

      {/* ========== Mission Section ========== */}
      <section className={styles.mission}>
        <div className={styles.container}>
          <div className={styles.missionGrid}>
            <div className={styles.missionContent}>
              <h4 className={styles.sectionLabel}>Our Mission</h4>
              <h2 className={styles.missionTitle}>
                Making Luxury Dreams Come True
              </h2>
              <p className={styles.missionText}>
                At Lewin Car, we believe that driving a luxury vehicle should be
                an experience filled with joy, not stress. Our mission is to
                provide a seamless, transparent, and personalized car-buying
                journey that exceeds expectations at every turn.
              </p>
              <p className={styles.missionText}>
                We hand-select every vehicle in our inventory, ensuring it meets
                our rigorous standards for performance, aesthetics, and
                reliability. When you choose Lewin Car, you&apos;re not just
                buying a car — you&apos;re joining a family of passionate
                automotive enthusiasts.
              </p>
              <a href="#contact" className={styles.missionBtn}>
                Get in Touch
              </a>
            </div>
            <div className={styles.missionImage}>
              <div className={styles.imageFrame}>
                <Image
                  src="/images/about-mission.jpg"
                  alt="Our mission"
                  fill
                  className={styles.frameImg}
                />
              </div>
              {/* المان تزئینی */}
              <div className={styles.decorativeBox} />
            </div>
          </div>
        </div>
      </section>

      {/* ========== Stats Section ========== */}
      <section className={styles.stats}>
        <div className={styles.container}>
          <div className={styles.statsGrid}>
            {stats.map((stat, index) => (
              <div key={index} className={styles.statItem}>
                <span className={styles.statNumber}>{stat.number}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== Values Section ========== */}
      <section className={styles.values}>
        <div className={styles.container}>
          <div className={styles.valuesHeader}>
            <h4 className={styles.sectionLabel}>Our Values</h4>
            <h2 className={styles.valuesTitle}>What Drives Us Forward</h2>
          </div>
          <div className={styles.valuesGrid}>
            {values.map((value, index) => (
              <div key={index} className={styles.valueCard}>
                <span className={styles.valueIcon}>{value.icon}</span>
                <h5 className={styles.valueTitle}>{value.title}</h5>
                <p className={styles.valueDescription}>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== Team Section ========== */}
      <section className={styles.team}>
        <div className={styles.container}>
          <div className={styles.teamHeader}>
            <h4 className={styles.sectionLabel}>Our Team</h4>
            <h2 className={styles.teamTitle}>
              Meet the People Behind Lewin Car
            </h2>
          </div>
          <div className={styles.teamGrid}>
            {team.map((member, index) => (
              <div key={index} className={styles.teamCard}>
                <div className={styles.teamImageWrapper}>
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className={styles.teamImage}
                  />
                  <div className={styles.teamSocial}>
                    <span className={styles.socialDot} />
                    <span className={styles.socialDot} />
                    <span className={styles.socialDot} />
                  </div>
                </div>
                <div className={styles.teamInfo}>
                  <h5 className={styles.teamName}>{member.name}</h5>
                  <span className={styles.teamRole}>{member.role}</span>
                  <p className={styles.teamBio}>{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA Section ========== */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <div className={styles.ctaCard}>
            <h2 className={styles.ctaTitle}>Ready to Find Your Dream Car?</h2>
            <p className={styles.ctaText}>
              Browse our exclusive collection or schedule a personalized
              consultation with one of our luxury automotive specialists.
            </p>
            <div className={styles.ctaButtons}>
              <Link href="/cars" className={styles.ctaPrimary}>
                View Collection
              </Link>
              <a href="#contact" className={styles.ctaSecondary}>
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

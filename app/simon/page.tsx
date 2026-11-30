import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { contact } from "../data/contact";
import { introCallLink, socials } from "../data/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Dr Simon Holmes · Let's stay in touch",
  description: "Founder of Tiny Robot Company. Save Simon’s contact details, explore the studio or book an introductory call.",
  alternates: { canonical: contact.url },
  openGraph: {
    title: "Dr Simon Holmes · Tiny Robot Company",
    description: "Small studio. Serious AI, built to work. Let's stay in touch.",
    url: contact.url,
  },
};

export default function ContactCard() {
  const booking = introCallLink();
  const linkedIn = socials.find(social => social.label === "LinkedIn")!;
  return (
    <main className={styles.card}>
      <header className={styles.brand}>
        <Link href="/"><span aria-hidden="true" />Tiny Robot Company</Link>
        <span className={styles.label}>LET’S CONNECT</span>
      </header>
      <div className={styles.layout}>
        <section className={styles.intro} aria-labelledby="name">
          <p className={styles.eyebrow}>SMALL STUDIO. SERIOUS AI.</p>
          <h1 id="name" aria-label={contact.name}>Dr Simon <em>Holmes</em></h1>
          <p className={styles.role}>{contact.role} <span> / </span> {contact.company}</p>
          <p className={styles.description}>AI strategy, architecture, build &amp; training.<br />From the first conversation to something that works.</p>
          <Image className={styles.robot} src="/brand/mascot.svg" alt="Tiny Robot Company’s red robot" width={180} height={192} priority />
          <p className={styles.greeting}>Good to meet you.</p>
        </section>
        <section className={styles.details} aria-label="Save and share contact details">
          <a className={styles.primary} href="/simon/contact.vcf" download="simon-holmes-trc.vcf">Save my contact <span aria-hidden="true">↓</span></a>
          <p className={styles.hint}>Add my details to your phone’s contacts.</p>
          <div className={styles.links}>
            <a href={"mailto:" + contact.email}><span>Email</span>{contact.email}<b aria-hidden="true">↗</b></a>
            <a href={"tel:" + contact.phone}><span>Call</span>{contact.phoneLabel}<b aria-hidden="true">↗</b></a>
            <a href={booking.href} target={booking.external ? "_blank" : undefined} rel={booking.external ? "noopener noreferrer" : undefined}><span>Meet</span>Book a free intro call<b aria-hidden="true">↗</b></a>
            <a href={linkedIn.href} target="_blank" rel="noopener noreferrer"><span>Follow</span>Connect on LinkedIn<b aria-hidden="true">↗</b></a>
          </div>
          <div className={styles.share}>
            <a href="/simon/qr.png" aria-label="Open the QR code full size">
              <Image src="/simon/qr.png" alt="QR code containing Simon’s contact details" width={256} height={256} unoptimized />
            </a>
            <div><p className={styles.eyebrow}>KEEP IN TOUCH</p><h2>One scan.<br /><em>Let’s talk.</em></h2><p>Open your camera and scan<br />to save my contact.</p><a href="/simon/qr.png" download="simon-holmes-qr.png">Download QR code ↓</a></div>
          </div>
        </section>
      </div>
      <footer className={styles.footer}><Link href="/">tinyrobotcompany.io <span aria-hidden="true">↗</span></Link><Link href="/privacy/">Privacy</Link></footer>
    </main>
  );
}

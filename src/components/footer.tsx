import Image from "next/image";
import Link from "next/link";
import { profile } from "@/lib/content";
import { Nebula } from "./nebula";
import { SocialLinks } from "./social-links";
export function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-scene">
        <Nebula />
        <div className="footer-content">
          <div>
            <Link className="signature" href="/">
              Jay Unadkat
            </Link>
            <p>
              AI Engineer and Software Developer.
              <br />
              Curious about what comes next.
            </p>
          </div>
          <div className="footer-nav">
            <strong>Quick links</strong>
            <Link href="/#projects">Projects</Link>
            <Link href="/#experience">Experience</Link>
            <Link href="/#notes">Build notes</Link>
            <a href={profile.resume} target="_blank" rel="noreferrer">
              Résumé ↗
            </a>
          </div>
          <div className="footer-contact">
            <strong>Let’s connect</strong>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span>Gandhinagar, India</span>
            <SocialLinks />
          </div>
        </div>
        <div className="footer-rocket" aria-hidden="true">
          <Image
            src="/images/rocket-realistic.png"
            alt=""
            width={512}
            height={512}
          />
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Jay Unadkat</span>
        <span>Made with curiosity, in India.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}

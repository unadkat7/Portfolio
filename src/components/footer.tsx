import Image from "next/image";
import Link from "next/link";
import { profile } from "@/lib/content";
import { Nebula } from "./nebula";
import { SocialLinks } from "./social-links";
function Skyline() {
  return (
    <svg
      viewBox="0 0 1440 170"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className="skyline"
    >
      <g fill="#9c713b">
        <path d="M0 170V140h40V98h8V45h8V20h9v25h8v53h8v42h34v30ZM180 170v-55h15V80h20V65h90v15h20v35h15v55Z" />
        <path d="M420 170v-85h-15V70h25V59h120v11h25v15h-15v85h-45v-51a25 25 0 0 0-50 0v51Z" />
      </g>
      <g fill="#76675a">
        <path d="M115 170V80h12V35h8V22h5v13h8v45h12v90ZM350 170V80h12V35h8V22h5v13h8v45h12v90ZM610 170v-60h15V80h25a50 50 0 0 1 100 0h25v30h15v60Z" />
        <path d="M590 170V55h15v-9h9v9h15v115m145 0V55h15v-9h9v9h15v115" />
      </g>
      <g fill="#73313a">
        <path d="M900 170V100h40V70h20V45h45v25h20v30h190V70h20V45h45v25h20v30h40v70Z" />
        <path d="M1340 170v-75h20V75h15V45h20v30h15v20h30v75Z" />
      </g>
      <g fill="#8e6b3e">
        <path d="M810 170v-40h10v-25h10V80h10V55h12v25h10v25h10v25h10v40Z" />
      </g>
      <g fill="#17120f" opacity=".5">
        {[
          200, 230, 260, 290, 630, 665, 700, 735, 955, 995, 1035, 1075, 1115,
          1155, 1195, 1235,
        ].map((x) => (
          <path key={x} d={`M${x} 170v-35a10 10 0 0 1 20 0v35Z`} />
        ))}
      </g>
    </svg>
  );
}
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
              Aspiring AI Engineer.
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
        <Skyline />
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

import { profile } from "@/lib/content";
import { Sticker, type IconName } from "./icons";
const socials: {
  name: IconName;
  label: string;
  href: string;
  detail: string;
}[] = [
  {
    name: "github",
    label: "GitHub",
    href: profile.github,
    detail: "@unadkat7 · Explore my repositories and source code.",
  },
  {
    name: "x",
    label: "X",
    href: profile.x,
    detail: "@JayUnadkat5",
  },
  {
    name: "linkedin",
    label: "LinkedIn",
    href: profile.linkedin,
    detail: "Jay Unadkat · AI engineering, software, and my learning journey.",
  },
  {
    name: "leetcode",
    label: "LeetCode",
    href: profile.leetcode,
    detail: "@JayUnadkat · Data structures, algorithms, and problem solving.",
  },
];
const actions: typeof socials = [
  {
    name: "email",
    label: "Email",
    href: `mailto:${profile.email}`,
    detail: profile.email,
  },
  {
    name: "contact",
    label: "Contact",
    href: "/#contact",
    detail: "Say hello. I’d love to hear what you’re building.",
  },
  {
    name: "resume",
    label: "Résumé",
    href: profile.resume,
    detail: "Education, experience, skills, and projects · PDF",
  },
];
export function SocialLinks({
  variant = "social",
}: {
  variant?: "social" | "actions";
}) {
  return (
    <nav
      className="social-links"
      aria-label={variant === "social" ? "Social profiles" : "Get in touch"}
    >
      {(variant === "social" ? socials : actions).map((item) => (
        <a
          className="social-link"
          key={item.name}
          href={item.href}
          target={
            item.href.startsWith("http") || item.name === "resume"
              ? "_blank"
              : undefined
          }
          rel="noreferrer"
        >
          <Sticker name={item.name} />
          <span>{item.label}</span>
          <span className="social-tooltip" role="tooltip">
            <strong>
              {item.label === "GitHub" ? "Jay Unadkat" : item.label}
            </strong>
            {item.detail}
          </span>
        </a>
      ))}
    </nav>
  );
}

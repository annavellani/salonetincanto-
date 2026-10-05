import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, children, align = "center", level = "h2" }: { eyebrow?: string; title: string; children?: ReactNode; align?: "center" | "left"; level?: "h1" | "h2" }) {
  const Heading = level;
  return <div className={`section-heading section-heading--${align}`}>
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <Heading>{title}</Heading>
    {children && <p className="section-heading__copy">{children}</p>}
  </div>;
}

export function Button({ href, children, variant = "primary", ...props }: { href: string; children: ReactNode; variant?: "primary" | "outline"; target?: string; rel?: string; className?: string }) {
  return <a className={`button button--${variant} ${props.className ?? ""}`} href={href} target={props.target} rel={props.rel}>{children}</a>;
}

export function ImagePlaceholder({ src, label, className = "", eager = false }: { src?: string; label: string; className?: string; eager?: boolean }) {
  return <div className={`image-placeholder ${className}`} aria-label={label}>
    {src ? <img src={src} alt={label} loading={eager ? "eager" : "lazy"} /> : <span className="image-placeholder__label">{label}</span>}
  </div>;
}

import { useEffect, useRef } from 'react';
import { Mail, MapPin, Phone, Linkedin } from 'lucide-react';
import { getBookCtaLabel, isPhoneEnabled, siteConfig } from '../config';
import { getBookLinkProps } from '../lib/booking';
import { withBase } from '../lib/paths';
import SharedField from './admin/SharedField';
import ImageField from './admin/ImageField';

export default function SiteFooter() {
const psychologyTodayRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  const container = psychologyTodayRef.current;

  if (!container) return;

  const script = document.createElement('script');

  script.src = 'https://member.psychologytoday.com/verified-seal.js';
  script.type = 'text/javascript';
  script.dataset.badge = '10';
  script.dataset.id = '1886338';
  script.dataset.code =
    'aHR0cHM6Ly93d3cucHN5Y2hvbG9neXRvZGF5LmNvbS9hcGkvdmVyaWZpZWQtc2VhbC9zZWFscy8xMC9wcm9maWxlLzE4ODYzMzg/Y2FsbGJhY2s9c3hjYWxsYmFjaw==';

  container.appendChild(script);

  return () => {
    script.remove();
  };
}, []);
  
  const bookLink = getBookLinkProps();
  const practiceLinks = [
    siteConfig.pages.about,
    siteConfig.pages.specialties,
    siteConfig.pages.fees,
    siteConfig.pages.book,
  ].filter((page) => page.enabled);

  const resourceLinks = [
    siteConfig.pages.faq,
    siteConfig.pages.blog,
    siteConfig.pages.contact,
    siteConfig.pages.privacy,
  ].filter((page) => page.enabled);

  return (
    <footer className="bg-card border-border/70 border-t">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-8 pb-2">
        <div className="space-y-4">
          <h2 className="font-heading text-foreground text-2xl font-bold">
            <SharedField path="practiceName" fallback={siteConfig.practiceName} />
          </h2>
          <p className="text-muted-foreground max-w-md leading-relaxed">
            <SharedField path="tagline" fallback={siteConfig.tagline} />
          </p>
          <div className="text-muted-foreground space-y-2 text-sm">
            <p className="flex items-center gap-2">
              <MapPin className="text-primary h-4 w-4" aria-hidden="true" />
              <SharedField path="location" fallback={siteConfig.location} />
            </p>
          <p className="flex items-center gap-2">
  <Mail className="text-primary h-4 w-4" aria-hidden="true" />
  <a href={`mailto:${siteConfig.email}`}>
    <SharedField path="email" fallback={siteConfig.email} />
  </a>
</p>

{/* Social Links */}
<div className="flex items-center gap-4 mt-4">
  {siteConfig.socialLinks?.linkedin && (
    <a
      href={
        siteConfig.socialLinks.linkedin.startsWith('http')
          ? siteConfig.socialLinks.linkedin
          : `https://${siteConfig.socialLinks.linkedin}`
      }
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn"
      className="text-muted-foreground hover:text-primary transition-colors"
    >
      <Linkedin className="h-5 w-5" />
    </a>
  )}
</div>

{/* Psychology Today Verification */}
<div
  ref={psychologyTodayRef}
  className="mt-4"
>
  <a
    href="https://www.psychologytoday.com/profile/1886338"
    className="sx-verified-seal"
    aria-label="Psychology Today verified profile"
  />
</div>
            {isPhoneEnabled() && (
              <p className="flex items-center gap-2">
                <Phone className="text-primary h-4 w-4" aria-hidden="true" />
                <a href={`tel:${siteConfig.phone}`}>
                  <SharedField path="phone" fallback={siteConfig.phone} />
                </a>
              </p>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-foreground mb-4 font-bold">{siteConfig.footer.practiceHeading}</h3>
          <ul className="space-y-3">
            {practiceLinks.map((link) => {
              const isBookLink = link.href === siteConfig.pages.book.href;

              return (
                <li key={link.href}>
                  <a
                    href={isBookLink ? bookLink.href : withBase(link.href)}
                    target={isBookLink ? bookLink.target : undefined}
                    rel={isBookLink ? bookLink.rel : undefined}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {isBookLink ? getBookCtaLabel() : link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h3 className="text-foreground mb-4 font-bold">{siteConfig.footer.resourcesHeading}</h3>
          <ul className="space-y-3">
            {resourceLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={withBase(link.href)}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative flex items-center gap-2 grid grid-cols-2">
          <div className="bg-accent absolute -left-5 -top-5 h-32 w-32 rounded-full blur-3xl" />
          <div className="grid gap-2">
          <ImageField
            path="badgeImage"
            fallback={siteConfig.badgeImage}
            fieldKey="badge"
            className="relative h-32 w-32 object-contain"
          />
            <ImageField
            path="flagImage"
            fallback={siteConfig.flagImage}
            fieldKey="flag"
            className="relative h-32 w-auto object-contain"
          />
          </div>
        </div>
      </div>
      <div className="border-border/70 border-t px-6 py-5 text-center text-sm text-muted-foreground">
        <SharedField path="acknowledgement" fallback={siteConfig.acknowledgement} />.
      </div>
      <div className="border-border/70 border-t px-6 py-5 text-center text-sm text-muted-foreground">
        (c) {new Date().getFullYear()}{' '}
        <SharedField path="practiceName" fallback={siteConfig.practiceName} markdown />. All rights
        reserved.
      </div>
    </footer>
  );
}

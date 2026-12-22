import { Link } from "@/lib/router-compat";
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Linkedin, Star } from "lucide-react";

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const serviceAreaLinks = [
  { name: "Houston", path: "/service-areas/houston" },
  { name: "The Heights", path: "/service-areas/heights" },
  { name: "River Oaks", path: "/service-areas/river-oaks" },
  { name: "Bellaire", path: "/service-areas/bellaire" },
  { name: "Kingwood", path: "/service-areas/kingwood" },
  { name: "Memorial", path: "/service-areas/memorial" },
  { name: "Humble", path: "/service-areas/humble" },
  { name: "Rice Military", path: "/service-areas/rice-military" },
];

export const Footer = () => {
  const socialLinks = [
    { href: "https://www.facebook.com/BoldREMOllc/", label: "Facebook", icon: Facebook },
    { href: "https://www.instagram.com/boldremo_llc/", label: "Instagram", icon: Instagram },
    { href: "https://www.tiktok.com/@boldremo_llc?is_from_webapp=1&sender_device=pc", label: "TikTok", icon: TikTokIcon },
    { href: "https://youtube.com/@boldremo?si=JovZ4ob_r1JAzd3j", label: "YouTube", icon: Youtube },
    { href: "https://www.linkedin.com/company/boldremo", label: "LinkedIn", icon: Linkedin },
  ];
  return (
    <footer className="bg-primary text-primary-foreground" role="contentinfo">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <span className="text-2xl font-serif text-primary-foreground">
                <span className="font-extrabold">Bold</span><span className="font-medium text-secondary">REMO</span>
              </span>
            </Link>
            <p className="text-primary-foreground/90 text-sm leading-relaxed mb-6">
              Houston bathroom remodeling that stays dry, works better every day, and is built by one team. Serving Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble & Rice Military.
            </p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <div className="mt-5">
              <p className="text-xs uppercase tracking-wider text-primary-foreground/70 mb-2">Reviews</p>
              <div className="flex flex-col gap-2">
                <a
                  href="https://www.google.com/maps/place/BoldREMO+LLC/@29.897525,-95.3945592,11z/data=!4m8!3m7!1s0x8640c76efe5e670b:0xd848053f1bcd2237!8m2!3d29.897525!4d-95.3945592!9m1!1b1!16s%2Fg%2F11j37sq6mt?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-primary-foreground/90 hover:text-primary-foreground underline underline-offset-4 transition-colors"
                >
                  <Star className="h-4 w-4" />
                  Google Reviews
                </a>
                <a
                  href="https://www.yelp.com/biz/boldremo-kingwood-2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-primary-foreground/90 hover:text-primary-foreground underline underline-offset-4 transition-colors"
                >
                  <Star className="h-4 w-4" />
                  Yelp Reviews
                </a>
              </div>
            </div>
          </div>


          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {[
                  { name: "Home", path: "/" },
                  { name: "Gallery", path: "/gallery" },
                  { name: "About Us", path: "/about" },
                  { name: "Services", path: "/services" },
                  { name: "Tub to Shower Conversion", path: "/tub-to-shower-conversion-houston" },
                  { name: "Master Bathroom Remodel", path: "/master-bathroom-remodel-houston/" },
                  { name: "Bathroom Remodel Cost", path: "/bathroom-remodel-cost-houston" },
                  { name: "Is BoldREMO a Fit?", path: "/bathroom-fit" },
                  { name: "Blog", path: "/blog" },
                  { name: "Resources", path: "/resources" },
                  { name: "Press", path: "/press" },
                  { name: "For Realtors & Designers", path: "/realtors-designers" },
                  { name: "Contact", path: "/contact" },
                ].map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-primary-foreground/90 hover:text-primary-foreground text-sm transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Service Areas</h3>
            <nav aria-label="Service area navigation">
              <ul className="space-y-3">
                {serviceAreaLinks.map((area) => (
                  <li key={area.path}>
                    <Link
                      to={area.path}
                      className="text-primary-foreground/90 hover:text-primary-foreground text-sm transition-colors"
                    >
                      {area.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <address className="not-italic space-y-4">
              <a
                href="tel:+18325135737"
                className="flex items-center gap-3 text-primary-foreground/90 hover:text-primary-foreground text-sm transition-colors"
              >
                <Phone className="h-4 w-4 flex-shrink-0" />
                (832) 513-5737
              </a>
              <a
                href="mailto:info@boldremo.com"
                className="flex items-center gap-3 text-primary-foreground/90 hover:text-primary-foreground text-sm transition-colors"
              >
                <Mail className="h-4 w-4 flex-shrink-0" />
                info@boldremo.com
              </a>
              <div className="flex items-start gap-3 text-primary-foreground/90 text-sm">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <span>Houston, Texas</span>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-primary-foreground/90 text-sm">
            © {new Date().getFullYear()} BoldREMO LLC. All rights reserved. | Bathroom Remodeling in Houston, The Heights, River Oaks, Bellaire, Kingwood, Memorial, Humble & Rice Military TX
          </p>
          <p className="mt-3 text-primary-foreground/90 text-sm">
            Questions or SMS support? Call or text{" "}
            <a
              href="sms:+12817332812"
              className="underline underline-offset-4 hover:text-primary-foreground transition-colors"
            >
              (281) 733-2812
            </a>
            .
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link
              to="/privacy-policy"
              className="text-primary-foreground/90 hover:text-primary-foreground text-sm underline underline-offset-4 transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-primary-foreground/60 text-sm" aria-hidden="true">|</span>
            <Link
              to="/terms"
              className="text-primary-foreground/90 hover:text-primary-foreground text-sm underline underline-offset-4 transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
};

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart } from "lucide-react";
import {
  FaXTwitter,
  FaYoutube,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa6";

const socialLinks = [
  {
    name: "YouTube",
    href: "https://www.youtube.com/@Dialogusdigital",
    colorClass: "text-[#FF0000]",
    Icon: FaYoutube,
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/DialogusThreads",
    colorClass: "text-zinc-900",
    Icon: FaXTwitter,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/dialogus-digital-8b481b35b/",
    colorClass: "text-[#0077B5]",
    Icon: FaLinkedin,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/dialogue_with_dialogus/",
    colorClass: "text-[#E1306C]",
    Icon: FaInstagram,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/people/Dialogus/61577374885734/",
    colorClass: "text-[#1877F2]",
    Icon: FaFacebook,
  },
];

const Footer = () => {
  const pathname = usePathname();

  // Hide the public footer on admin pages
  if (pathname.startsWith("/admin")) return null;

  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="bg-gradient-to-t from-zinc-100 to-white border-t border-zinc-200"
    >
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          {/* Column 1: About Us */}
          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="text-lg font-bold text-zinc-900 mb-4">Dialogus</h3>
            <p className="text-zinc-600 max-w-xs leading-relaxed">
              In a world full of noise, Dialogus decodes it with sharp
              data-backed analyses and powerful storytelling across politics,
              business, law and culture.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-zinc-900 mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="footer-link inline-block py-0.5">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="footer-link inline-block py-0.5">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="footer-link inline-block py-0.5">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="footer-link inline-block py-0.5">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Social Media */}
          <div>
            <h3 className="text-lg font-bold text-zinc-900 mb-4">Follow Us</h3>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map(({ name, href, colorClass, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Dialogus on ${name}`}
                  className={`inline-flex items-center justify-center w-11 h-11 rounded-full transition-transform duration-200 hover:scale-110 hover:bg-zinc-100 ${colorClass}`}
                >
                  <Icon size={22} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: CTA */}
          <div>
            <h3 className="text-lg font-bold text-zinc-900 mb-4">Stay Updated</h3>
            <p className="text-zinc-600 mb-4 leading-relaxed">
              Subscribe to our YouTube channel for the latest insights.
            </p>
            <a
              href="https://www.youtube.com/@Dialogusdigital"
              target="_blank"
              rel="noopener noreferrer"
              className="primary-cta font-semibold py-2.5 px-5 rounded-full inline-block cursor-pointer"
            >
              Subscribe Now
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-200 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs">
          <p className="text-zinc-600">
            Copyright © {currentYear} Dialogus. All rights reserved.
          </p>
          <p className="text-zinc-600 inline-flex items-center gap-1.5">
            <span>Made with</span>
            <Heart
              size={14}
              className="text-fuchsia-700 fill-fuchsia-700"
              aria-hidden="true"
            />
            <span>by the Dialogus Team</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

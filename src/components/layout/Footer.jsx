import { Link } from "react-router";
import { siteMetadata } from "../../data/siteMetadata";
import { getLegalGroups } from "../../data/legalDocuments";

export default function Footer() {
  const quickLinks = [
    { label: "Oplossingen", path: "/Oplossingen/project-administration" },
    { label: "Onze Klanten", path: "/clients" },
    { label: "Over Ons", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  const legalGroups = getLegalGroups("nl");

  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Company */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl font-heading font-bold text-slate-900">
                {siteMetadata.companyName}
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              {siteMetadata.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold tracking-wide uppercase text-indigo-600 mb-6">
              Ontdek
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-500 hover:text-slate-900 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold tracking-wide uppercase text-indigo-600 mb-6">
              Juridisch
            </h4>
            <div className="divide-y divide-slate-200">
              {legalGroups.map((group, i) => (
                <div key={group.title ?? i} className="py-4 first:pt-0 last:pb-0">
                  {group.title && (
                    <p className="text-xs font-semibold text-slate-900 mb-3">
                      {group.title}
                    </p>
                  )}
                  <ul className="space-y-2.5">
                    {group.links.map((link) => (
                      <li key={link.src}>
                        <a
                          href={link.src}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-slate-500 hover:text-slate-900 transition-colors duration-200"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold tracking-wide uppercase text-indigo-600 mb-6">
              Contact
            </h4>
            <address className="not-italic space-y-3 text-sm text-slate-500">
              <p>
                {siteMetadata.address.street}
                <br />
                {siteMetadata.address.postalCode} {siteMetadata.address.city}
              </p>
              <p>
                <a
                  href={`tel:${siteMetadata.phone.replace(/\s/g, "")}`}
                  className="hover:text-indigo-600 transition-colors"
                >
                  {siteMetadata.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${siteMetadata.email}`}
                  className="hover:text-indigo-600 transition-colors"
                >
                  {siteMetadata.email}
                </a>
              </p>
            </address>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-400">
              &copy; {new Date().getFullYear()} {siteMetadata.fullName}. Alle
              rechten voorbehouden. KVK {siteMetadata.kvk} Den Haag.
            </p>
            <div className="flex items-center gap-6 text-xs text-slate-400">
              <span>{siteMetadata.companyName} is onderdeel van</span>
              <a
                href={siteMetadata.parentSite}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 transition-opacity duration-200 hover:opacity-70"
              >
                <img
                  src="/images/orchestra-logo-midnight.svg"
                  alt="Orchestra private office, charity office"
                  className="h-10 w-auto"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

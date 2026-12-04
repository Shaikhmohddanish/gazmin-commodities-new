import Link from "next/link";
import { contact, menu } from "@/content";
import { Logo } from "./site-header";

/** The WordPress footer (themes/gazmin-commodities/footer.php): lockup and blurb, the menu, the office,
 *  the group's disclaimer and the copyright strip. The glyphs repeat the text beside them, so they are hidden
 *  from assistive tech (wp.css draws them). */
export function SiteFooter() {
  return (
    <footer className="ga-footer">
      <div className="ga-footer-inner">
        <div>
          <Logo />
          <p className="ga-footer-blurb">{contact.footerLine}</p>
        </div>
        <div>
          <h4>Browse</h4>
          <ul className="ga-footer-menu">
            {menu.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Locate Us</h4>
          <ul className="ga-footer-contact">
            <li>
              <span className="ga-ico ga-ico--pin" />
              <span>
                Grosvenor Business Bay Tower, 15th Floor,
                <br />
                Office No # 1503 &amp; 1504, Business Bay -<br />
                Dubai, U.A.E
              </span>
            </li>
            <li>
              <span className="ga-ico ga-ico--phone" />
              <span>
                <a href="tel:+97142407778">{contact.phones[0]}</a> / <a href="tel:+97148350458">{contact.phones[1]}</a>
              </span>
            </li>
            <li>
              <span className="ga-ico ga-ico--mail" />
              <span>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="ga-footer-disclaimer">
        <strong>Disclaimer Notice:</strong> The websites and companies under which we operate and conduct business are Gazmin International Project
        Management Services (www.gazminintl.com), GazMin International Oil and Minerals Trading LLC-FZ (www.gazminoilandminerals.com), Gazmin Project
        Development Consultant LLC (www.gazminintl.com), Gazmin Medipharma (www.gazminmedipharma.com), Gazmin Aviation LLC (www.gazminaviation.com),
        GazMin International General Trade (www.gazmincommodity.com) and GazMin Motors LLC (www.gazminmotors.com). The information hosted on the website
        is the exclusive intellectual property of our group of companies. We strictly prohibit any unauthorized reproduction, modification,
        dissemination, transmission, performance, exhibition, or any other kind of use of this material. Please be aware that fictitious websites
        including reproduction of our website may be available on the internet. We hereby notify the public that we have no association whatsoever with
        any of the organizations or unauthorized third parties falsely claiming to be associated with GazMin International and the website, therefore it
        is advised to be cautious in dealings with unauthorized third parties. We shall not be liable or responsible for any direct, indirect,
        incidental, consequential, special or punitive damages, losses, costs or liabilities you may suffer for use of or reliance on the information
        contained on our website or any other fictitious website created by a third party not authorized by us. We therefore hereby exclude and limit all
        liability to the extent it is legal.
      </div>
      <div className="ga-footer-bottom">
        Copyright &copy; {new Date().getFullYear()}&ndash;<span>GazMin Commodities</span> &mdash; GazMin International Group
      </div>
    </footer>
  );
}

/** The green WhatsApp button, bottom right on every page. */
export function WhatsAppLink() {
  return (
    <a className="ga-whatsapp" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener" aria-label="WhatsApp us">
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.3 7L4 29l7.3-2.3c1.9 1 4 1.6 6.2 1.6h.5c6.6 0 12-5.3 12-11.9C30 8.3 24.6 3 16 3zm7 16.9c-.3.8-1.7 1.6-2.4 1.7-.6.1-1.4.2-2.2-.1-.5-.2-1.2-.4-2-.8-3.6-1.5-5.9-5.1-6.1-5.4-.2-.2-1.4-1.9-1.4-3.6s.9-2.6 1.2-2.9c.3-.3.7-.4 1-.4h.7c.2 0 .5-.1.8.6.3.8 1 2.7 1.1 2.9.1.2.2.4 0 .7-.1.2-.2.4-.4.6l-.6.7c-.2.2-.4.4-.2.8.2.4 1 1.7 2.2 2.7 1.5 1.4 2.8 1.8 3.2 2 .4.2.6.2.9-.1.2-.3 1-1.2 1.3-1.6.3-.4.5-.3.9-.2.4.1 2.4 1.1 2.8 1.3.4.2.7.3.8.5.1.2.1.9-.2 1.6z" />
      </svg>
    </a>
  );
}

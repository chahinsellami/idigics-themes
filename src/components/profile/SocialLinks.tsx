import React from "react";
import { ProfileData } from "../../types/profile";
import { getLinkIcon } from "./profileUtils";

interface SocialLinksProps {
  socialLinks: ProfileData["socialLinks"];
  linkClasses?: string;
  titleClasses?: string;
}

const SocialLinks: React.FC<SocialLinksProps> = ({
  socialLinks,
  linkClasses = "flex items-center gap-4 p-4 bg-gradient-to-r from-white/90 to-slate-50/90 border border-transparent rounded-xl text-slate-700 font-semibold shadow-lg transition-all duration-300 backdrop-blur-sm hover:-translate-y-1 hover:shadow-xl hover:border-blue-200",
  titleClasses = "font-bold text-xl text-slate-800 mb-6 pl-4 relative drop-shadow-sm",
}) => (
  <div className="mb-8 text-center">
    <h3 className={titleClasses} style={{ position: "relative" }}>
      Connect With Me
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          bottom: "-10px", // move it further down from the text
          width: "3.5rem",
          height: "0.375rem", // make the line thicker (was h-1, now 1.5x)
          background: "linear-gradient(to right, #334155, #2563eb)",
          borderRadius: "9999px",
        }}
      />
    </h3>
    <ul className="space-y-4">
      {socialLinks.map((link) => (
        <li key={link.name}>
          <a href={link.url} className={linkClasses}>
            <span className="w-9 h-9 flex items-center justify-center text-lg">
              {getLinkIcon(link.name)}
            </span>
            {link.name}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default SocialLinks;

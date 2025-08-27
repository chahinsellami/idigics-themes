import React from "react";
import { ProfileData } from "../../types/profile";
import { FaSave } from "react-icons/fa";
import { getContactIcon, getContactHref } from "./profileUtils";

interface ContactLinksProps {
  contactLinks: ProfileData["contactLinks"];
  linkClasses?: string;
  buttonClasses?: string;
  titleClasses?: string;
}

const ContactLinks: React.FC<ContactLinksProps> = ({
  contactLinks,
  linkClasses = "flex items-center gap-4 p-4 bg-gradient-to-r from-white/90 to-slate-50/90 border border-transparent rounded-xl text-slate-700 font-semibold shadow-lg transition-all duration-300 backdrop-blur-sm hover:-translate-y-1 hover:shadow-xl hover:border-blue-200",
  buttonClasses = "w-full mt-6 flex items-center justify-center gap-3 bg-gradient-to-r from-slate-700 to-slate-600 text-white font-bold px-6 py-4 rounded-xl shadow-xl transition-all duration-300",
  titleClasses = "font-bold text-xl text-slate-800 mb-6 pl-4 relative drop-shadow-sm",
}) => (
  <div className="mb-8 text-center">
    <h3 className={titleClasses}>
      Get In Touch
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
      {contactLinks.map((contact) => (
        <li key={contact.text}>
          <a
            href={getContactHref(contact)}
            className={linkClasses}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="w-9 h-9 flex items-center justify-center text-lg">
              {getContactIcon(contact.type)}
            </span>
            {contact.text}
          </a>
        </li>
      ))}
    </ul>
    <button className={buttonClasses} onClick={() => alert("Download vCard")}>
      <FaSave />
      Save Contact (vCard)
    </button>
  </div>
);

export default ContactLinks;

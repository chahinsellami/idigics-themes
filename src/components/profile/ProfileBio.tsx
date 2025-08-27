import React from "react";

interface ProfileBioProps {
  bio: string;
  titleClasses?: string;
  textClasses?: string;
}

const ProfileBio: React.FC<ProfileBioProps> = ({
  bio,
  titleClasses = "font-bold text-xl text-slate-800 mb-6 pl-4 relative drop-shadow-sm",
  textClasses = "text-slate-700",
}) => (
  <div className="mb-8 text-left">
    <h3 className={titleClasses}>
      Bio
      <div className="absolute bottom-0 left-4 w-14 h-1 bg-gradient-to-r from-slate-700 to-blue-600 rounded-full" />
    </h3>
    <div
      className={`bg-gradient-to-b from-slate-50 to-white p-7 rounded-2xl border-2 border-slate-200/80 shadow-lg leading-relaxed ${textClasses}`}
    >
      <p>{bio}</p>
    </div>
  </div>
);

export default ProfileBio;

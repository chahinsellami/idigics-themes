import React from "react";
import Image from "next/image";
import { ProfileData } from "../../types/profile";

interface ProfileHeaderProps {
  profileData: ProfileData;
  imageClasses?: string;
  titleClasses?: string;
  textClasses?: string;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  profileData,
  imageClasses = "w-40 h-40 rounded-full object-cover mb-5 border-6 border-white shadow-xl mx-auto transition-transform duration-300 hover:scale-105",
  titleClasses = "text-3xl font-bold mb-2 bg-gradient-to-r from-slate-700 to-blue-600 bg-clip-text text-transparent drop-shadow-lg",
  textClasses = "text-lg text-slate-600 font-medium drop-shadow-sm",
}) => (
  <div className="mb-10 relative pb-4">
    <Image
      src={profileData.profilePicUrl}
      alt={`${profileData.firstName} ${profileData.lastName} Profile Picture`}
      width={160}
      height={160}
      className={imageClasses}
    />
    <h1 className={titleClasses}>
      {profileData.firstName} {profileData.lastName}
    </h1>
    <p className={textClasses}>{profileData.occupation}</p>
  </div>
);

export default ProfileHeader;

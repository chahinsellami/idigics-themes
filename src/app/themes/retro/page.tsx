"use client";

import { useState } from "react";
import { getThemeProfileData } from "../../../data/profileData";
import ProfileHeader from "../../../components/profile/ProfileHeader";
import TabNavigation from "../../../components/profile/TabNavigation";
import SocialLinks from "../../../components/profile/SocialLinks";
import ContactLinks from "../../../components/profile/ContactLinks";
import ProfileOverview from "../../../components/profile/ProfileOverview";
import ProfileBio from "../../../components/profile/ProfileBio";
import ProfileMilestones from "../../../components/profile/ProfileMilestones";

export default function RetroThemePage() {
  const [activeTab, setActiveTab] = useState<"links" | "about">("links");
  const profileData = getThemeProfileData("retro");

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-200 via-yellow-100 to-pink-200 flex justify-center items-start py-10 px-4 relative overflow-hidden">
      {/* Retro geometric shapes */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-16 h-16 bg-orange-400/60 transform rotate-45"></div>
        <div className="absolute top-40 right-20 w-20 h-20 bg-pink-400/60 rounded-full"></div>
        <div className="absolute bottom-40 left-1/4 w-12 h-24 bg-yellow-400/60 transform rotate-12"></div>
        <div className="absolute bottom-60 right-1/3 w-18 h-18 bg-red-400/60 transform rotate-45"></div>
      </div>

      {/* Pixel-style floating elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-24 left-24 w-2 h-2 bg-orange-500 animate-pulse"></div>
        <div className="absolute top-36 right-28 w-2 h-2 bg-pink-500 animate-pulse delay-300"></div>
        <div className="absolute bottom-48 left-1/3 w-2 h-2 bg-yellow-500 animate-pulse delay-700"></div>
        <div className="absolute bottom-64 right-1/4 w-2 h-2 bg-red-500 animate-pulse delay-1000"></div>
      </div>

      <div className="bg-gradient-to-br from-orange-50/95 via-yellow-50/90 to-pink-50/95 backdrop-blur-md rounded-lg shadow-2xl shadow-orange-300/40 p-8 max-w-3xl w-full text-center border-4 border-orange-300/80 relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-100/30 via-transparent to-pink-100/30 rounded-lg"></div>
        {/* Retro corner decorations */}
        <div className="absolute top-2 left-2 w-4 h-4 bg-orange-400 transform rotate-45"></div>
        <div className="absolute top-2 right-2 w-4 h-4 bg-pink-400 transform rotate-45"></div>
        <div className="absolute bottom-2 left-2 w-4 h-4 bg-yellow-400 transform rotate-45"></div>
        <div className="absolute bottom-2 right-2 w-4 h-4 bg-red-400 transform rotate-45"></div>

        <div className="relative z-10">
          <ProfileHeader
            profileData={profileData}
            imageClasses="w-40 h-40 rounded-lg object-cover mb-5 border-4 border-orange-400 shadow-xl shadow-orange-300/50 mx-auto transition-transform duration-300 hover:scale-105 filter sepia-[0.3] saturate-[1.2] hue-rotate-[15deg]"
            titleClasses="text-3xl font-black mb-2 bg-gradient-to-r from-orange-700 via-red-600 to-pink-700 bg-clip-text text-transparent drop-shadow-lg font-mono"
            textClasses="text-lg text-orange-700 mb-6 font-bold tracking-wider font-mono"
          />

          <TabNavigation
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            tabClasses="px-6 py-3 rounded-lg font-bold font-mono transition-all duration-300 text-orange-700 hover:bg-gradient-to-r hover:from-orange-200 hover:to-yellow-200 hover:text-orange-800 hover:shadow-lg mr-2 last:mr-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500/50 bg-white/70 backdrop-blur-sm border-2 border-orange-300/60 shadow-md"
            activeTabClasses="text-white bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 shadow-xl shadow-orange-400/40 hover:from-orange-700 hover:via-red-700 hover:to-pink-700 border-orange-500/60"
          />

          <div className="mt-8">
            {activeTab === "links" && (
              <div className="space-y-6">
                <SocialLinks
                  socialLinks={profileData.socialLinks}
                  linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-white/80 to-orange-50/80 border-2 border-orange-300/60 rounded-lg text-orange-800 font-bold font-mono shadow-lg transition-all duration-300 backdrop-blur-sm hover:shadow-xl hover:scale-[1.02] hover:bg-gradient-to-r hover:from-orange-50/90 hover:to-yellow-50/90 group"
                  titleClasses="font-black text-xl text-orange-800 mb-6 pl-4 relative drop-shadow-sm font-mono"
                />
                <ContactLinks
                  contactLinks={profileData.contactLinks}
                  linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-white/80 to-pink-50/80 border-2 border-pink-300/60 rounded-lg text-pink-800 font-bold font-mono shadow-lg transition-all duration-300 backdrop-blur-sm hover:shadow-xl hover:scale-[1.02] hover:bg-gradient-to-r hover:from-pink-50/90 hover:to-red-50/90 group"
                  buttonClasses="w-full mt-6 flex items-center justify-center gap-3 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 text-white font-black font-mono px-8 py-4 rounded-lg shadow-xl shadow-orange-400/40 transition-all duration-300 hover:from-orange-700 hover:via-red-700 hover:to-pink-700 hover:shadow-2xl hover:scale-105 transform border-2 border-orange-500"
                  titleClasses="font-black text-xl text-pink-800 mb-6 pl-4 relative drop-shadow-sm font-mono"
                />
              </div>
            )}

            {activeTab === "about" && (
              <div className="space-y-6">
                <ProfileOverview titleClasses="font-black text-xl text-orange-800 mb-6 pl-4 relative drop-shadow-sm font-mono" />
                <ProfileBio
                  bio={profileData.bio}
                  titleClasses="font-black text-xl text-red-800 mb-6 pl-4 relative drop-shadow-sm font-mono"
                  textClasses="text-orange-900 font-mono"
                />
                <ProfileMilestones titleClasses="font-black text-xl text-pink-800 mb-6 pl-4 relative drop-shadow-sm font-mono" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

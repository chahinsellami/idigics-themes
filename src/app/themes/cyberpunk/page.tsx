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

export default function CyberpunkThemePage() {
  const [activeTab, setActiveTab] = useState<"links" | "about">("links");
  const profileData = getThemeProfileData("cyberpunk");

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-cyan-900 flex justify-center items-start py-10 px-4 relative overflow-hidden">
      {/* Cyberpunk grid effect */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent transform skew-y-12"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/10 to-transparent transform -skew-x-12"></div>
      </div>

      {/* Glowing particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-16 w-1 h-1 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(6,182,212,0.8)]"></div>
        <div className="absolute top-32 right-24 w-1 h-1 bg-pink-400 rounded-full animate-pulse delay-300 shadow-[0_0_10px_rgba(236,72,153,0.8)]"></div>
        <div className="absolute bottom-40 left-1/4 w-1 h-1 bg-green-400 rounded-full animate-pulse delay-700 shadow-[0_0_10px_rgba(34,197,94,0.8)]"></div>
        <div className="absolute bottom-56 right-1/3 w-1 h-1 bg-purple-400 rounded-full animate-pulse delay-1000 shadow-[0_0_10px_rgba(168,85,247,0.8)]"></div>
      </div>

      {/* Scan lines effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent animate-pulse"></div>
      </div>

      <div className="bg-gradient-to-br from-black/95 via-gray-900/90 to-cyan-900/95 backdrop-blur-md rounded-none shadow-[0_0_50px_rgba(6,182,212,0.3)] p-8 max-w-3xl w-full text-center border border-cyan-400/50 relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-transparent to-pink-900/20"></div>

        {/* Cyberpunk corner brackets */}
        <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-cyan-400"></div>
        <div className="absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-pink-400"></div>
        <div className="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-green-400"></div>
        <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-purple-400"></div>

        <div className="relative z-10">
          <ProfileHeader
            profileData={profileData}
            imageClasses="w-40 h-40 rounded-none object-cover mb-5 border-2 border-cyan-400 shadow-xl shadow-cyan-400/50 mx-auto transition-transform duration-300 hover:scale-105 filter contrast-[1.2] brightness-[1.1] hue-rotate-[15deg]"
            titleClasses="text-3xl font-black mb-2 bg-gradient-to-r from-cyan-400 via-pink-400 to-green-400 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(6,182,212,0.5)] font-mono tracking-wider"
            textClasses="text-lg text-cyan-300 mb-6 font-bold tracking-widest font-mono uppercase"
          />

          <TabNavigation
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            tabClasses="px-6 py-3 rounded-none font-bold font-mono uppercase tracking-wider transition-all duration-300 text-cyan-300 hover:bg-gradient-to-r hover:from-cyan-900/50 hover:to-pink-900/50 hover:text-cyan-200 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] mr-2 last:mr-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-500/50 bg-black/70 backdrop-blur-sm border border-cyan-400/50 shadow-[0_0_10px_rgba(6,182,212,0.2)]"
            activeTabClasses="text-black bg-gradient-to-r from-cyan-400 via-pink-400 to-green-400 shadow-[0_0_30px_rgba(6,182,212,0.5)] hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] border-cyan-300"
          />

          <div className="mt-8">
            {activeTab === "links" && (
              <div className="space-y-6">
                <SocialLinks
                  socialLinks={profileData.socialLinks}
                  linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-black/80 to-cyan-900/80 border border-cyan-400/50 rounded-none text-cyan-300 font-bold font-mono uppercase tracking-wide shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all duration-300 backdrop-blur-sm hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:scale-[1.02] hover:bg-gradient-to-r hover:from-cyan-900/50 hover:to-pink-900/50 group"
                  titleClasses="font-black text-xl text-cyan-400 mb-6 pl-4 relative drop-shadow-[0_0_10px_rgba(6,182,212,0.5)] font-mono uppercase tracking-wider"
                />
                <ContactLinks
                  contactLinks={profileData.contactLinks}
                  linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-black/80 to-pink-900/80 border border-pink-400/50 rounded-none text-pink-300 font-bold font-mono uppercase tracking-wide shadow-[0_0_20px_rgba(236,72,153,0.2)] transition-all duration-300 backdrop-blur-sm hover:shadow-[0_0_30px_rgba(236,72,153,0.4)] hover:scale-[1.02] hover:bg-gradient-to-r hover:from-pink-900/50 hover:to-green-900/50 group"
                  buttonClasses="w-full mt-6 flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-500 via-pink-500 to-green-500 text-black font-black font-mono uppercase tracking-widest px-8 py-4 rounded-none shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] hover:scale-105 transform border border-cyan-400"
                  titleClasses="font-black text-xl text-pink-400 mb-6 pl-4 relative drop-shadow-[0_0_10px_rgba(236,72,153,0.5)] font-mono uppercase tracking-wider"
                />
              </div>
            )}

            {activeTab === "about" && (
              <div className="space-y-6">
                <ProfileOverview titleClasses="font-black text-xl text-cyan-400 mb-6 pl-4 relative drop-shadow-[0_0_10px_rgba(6,182,212,0.5)] font-mono uppercase tracking-wider" />
                <ProfileBio
                  bio={profileData.bio}
                  titleClasses="font-black text-xl text-pink-400 mb-6 pl-4 relative drop-shadow-[0_0_10px_rgba(236,72,153,0.5)] font-mono uppercase tracking-wider"
                  textClasses="text-cyan-200 font-mono"
                />
                <ProfileMilestones titleClasses="font-black text-xl text-green-400 mb-6 pl-4 relative drop-shadow-[0_0_10px_rgba(34,197,94,0.5)] font-mono uppercase tracking-wider" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

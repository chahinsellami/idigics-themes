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

export default function AuroraThemePage() {
  const [activeTab, setActiveTab] = useState<"links" | "about">("links");
  const profileData = getThemeProfileData("aurora");

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-900 via-purple-800 to-pink-700 flex justify-center items-start py-10 px-4 relative overflow-hidden">
      {/* Aurora effect */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-r from-green-400/20 via-blue-500/20 to-purple-600/20 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-full h-96 bg-gradient-to-l from-pink-400/20 via-violet-500/20 to-cyan-600/20 animate-pulse delay-1000"></div>
      </div>

      <div className="bg-black/80 backdrop-blur-md rounded-2xl shadow-2xl shadow-purple-500/20 p-8 max-w-3xl w-full text-center border border-purple-400/30 relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-transparent to-pink-900/30 rounded-2xl"></div>
        <div className="relative z-10">
          <ProfileHeader
            profileData={profileData}
            imageClasses="w-40 h-40 rounded-full object-cover mb-5 border-6 border-purple-400 shadow-xl shadow-purple-400/50 mx-auto transition-transform duration-300 hover:scale-105"
            titleClasses="text-3xl font-bold mb-2 bg-gradient-to-r from-purple-400 via-pink-400 to-violet-400 bg-clip-text text-transparent drop-shadow-lg drop-shadow-purple-400/50"
            textClasses="text-lg text-purple-200 font-medium drop-shadow-sm"
          />

          <TabNavigation
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            tabClasses="px-7 py-3 rounded-lg font-semibold transition-all duration-300 text-purple-300 hover:-translate-y-1 bg-purple-900/50 backdrop-blur-sm border border-purple-400/30"
            activeTabClasses="text-white bg-gradient-to-r from-purple-600 via-violet-600 to-pink-600 shadow-lg shadow-purple-500/50"
          />

          {activeTab === "links" && (
            <>
              <SocialLinks
                socialLinks={profileData.socialLinks}
                linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-900/60 via-violet-900/60 to-pink-900/60 border border-purple-400/40 rounded-xl text-purple-200 font-semibold shadow-lg shadow-purple-500/20 transition-all duration-300 backdrop-blur-sm hover:-translate-y-1 hover:shadow-xl hover:border-purple-300"
                titleClasses="font-bold text-xl text-purple-300 mb-6 pl-4 relative drop-shadow-sm"
              />
              <ContactLinks
                contactLinks={profileData.contactLinks}
                linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-900/60 via-violet-900/60 to-pink-900/60 border border-purple-400/40 rounded-xl text-purple-200 font-semibold shadow-lg shadow-purple-500/20 transition-all duration-300 backdrop-blur-sm hover:-translate-y-1 hover:shadow-xl hover:border-purple-300"
                buttonClasses="w-full mt-6 flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 via-violet-600 to-pink-600 text-white font-bold px-6 py-4 rounded-xl shadow-xl shadow-purple-500/50 transition-all duration-300"
                titleClasses="font-bold text-xl text-purple-300 mb-6 pl-4 relative drop-shadow-sm"
              />
            </>
          )}

          {activeTab === "about" && (
            <>
              <ProfileOverview titleClasses="font-bold text-xl text-purple-300 mb-6 pl-4 relative drop-shadow-sm" />
              <ProfileBio
                bio={profileData.bio}
                titleClasses="font-bold text-xl text-purple-300 mb-6 pl-4 relative drop-shadow-sm"
                textClasses="text-purple-200 text-base leading-relaxed"
              />
              <ProfileMilestones titleClasses="font-bold text-xl text-purple-300 mb-6 pl-4 relative drop-shadow-sm" />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

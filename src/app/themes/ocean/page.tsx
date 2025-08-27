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

export default function OceanThemePage() {
  const [activeTab, setActiveTab] = useState<"links" | "about">("links");
  const profileData = getThemeProfileData("ocean");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-teal-800 to-cyan-700 flex justify-center items-start py-10 px-4 relative overflow-hidden">
      {/* Floating bubbles effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-4 h-4 bg-cyan-300/30 rounded-full animate-bounce"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-blue-300/30 rounded-full animate-bounce delay-500"></div>
        <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-teal-300/30 rounded-full animate-bounce delay-1000"></div>
        <div className="absolute bottom-60 right-1/3 w-5 h-5 bg-cyan-400/30 rounded-full animate-bounce delay-700"></div>
      </div>

      <div className="bg-blue-900/90 backdrop-blur-md rounded-2xl shadow-2xl shadow-cyan-500/20 p-8 max-w-3xl w-full text-center border border-cyan-400/40 relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-800/20 via-transparent to-teal-800/20 rounded-2xl"></div>
        <div className="relative z-10">
          <ProfileHeader
            profileData={profileData}
            imageClasses="w-40 h-40 rounded-full object-cover mb-5 border-6 border-cyan-400 shadow-xl shadow-cyan-400/50 mx-auto transition-transform duration-300 hover:scale-105"
            titleClasses="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent drop-shadow-lg drop-shadow-cyan-400/50"
            textClasses="text-lg text-cyan-200 font-medium drop-shadow-sm"
          />

          <TabNavigation
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            tabClasses="px-7 py-3 rounded-lg font-semibold transition-all duration-300 text-cyan-300 hover:-translate-y-1 bg-cyan-900/50 backdrop-blur-sm border border-cyan-400/30"
            activeTabClasses="text-white bg-gradient-to-r from-cyan-600 to-teal-600 shadow-lg shadow-cyan-500/50"
          />

          {activeTab === "links" && (
            <>
              <SocialLinks
                socialLinks={profileData.socialLinks}
                linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-cyan-900/60 to-teal-900/60 border border-cyan-400/40 rounded-xl text-cyan-200 font-semibold shadow-lg shadow-cyan-500/20 transition-all duration-300 backdrop-blur-sm hover:-translate-y-1 hover:shadow-xl hover:border-cyan-300"
                titleClasses="font-bold text-xl text-cyan-300 mb-6 pl-4 relative drop-shadow-sm"
              />
              <ContactLinks
                contactLinks={profileData.contactLinks}
                linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-cyan-900/60 to-teal-900/60 border border-cyan-400/40 rounded-xl text-cyan-200 font-semibold shadow-lg shadow-cyan-500/20 transition-all duration-300 backdrop-blur-sm hover:-translate-y-1 hover:shadow-xl hover:border-cyan-300"
                buttonClasses="w-full mt-6 flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-600 to-teal-600 text-white font-bold px-6 py-4 rounded-xl shadow-xl shadow-cyan-500/50 transition-all duration-300"
                titleClasses="font-bold text-xl text-cyan-300 mb-6 pl-4 relative drop-shadow-sm"
              />
            </>
          )}

          {activeTab === "about" && (
            <>
              <ProfileOverview titleClasses="font-bold text-xl text-cyan-300 mb-6 pl-4 relative drop-shadow-sm" />
              <ProfileBio
                bio={profileData.bio}
                titleClasses="font-bold text-xl text-cyan-300 mb-6 pl-4 relative drop-shadow-sm"
                textClasses="text-cyan-200 text-base leading-relaxed"
              />
              <ProfileMilestones titleClasses="font-bold text-xl text-cyan-300 mb-6 pl-4 relative drop-shadow-sm" />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

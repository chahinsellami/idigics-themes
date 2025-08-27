"use client";

import { useState } from "react";
import { defaultProfileData } from "../../../data/profileData";
import ProfileHeader from "../../../components/profile/ProfileHeader";
import TabNavigation from "../../../components/profile/TabNavigation";
import SocialLinks from "../../../components/profile/SocialLinks";
import ContactLinks from "../../../components/profile/ContactLinks";
import ProfileOverview from "../../../components/profile/ProfileOverview";
import ProfileBio from "../../../components/profile/ProfileBio";
import ProfileMilestones from "../../../components/profile/ProfileMilestones";

export default function LavaThemePage() {
  const [activeTab, setActiveTab] = useState<"links" | "about">("links");

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-orange-800 to-yellow-700 flex justify-center items-start py-10 px-4">
      <div className="bg-gray-900/95 backdrop-blur-sm rounded-2xl shadow-2xl shadow-red-500/20 p-8 max-w-3xl w-full text-center border border-red-500/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-800/20 via-transparent to-orange-700/20 rounded-2xl"></div>
        <div className="relative z-10">
          <ProfileHeader
            profileData={defaultProfileData}
            imageClasses="w-40 h-40 rounded-full object-cover mb-5 border-6 border-red-400 shadow-xl shadow-red-400/50 mx-auto transition-transform duration-300 hover:scale-105"
            titleClasses="text-3xl font-bold mb-2 bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent drop-shadow-lg drop-shadow-red-400/50"
            textClasses="text-lg text-red-300 font-medium drop-shadow-sm"
          />

          <TabNavigation
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            tabClasses="px-7 py-3 rounded-lg font-semibold transition-all duration-300 text-red-300 hover:-translate-y-1 bg-red-900/50 backdrop-blur-sm border border-red-400/30"
            activeTabClasses="text-white bg-gradient-to-r from-red-600 to-orange-600 shadow-lg shadow-red-500/50"
          />

          {activeTab === "links" && (
            <>
              <SocialLinks
                socialLinks={defaultProfileData.socialLinks}
                linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-red-900/60 to-orange-900/60 border border-red-400/40 rounded-xl text-red-200 font-semibold shadow-lg shadow-red-500/20 transition-all duration-300 backdrop-blur-sm hover:-translate-y-1 hover:shadow-xl hover:border-red-300"
                titleClasses="font-bold text-xl text-red-300 mb-6 pl-4 relative drop-shadow-sm"
              />
              <ContactLinks
                contactLinks={defaultProfileData.contactLinks}
                linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-red-900/60 to-orange-900/60 border border-red-400/40 rounded-xl text-red-200 font-semibold shadow-lg shadow-red-500/20 transition-all duration-300 backdrop-blur-sm hover:-translate-y-1 hover:shadow-xl hover:border-red-300"
                buttonClasses="w-full mt-6 flex items-center justify-center gap-3 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold px-6 py-4 rounded-xl shadow-xl shadow-red-500/50 transition-all duration-300"
                titleClasses="font-bold text-xl text-red-300 mb-6 pl-4 relative drop-shadow-sm"
              />
            </>
          )}

          {activeTab === "about" && (
            <>
              <ProfileOverview titleClasses="font-bold text-xl text-red-300 mb-6 pl-4 relative drop-shadow-sm" />
              <ProfileBio
                bio={defaultProfileData.bio}
                titleClasses="font-bold text-xl text-red-300 mb-6 pl-4 relative drop-shadow-sm"
                textClasses="text-red-200 text-base leading-relaxed"
              />
              <ProfileMilestones titleClasses="font-bold text-xl text-red-300 mb-6 pl-4 relative drop-shadow-sm" />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

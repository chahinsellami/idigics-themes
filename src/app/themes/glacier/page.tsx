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

export default function GlacierThemePage() {
  const [activeTab, setActiveTab] = useState<"links" | "about">("links");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-slate-100 flex justify-center items-start py-10 px-4">
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 max-w-3xl w-full text-center border border-blue-200/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/30 via-transparent to-cyan-100/30 rounded-2xl"></div>
        <div className="relative z-10">
          <ProfileHeader
            profileData={defaultProfileData}
            imageClasses="w-40 h-40 rounded-full object-cover mb-5 border-6 border-blue-200 shadow-xl mx-auto transition-transform duration-300 hover:scale-105"
            titleClasses="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-800 to-cyan-700 bg-clip-text text-transparent drop-shadow-lg"
            textClasses="text-lg text-blue-700 font-medium drop-shadow-sm"
          />

          <TabNavigation
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            tabClasses="px-7 py-3 rounded-lg font-semibold transition-all duration-300 text-blue-700 hover:-translate-y-1 bg-blue-50/80 backdrop-blur-sm border border-blue-200/50"
            activeTabClasses="text-white bg-gradient-to-r from-blue-600 to-cyan-600 shadow-lg border-blue-400"
          />

          {activeTab === "links" && (
            <>
              <SocialLinks
                socialLinks={defaultProfileData.socialLinks}
                linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50/90 to-cyan-50/90 border border-blue-200/60 rounded-xl text-blue-800 font-semibold shadow-lg transition-all duration-300 backdrop-blur-sm hover:-translate-y-1 hover:shadow-xl hover:border-blue-300"
                titleClasses="font-bold text-xl text-blue-800 mb-6 pl-4 relative drop-shadow-sm"
              />
              <ContactLinks
                contactLinks={defaultProfileData.contactLinks}
                linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50/90 to-cyan-50/90 border border-blue-200/60 rounded-xl text-blue-800 font-semibold shadow-lg transition-all duration-300 backdrop-blur-sm hover:-translate-y-1 hover:shadow-xl hover:border-blue-300"
                buttonClasses="w-full mt-6 flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold px-6 py-4 rounded-xl shadow-xl transition-all duration-300"
                titleClasses="font-bold text-xl text-blue-800 mb-6 pl-4 relative drop-shadow-sm"
              />
            </>
          )}

          {activeTab === "about" && (
            <>
              <ProfileOverview titleClasses="font-bold text-xl text-blue-800 mb-6 pl-4 relative drop-shadow-sm" />
              <ProfileBio
                bio={defaultProfileData.bio}
                titleClasses="font-bold text-xl text-blue-800 mb-6 pl-4 relative drop-shadow-sm"
                textClasses="text-blue-700 text-base leading-relaxed"
              />
              <ProfileMilestones titleClasses="font-bold text-xl text-blue-800 mb-6 pl-4 relative drop-shadow-sm" />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

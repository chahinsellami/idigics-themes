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

export default function SkyThemePage() {
  const [activeTab, setActiveTab] = useState<"links" | "about">("links");
  const profileData = getThemeProfileData("sky");

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-100 flex justify-center items-start py-10 px-4 relative overflow-hidden">
      {/* Cloud effects */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-10 left-10 w-32 h-16 bg-white/60 rounded-full blur-lg"></div>
        <div className="absolute top-20 right-20 w-48 h-24 bg-white/50 rounded-full blur-lg"></div>
        <div className="absolute top-40 left-1/3 w-40 h-20 bg-white/40 rounded-full blur-lg"></div>
        <div className="absolute bottom-32 right-1/4 w-36 h-18 bg-white/50 rounded-full blur-lg"></div>
      </div>

      {/* Floating cloud particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-16 left-20 w-3 h-3 bg-white/60 rounded-full animate-bounce"></div>
        <div className="absolute top-28 right-32 w-2 h-2 bg-sky-200/60 rounded-full animate-bounce delay-300"></div>
        <div className="absolute bottom-44 left-1/4 w-2 h-2 bg-blue-200/60 rounded-full animate-bounce delay-700"></div>
        <div className="absolute bottom-60 right-1/3 w-3 h-3 bg-cyan-200/60 rounded-full animate-bounce delay-1000"></div>
      </div>

      <div className="bg-gradient-to-br from-white/95 via-sky-50/90 to-blue-50/95 backdrop-blur-md rounded-2xl shadow-2xl shadow-sky-200/40 p-8 max-w-3xl w-full text-center border border-sky-200/50 relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-100/20 via-transparent to-blue-100/20 rounded-2xl"></div>
        <div className="relative z-10">
          <ProfileHeader
            profileData={profileData}
            imageClasses="w-40 h-40 rounded-full object-cover mb-5 border-6 border-sky-400 shadow-xl shadow-sky-300/50 mx-auto transition-transform duration-300 hover:scale-105"
            titleClasses="text-3xl font-bold mb-2 bg-gradient-to-r from-sky-700 via-blue-600 to-cyan-700 bg-clip-text text-transparent drop-shadow-lg"
            textClasses="text-lg text-sky-700 mb-6 font-medium tracking-wide"
          />

          <TabNavigation
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            tabClasses="px-6 py-3 rounded-lg font-semibold transition-all duration-300 text-sky-700 hover:bg-gradient-to-r hover:from-sky-100 hover:to-blue-100 hover:text-sky-800 hover:shadow-lg mr-2 last:mr-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500/50 bg-white/70 backdrop-blur-sm border border-sky-200/60 shadow-md"
            activeTabClasses="text-white bg-gradient-to-r from-sky-600 via-blue-600 to-cyan-600 shadow-xl shadow-sky-400/40 hover:from-sky-700 hover:via-blue-700 hover:to-cyan-700 border-sky-500/60"
          />

          <div className="mt-8">
            {activeTab === "links" && (
              <div className="space-y-6">
                <SocialLinks
                  socialLinks={profileData.socialLinks}
                  linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-white/80 to-sky-50/80 border border-sky-200/60 rounded-xl text-sky-800 font-semibold shadow-lg transition-all duration-300 backdrop-blur-sm hover:shadow-xl hover:scale-[1.02] hover:bg-gradient-to-r hover:from-sky-50/90 hover:to-blue-50/90 group"
                  titleClasses="font-bold text-xl text-sky-800 mb-6 pl-4 relative drop-shadow-sm"
                />
                <ContactLinks
                  contactLinks={profileData.contactLinks}
                  linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-white/80 to-blue-50/80 border border-blue-200/60 rounded-xl text-blue-800 font-semibold shadow-lg transition-all duration-300 backdrop-blur-sm hover:shadow-xl hover:scale-[1.02] hover:bg-gradient-to-r hover:from-blue-50/90 hover:to-cyan-50/90 group"
                  buttonClasses="w-full mt-6 flex items-center justify-center gap-3 bg-gradient-to-r from-sky-600 via-blue-600 to-cyan-600 text-white font-bold px-8 py-4 rounded-xl shadow-xl shadow-sky-400/40 transition-all duration-300 hover:from-sky-700 hover:via-blue-700 hover:to-cyan-700 hover:shadow-2xl hover:scale-105 transform"
                  titleClasses="font-bold text-xl text-blue-800 mb-6 pl-4 relative drop-shadow-sm"
                />
              </div>
            )}

            {activeTab === "about" && (
              <div className="space-y-6">
                <ProfileOverview titleClasses="font-bold text-xl text-sky-800 mb-6 pl-4 relative drop-shadow-sm" />
                <ProfileBio
                  bio={profileData.bio}
                  titleClasses="font-bold text-xl text-blue-800 mb-6 pl-4 relative drop-shadow-sm"
                  textClasses="text-sky-900"
                />
                <ProfileMilestones titleClasses="font-bold text-xl text-cyan-800 mb-6 pl-4 relative drop-shadow-sm" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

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

export default function DesertThemePage() {
  const [activeTab, setActiveTab] = useState<"links" | "about">("links");
  const profileData = getThemeProfileData("desert");

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-100 via-orange-50 to-yellow-100 flex justify-center items-start py-10 px-4 relative overflow-hidden">
      {/* Desert sand dunes effect */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-orange-200/50 via-amber-100/30 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-3/4 h-48 bg-gradient-to-tl from-yellow-200/40 via-orange-100/20 to-transparent"></div>
        <div className="absolute bottom-0 left-1/4 w-1/2 h-56 bg-gradient-to-t from-amber-200/30 via-yellow-100/20 to-transparent"></div>
      </div>

      {/* Floating sand particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-16 w-2 h-2 bg-amber-300/40 rounded-full animate-pulse"></div>
        <div className="absolute top-32 right-24 w-1 h-1 bg-orange-300/40 rounded-full animate-pulse delay-300"></div>
        <div className="absolute bottom-40 left-1/3 w-1 h-1 bg-yellow-300/40 rounded-full animate-pulse delay-700"></div>
        <div className="absolute bottom-56 right-1/4 w-2 h-2 bg-amber-400/40 rounded-full animate-pulse delay-1000"></div>
      </div>

      <div className="bg-gradient-to-br from-orange-50/90 via-amber-50/85 to-yellow-50/90 backdrop-blur-md rounded-2xl shadow-2xl shadow-orange-200/40 p-8 max-w-3xl w-full text-center border border-orange-200/50 relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-100/20 via-transparent to-orange-100/20 rounded-2xl"></div>
        <div className="relative z-10">
          <ProfileHeader
            profileData={profileData}
            imageClasses="w-40 h-40 rounded-full object-cover mb-5 border-6 border-amber-400 shadow-xl shadow-amber-300/50 mx-auto transition-transform duration-300 hover:scale-105"
            titleClasses="text-3xl font-bold mb-2 bg-gradient-to-r from-amber-700 via-orange-600 to-yellow-700 bg-clip-text text-transparent drop-shadow-lg"
            textClasses="text-lg text-amber-700 mb-6 font-medium tracking-wide"
          />

          <TabNavigation
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            tabClasses="px-6 py-3 rounded-lg font-semibold transition-all duration-300 text-amber-700 hover:bg-gradient-to-r hover:from-amber-100 hover:to-orange-100 hover:text-amber-800 hover:shadow-lg mr-2 last:mr-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500/50 bg-white/70 backdrop-blur-sm border border-amber-200/60 shadow-md"
            activeTabClasses="text-white bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 shadow-xl shadow-amber-400/40 hover:from-amber-700 hover:via-orange-700 hover:to-yellow-700 border-amber-500/60"
          />

          <div className="mt-8">
            {activeTab === "links" && (
              <div className="space-y-6">
                <SocialLinks
                  socialLinks={profileData.socialLinks}
                  linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-white/80 to-amber-50/80 border border-amber-200/60 rounded-xl text-amber-800 font-semibold shadow-lg transition-all duration-300 backdrop-blur-sm hover:shadow-xl hover:scale-[1.02] hover:bg-gradient-to-r hover:from-amber-50/90 hover:to-orange-50/90 group"
                  titleClasses="font-bold text-xl text-amber-800 mb-6 pl-4 relative drop-shadow-sm"
                />
                <ContactLinks
                  contactLinks={profileData.contactLinks}
                  linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-white/80 to-orange-50/80 border border-orange-200/60 rounded-xl text-orange-800 font-semibold shadow-lg transition-all duration-300 backdrop-blur-sm hover:shadow-xl hover:scale-[1.02] hover:bg-gradient-to-r hover:from-orange-50/90 hover:to-yellow-50/90 group"
                  buttonClasses="w-full mt-6 flex items-center justify-center gap-3 bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 text-white font-bold px-8 py-4 rounded-xl shadow-xl shadow-amber-400/40 transition-all duration-300 hover:from-amber-700 hover:via-orange-700 hover:to-yellow-700 hover:shadow-2xl hover:scale-105 transform"
                  titleClasses="font-bold text-xl text-orange-800 mb-6 pl-4 relative drop-shadow-sm"
                />
              </div>
            )}

            {activeTab === "about" && (
              <div className="space-y-6">
                <ProfileOverview titleClasses="font-bold text-xl text-amber-800 mb-6 pl-4 relative drop-shadow-sm" />
                <ProfileBio
                  bio={profileData.bio}
                  titleClasses="font-bold text-xl text-orange-800 mb-6 pl-4 relative drop-shadow-sm"
                  textClasses="text-amber-900"
                />
                <ProfileMilestones titleClasses="font-bold text-xl text-yellow-800 mb-6 pl-4 relative drop-shadow-sm" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

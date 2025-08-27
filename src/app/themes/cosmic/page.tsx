"use client";

import { useState } from "react";
import { getThemeProfileData } from "../../../data/profileData";
import TabNavigation from "../../../components/profile/TabNavigation";
import SocialLinks from "../../../components/profile/SocialLinks";
import ContactLinks from "../../../components/profile/ContactLinks";
import ProfileOverview from "../../../components/profile/ProfileOverview";
import ProfileBio from "../../../components/profile/ProfileBio";
import ProfileMilestones from "../../../components/profile/ProfileMilestones";

export default function CosmicThemePage() {
  const [activeTab, setActiveTab] = useState<"links" | "about">("links");
  const profileData = getThemeProfileData("cosmic");

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Profile Container */}
        <div className="relative bg-gray-900/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-purple-500/40 overflow-hidden">
          {/* Cover Photo */}
          <div className="h-32 sm:h-48 bg-gradient-to-r from-purple-600 to-pink-600" />

          <div className="relative">
            {/* Profile section */}
            <div className="px-6 pb-6 text-center">
              <div className="flex flex-col items-center -mt-16 sm:-mt-20">
                {/* Profile picture */}
                <div className="flex-shrink-0 relative">
                  <img
                    src={profileData.profilePicUrl}
                    alt={`${profileData.firstName} ${profileData.lastName}`}
                    className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-6 border-purple-400 shadow-xl transition-transform duration-300 hover:scale-105"
                  />
                </div>

                {/* Profile info */}
                <div className="mt-4">
                  <h1 className="text-2xl sm:text-3xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {profileData.firstName} {profileData.lastName}
                  </h1>
                  <p className="text-lg text-purple-200 font-medium mb-6">
                    {profileData.occupation}
                  </p>
                </div>
              </div>

              {/* Tab navigation */}
              <div className="flex justify-center mb-8">
                <TabNavigation
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                  tabClasses="px-6 py-3 mx-2 rounded-lg font-semibold transition-all duration-300 text-purple-300 hover:-translate-y-1 bg-purple-900/50 backdrop-blur-sm"
                  activeTabClasses="text-white bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg"
                />
              </div>

              {/* Content sections */}
              <div className="space-y-6">
                {activeTab === "links" && (
                  <div className="space-y-6">
                    <div className="bg-gray-800/90 rounded-xl p-6 shadow-lg border border-purple-500/40">
                      <SocialLinks
                        socialLinks={profileData.socialLinks}
                        linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-900/60 to-pink-900/60 border border-transparent rounded-xl text-purple-100 font-semibold shadow-lg transition-all duration-300 backdrop-blur-sm hover:-translate-y-1 hover:shadow-xl hover:border-purple-400"
                        titleClasses="font-bold text-xl text-purple-200 mb-6 text-center"
                      />
                    </div>

                    <div className="bg-gray-800/90 rounded-xl p-6 shadow-lg border border-purple-500/40">
                      <ContactLinks
                        contactLinks={profileData.contactLinks}
                        linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-900/60 to-pink-900/60 border border-transparent rounded-xl text-purple-100 font-semibold shadow-lg transition-all duration-300 backdrop-blur-sm hover:-translate-y-1 hover:shadow-xl hover:border-purple-400"
                        buttonClasses="w-full mt-6 flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold px-6 py-4 rounded-xl shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                        titleClasses="font-bold text-xl text-purple-200 mb-6 text-center"
                      />
                    </div>
                  </div>
                )}

                {activeTab === "about" && (
                  <div className="space-y-6">
                    <div className="bg-gray-800/90 rounded-xl p-6 shadow-lg border border-purple-500/40">
                      <ProfileOverview titleClasses="font-bold text-xl text-purple-200 mb-6 text-center" />
                    </div>

                    <div className="bg-gray-800/90 rounded-xl p-6 shadow-lg border border-purple-500/40">
                      <ProfileBio
                        bio={profileData.bio}
                        titleClasses="font-bold text-xl text-purple-200 mb-6 text-center"
                        textClasses="text-purple-100 leading-relaxed"
                      />
                    </div>

                    <div className="bg-gray-800/90 rounded-xl p-6 shadow-lg border border-purple-500/40">
                      <ProfileMilestones titleClasses="font-bold text-xl text-purple-200 mb-6 text-center" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

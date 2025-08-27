"use client";

import { useState } from "react";
import { getThemeProfileData } from "../../../data/profileData";
import TabNavigation from "../../../components/profile/TabNavigation";
import SocialLinks from "../../../components/profile/SocialLinks";
import ContactLinks from "../../../components/profile/ContactLinks";
import ProfileOverview from "../../../components/profile/ProfileOverview";
import ProfileBio from "../../../components/profile/ProfileBio";
import ProfileMilestones from "../../../components/profile/ProfileMilestones";

export default function ForestThemePage() {
  const [activeTab, setActiveTab] = useState<"links" | "about">("links");
  const profileData = getThemeProfileData("forest");

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 via-emerald-500 to-teal-600 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Profile Container */}
        <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-green-200 overflow-hidden">
          {/* Cover Photo */}
          <div className="h-32 sm:h-48 bg-gradient-to-r from-green-600 to-emerald-600" />

          <div className="relative">
            {/* Profile section */}
            <div className="px-6 pb-6 text-center">
              <div className="flex flex-col items-center -mt-16 sm:-mt-20">
                {/* Profile picture */}
                <div className="flex-shrink-0 relative">
                  <img
                    src={profileData.profilePicUrl}
                    alt={`${profileData.firstName} ${profileData.lastName}`}
                    className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-6 border-green-400 shadow-xl transition-transform duration-300 hover:scale-105"
                  />
                </div>

                {/* Profile info */}
                <div className="mt-4">
                  <h1 className="text-2xl sm:text-3xl font-bold mb-2 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    {profileData.firstName} {profileData.lastName}
                  </h1>
                  <p className="text-lg text-green-700 font-medium mb-6">
                    {profileData.occupation}
                  </p>
                </div>
              </div>

              {/* Tab navigation */}
              <div className="flex justify-center mb-8">
                <TabNavigation
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                  tabClasses="px-6 py-3 mx-2 rounded-lg font-semibold transition-all duration-300 text-green-600 hover:-translate-y-1 bg-green-50/80 backdrop-blur-sm"
                  activeTabClasses="text-white bg-gradient-to-r from-green-600 to-emerald-600 shadow-lg"
                />
              </div>

              {/* Content sections */}
              <div className="space-y-6">
                {activeTab === "links" && (
                  <div className="space-y-6">
                    <div className="bg-white/90 rounded-xl p-6 shadow-lg border border-green-200">
                      <SocialLinks
                        socialLinks={profileData.socialLinks}
                        linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50/90 to-emerald-50/90 border border-transparent rounded-xl text-green-700 font-semibold shadow-lg transition-all duration-300 backdrop-blur-sm hover:-translate-y-1 hover:shadow-xl hover:border-green-300"
                        titleClasses="font-bold text-xl text-green-600 mb-6 text-center"
                      />
                    </div>

                    <div className="bg-white/90 rounded-xl p-6 shadow-lg border border-green-200">
                      <ContactLinks
                        contactLinks={profileData.contactLinks}
                        linkClasses="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50/90 to-emerald-50/90 border border-transparent rounded-xl text-green-700 font-semibold shadow-lg transition-all duration-300 backdrop-blur-sm hover:-translate-y-1 hover:shadow-xl hover:border-green-300"
                        buttonClasses="w-full mt-6 flex items-center justify-center gap-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold px-6 py-4 rounded-xl shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                        titleClasses="font-bold text-xl text-green-600 mb-6 text-center"
                      />
                    </div>
                  </div>
                )}

                {activeTab === "about" && (
                  <div className="space-y-6">
                    <div className="bg-white/90 rounded-xl p-6 shadow-lg border border-green-200">
                      <ProfileOverview titleClasses="font-bold text-xl text-green-600 mb-6 text-center" />
                    </div>

                    <div className="bg-white/90 rounded-xl p-6 shadow-lg border border-green-200">
                      <ProfileBio
                        bio={profileData.bio}
                        titleClasses="font-bold text-xl text-green-600 mb-6 text-center"
                        textClasses="text-green-700 leading-relaxed"
                      />
                    </div>

                    <div className="bg-white/90 rounded-xl p-6 shadow-lg border border-green-200">
                      <ProfileMilestones titleClasses="font-bold text-xl text-green-600 mb-6 text-center" />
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

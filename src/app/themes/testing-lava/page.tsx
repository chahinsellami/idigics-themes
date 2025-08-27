"use client";

import { useState } from "react";
import { defaultProfileData } from "../../../data/profileData";
import TabNavigation from "../../../components/profile/TabNavigation";
import SocialLinks from "../../../components/profile/SocialLinks";
import ContactLinks from "../../../components/profile/ContactLinks";
import ProfileOverview from "../../../components/profile/ProfileOverview";
import ProfileBio from "../../../components/profile/ProfileBio";
import ProfileMilestones from "../../../components/profile/ProfileMilestones";

export default function TestingLavaThemePage() {
  const [activeTab, setActiveTab] = useState<"links" | "about">("links");

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Lava-themed background with multiple layers */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat filter blur-lg scale-110"
        style={{
          backgroundImage: `url('/x0jrus041ea71.png')`,
        }}
      />
      <div className="fixed inset-0 bg-gradient-to-br from-red-900/70 via-orange-800/60 to-yellow-700/60" />
      <div className="fixed inset-0 bg-gradient-to-t from-red-800/40 to-transparent" />

      {/* Floating elements for depth - Lava themed */}
      <div className="fixed top-20 left-10 w-32 h-32 bg-red-500/20 rounded-full blur-xl animate-pulse shadow-[0_0_50px_rgba(239,68,68,0.4)]" />
      <div className="fixed bottom-20 right-20 w-48 h-48 bg-orange-500/20 rounded-full blur-2xl animate-pulse delay-1000 shadow-[0_0_80px_rgba(251,146,60,0.4)]" />
      <div className="fixed top-1/2 left-1/4 w-24 h-24 bg-yellow-500/20 rounded-full blur-lg animate-pulse delay-500 shadow-[0_0_40px_rgba(234,179,8,0.4)]" />

      {/* Main content with enhanced depth */}
      <div className="relative z-10 min-h-screen flex justify-center items-start py-8 px-4">
        <div className="bg-gray-900/90 backdrop-blur-xl rounded-3xl shadow-[0_25px_60px_-12px_rgba(0,0,0,0.6),0_0_50px_rgba(239,68,68,0.2)] p-8 max-w-4xl w-full border border-red-500/50 relative overflow-hidden transition-all duration-500">
          {/* Layered background effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-800/20 via-transparent to-orange-700/15 rounded-3xl" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-radial from-red-400/15 via-transparent to-transparent" />

          {/* Enhanced cover photo with depth */}
          <div
            className="absolute top-0 left-0 right-0 h-72 bg-cover bg-center bg-no-repeat rounded-t-3xl shadow-inner"
            style={{
              backgroundImage: `url('/x0jrus041ea71.png')`,
              maskImage:
                "linear-gradient(to bottom, black 60%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 60%, transparent 100%)",
            }}
          />
          <div className="absolute top-0 left-0 right-0 h-72 bg-gradient-to-b from-transparent via-transparent to-gray-900/90 rounded-t-3xl" />
          <div className="absolute top-0 left-0 right-0 h-72 border-4 border-red-500/60 rounded-t-3xl shadow-[inset_0_0_30px_rgba(239,68,68,0.3),0_0_20px_rgba(239,68,68,0.2)]" />

          <div className="relative z-20">
            {/* Enhanced profile section with depth */}
            <div className="pt-44 pb-8">
              <div className="flex items-start justify-between mb-10">
                <div className="flex flex-col items-start gap-6">
                  {/* Enhanced profile picture with multiple shadow layers */}
                  <div className="flex-shrink-0 relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-orange-500 rounded-full blur-lg opacity-50 group-hover:opacity-70 transition-opacity duration-300 shadow-[0_0_40px_rgba(239,68,68,0.5)]" />
                    <img
                      src={defaultProfileData.profilePicUrl}
                      alt={`${defaultProfileData.firstName} ${defaultProfileData.lastName}`}
                      className="relative w-44 h-44 rounded-full object-cover border-6 border-red-400 shadow-[0_20px_40px_rgba(0,0,0,0.6),0_0_30px_rgba(239,68,68,0.4)] transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_25px_50px_rgba(0,0,0,0.7),0_0_40px_rgba(239,68,68,0.5)]"
                    />
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-r from-orange-400 to-red-500 rounded-full border-4 border-gray-900 flex items-center justify-center shadow-[0_0_20px_rgba(251,146,60,0.6)]">
                      <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                    </div>
                  </div>

                  {/* Enhanced profile info moved below picture */}
                  <div className="text-left">
                    <h1 className="text-5xl font-black mb-3 bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]">
                      {defaultProfileData.firstName}{" "}
                      {defaultProfileData.lastName}
                    </h1>
                    <p className="text-2xl text-red-300 font-semibold tracking-wide drop-shadow-[0_0_5px_rgba(239,68,68,0.3)]">
                      {defaultProfileData.occupation}
                    </p>
                  </div>
                </div>

                {/* Tab navigation buttons only */}
                <div className="flex-shrink-0 mt-12">
                  <TabNavigation
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    tabClasses="px-8 py-4 rounded-xl font-bold transition-all duration-300 text-red-300 hover:bg-gradient-to-r hover:from-red-800/70 hover:to-orange-800/70 hover:text-red-200 hover:shadow-[0_0_20px_rgba(239,68,68,0.3)] mr-2 last:mr-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500/50 bg-red-900/70 backdrop-blur-md border border-red-400/50 shadow-[0_8px_32px_rgba(0,0,0,0.4),0_0_10px_rgba(239,68,68,0.2)]"
                    activeTabClasses="text-white bg-gradient-to-r from-red-600 via-orange-600 to-red-700 shadow-[0_8px_20px_rgba(239,68,68,0.5),0_0_20px_rgba(239,68,68,0.3)] hover:from-red-700 hover:via-orange-700 hover:to-red-800 border-red-500/70"
                  />
                </div>
              </div>
            </div>

            {/* Enhanced content section with glass morphism */}
            <div className="mt-8 space-y-6">
              {activeTab === "links" && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-red-900/80 via-gray-900/70 to-orange-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.5),0_0_20px_rgba(239,68,68,0.1)] border border-red-500/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_30px_rgba(239,68,68,0.2)] transition-all duration-500">
                    <SocialLinks
                      socialLinks={defaultProfileData.socialLinks}
                      linkClasses="flex items-center gap-5 p-5 bg-gradient-to-r from-red-800/60 via-orange-800/50 to-red-700/60 border border-red-400/40 rounded-2xl text-red-200 font-semibold shadow-[0_4px_20px_rgba(0,0,0,0.4),0_0_10px_rgba(239,68,68,0.1)] transition-all duration-400 backdrop-blur-sm hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(0,0,0,0.5),0_0_20px_rgba(239,68,68,0.2)] hover:border-red-300/60 group"
                      titleClasses="font-black text-2xl text-red-300 mb-8 pl-2 relative bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent drop-shadow-[0_0_5px_rgba(239,68,68,0.3)]"
                    />
                  </div>

                  <div className="bg-gradient-to-r from-orange-900/80 via-gray-900/70 to-yellow-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.5),0_0_20px_rgba(251,146,60,0.1)] border border-orange-500/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_30px_rgba(251,146,60,0.2)] transition-all duration-500">
                    <ContactLinks
                      contactLinks={defaultProfileData.contactLinks}
                      linkClasses="flex items-center gap-5 p-5 bg-gradient-to-r from-orange-800/60 via-yellow-800/50 to-red-800/60 border border-orange-400/40 rounded-2xl text-red-200 font-semibold shadow-[0_4px_20px_rgba(0,0,0,0.4),0_0_10px_rgba(251,146,60,0.1)] transition-all duration-400 backdrop-blur-sm hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(0,0,0,0.5),0_0_20px_rgba(251,146,60,0.2)] hover:border-orange-300/60 group"
                      buttonClasses="w-full mt-8 flex items-center justify-center gap-4 bg-gradient-to-r from-red-600 via-orange-600 to-red-700 text-white font-bold px-8 py-5 rounded-2xl shadow-[0_12px_40px_rgba(239,68,68,0.5),0_0_20px_rgba(239,68,68,0.3)] transition-all duration-400 hover:from-red-700 hover:via-orange-700 hover:to-red-800 hover:shadow-[0_16px_50px_rgba(239,68,68,0.6),0_0_30px_rgba(239,68,68,0.4)] hover:-translate-y-1 transform"
                      titleClasses="font-black text-2xl text-red-300 mb-8 pl-2 relative bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent drop-shadow-[0_0_5px_rgba(251,146,60,0.3)]"
                    />
                  </div>
                </div>
              )}

              {activeTab === "about" && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-red-900/80 via-gray-900/70 to-orange-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.5),0_0_20px_rgba(239,68,68,0.1)] border border-red-500/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_30px_rgba(239,68,68,0.2)] transition-all duration-500">
                    <ProfileOverview titleClasses="font-black text-2xl text-red-300 mb-8 pl-2 relative bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent drop-shadow-[0_0_5px_rgba(239,68,68,0.3)]" />
                  </div>

                  <div className="bg-gradient-to-r from-orange-900/80 via-gray-900/70 to-yellow-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.5),0_0_20px_rgba(251,146,60,0.1)] border border-orange-500/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_30px_rgba(251,146,60,0.2)] transition-all duration-500">
                    <ProfileBio
                      bio={defaultProfileData.bio}
                      titleClasses="font-black text-2xl text-red-300 mb-8 pl-2 relative bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent drop-shadow-[0_0_5px_rgba(251,146,60,0.3)]"
                      textClasses="text-red-200 text-lg leading-relaxed"
                    />
                  </div>

                  <div className="bg-gradient-to-r from-yellow-900/80 via-gray-900/70 to-red-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.5),0_0_20px_rgba(234,179,8,0.1)] border border-yellow-500/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_30px_rgba(234,179,8,0.2)] transition-all duration-500">
                    <ProfileMilestones titleClasses="font-black text-2xl text-red-300 mb-8 pl-2 relative bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent drop-shadow-[0_0_5px_rgba(234,179,8,0.3)]" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

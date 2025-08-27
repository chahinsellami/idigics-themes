"use client";

import { useState } from "react";
import { defaultProfileData } from "../../../data/profileData";
import TabNavigation from "../../../components/profile/TabNavigation";
import SocialLinks from "../../../components/profile/SocialLinks";
import ContactLinks from "../../../components/profile/ContactLinks";
import ProfileOverview from "../../../components/profile/ProfileOverview";
import ProfileBio from "../../../components/profile/ProfileBio";
import ProfileMilestones from "../../../components/profile/ProfileMilestones";

export default function TestingCosmicThemePage() {
  const [activeTab, setActiveTab] = useState<"links" | "about">("links");

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Cosmic-themed background with multiple layers */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat filter blur-lg scale-110"
        style={{
          backgroundImage: `url('/x0jrus041ea71.png')`,
        }}
      />
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/60 via-blue-900/50 to-indigo-900/60" />
      <div className="fixed inset-0 bg-gradient-to-t from-purple-800/30 to-transparent" />

      {/* Floating elements for depth - Cosmic themed */}
      <div className="fixed top-20 left-10 w-32 h-32 bg-purple-500/15 rounded-full blur-xl animate-pulse" />
      <div className="fixed bottom-20 right-20 w-48 h-48 bg-pink-500/15 rounded-full blur-2xl animate-pulse delay-1000" />
      <div className="fixed top-1/2 left-1/4 w-24 h-24 bg-indigo-500/15 rounded-full blur-lg animate-pulse delay-500" />

      {/* Main content with enhanced depth */}
      <div className="relative z-10 min-h-screen flex justify-center items-start py-8 px-4">
        <div className="bg-gray-900/90 backdrop-blur-xl rounded-3xl shadow-[0_25px_60px_-12px_rgba(0,0,0,0.4)] p-8 max-w-4xl w-full border border-purple-500/30 relative overflow-hidden transition-all duration-500">
          {/* Layered background effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-800/20 via-transparent to-indigo-700/10 rounded-3xl" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-radial from-purple-400/10 via-transparent to-transparent" />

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
          <div className="absolute top-0 left-0 right-0 h-72 border-4 border-purple-500/40 rounded-t-3xl shadow-[inset_0_0_30px_rgba(168,85,247,0.2)]" />

          <div className="relative z-20">
            {/* Enhanced profile section with depth */}
            <div className="pt-44 pb-8">
              <div className="flex items-start justify-between mb-10">
                <div className="flex flex-col items-start gap-6">
                  {/* Enhanced profile picture with multiple shadow layers */}
                  <div className="flex-shrink-0 relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full blur-lg opacity-40 group-hover:opacity-60 transition-opacity duration-300" />
                    <img
                      src={defaultProfileData.profilePicUrl}
                      alt={`${defaultProfileData.firstName} ${defaultProfileData.lastName}`}
                      className="relative w-44 h-44 rounded-full object-cover border-6 border-purple-400 shadow-[0_20px_40px_rgba(168,85,247,0.4)] transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_25px_50px_rgba(168,85,247,0.5)]"
                    />
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full border-4 border-gray-900 shadow-lg flex items-center justify-center">
                      <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                    </div>
                  </div>

                  {/* Enhanced profile info moved below picture */}
                  <div className="text-left">
                    <h1 className="text-5xl font-black mb-3 bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-sm">
                      {defaultProfileData.firstName}{" "}
                      {defaultProfileData.lastName}
                    </h1>
                    <p className="text-2xl text-purple-200 font-semibold tracking-wide">
                      {defaultProfileData.occupation}
                    </p>
                  </div>
                </div>

                {/* Tab navigation buttons only */}
                <div className="flex-shrink-0 mt-12">
                  <TabNavigation
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    tabClasses="px-8 py-4 rounded-xl font-bold transition-all duration-300 text-purple-300 hover:bg-gradient-to-r hover:from-purple-800/50 hover:to-indigo-800/50 hover:text-purple-200 hover:shadow-md mr-2 last:mr-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500/50 bg-purple-900/70 backdrop-blur-md border border-purple-500/40 shadow-[0_8px_32px_rgba(168,85,247,0.2)]"
                    activeTabClasses="text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 shadow-[0_8px_20px_rgba(168,85,247,0.4)] hover:from-purple-700 hover:via-indigo-700 hover:to-pink-700 border-purple-500/60"
                  />
                </div>
              </div>
            </div>

            {/* Enhanced content section with glass morphism */}
            <div className="mt-8 space-y-6">
              {activeTab === "links" && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-purple-900/80 via-gray-900/70 to-indigo-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(168,85,247,0.15)] border border-purple-500/40 hover:shadow-[0_20px_60px_rgba(168,85,247,0.2)] transition-all duration-500">
                    <SocialLinks
                      socialLinks={defaultProfileData.socialLinks}
                      linkClasses="flex items-center gap-5 p-5 bg-gradient-to-r from-purple-800/60 via-indigo-800/50 to-pink-800/60 border border-purple-400/40 rounded-2xl text-purple-200 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.1)] transition-all duration-400 backdrop-blur-sm hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(168,85,247,0.25)] hover:border-purple-300/60 group"
                      titleClasses="font-black text-2xl text-purple-200 mb-8 pl-2 relative bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
                    />
                  </div>

                  <div className="bg-gradient-to-r from-indigo-900/80 via-gray-900/70 to-purple-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(99,102,241,0.15)] border border-indigo-500/40 hover:shadow-[0_20px_60px_rgba(99,102,241,0.2)] transition-all duration-500">
                    <ContactLinks
                      contactLinks={defaultProfileData.contactLinks}
                      linkClasses="flex items-center gap-5 p-5 bg-gradient-to-r from-indigo-800/60 via-purple-800/50 to-pink-800/60 border border-indigo-400/40 rounded-2xl text-purple-200 font-semibold shadow-[0_4px_20px_rgba(99,102,241,0.1)] transition-all duration-400 backdrop-blur-sm hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(99,102,241,0.25)] hover:border-indigo-300/60 group"
                      buttonClasses="w-full mt-8 flex items-center justify-center gap-4 bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 text-white font-bold px-8 py-5 rounded-2xl shadow-[0_12px_40px_rgba(168,85,247,0.4)] transition-all duration-400 hover:from-purple-700 hover:via-indigo-700 hover:to-pink-700 hover:shadow-[0_16px_50px_rgba(168,85,247,0.5)] hover:-translate-y-1 transform"
                      titleClasses="font-black text-2xl text-purple-200 mb-8 pl-2 relative bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"
                    />
                  </div>
                </div>
              )}

              {activeTab === "about" && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-purple-900/80 via-gray-900/70 to-indigo-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(168,85,247,0.15)] border border-purple-500/40 hover:shadow-[0_20px_60px_rgba(168,85,247,0.2)] transition-all duration-500">
                    <ProfileOverview titleClasses="font-black text-2xl text-purple-200 mb-8 pl-2 relative bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent" />
                  </div>

                  <div className="bg-gradient-to-r from-indigo-900/80 via-gray-900/70 to-purple-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(99,102,241,0.15)] border border-indigo-500/40 hover:shadow-[0_20px_60px_rgba(99,102,241,0.2)] transition-all duration-500">
                    <ProfileBio
                      bio={defaultProfileData.bio}
                      titleClasses="font-black text-2xl text-purple-200 mb-8 pl-2 relative bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"
                      textClasses="text-purple-200 text-lg leading-relaxed"
                    />
                  </div>

                  <div className="bg-gradient-to-r from-pink-900/80 via-gray-900/70 to-purple-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(236,72,153,0.15)] border border-pink-500/40 hover:shadow-[0_20px_60px_rgba(236,72,153,0.2)] transition-all duration-500">
                    <ProfileMilestones titleClasses="font-black text-2xl text-purple-200 mb-8 pl-2 relative bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent" />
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

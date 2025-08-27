"use client";

import { useState } from "react";
import { defaultProfileData } from "../../../data/profileData";
import TabNavigation from "../../../components/profile/TabNavigation";
import SocialLinks from "../../../components/profile/SocialLinks";
import ContactLinks from "../../../components/profile/ContactLinks";
import ProfileOverview from "../../../components/profile/ProfileOverview";
import ProfileBio from "../../../components/profile/ProfileBio";
import ProfileMilestones from "../../../components/profile/ProfileMilestones";

export default function TestingNightThemePage() {
  const [activeTab, setActiveTab] = useState<"links" | "about">("links");

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Night-themed background with multiple layers */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat filter blur-lg scale-110"
        style={{
          backgroundImage: `url('/x0jrus041ea71.png')`,
        }}
      />
      <div className="fixed inset-0 bg-gradient-to-br from-gray-900/70 via-slate-800/60 to-blue-900/50" />
      <div className="fixed inset-0 bg-gradient-to-t from-black/40 to-transparent" />

      {/* Floating elements for depth - Night themed */}
      <div className="fixed top-20 left-10 w-32 h-32 bg-slate-400/15 rounded-full blur-xl animate-pulse" />
      <div className="fixed bottom-20 right-20 w-48 h-48 bg-blue-400/15 rounded-full blur-2xl animate-pulse delay-1000" />
      <div className="fixed top-1/2 left-1/4 w-24 h-24 bg-gray-400/15 rounded-full blur-lg animate-pulse delay-500" />

      {/* Main content with enhanced depth */}
      <div className="relative z-10 min-h-screen flex justify-center items-start py-8 px-4">
        <div className="bg-slate-900/90 backdrop-blur-xl rounded-3xl shadow-[0_25px_60px_-12px_rgba(0,0,0,0.5)] p-8 max-w-4xl w-full border border-slate-600/50 relative overflow-hidden transition-all duration-500">
          {/* Layered background effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-800/20 via-transparent to-blue-900/10 rounded-3xl" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-radial from-slate-400/10 via-transparent to-transparent" />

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
          <div className="absolute top-0 left-0 right-0 h-72 bg-gradient-to-b from-transparent via-transparent to-slate-900/90 rounded-t-3xl" />
          <div className="absolute top-0 left-0 right-0 h-72 border-4 border-slate-600/50 rounded-t-3xl shadow-[inset_0_0_30px_rgba(148,163,184,0.2)]" />

          <div className="relative z-20">
            {/* Enhanced profile section with depth */}
            <div className="pt-44 pb-8">
              <div className="flex items-start justify-between mb-10">
                <div className="flex flex-col items-start gap-6">
                  {/* Enhanced profile picture with multiple shadow layers */}
                  <div className="flex-shrink-0 relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-400 to-blue-500 rounded-full blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300" />
                    <img
                      src={defaultProfileData.profilePicUrl}
                      alt={`${defaultProfileData.firstName} ${defaultProfileData.lastName}`}
                      className="relative w-44 h-44 rounded-full object-cover border-6 border-slate-400 shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_25px_50px_rgba(0,0,0,0.6)]"
                    />
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-r from-slate-400 to-blue-500 rounded-full border-4 border-slate-900 shadow-lg flex items-center justify-center">
                      <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                    </div>
                  </div>

                  {/* Enhanced profile info moved below picture */}
                  <div className="text-left">
                    <h1 className="text-5xl font-black mb-3 bg-gradient-to-r from-slate-300 via-gray-300 to-blue-300 bg-clip-text text-transparent drop-shadow-sm">
                      {defaultProfileData.firstName}{" "}
                      {defaultProfileData.lastName}
                    </h1>
                    <p className="text-2xl text-slate-300 font-semibold tracking-wide">
                      {defaultProfileData.occupation}
                    </p>
                  </div>
                </div>

                {/* Tab navigation buttons only */}
                <div className="flex-shrink-0 mt-12">
                  <TabNavigation
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    tabClasses="px-8 py-4 rounded-xl font-bold transition-all duration-300 text-slate-300 hover:bg-gradient-to-r hover:from-slate-700/70 hover:to-gray-700/70 hover:text-slate-200 hover:shadow-md mr-2 last:mr-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-slate-500/50 bg-slate-800/70 backdrop-blur-md border border-slate-600/60 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
                    activeTabClasses="text-white bg-gradient-to-r from-slate-600 via-gray-600 to-blue-600 shadow-[0_8px_20px_rgba(71,85,105,0.4)] hover:from-slate-700 hover:via-gray-700 hover:to-blue-700 border-slate-500/60"
                  />
                </div>
              </div>
            </div>

            {/* Enhanced content section with glass morphism */}
            <div className="mt-8 space-y-6">
              {activeTab === "links" && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-slate-800/80 via-gray-800/70 to-slate-700/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.3)] border border-slate-600/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-500">
                    <SocialLinks
                      socialLinks={defaultProfileData.socialLinks}
                      linkClasses="flex items-center gap-5 p-5 bg-gradient-to-r from-slate-700/60 via-gray-700/50 to-slate-600/60 border border-slate-500/40 rounded-2xl text-slate-200 font-semibold shadow-[0_4px_20px_rgba(0,0,0,0.2)] transition-all duration-400 backdrop-blur-sm hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(71,85,105,0.3)] hover:border-slate-400/60 group"
                      titleClasses="font-black text-2xl text-slate-200 mb-8 pl-2 relative bg-gradient-to-r from-slate-300 to-blue-300 bg-clip-text text-transparent"
                    />
                  </div>

                  <div className="bg-gradient-to-r from-gray-800/80 via-slate-800/70 to-blue-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.3)] border border-blue-600/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-500">
                    <ContactLinks
                      contactLinks={defaultProfileData.contactLinks}
                      linkClasses="flex items-center gap-5 p-5 bg-gradient-to-r from-blue-700/60 via-slate-700/50 to-gray-700/60 border border-blue-500/40 rounded-2xl text-slate-200 font-semibold shadow-[0_4px_20px_rgba(0,0,0,0.2)] transition-all duration-400 backdrop-blur-sm hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(59,130,246,0.3)] hover:border-blue-400/60 group"
                      buttonClasses="w-full mt-8 flex items-center justify-center gap-4 bg-gradient-to-r from-slate-600 via-gray-600 to-blue-600 text-white font-bold px-8 py-5 rounded-2xl shadow-[0_12px_40px_rgba(71,85,105,0.4)] transition-all duration-400 hover:from-slate-700 hover:via-gray-700 hover:to-blue-700 hover:shadow-[0_16px_50px_rgba(71,85,105,0.5)] hover:-translate-y-1 transform"
                      titleClasses="font-black text-2xl text-slate-200 mb-8 pl-2 relative bg-gradient-to-r from-blue-300 to-slate-300 bg-clip-text text-transparent"
                    />
                  </div>
                </div>
              )}

              {activeTab === "about" && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-slate-800/80 via-gray-800/70 to-slate-700/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.3)] border border-slate-600/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-500">
                    <ProfileOverview titleClasses="font-black text-2xl text-slate-200 mb-8 pl-2 relative bg-gradient-to-r from-slate-300 to-blue-300 bg-clip-text text-transparent" />
                  </div>

                  <div className="bg-gradient-to-r from-gray-800/80 via-slate-800/70 to-gray-700/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.3)] border border-gray-600/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-500">
                    <ProfileBio
                      bio={defaultProfileData.bio}
                      titleClasses="font-black text-2xl text-slate-200 mb-8 pl-2 relative bg-gradient-to-r from-gray-300 to-slate-300 bg-clip-text text-transparent"
                      textClasses="text-slate-200 text-lg leading-relaxed"
                    />
                  </div>

                  <div className="bg-gradient-to-r from-blue-800/80 via-slate-800/70 to-gray-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.3)] border border-blue-600/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-500">
                    <ProfileMilestones titleClasses="font-black text-2xl text-slate-200 mb-8 pl-2 relative bg-gradient-to-r from-blue-300 to-gray-300 bg-clip-text text-transparent" />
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

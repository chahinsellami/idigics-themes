"use client";

import { useState } from "react";
import { defaultProfileData } from "../../../data/profileData";
import TabNavigation from "../../../components/profile/TabNavigation";
import SocialLinks from "../../../components/profile/SocialLinks";
import ContactLinks from "../../../components/profile/ContactLinks";
import ProfileOverview from "../../../components/profile/ProfileOverview";
import ProfileBio from "../../../components/profile/ProfileBio";
import ProfileMilestones from "../../../components/profile/ProfileMilestones";

export default function TestingForestThemePage() {
  const [activeTab, setActiveTab] = useState<"links" | "about">("links");

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Forest-themed background with multiple layers */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat filter blur-lg scale-110"
        style={{
          backgroundImage: `url('/x0jrus041ea71.png')`,
        }}
      />
      <div className="fixed inset-0 bg-gradient-to-br from-green-800/50 via-emerald-700/40 to-teal-800/50" />
      <div className="fixed inset-0 bg-gradient-to-t from-green-900/30 to-transparent" />

      {/* Floating elements for depth - Forest themed */}
      <div className="fixed top-20 left-10 w-32 h-32 bg-emerald-500/15 rounded-full blur-xl animate-pulse" />
      <div className="fixed bottom-20 right-20 w-48 h-48 bg-green-500/15 rounded-full blur-2xl animate-pulse delay-1000" />
      <div className="fixed top-1/2 left-1/4 w-24 h-24 bg-teal-500/15 rounded-full blur-lg animate-pulse delay-500" />

      {/* Main content with enhanced depth */}
      <div className="relative z-10 min-h-screen flex justify-center items-start py-8 px-4">
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-[0_25px_60px_-12px_rgba(0,0,0,0.25)] p-8 max-w-4xl w-full border border-emerald-200/50 relative overflow-hidden transition-all duration-500">
          {/* Layered background effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-emerald-500/5 rounded-3xl" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-radial from-green-400/10 via-transparent to-transparent" />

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
          <div className="absolute top-0 left-0 right-0 h-72 bg-gradient-to-b from-transparent via-transparent to-white/90 rounded-t-3xl" />
          <div className="absolute top-0 left-0 right-0 h-72 border-4 border-emerald-200/50 rounded-t-3xl shadow-[inset_0_0_30px_rgba(255,255,255,0.3)]" />

          <div className="relative z-20">
            {/* Enhanced profile section with depth */}
            <div className="pt-44 pb-8">
              <div className="flex items-start justify-between mb-10">
                <div className="flex flex-col items-start gap-6">
                  {/* Enhanced profile picture with multiple shadow layers */}
                  <div className="flex-shrink-0 relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300" />
                    <img
                      src={defaultProfileData.profilePicUrl}
                      alt={`${defaultProfileData.firstName} ${defaultProfileData.lastName}`}
                      className="relative w-44 h-44 rounded-full object-cover border-6 border-white shadow-[0_20px_40px_rgba(0,0,0,0.3)] transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_25px_50px_rgba(0,0,0,0.4)]"
                    />
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                      <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                    </div>
                  </div>

                  {/* Enhanced profile info moved below picture */}
                  <div className="text-left">
                    <h1 className="text-5xl font-black mb-3 bg-gradient-to-r from-green-700 via-emerald-600 to-teal-600 bg-clip-text text-transparent drop-shadow-sm">
                      {defaultProfileData.firstName}{" "}
                      {defaultProfileData.lastName}
                    </h1>
                    <p className="text-2xl text-green-700 font-semibold tracking-wide">
                      {defaultProfileData.occupation}
                    </p>
                  </div>
                </div>

                {/* Tab navigation buttons only */}
                <div className="flex-shrink-0 mt-12">
                  <TabNavigation
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    tabClasses="px-8 py-4 rounded-xl font-bold transition-all duration-300 text-green-700 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-green-50 hover:text-emerald-700 hover:shadow-md mr-2 last:mr-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500/50 bg-white/70 backdrop-blur-md border border-emerald-200/60 shadow-[0_8px_32px_rgba(0,0,0,0.1)]"
                    activeTabClasses="text-white bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 shadow-[0_8px_20px_rgba(16,185,129,0.3)] hover:from-emerald-700 hover:via-green-700 hover:to-teal-700 border-emerald-500/50"
                  />
                </div>
              </div>
            </div>

            {/* Enhanced content section with glass morphism */}
            <div className="mt-8 space-y-6">
              {activeTab === "links" && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-white/80 via-white/70 to-emerald-50/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-emerald-200/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-all duration-500">
                    <SocialLinks
                      socialLinks={defaultProfileData.socialLinks}
                      linkClasses="flex items-center gap-5 p-5 bg-gradient-to-r from-white/90 via-emerald-50/70 to-green-50/70 border border-emerald-200/60 rounded-2xl text-green-700 font-semibold shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-400 backdrop-blur-sm hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(16,185,129,0.15)] hover:border-emerald-300/80 group"
                      titleClasses="font-black text-2xl text-green-800 mb-8 pl-2 relative bg-gradient-to-r from-green-800 to-emerald-600 bg-clip-text text-transparent"
                    />
                  </div>

                  <div className="bg-gradient-to-r from-white/80 via-white/70 to-green-50/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-green-200/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-all duration-500">
                    <ContactLinks
                      contactLinks={defaultProfileData.contactLinks}
                      linkClasses="flex items-center gap-5 p-5 bg-gradient-to-r from-white/90 via-green-50/70 to-emerald-50/70 border border-green-200/60 rounded-2xl text-green-700 font-semibold shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-400 backdrop-blur-sm hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(34,197,94,0.15)] hover:border-green-300/80 group"
                      buttonClasses="w-full mt-8 flex items-center justify-center gap-4 bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 text-white font-bold px-8 py-5 rounded-2xl shadow-[0_12px_40px_rgba(16,185,129,0.3)] transition-all duration-400 hover:from-emerald-700 hover:via-green-700 hover:to-teal-700 hover:shadow-[0_16px_50px_rgba(16,185,129,0.4)] hover:-translate-y-1 transform"
                      titleClasses="font-black text-2xl text-green-800 mb-8 pl-2 relative bg-gradient-to-r from-green-800 to-green-600 bg-clip-text text-transparent"
                    />
                  </div>
                </div>
              )}

              {activeTab === "about" && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-white/80 via-white/70 to-emerald-50/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-emerald-200/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-all duration-500">
                    <ProfileOverview titleClasses="font-black text-2xl text-green-800 mb-8 pl-2 relative bg-gradient-to-r from-green-800 to-emerald-600 bg-clip-text text-transparent" />
                  </div>

                  <div className="bg-gradient-to-r from-white/80 via-white/70 to-green-50/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-green-200/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-all duration-500">
                    <ProfileBio
                      bio={defaultProfileData.bio}
                      titleClasses="font-black text-2xl text-green-800 mb-8 pl-2 relative bg-gradient-to-r from-green-800 to-green-600 bg-clip-text text-transparent"
                      textClasses="text-green-700 text-lg leading-relaxed"
                    />
                  </div>

                  <div className="bg-gradient-to-r from-white/80 via-white/70 to-teal-50/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-teal-200/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-all duration-500">
                    <ProfileMilestones titleClasses="font-black text-2xl text-green-800 mb-8 pl-2 relative bg-gradient-to-r from-green-800 to-teal-600 bg-clip-text text-transparent" />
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

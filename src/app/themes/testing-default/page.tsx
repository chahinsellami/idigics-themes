"use client";

import { useState } from "react";
import { defaultProfileData } from "../../../data/profileData";
import TabNavigation from "../../../components/profile/TabNavigation";
import SocialLinks from "../../../components/profile/SocialLinks";
import ContactLinks from "../../../components/profile/ContactLinks";
import ProfileOverview from "../../../components/profile/ProfileOverview";
import ProfileBio from "../../../components/profile/ProfileBio";
import ProfileMilestones from "../../../components/profile/ProfileMilestones";

export default function TestingDefaultThemePage() {
  const [activeTab, setActiveTab] = useState<"links" | "about">("links");

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Default-themed background with multiple layers */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat filter blur-lg scale-110"
        style={{
          backgroundImage: `url('/x0jrus041ea71.png')`,
        }}
      />
      <div className="fixed inset-0 bg-gradient-to-br from-gray-100/50 via-white/40 to-slate-200/50" />
      <div className="fixed inset-0 bg-gradient-to-t from-gray-300/20 to-transparent" />

      {/* Floating elements for depth - Default themed */}
      <div className="fixed top-20 left-10 w-32 h-32 bg-gray-400/10 rounded-full blur-xl animate-pulse" />
      <div className="fixed bottom-20 right-20 w-48 h-48 bg-slate-400/10 rounded-full blur-2xl animate-pulse delay-1000" />
      <div className="fixed top-1/2 left-1/4 w-24 h-24 bg-gray-500/10 rounded-full blur-lg animate-pulse delay-500" />

      {/* Main content with enhanced depth */}
      <div className="relative z-10 min-h-screen flex justify-center items-start py-8 px-4">
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-[0_25px_60px_-12px_rgba(0,0,0,0.25)] p-8 max-w-4xl w-full border border-gray-200/50 relative overflow-hidden transition-all duration-500">
          {/* Layered background effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-gray-100/5 rounded-3xl" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-radial from-gray-200/10 via-transparent to-transparent" />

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
          <div className="absolute top-0 left-0 right-0 h-72 bg-gradient-to-b from-transparent via-transparent to-white/95 rounded-t-3xl" />
          <div className="absolute top-0 left-0 right-0 h-72 border-4 border-gray-200/50 rounded-t-3xl shadow-[inset_0_0_30px_rgba(255,255,255,0.3)]" />

          <div className="relative z-20">
            {/* Enhanced profile section with depth */}
            <div className="pt-44 pb-8">
              <div className="flex items-start justify-between mb-10">
                <div className="flex flex-col items-start gap-6">
                  {/* Enhanced profile picture with multiple shadow layers */}
                  <div className="flex-shrink-0 relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-400 to-slate-500 rounded-full blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300" />
                    <img
                      src={defaultProfileData.profilePicUrl}
                      alt={`${defaultProfileData.firstName} ${defaultProfileData.lastName}`}
                      className="relative w-44 h-44 rounded-full object-cover border-6 border-white shadow-[0_20px_40px_rgba(0,0,0,0.3)] transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_25px_50px_rgba(0,0,0,0.4)]"
                    />
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-r from-gray-500 to-slate-600 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                      <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                    </div>
                  </div>

                  {/* Enhanced profile info moved below picture */}
                  <div className="text-left">
                    <h1 className="text-5xl font-black mb-3 bg-gradient-to-r from-gray-800 via-slate-700 to-gray-600 bg-clip-text text-transparent drop-shadow-sm">
                      {defaultProfileData.firstName}{" "}
                      {defaultProfileData.lastName}
                    </h1>
                    <p className="text-2xl text-gray-700 font-semibold tracking-wide">
                      {defaultProfileData.occupation}
                    </p>
                  </div>
                </div>

                {/* Tab navigation buttons only */}
                <div className="flex-shrink-0 mt-12">
                  <TabNavigation
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    tabClasses="px-8 py-4 rounded-xl font-bold transition-all duration-300 text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-slate-50 hover:text-slate-700 hover:shadow-md mr-2 last:mr-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-500/50 bg-white/70 backdrop-blur-md border border-gray-200/60 shadow-[0_8px_32px_rgba(0,0,0,0.1)]"
                    activeTabClasses="text-white bg-gradient-to-r from-gray-600 via-slate-600 to-gray-700 shadow-[0_8px_20px_rgba(107,114,128,0.3)] hover:from-gray-700 hover:via-slate-700 hover:to-gray-800 border-gray-500/50"
                  />
                </div>
              </div>
            </div>

            {/* Enhanced content section with glass morphism */}
            <div className="mt-8 space-y-6">
              {activeTab === "links" && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-white/80 via-white/70 to-gray-50/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-gray-200/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-all duration-500">
                    <SocialLinks
                      socialLinks={defaultProfileData.socialLinks}
                      linkClasses="flex items-center gap-5 p-5 bg-gradient-to-r from-white/90 via-gray-50/70 to-slate-50/70 border border-gray-200/60 rounded-2xl text-gray-700 font-semibold shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-400 backdrop-blur-sm hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(107,114,128,0.15)] hover:border-gray-300/80 group"
                      titleClasses="font-black text-2xl text-gray-800 mb-8 pl-2 relative bg-gradient-to-r from-gray-800 to-slate-600 bg-clip-text text-transparent"
                    />
                  </div>

                  <div className="bg-gradient-to-r from-white/80 via-white/70 to-slate-50/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-slate-200/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-all duration-500">
                    <ContactLinks
                      contactLinks={defaultProfileData.contactLinks}
                      linkClasses="flex items-center gap-5 p-5 bg-gradient-to-r from-white/90 via-slate-50/70 to-gray-50/70 border border-slate-200/60 rounded-2xl text-gray-700 font-semibold shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-400 backdrop-blur-sm hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(71,85,105,0.15)] hover:border-slate-300/80 group"
                      buttonClasses="w-full mt-8 flex items-center justify-center gap-4 bg-gradient-to-r from-gray-600 via-slate-600 to-gray-700 text-white font-bold px-8 py-5 rounded-2xl shadow-[0_12px_40px_rgba(107,114,128,0.3)] transition-all duration-400 hover:from-gray-700 hover:via-slate-700 hover:to-gray-800 hover:shadow-[0_16px_50px_rgba(107,114,128,0.4)] hover:-translate-y-1 transform"
                      titleClasses="font-black text-2xl text-gray-800 mb-8 pl-2 relative bg-gradient-to-r from-slate-600 to-gray-600 bg-clip-text text-transparent"
                    />
                  </div>
                </div>
              )}

              {activeTab === "about" && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-white/80 via-white/70 to-gray-50/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-gray-200/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-all duration-500">
                    <ProfileOverview titleClasses="font-black text-2xl text-gray-800 mb-8 pl-2 relative bg-gradient-to-r from-gray-800 to-slate-600 bg-clip-text text-transparent" />
                  </div>

                  <div className="bg-gradient-to-r from-white/80 via-white/70 to-slate-50/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-slate-200/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-all duration-500">
                    <ProfileBio
                      bio={defaultProfileData.bio}
                      titleClasses="font-black text-2xl text-gray-800 mb-8 pl-2 relative bg-gradient-to-r from-slate-600 to-gray-600 bg-clip-text text-transparent"
                      textClasses="text-gray-700 text-lg leading-relaxed"
                    />
                  </div>

                  <div className="bg-gradient-to-r from-white/80 via-white/70 to-gray-100/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-gray-300/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-all duration-500">
                    <ProfileMilestones titleClasses="font-black text-2xl text-gray-800 mb-8 pl-2 relative bg-gradient-to-r from-gray-600 to-slate-700 bg-clip-text text-transparent" />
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

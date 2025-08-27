"use client";

import { useState } from "react";
import { defaultProfileData } from "../../../data/profileData";
import TabNavigation from "../../../components/profile/TabNavigation";
import SocialLinks from "../../../components/profile/SocialLinks";
import ContactLinks from "../../../components/profile/ContactLinks";
import ProfileOverview from "../../../components/profile/ProfileOverview";
import ProfileBio from "../../../components/profile/ProfileBio";
import ProfileMilestones from "../../../components/profile/ProfileMilestones";

export default function TestingAuroraThemePage() {
  const [activeTab, setActiveTab] = useState<"links" | "about">("links");

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Aurora-themed background with multiple layers */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat filter blur-lg scale-110"
        style={{
          backgroundImage: `url('/x0jrus041ea71.png')`,
        }}
      />
      <div className="fixed inset-0 bg-gradient-to-br from-violet-900/70 via-purple-800/60 to-pink-700/60" />
      <div className="fixed inset-0 bg-gradient-to-t from-purple-900/40 to-transparent" />

      {/* Aurora effect floating elements */}
      <div className="fixed top-20 left-10 w-32 h-32 bg-green-400/20 rounded-full blur-xl animate-pulse shadow-[0_0_60px_rgba(34,197,94,0.4)]" />
      <div className="fixed bottom-20 right-20 w-48 h-48 bg-pink-400/20 rounded-full blur-2xl animate-pulse delay-1000 shadow-[0_0_100px_rgba(236,72,153,0.4)]" />
      <div className="fixed top-1/2 left-1/4 w-24 h-24 bg-violet-400/20 rounded-full blur-lg animate-pulse delay-500 shadow-[0_0_50px_rgba(139,92,246,0.4)]" />
      <div className="fixed top-1/3 right-1/4 w-40 h-40 bg-blue-400/15 rounded-full blur-2xl animate-pulse delay-2000 shadow-[0_0_80px_rgba(59,130,246,0.3)]" />

      {/* Main content with enhanced depth */}
      <div className="relative z-10 min-h-screen flex justify-center items-start py-8 px-4">
        <div className="bg-black/85 backdrop-blur-xl rounded-3xl shadow-[0_25px_60px_-12px_rgba(0,0,0,0.8),0_0_60px_rgba(139,92,246,0.2)] p-8 max-w-4xl w-full border border-purple-400/40 relative overflow-hidden transition-all duration-500">
          {/* Layered background effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-transparent to-pink-900/20 rounded-3xl" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-radial from-violet-400/15 via-transparent to-transparent" />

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
          <div className="absolute top-0 left-0 right-0 h-72 bg-gradient-to-b from-transparent via-transparent to-black/85 rounded-t-3xl" />
          <div className="absolute top-0 left-0 right-0 h-72 border-4 border-purple-400/50 rounded-t-3xl shadow-[inset_0_0_30px_rgba(139,92,246,0.3),0_0_25px_rgba(139,92,246,0.2)]" />

          <div className="relative z-20">
            {/* Enhanced profile section with depth */}
            <div className="pt-44 pb-8">
              <div className="flex items-start justify-between mb-10">
                <div className="flex flex-col items-start gap-6">
                  {/* Enhanced profile picture with multiple shadow layers */}
                  <div className="flex-shrink-0 relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-400 to-violet-400 rounded-full blur-lg opacity-60 group-hover:opacity-80 transition-opacity duration-300 shadow-[0_0_50px_rgba(139,92,246,0.5)]" />
                    <img
                      src={defaultProfileData.profilePicUrl}
                      alt={`${defaultProfileData.firstName} ${defaultProfileData.lastName}`}
                      className="relative w-44 h-44 rounded-full object-cover border-6 border-purple-400 shadow-[0_20px_40px_rgba(0,0,0,0.6),0_0_40px_rgba(139,92,246,0.4)] transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_25px_50px_rgba(0,0,0,0.7),0_0_50px_rgba(139,92,246,0.5)]"
                    />
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-r from-green-400 to-purple-500 rounded-full border-4 border-black flex items-center justify-center shadow-[0_0_25px_rgba(34,197,94,0.6)]">
                      <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                    </div>
                  </div>

                  {/* Enhanced profile info moved below picture */}
                  <div className="text-left">
                    <h1 className="text-5xl font-black mb-3 bg-gradient-to-r from-purple-400 via-pink-400 to-violet-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                      {defaultProfileData.firstName}{" "}
                      {defaultProfileData.lastName}
                    </h1>
                    <p className="text-2xl text-purple-200 font-semibold tracking-wide drop-shadow-[0_0_8px_rgba(139,92,246,0.3)]">
                      {defaultProfileData.occupation}
                    </p>
                  </div>
                </div>

                {/* Tab navigation buttons only */}
                <div className="flex-shrink-0 mt-12">
                  <TabNavigation
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    tabClasses="px-8 py-4 rounded-xl font-bold transition-all duration-300 text-purple-300 hover:bg-gradient-to-r hover:from-purple-800/70 hover:to-violet-800/70 hover:text-purple-200 hover:shadow-[0_0_25px_rgba(139,92,246,0.3)] mr-2 last:mr-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500/50 bg-purple-900/70 backdrop-blur-md border border-purple-400/50 shadow-[0_8px_32px_rgba(0,0,0,0.5),0_0_15px_rgba(139,92,246,0.2)]"
                    activeTabClasses="text-white bg-gradient-to-r from-purple-600 via-violet-600 to-pink-600 shadow-[0_8px_20px_rgba(139,92,246,0.5),0_0_25px_rgba(139,92,246,0.3)] hover:from-purple-700 hover:via-violet-700 hover:to-pink-700 border-purple-500/70"
                  />
                </div>
              </div>
            </div>

            {/* Enhanced content section with glass morphism */}
            <div className="mt-8 space-y-6">
              {activeTab === "links" && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-purple-900/80 via-black/70 to-violet-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.6),0_0_25px_rgba(139,92,246,0.15)] border border-purple-500/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.7),0_0_35px_rgba(139,92,246,0.2)] transition-all duration-500">
                    <SocialLinks
                      socialLinks={defaultProfileData.socialLinks}
                      linkClasses="flex items-center gap-5 p-5 bg-gradient-to-r from-purple-800/60 via-violet-800/50 to-pink-800/60 border border-purple-400/40 rounded-2xl text-purple-200 font-semibold shadow-[0_4px_20px_rgba(0,0,0,0.4),0_0_15px_rgba(139,92,246,0.1)] transition-all duration-400 backdrop-blur-sm hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(0,0,0,0.5),0_0_25px_rgba(139,92,246,0.2)] hover:border-purple-300/60 group"
                      titleClasses="font-black text-2xl text-purple-200 mb-8 pl-2 relative bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(139,92,246,0.3)]"
                    />
                  </div>

                  <div className="bg-gradient-to-r from-violet-900/80 via-black/70 to-pink-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.6),0_0_25px_rgba(236,72,153,0.15)] border border-pink-500/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.7),0_0_35px_rgba(236,72,153,0.2)] transition-all duration-500">
                    <ContactLinks
                      contactLinks={defaultProfileData.contactLinks}
                      linkClasses="flex items-center gap-5 p-5 bg-gradient-to-r from-pink-800/60 via-violet-800/50 to-purple-800/60 border border-pink-400/40 rounded-2xl text-purple-200 font-semibold shadow-[0_4px_20px_rgba(0,0,0,0.4),0_0_15px_rgba(236,72,153,0.1)] transition-all duration-400 backdrop-blur-sm hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(0,0,0,0.5),0_0_25px_rgba(236,72,153,0.2)] hover:border-pink-300/60 group"
                      buttonClasses="w-full mt-8 flex items-center justify-center gap-4 bg-gradient-to-r from-purple-600 via-violet-600 to-pink-600 text-white font-bold px-8 py-5 rounded-2xl shadow-[0_12px_40px_rgba(139,92,246,0.5),0_0_25px_rgba(139,92,246,0.3)] transition-all duration-400 hover:from-purple-700 hover:via-violet-700 hover:to-pink-700 hover:shadow-[0_16px_50px_rgba(139,92,246,0.6),0_0_35px_rgba(139,92,246,0.4)] hover:-translate-y-1 transform"
                      titleClasses="font-black text-2xl text-purple-200 mb-8 pl-2 relative bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(236,72,153,0.3)]"
                    />
                  </div>
                </div>
              )}

              {activeTab === "about" && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-purple-900/80 via-black/70 to-violet-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.6),0_0_25px_rgba(139,92,246,0.15)] border border-purple-500/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.7),0_0_35px_rgba(139,92,246,0.2)] transition-all duration-500">
                    <ProfileOverview titleClasses="font-black text-2xl text-purple-200 mb-8 pl-2 relative bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(139,92,246,0.3)]" />
                  </div>

                  <div className="bg-gradient-to-r from-violet-900/80 via-black/70 to-pink-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.6),0_0_25px_rgba(236,72,153,0.15)] border border-pink-500/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.7),0_0_35px_rgba(236,72,153,0.2)] transition-all duration-500">
                    <ProfileBio
                      bio={defaultProfileData.bio}
                      titleClasses="font-black text-2xl text-purple-200 mb-8 pl-2 relative bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(236,72,153,0.3)]"
                      textClasses="text-purple-200 text-lg leading-relaxed"
                    />
                  </div>

                  <div className="bg-gradient-to-r from-pink-900/80 via-black/70 to-purple-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.6),0_0_25px_rgba(34,197,94,0.15)] border border-green-500/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.7),0_0_35px_rgba(34,197,94,0.2)] transition-all duration-500">
                    <ProfileMilestones titleClasses="font-black text-2xl text-purple-200 mb-8 pl-2 relative bg-gradient-to-r from-green-400 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(34,197,94,0.3)]" />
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

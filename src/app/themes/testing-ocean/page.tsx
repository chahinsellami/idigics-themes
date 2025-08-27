"use client";

import { useState } from "react";
import { defaultProfileData } from "../../../data/profileData";
import TabNavigation from "../../../components/profile/TabNavigation";
import SocialLinks from "../../../components/profile/SocialLinks";
import ContactLinks from "../../../components/profile/ContactLinks";
import ProfileOverview from "../../../components/profile/ProfileOverview";
import ProfileBio from "../../../components/profile/ProfileBio";
import ProfileMilestones from "../../../components/profile/ProfileMilestones";

export default function TestingOceanThemePage() {
  const [activeTab, setActiveTab] = useState<"links" | "about">("links");

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Ocean-themed background with multiple layers */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat filter blur-lg scale-110"
        style={{
          backgroundImage: `url('/x0jrus041ea71.png')`,
        }}
      />
      <div className="fixed inset-0 bg-gradient-to-br from-blue-900/70 via-teal-800/60 to-cyan-700/60" />
      <div className="fixed inset-0 bg-gradient-to-t from-blue-800/40 to-transparent" />

      {/* Ocean bubbles floating elements */}
      <div className="fixed top-20 left-10 w-4 h-4 bg-cyan-300/40 rounded-full blur-sm animate-bounce shadow-[0_0_20px_rgba(6,182,212,0.3)]" />
      <div className="fixed top-40 right-20 w-6 h-6 bg-blue-300/40 rounded-full blur-sm animate-bounce delay-500 shadow-[0_0_25px_rgba(59,130,246,0.3)]" />
      <div className="fixed bottom-32 left-1/4 w-3 h-3 bg-teal-300/40 rounded-full blur-sm animate-bounce delay-1000 shadow-[0_0_15px_rgba(20,184,166,0.3)]" />
      <div className="fixed bottom-60 right-1/3 w-5 h-5 bg-cyan-400/40 rounded-full blur-sm animate-bounce delay-700 shadow-[0_0_20px_rgba(6,182,212,0.4)]" />
      <div className="fixed top-1/3 left-1/3 w-8 h-8 bg-blue-400/30 rounded-full blur-md animate-bounce delay-1500 shadow-[0_0_30px_rgba(59,130,246,0.3)]" />

      {/* Main content with enhanced depth */}
      <div className="relative z-10 min-h-screen flex justify-center items-start py-8 px-4">
        <div className="bg-blue-900/85 backdrop-blur-xl rounded-3xl shadow-[0_25px_60px_-12px_rgba(0,0,0,0.6),0_0_50px_rgba(6,182,212,0.2)] p-8 max-w-4xl w-full border border-cyan-400/50 relative overflow-hidden transition-all duration-500">
          {/* Layered background effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-800/20 via-transparent to-teal-800/15 rounded-3xl" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-radial from-cyan-400/15 via-transparent to-transparent" />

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
          <div className="absolute top-0 left-0 right-0 h-72 bg-gradient-to-b from-transparent via-transparent to-blue-900/85 rounded-t-3xl" />
          <div className="absolute top-0 left-0 right-0 h-72 border-4 border-cyan-400/60 rounded-t-3xl shadow-[inset_0_0_30px_rgba(6,182,212,0.3),0_0_20px_rgba(6,182,212,0.2)]" />

          <div className="relative z-20">
            {/* Enhanced profile section with depth */}
            <div className="pt-44 pb-8">
              <div className="flex items-start justify-between mb-10">
                <div className="flex flex-col items-start gap-6">
                  {/* Enhanced profile picture with multiple shadow layers */}
                  <div className="flex-shrink-0 relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-teal-500 rounded-full blur-lg opacity-40 group-hover:opacity-60 transition-opacity duration-300 shadow-[0_0_40px_rgba(6,182,212,0.4)]" />
                    <img
                      src={defaultProfileData.profilePicUrl}
                      alt={`${defaultProfileData.firstName} ${defaultProfileData.lastName}`}
                      className="relative w-44 h-44 rounded-full object-cover border-6 border-cyan-400 shadow-[0_20px_40px_rgba(0,0,0,0.5),0_0_30px_rgba(6,182,212,0.4)] transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_25px_50px_rgba(0,0,0,0.6),0_0_40px_rgba(6,182,212,0.5)]"
                    />
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full border-4 border-blue-900 flex items-center justify-center shadow-[0_0_20px_rgba(20,184,166,0.6)]">
                      <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                    </div>
                  </div>

                  {/* Enhanced profile info moved below picture */}
                  <div className="text-left">
                    <h1 className="text-5xl font-black mb-3 bg-gradient-to-r from-cyan-300 via-teal-300 to-blue-300 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                      {defaultProfileData.firstName}{" "}
                      {defaultProfileData.lastName}
                    </h1>
                    <p className="text-2xl text-cyan-200 font-semibold tracking-wide drop-shadow-[0_0_5px_rgba(6,182,212,0.3)]">
                      {defaultProfileData.occupation}
                    </p>
                  </div>
                </div>

                {/* Tab navigation buttons only */}
                <div className="flex-shrink-0 mt-12">
                  <TabNavigation
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    tabClasses="px-8 py-4 rounded-xl font-bold transition-all duration-300 text-cyan-300 hover:bg-gradient-to-r hover:from-cyan-800/70 hover:to-teal-800/70 hover:text-cyan-200 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] mr-2 last:mr-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-500/50 bg-cyan-900/70 backdrop-blur-md border border-cyan-400/50 shadow-[0_8px_32px_rgba(0,0,0,0.4),0_0_10px_rgba(6,182,212,0.2)]"
                    activeTabClasses="text-white bg-gradient-to-r from-cyan-600 via-teal-600 to-blue-600 shadow-[0_8px_20px_rgba(6,182,212,0.4),0_0_20px_rgba(6,182,212,0.3)] hover:from-cyan-700 hover:via-teal-700 hover:to-blue-700 border-cyan-500/60"
                  />
                </div>
              </div>
            </div>

            {/* Enhanced content section with glass morphism */}
            <div className="mt-8 space-y-6">
              {activeTab === "links" && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-cyan-900/80 via-blue-900/70 to-teal-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.4),0_0_20px_rgba(6,182,212,0.1)] border border-cyan-400/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(6,182,212,0.2)] transition-all duration-500">
                    <SocialLinks
                      socialLinks={defaultProfileData.socialLinks}
                      linkClasses="flex items-center gap-5 p-5 bg-gradient-to-r from-cyan-800/60 via-teal-800/50 to-blue-800/60 border border-cyan-400/40 rounded-2xl text-cyan-200 font-semibold shadow-[0_4px_20px_rgba(0,0,0,0.3),0_0_10px_rgba(6,182,212,0.1)] transition-all duration-400 backdrop-blur-sm hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4),0_0_20px_rgba(6,182,212,0.2)] hover:border-cyan-300/60 group"
                      titleClasses="font-black text-2xl text-cyan-300 mb-8 pl-2 relative bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent drop-shadow-[0_0_5px_rgba(6,182,212,0.3)]"
                    />
                  </div>

                  <div className="bg-gradient-to-r from-teal-900/80 via-blue-900/70 to-cyan-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.4),0_0_20px_rgba(20,184,166,0.1)] border border-teal-400/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(20,184,166,0.2)] transition-all duration-500">
                    <ContactLinks
                      contactLinks={defaultProfileData.contactLinks}
                      linkClasses="flex items-center gap-5 p-5 bg-gradient-to-r from-teal-800/60 via-cyan-800/50 to-blue-800/60 border border-teal-400/40 rounded-2xl text-cyan-200 font-semibold shadow-[0_4px_20px_rgba(0,0,0,0.3),0_0_10px_rgba(20,184,166,0.1)] transition-all duration-400 backdrop-blur-sm hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4),0_0_20px_rgba(20,184,166,0.2)] hover:border-teal-300/60 group"
                      buttonClasses="w-full mt-8 flex items-center justify-center gap-4 bg-gradient-to-r from-cyan-600 via-teal-600 to-blue-600 text-white font-bold px-8 py-5 rounded-2xl shadow-[0_12px_40px_rgba(6,182,212,0.4),0_0_20px_rgba(6,182,212,0.3)] transition-all duration-400 hover:from-cyan-700 hover:via-teal-700 hover:to-blue-700 hover:shadow-[0_16px_50px_rgba(6,182,212,0.5),0_0_30px_rgba(6,182,212,0.4)] hover:-translate-y-1 transform"
                      titleClasses="font-black text-2xl text-cyan-300 mb-8 pl-2 relative bg-gradient-to-r from-teal-300 to-blue-300 bg-clip-text text-transparent drop-shadow-[0_0_5px_rgba(20,184,166,0.3)]"
                    />
                  </div>
                </div>
              )}

              {activeTab === "about" && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-cyan-900/80 via-blue-900/70 to-teal-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.4),0_0_20px_rgba(6,182,212,0.1)] border border-cyan-400/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(6,182,212,0.2)] transition-all duration-500">
                    <ProfileOverview titleClasses="font-black text-2xl text-cyan-300 mb-8 pl-2 relative bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent drop-shadow-[0_0_5px_rgba(6,182,212,0.3)]" />
                  </div>

                  <div className="bg-gradient-to-r from-teal-900/80 via-blue-900/70 to-cyan-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.4),0_0_20px_rgba(20,184,166,0.1)] border border-teal-400/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(20,184,166,0.2)] transition-all duration-500">
                    <ProfileBio
                      bio={defaultProfileData.bio}
                      titleClasses="font-black text-2xl text-cyan-300 mb-8 pl-2 relative bg-gradient-to-r from-teal-300 to-blue-300 bg-clip-text text-transparent drop-shadow-[0_0_5px_rgba(20,184,166,0.3)]"
                      textClasses="text-cyan-200 text-lg leading-relaxed"
                    />
                  </div>

                  <div className="bg-gradient-to-r from-blue-900/80 via-cyan-900/70 to-teal-900/80 backdrop-blur-xl rounded-2xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.4),0_0_20px_rgba(59,130,246,0.1)] border border-blue-400/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(59,130,246,0.2)] transition-all duration-500">
                    <ProfileMilestones titleClasses="font-black text-2xl text-cyan-300 mb-8 pl-2 relative bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_5px_rgba(59,130,246,0.3)]" />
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

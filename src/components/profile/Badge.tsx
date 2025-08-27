import React from "react";

export interface Badge {
  text: string;
  type: "beta" | "premium" | "verified" | "early" | "pro" | "exclusive";
  icon?: string;
}

interface BadgeProps {
  badge: Badge;
  className?: string;
}

const BadgeComponent: React.FC<BadgeProps> = ({ badge, className = "" }) => {
  const badgeStyles = {
    beta: {
      gradient: "from-orange-500 to-red-600",
      shadow: "shadow-[0_4px_20px_rgba(249,115,22,0.4)]",
      glow: "group-hover:shadow-[0_6px_25px_rgba(249,115,22,0.5)]",
      icon: "🚀",
    },
    premium: {
      gradient: "from-yellow-500 to-amber-600",
      shadow: "shadow-[0_4px_20px_rgba(245,158,11,0.4)]",
      glow: "group-hover:shadow-[0_6px_25px_rgba(245,158,11,0.5)]",
      icon: "⭐",
    },
    verified: {
      gradient: "from-blue-500 to-cyan-600",
      shadow: "shadow-[0_4px_20px_rgba(59,130,246,0.4)]",
      glow: "group-hover:shadow-[0_6px_25px_rgba(59,130,246,0.5)]",
      icon: "✓",
    },
    early: {
      gradient: "from-purple-500 to-indigo-600",
      shadow: "shadow-[0_4px_20px_rgba(147,51,234,0.4)]",
      glow: "group-hover:shadow-[0_6px_25px_rgba(147,51,234,0.5)]",
      icon: "⚡",
    },
    pro: {
      gradient: "from-emerald-500 to-green-600",
      shadow: "shadow-[0_4px_20px_rgba(16,185,129,0.4)]",
      glow: "group-hover:shadow-[0_6px_25px_rgba(16,185,129,0.5)]",
      icon: "💎",
    },
    exclusive: {
      gradient: "from-pink-500 to-rose-600",
      shadow: "shadow-[0_4px_20px_rgba(236,72,153,0.4)]",
      glow: "group-hover:shadow-[0_6px_25px_rgba(236,72,153,0.5)]",
      icon: "👑",
    },
  };

  const style = badgeStyles[badge.type];

  return (
    <div className={`group inline-flex items-center gap-2 ${className}`}>
      <div
        className={`
        inline-flex items-center gap-2 
        bg-gradient-to-r ${style.gradient} 
        text-white font-bold text-sm px-4 py-2 
        rounded-full ${style.shadow} ${style.glow}
        transition-all duration-300 hover:scale-105
        border border-white/20 backdrop-blur-sm
      `}
      >
        <span className="text-base">{badge.icon || style.icon}</span>
        <span className="font-semibold tracking-wide">{badge.text}</span>
      </div>
    </div>
  );
};

export default BadgeComponent;

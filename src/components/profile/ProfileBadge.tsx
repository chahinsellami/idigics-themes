import React from "react";

export interface Badge {
  text: string;
  type: "beta" | "premium" | "verified" | "early" | "pro" | "exclusive";
  icon?: string;
}

interface ProfileBadgeProps {
  badge: Badge;
  className?: string;
}

const ProfileBadge: React.FC<ProfileBadgeProps> = ({ badge, className = "" }) => {
  const badgeStyles = {
    beta: {
      gradient: "from-orange-500 to-red-600",
      icon: "🚀",
    },
    premium: {
      gradient: "from-yellow-500 to-amber-600",
      icon: "⭐",
    },
    verified: {
      gradient: "from-blue-500 to-cyan-600",
      icon: "✓",
    },
    early: {
      gradient: "from-purple-500 to-indigo-600",
      icon: "⚡",
    },
    pro: {
      gradient: "from-emerald-500 to-green-600",
      icon: "💎",
    },
    exclusive: {
      gradient: "from-pink-500 to-rose-600",
      icon: "👑",
    },
  };

  const style = badgeStyles[badge.type];

  return (
    <div 
      className={`
        absolute w-8 h-8 rounded-full 
        bg-gradient-to-r ${style.gradient} 
        border-2 border-white dark:border-gray-700
        flex items-center justify-center
        shadow-lg text-white text-sm font-bold
        ${className}
      `}
      title={badge.text}
    >
      <span className="text-xs">{badge.icon || style.icon}</span>
    </div>
  );
};

export default ProfileBadge;

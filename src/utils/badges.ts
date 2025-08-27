import { Badge } from "../components/profile/Badge";

export const getTestingBadges = (theme: string): Badge[] => {
  const commonBadges: Badge[] = [
    { text: "BETA TESTER", type: "beta" },
    { text: "ADVANCED", type: "premium" },
  ];

  const themeBadges: Record<string, Badge[]> = {
    testing: [...commonBadges, { text: "ORIGINAL", type: "verified" }],
    "testing-night": [
      ...commonBadges,
      { text: "NIGHT OWL", type: "exclusive", icon: "🌙" },
    ],
    "testing-forest": [
      ...commonBadges,
      { text: "ECO-FRIENDLY", type: "pro", icon: "🌲" },
    ],
    "testing-beach": [
      ...commonBadges,
      { text: "COASTAL", type: "early", icon: "🏖️" },
    ],
    "testing-sunset": [
      ...commonBadges,
      { text: "GOLDEN HOUR", type: "premium", icon: "🌅" },
    ],
    "testing-cosmic": [
      ...commonBadges,
      { text: "SPACE EXPLORER", type: "exclusive", icon: "🚀" },
    ],
    "testing-neon": [
      ...commonBadges,
      { text: "CYBERPUNK", type: "verified", icon: "⚡" },
    ],
    "testing-glacier": [
      ...commonBadges,
      { text: "ICE COLD", type: "pro", icon: "❄️" },
    ],
    "testing-lava": [
      ...commonBadges,
      { text: "FIRE POWER", type: "beta", icon: "🔥" },
    ],
    "testing-aurora": [
      ...commonBadges,
      { text: "MYSTICAL", type: "exclusive", icon: "✨" },
    ],
    "testing-ocean": [
      ...commonBadges,
      { text: "DEEP SEA", type: "early", icon: "🌊" },
    ],
    "testing-desert": [
      ...commonBadges,
      { text: "SAND STORM", type: "premium", icon: "🏜️" },
    ],
    "testing-sky": [
      ...commonBadges,
      { text: "SKY HIGH", type: "verified", icon: "☁️" },
    ],
    "testing-retro": [
      ...commonBadges,
      { text: "PIXEL MASTER", type: "exclusive", icon: "🎮" },
    ],
    "testing-cyberpunk": [
      ...commonBadges,
      { text: "CYBER PUNK", type: "pro", icon: "⚡" },
    ],
  };

  return themeBadges[theme] || commonBadges;
};

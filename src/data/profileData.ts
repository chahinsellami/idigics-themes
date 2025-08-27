import { ProfileData, ContactLink } from "../types/profile";

// Base profile data
const baseProfileData = {
  firstName: "John",
  lastName: "Doe",
  profilePicUrl: "/batman.png",
  socialLinks: [
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/johndoe",
    },
    {
      name: "Blog",
      url: "https://johndoe.blog",
    },
    {
      name: "Facebook",
      url: "https://facebook.com/johndoe",
    },
    {
      name: "Website",
      url: "https://johndoe.com",
    },
  ],
  contactLinks: [
    {
      type: "tel" as const,
      value: "+1234567890",
      text: "Call Me",
    },
    {
      type: "wa" as const,
      value: "+1234567890",
      text: "WhatsApp",
    },
    {
      type: "mailto" as const,
      value: "john@example.com",
      text: "Email Me",
    },
    {
      type: "map" as const,
      value: "New York, NY",
      text: "Find Me",
    },
  ] as ContactLink[],
};

// Default theme data
export const defaultProfileData: ProfileData = {
  ...baseProfileData,
  occupation: "Digital Creator & Entrepreneur",
  bio: "Passionate about creating amazing digital experiences and connecting with people around the world. I love sharing knowledge and building meaningful relationships.",
};

// Theme-specific profile data
export const themeProfileData = {
  night: {
    ...baseProfileData,
    occupation: "Night Owl Developer & Stargazer",
    bio: "Working under the stars, coding through the night. I find inspiration in the quiet darkness when creativity flows freely and innovation takes shape.",
  },

  forest: {
    ...baseProfileData,
    occupation: "Nature-Inspired Developer & Eco Advocate",
    bio: "Drawing inspiration from the natural world, I create sustainable digital solutions. Passionate about green technology and environmental conservation.",
  },

  beach: {
    ...baseProfileData,
    occupation: "Coastal Developer & Digital Nomad",
    bio: "Combining the rhythm of ocean waves with the flow of code. Living the dream of working from paradise while building amazing digital experiences.",
  },

  sunset: {
    ...baseProfileData,
    occupation: "Golden Hour Photographer & Developer",
    bio: "Capturing the beauty of fleeting moments and translating them into digital art. Inspired by warm colors and the magic of sunset hours.",
  },

  cosmic: {
    ...baseProfileData,
    occupation: "Space Enthusiast & Quantum Developer",
    bio: "Exploring the infinite possibilities of the universe through code. Fascinated by space exploration, quantum computing, and the mysteries of the cosmos.",
  },

  neon: {
    ...baseProfileData,
    occupation: "Cyberpunk Designer & Future Architect",
    bio: "Living in the intersection of technology and neon dreams. Creating digital experiences that pulse with electric energy and futuristic vibes.",
  },

  glacier: {
    ...baseProfileData,
    occupation: "Arctic Explorer & Cool-Tech Developer",
    bio: "Inspired by the pristine beauty of glacial landscapes. Building clean, efficient solutions with the precision and purity of ice crystals.",
  },

  lava: {
    ...baseProfileData,
    occupation: "Volcanic Creator & High-Energy Developer",
    bio: "Channeling the raw power of molten creation into digital innovation. Passionate about building explosive, dynamic applications that ignite possibilities.",
  },

  aurora: {
    ...baseProfileData,
    occupation: "Northern Lights Chaser & Mystical Coder",
    bio: "Mesmerized by the dancing colors of aurora borealis. Creating magical digital experiences that shimmer with otherworldly beauty and wonder.",
  },

  ocean: {
    ...baseProfileData,
    occupation: "Deep Sea Explorer & Fluid Developer",
    bio: "Diving deep into the mysteries of both ocean depths and code complexity. Fluid in approach, powerful in execution, vast in imagination.",
  },

  desert: {
    ...baseProfileData,
    occupation: "Desert Wanderer & Minimalist Developer",
    bio: "Finding clarity in the vast emptiness of desert landscapes. Creating clean, focused solutions with the endurance and wisdom of ancient sands.",
  },

  sky: {
    ...baseProfileData,
    occupation: "Cloud Architect & Sky-High Dreamer",
    bio: "Head in the clouds, feet on the ground. Building scalable cloud solutions while chasing dreams as vast and limitless as the open sky.",
  },

  retro: {
    ...baseProfileData,
    occupation: "Vintage Tech Enthusiast & Retro Designer",
    bio: "Bringing the charm of yesteryear into modern digital experiences. Passionate about pixel art, vintage aesthetics, and nostalgic user interfaces.",
  },

  cyberpunk: {
    ...baseProfileData,
    occupation: "Cyber Security Expert & Digital Rebel",
    bio: "Navigating the digital underground with style. Expert in cybersecurity, blockchain technology, and creating secure futuristic applications.",
  },
};

// Get theme-specific profile data
export const getThemeProfileData = (theme: string): ProfileData => {
  return (
    (themeProfileData as Record<string, ProfileData>)[theme] ||
    defaultProfileData
  );
};

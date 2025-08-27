export interface ProfileData {
  firstName: string;
  lastName: string;
  occupation: string;
  profilePicUrl: string;
  bio: string;
  socialLinks: SocialLink[];
  contactLinks: ContactLink[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon?: string;
}

export interface ContactLink {
  type: "tel" | "wa" | "mailto" | "map";
  value: string;
  text: string;
}

export interface ThemeConfig {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
    cardBg: string;
  };
  styles: {
    containerClasses: string;
    cardClasses: string;
    linkClasses: string;
    linkHoverClasses: string;
    buttonClasses: string;
    profileImageClasses: string;
    titleClasses: string;
    tabClasses?: string;
    tabActiveClasses?: string;
    sectionTitleClasses?: string;
    textClasses?: string;
  };
  backgroundImage?: string;
  customElements?: {
    waves?: boolean;
    particles?: boolean;
    gradients?: boolean;
  };
  layout?: {
    cardStyle?: 'default' | 'hexagon' | 'circle' | 'diamond' | 'curved' | 'glass' | 'neon';
    profilePosition?: 'center' | 'left' | 'right' | 'top';
    orientation?: 'vertical' | 'horizontal';
  };
}

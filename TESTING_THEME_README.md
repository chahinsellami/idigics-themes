# Testing Theme

This is a special theme designed for personal modifications and experiments. You can freely modify this theme without affecting the other themes.

## How to Modify

1. **Colors**: Edit the `colors` object in the `theme` constant in `/src/app/themes/testing/page.tsx`
2. **Styles**: Modify the CSS classes in the `styles` object within the same file
3. **Layout**: Change the layout configuration in the theme object
4. **Custom Elements**: Add or remove custom visual elements

All theme configuration is now inline in each theme page, so you can modify the testing theme directly in its page file without affecting other themes.

## Theme Structure

```typescript
export const testingTheme: ThemeConfig = {
  name: "Testing",
  colors: {
    primary: "#10b981", // Main brand color
    secondary: "#059669", // Secondary brand color
    accent: "#fbbf24", // Accent color for highlights
    background: "#f0f9ff", // Page background
    text: "#0c4a6e", // Main text color
    cardBg: "#ffffff", // Card background
  },
  styles: {
    // All the CSS classes for different elements
  },
  layout: {
    cardStyle: "default", // Card visual style
    profilePosition: "center", // Profile position
    orientation: "vertical", // Layout orientation
  },
  customElements: {
    gradients: true, // Enable gradient effects
  },
};
```

## Quick Color Schemes

Here are some pre-made color schemes you can copy and paste:

### Sunset Orange

```typescript
colors: {
  primary: "#ea580c",
  secondary: "#dc2626",
  accent: "#fbbf24",
  background: "#fff7ed",
  text: "#7c2d12",
  cardBg: "#ffffff",
}
```

### Ocean Blue

```typescript
colors: {
  primary: "#0369a1",
  secondary: "#0284c7",
  accent: "#06b6d4",
  background: "#f0f9ff",
  text: "#0c4a6e",
  cardBg: "#ffffff",
}
```

### Purple Dreams

```typescript
colors: {
  primary: "#7c3aed",
  secondary: "#8b5cf6",
  accent: "#a78bfa",
  background: "#f3f4f6",
  text: "#3730a3",
  cardBg: "#ffffff",
}
```

## Tips

- Use online color palette generators like [Coolors.co](https://coolors.co)
- Test contrast ratios for accessibility
- Use CSS utilities from Tailwind CSS for styling
- The theme supports gradients, shadows, and animations
- Check the browser console for any style errors

Happy theming! 🎨

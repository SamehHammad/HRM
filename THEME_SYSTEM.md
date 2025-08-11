# Theme System Documentation

## Overview

The theme system provides a comprehensive solution for managing application themes with auto-generation capabilities, professional UI, and global theme integration.

## Features

### 🎨 Auto Generate Theme

- **Magic Button**: Click the "Auto Generate Theme" button with the sparkles icon to instantly generate professional color schemes
- **Color Palettes**: Uses predefined professional color palettes from `lib/data.ts`
- **One-Click Application**: Generated themes are applied immediately for preview

### 🎯 Professional UI

- **Modern Design**: Clean, professional interface with smooth animations
- **Theme Preview**: Real-time preview of theme colors
- **Responsive Layout**: Works perfectly on all device sizes
- **Interactive Elements**: Hover effects, transitions, and visual feedback

### 🌐 Global Theme Integration

- **CSS Variables**: Themes are applied using CSS custom properties
- **Component Integration**: All UI components automatically use theme colors
- **Persistence**: Themes are saved in localStorage and persist across sessions
- **Context Provider**: React context manages theme state globally

## Quick Start

### 1. Auto Generate a Theme

```tsx
// In ThemeCreator component
const autoGenerateTheme = () => {
  const randomPalette =
    colorPalettes[Math.floor(Math.random() * colorPalettes.length)];

  setCustomTheme((prev) => ({
    ...prev,
    colors: randomPalette,
  }));

  toast.success(t("autoGenerateSuccess"));
};
```

### 2. Apply Theme Globally

```tsx
// Using the theme context
import { useTheme } from "@/lib/theme-context";

const { applyTheme, currentTheme } = useTheme();

// Apply a theme
applyTheme(themeData);
```

### 3. Use Theme Colors in Components

```tsx
// Theme-aware button variants
<Button variant="theme-primary">Primary Button</Button>
<Button variant="theme-secondary">Secondary Button</Button>
<Button variant="theme-accent">Accent Button</Button>

// Theme-aware card
<Card theme>
  <CardContent>Theme-aware content</CardContent>
</Card>
```

## Color Palettes

The system includes 5 professional color palettes:

1. **Modern & Trustworthy** - Blue-based professional scheme
2. **Minimal & Elegant** - Black and gold sophisticated scheme
3. **Playful & Energetic** - Vibrant and energetic colors
4. **Natural & Organic** - Earth tones and natural colors
5. **Sleek & Modern Dark** - Dark mode with accent colors

## Theme Structure

```typescript
interface Theme {
  _id: string;
  name: string;
  description?: string;
  colors: {
    primary: string; // Main brand color
    secondary: string; // Secondary brand color
    accent: string; // Accent/highlight color
    background: string; // Background color
    foreground: string; // Text color
  };
  isDefault: boolean;
  isCustom?: boolean;
  createdAt: string;
  updatedAt: string;
}
```

## CSS Integration

The theme system automatically generates CSS variables:

```css
:root {
  --primary: hsl(220, 100%, 50%);
  --secondary: hsl(30, 100%, 50%);
  --accent: hsl(160, 100%, 50%);
  --background: hsl(0, 0%, 100%);
  --foreground: hsl(0, 0%, 10%);
  /* ... additional variables */
}
```

## Theme-Aware Components

### Button Variants

- `theme-primary` - Uses theme primary color
- `theme-secondary` - Uses theme secondary color
- `theme-accent` - Uses theme accent color

### Card Component

- Add `theme` prop to enable theme-aware styling
- Automatically uses theme background and border colors

### CSS Classes

- `.theme-primary-bg` - Background with primary color
- `.theme-secondary-bg` - Background with secondary color
- `.theme-accent-bg` - Background with accent color
- `.theme-primary-text` - Text with primary color
- `.theme-secondary-text` - Text with secondary color
- `.theme-accent-text` - Text with accent color

## Usage Examples

### Creating a Custom Theme

```tsx
import { ThemeCreator } from "@/components/admin/themesManagement/ThemeCreator";

<ThemeCreator
  showCustomForm={showForm}
  loading={loading}
  onShowCustomForm={setShowForm}
  onCreateTheme={handleCreateTheme}
/>;
```

### Applying Theme in Components

```tsx
import { useTheme } from "@/lib/theme-context";

function MyComponent() {
  const { currentTheme, applyTheme } = useTheme();

  return (
    <div
      style={{
        backgroundColor: currentTheme?.colors.background,
        color: currentTheme?.colors.foreground,
      }}
    >
      <Button variant="theme-primary">Themed Button</Button>
    </div>
  );
}
```

### Theme Integration Component

```tsx
import { ThemeIntegration } from "@/components/ThemeIntegration";

// Wrap your app with ThemeIntegration
<ThemeProvider>
  <ThemeIntegration>
    <YourApp />
  </ThemeIntegration>
</ThemeProvider>;
```

## File Structure

```
├── lib/
│   ├── theme-context.tsx          # Theme context and provider
│   └── data.ts                    # Color palettes
├── components/
│   ├── ThemeIntegration.tsx       # Theme integration component
│   ├── ui/
│   │   ├── button.tsx            # Theme-aware button variants
│   │   └── card.tsx              # Theme-aware card component
│   └── admin/themesManagement/
│       ├── ThemeCreator.tsx      # Auto-generate feature
│       ├── ThemeManager.tsx      # Theme management
│       └── ThemeCard.tsx         # Individual theme cards
└── app/[locale]/admin/themes/
    └── page.tsx                  # Theme management page
```

## Best Practices

1. **Use Theme Context**: Always use the `useTheme` hook to access theme data
2. **CSS Variables**: Leverage CSS variables for consistent theming
3. **Component Variants**: Use theme-aware component variants when available
4. **Contrast**: Ensure proper contrast ratios for accessibility
5. **Persistence**: Themes are automatically saved to localStorage

## Customization

### Adding New Color Palettes

```typescript
// In lib/data.ts
export const colorPalettes = [
  // ... existing palettes
  {
    primary: "#YOUR_PRIMARY",
    secondary: "#YOUR_SECONDARY",
    accent: "#YOUR_ACCENT",
    background: "#YOUR_BACKGROUND",
    foreground: "#YOUR_FOREGROUND",
  },
];
```

### Custom Theme-Aware Components

```tsx
import { withTheme } from "@/components/ThemeIntegration";

const MyComponent = withTheme(({ theme, ...props }) => {
  return (
    <div
      style={{
        backgroundColor: theme?.colors.background,
        color: theme?.colors.foreground,
      }}
    >
      {props.children}
    </div>
  );
});
```

## Troubleshooting

### Theme Not Applying

1. Check if `ThemeProvider` is wrapping your app
2. Verify `ThemeIntegration` component is included
3. Ensure CSS variables are being set correctly

### Auto-Generate Not Working

1. Verify `colorPalettes` are imported correctly
2. Check console for any JavaScript errors
3. Ensure the function is being called properly

### Colors Not Updating

1. Clear localStorage and refresh
2. Check if theme context is working
3. Verify CSS variables are being applied to root element

## Future Enhancements

- [ ] Theme presets for different industries
- [ ] Advanced color palette generation
- [ ] Theme export/import functionality
- [ ] Dark/light mode variants
- [ ] Theme analytics and usage tracking

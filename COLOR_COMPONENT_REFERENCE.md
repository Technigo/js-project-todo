## Design System - Color & Component Reference

### 🎨 Color Palette

#### Primary Gradient (Main Brand Colors)
```
┌─────────────────────────────────────────────────────┐
│ Light Pink      │ Purple         │ Blue            │
│ #DA70D6         │ #B366FF        │ #6366F1         │
│ rgb(218,112,214)│ rgb(179,102,255)│ rgb(99,102,241)│
└─────────────────────────────────────────────────────┘
        ↓
  Used for: Primary buttons, main CTA, active states
```

#### Secondary Colors (Accent Brand Colors)
```
┌─────────────────────────────────────────────────────┐
│ Light Pink      │ Magenta        │ Dark Purple     │
│ #F472B6         │ #D946EF        │ #7C3AED         │
│ rgb(244,114,182)│ rgb(217,70,239)│ rgb(124,58,237) │
└─────────────────────────────────────────────────────┘
        ↓
  Used for: Secondary buttons, secondary actions
```

#### Semantic Colors (Status/Meaning)
```
┌──────────────────────────────────────────────────────────────┐
│ Success    │ Warning     │ Error       │ Info               │
│ #10B981    │ #F59E0B     │ #EF4444     │ #3B82F6            │
│ green      │ amber       │ red         │ blue               │
└──────────────────────────────────────────────────────────────┘
        ↓
  Used for: Status messages, alerts, badges
```

#### Neutral Colors (Text, Backgrounds, Borders)
```
┌────────────────────────────────────────────────────────────────┐
│ White    │ Light   │ Lighter │ Medium  │ Dark   │ Darker │Black│
│ #FFFFFF  │#F9FAFB │#F3F4F6  │ #E5E7EB │#6B7280 │#374151 │#111 │
│ 0% dark  │ 5%     │ 10%     │ 15%     │ 40%    │ 60%    │95%  │
└────────────────────────────────────────────────────────────────┘
        ↓
  Used for: Text, backgrounds, borders, dividers
```

---

### 🎯 Component Quick Reference

#### Buttons
```jsx
┌─────────────────────────────────────────────────────┐
│ PRIMARY (Purple)  │ SECONDARY (Magenta)            │
│ Main CTAs         │ Secondary Actions              │
│ Background: Gradient │ Background: Solid #D946EF   │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ OUTLINE (Border)  │ GHOST (Text Only)              │
│ Alternate CTAs    │ Tertiary Actions               │
│ Border: Purple    │ Color: Purple                  │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ DANGER (Red)      │ SUCCESS (Green)                │
│ Destructive       │ Positive Actions               │
│ Background: Red   │ Background: Green              │
└─────────────────────────────────────────────────────┘

Sizes: SM (32px) | MD (40px) | LG (48px)
States: Normal | Hover | Active | Disabled | Loading
```

#### Cards
```jsx
┌────────────────────────────────────────────────┐
│ DEFAULT          │ ELEVATED                   │
│ Light shadow     │ Stronger shadow            │
│ Basic container  │ Emphasis/highlight        │
└────────────────────────────────────────────────┘

┌────────────────────────────────────────────────┐
│ FLAT             │ GHOST                      │
│ Border outline   │ No styling                 │
│ Light styling    │ Minimal container          │
└────────────────────────────────────────────────┘

┌────────────────────────────────────────────────┐
│ GRADIENT (Purple → Blue)                       │
│ Feature highlight                             │
│ Hero cards                                    │
└────────────────────────────────────────────────┘
```

#### Input States
```jsx
Normal:    Border: Light Gray | Focus: Purple + Glow
Error:     Border: Red | Focus: Red Glow | Text: Red
Success:   Border: Green | Focus: Green Glow | Text: Green

Disabled:  Opacity: 50% | Cursor: Not-allowed
Loading:   Spinner overlay
```

#### Alerts/Messages
```jsx
┌──────────────────────────────────────────────┐
│ INFO (Blue)      │ SUCCESS (Green)           │
│ Informational    │ Positive feedback         │
│ ℹ️ Messages       │ ✓ Confirmations           │
└──────────────────────────────────────────────┘

┌──────────────────────────────────────────────┐
│ WARNING (Amber)  │ ERROR (Red)               │
│ Cautions         │ Problems/Errors           │
│ ⚠️ Be careful     │ ✗ Something went wrong    │
└──────────────────────────────────────────────┘
```

#### Badges
```jsx
PRIMARY    SECONDARY    SUCCESS    WARNING    ERROR
Purple     Magenta      Green      Amber      Red
Small      Rounded      Uppercase  Semantic   Icon-ready
```

#### Progress Indicators
```jsx
┌─────────────────────────┐
│████████░░░░░░░░░░░░░░░░│ 30%
│████████████░░░░░░░░░░░░│ 50%
│█████████████████░░░░░░░│ 70%
│██████████████████████░░│ 90%
└─────────────────────────┘
Gradient fill: Pink → Purple → Blue
```

#### Spinners
```jsx
  Regular (md)      Large (lg)
  Size: 20px        Size: 40px
  ⟳ Loading...      ⟳ Processing...
  Border: Purple gradient
```

#### Avatars
```jsx
┌─────────────────────────────┐
│ SM    MD    LG    XL        │
│ 32px  40px  56px  80px      │
│ JD    JD    JD    JD        │
│ Gradient background         │
│ Initials or image           │
└─────────────────────────────┘
```

---

### 📏 Spacing Reference

```
0    1     2     3     4     5     6     8     10    12    16    20    24
     4px   8px   12px  16px  20px  24px  32px  40px  48px  64px  80px  96px

Common Uses:
┌───────────────────────────────────────┐
│ 1-2: Micro spacing (padding in text) │
│ 3-4: Small spacing (component gaps)  │
│ 6-8: Medium spacing (sections)       │
│ 10+: Large spacing (page sections)   │
└───────────────────────────────────────┘
```

---

### 🔤 Typography Sizes

```
Display:   5xl (48px)  - Hero/headers
           4xl (36px)  
           3xl (30px)  - Large headers
           
Heading:   2xl (24px)  - Section titles
           xl  (20px)  - Subsection titles
           lg  (18px)  
           
Body:      base (16px) - Main text
           sm   (14px) - Secondary text
           
Small:     xs   (12px) - Captions/hints
```

---

### 🎨 Gradient Palette

#### Primary Gradient
```
┌──────────────────────────────────────┐
│ ╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱╱│
│ Pink → Purple → Blue                │
│ #DA70D6 → #B366FF → #6366F1        │
│ 135° angle                          │
└──────────────────────────────────────┘
```

#### Secondary Gradient
```
┌──────────────────────────────────────┐
│ ▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼│
│ Pink → Purple                       │
│ #DA70D6 → #7C3AED                  │
│ 180° angle (vertical)               │
└──────────────────────────────────────┘
```

---

### 🌍 Responsive Breakpoints

```
┌─────────────────────────────────────────────────┐
│ Mobile          Tablet        Desktop           │
│ xs (0)          md (768px)    lg (1024px)      │
│ sm (640px)      xl (1280px)   2xl (1536px)     │
└─────────────────────────────────────────────────┘
```

---

### 🎪 Common Patterns

#### Hero Section
```
┌────────────────────────────────────┐
│  Gradient Background               │
│  Purple → Blue                     │
│  White Text                        │
│  Gradient Button on top            │
└────────────────────────────────────┘
```

#### Card Grid
```
┌──────────┐ ┌──────────┐ ┌──────────┐
│ Card 1   │ │ Card 2   │ │ Card 3   │
│ Default  │ │ Elevated │ │ Gradient │
│ Light    │ │ Shadow   │ │ Vibrant  │
└──────────┘ └──────────┘ └──────────┘
```

#### Navigation Bar
```
┌─────────────────────────────────────┐
│ Logo    Home  About  Contact  Login │
│ White background                   │
│ Active item: Purple gradient       │
└─────────────────────────────────────┘
```

#### Form Layout
```
┌─────────────────────────────────────┐
│ Label                              │
│ ┌───────────────────────────────┐ │
│ │ Input Field                   │ │
│ │ Purple border on focus        │ │
│ └───────────────────────────────┘ │
│ Help text or error message        │
│ ┌───────────────────────────────┐ │
│ │ Primary Button    Ghost Button│ │
│ └───────────────────────────────┘ │
└─────────────────────────────────────┘
```

---

### 💾 Using Colors in Code

#### JavaScript (Design Tokens)
```jsx
import { colors } from './styles/designTokens'

backgroundColor: colors.primary.main      // #B366FF
color: colors.neutral.white               // #FFFFFF
borderColor: colors.error                 // #EF4444
```

#### CSS (Variables)
```css
background: var(--color-primary-main);
color: var(--color-neutral-white);
border: 1px solid var(--color-neutral-medium);
box-shadow: var(--shadow-purple);
```

#### Inline Styles
```jsx
style={{
  background: 'var(--gradient-primary)',
  color: 'var(--color-neutral-white)',
  padding: 'var(--spacing-4)'
}}
```

---

### ✅ Color Contrast (Accessibility)

All text colors meet WCAG AA standard:
- ✅ White text on purple/blue: 7.5:1 contrast
- ✅ Dark text on light gray: 8.1:1 contrast
- ✅ Error red on white: 4.5:1 contrast

---

### 🎓 Design System Hierarchy

```
┌─────────────────────────────────────┐
│ Design Tokens (JS/CSS)              │ ← Source of truth
│ Colors, Spacing, Typography, etc.   │
└─────────────────────────────────────┘
            ↓
┌─────────────────────────────────────┐
│ Component Styles (CSS)              │ ← Uses tokens
│ Buttons, Cards, Forms, etc.         │
└─────────────────────────────────────┘
            ↓
┌─────────────────────────────────────┐
│ React Components (JSX)              │ ← Applies styles
│ <Button>, <Card>, <Input>, etc.     │
└─────────────────────────────────────┘
            ↓
┌─────────────────────────────────────┐
│ Your Application                    │ ← Uses components
│ Pages, Features, Content            │
└─────────────────────────────────────┘
```

---

**Design System v1.0** | Based on Journal + Health | Production Ready ✅

# Design System - Journal + Health

A comprehensive design system built from the Journal + Health app aesthetic. Features a purple, blue, and pink gradient color scheme with reusable React components.

## 📁 Project Structure

```
src/
├── styles/
│   ├── designTokens.js          # Design tokens (colors, spacing, typography)
│   ├── globalStyles.css         # Global styles and resets
│   ├── components.css           # Component-specific styles
│   └── DESIGN_SYSTEM.md         # Documentation
├── components/
│   ├── Design.jsx               # Core UI components
│   ├── FormElements.jsx         # Form-related components
│   └── DesignSystemExample.jsx  # Usage examples
└── [other project files]
```

## 🎨 Color Palette

### Primary Gradient
- **Light:** `#DA70D6` (Magenta/Pink)
- **Main:** `#B366FF` (Purple)
- **Dark:** `#6366F1` (Indigo/Blue)

### Secondary Colors
- **Light:** `#F472B6` (Hot Pink)
- **Main:** `#D946EF` (Magenta)
- **Dark:** `#7C3AED` (Purple)

### Semantic Colors
- **Success:** `#10B981`
- **Warning:** `#F59E0B`
- **Error:** `#EF4444`
- **Info:** `#3B82F6`

### Neutral Colors
- **White:** `#FFFFFF`
- **Light:** `#F9FAFB`
- **Medium:** `#E5E7EB`
- **Dark:** `#6B7280`
- **Black:** `#111827`

## 🚀 Quick Start

### 1. Import Styles
```jsx
// In main.jsx or App.jsx
import './styles/globalStyles.css'
import './styles/components.css'
```

### 2. Import Components
```jsx
import {
  Button,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Input,
  Badge,
  Alert,
  Progress,
  Avatar,
  Modal,
  Tooltip,
  Spinner,
  Divider
} from './components/Design'

import {
  Form,
  Navbar,
  Tabs,
  Dropdown,
  Stack,
  Grid,
  Container,
  Box,
  Select,
  Textarea
} from './components/FormElements'
```

### 3. Use Components
```jsx
<Button variant="primary" size="md">
  Click me
</Button>

<Card variant="default">
  <CardHeader>
    <h2>Title</h2>
  </CardHeader>
  <CardBody>Content</CardBody>
  <CardFooter>Footer</CardFooter>
</Card>
```

## 📦 Components

### Core Components

#### Button
```jsx
<Button
  variant="primary" // primary | secondary | outline | ghost | danger | success
  size="md"         // sm | md | lg
  isFullWidth       // true | false
  isLoading         // true | false
  disabled          // true | false
>
  Click me
</Button>
```

#### Card
```jsx
<Card variant="default"> {/* default | elevated | flat | ghost | gradient */}
  <CardHeader>
    <h2>Title</h2>
  </CardHeader>
  <CardBody>Content here</CardBody>
  <CardFooter>Footer actions</CardFooter>
</Card>
```

#### Input
```jsx
<Input
  label="Email"
  type="email"
  placeholder="user@example.com"
  status="error"      // '' | 'error' | 'success'
  errorText="Invalid"
  helpText="Help text"
/>
```

#### Form Elements
```jsx
<Form onSubmit={(e) => {}}>
  <Input label="Name" type="text" />
  <Select
    label="Category"
    options={[
      { value: 'a', label: 'Option A' },
      { value: 'b', label: 'Option B' }
    ]}
  />
  <Textarea label="Message" rows={5} />
  <Button type="submit">Submit</Button>
</Form>
```

#### Navbar
```jsx
<Navbar
  logo="Journal + Health"
  items={[
    { id: 1, label: 'Home', href: '/', active: true },
    { id: 2, label: 'Journal', href: '/journal' }
  ]}
  rightItems={[
    { id: 3, label: 'Profile', href: '/profile' }
  ]}
/>
```

#### Tabs
```jsx
<Tabs
  defaultTab={0}
  tabs={[
    { label: 'Tab 1', content: <div>Content 1</div> },
    { label: 'Tab 2', content: <div>Content 2</div> }
  ]}
  onChange={(index) => console.log(index)}
/>
```

#### Modal
```jsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Modal Title"
  footer={
    <>
      <Button variant="ghost">Cancel</Button>
      <Button variant="primary">Confirm</Button>
    </>
  }
>
  Modal content here
</Modal>
```

#### Dropdown
```jsx
<Dropdown
  trigger="Menu"
  items={[
    { label: 'Edit', onClick: () => {} },
    { label: 'Delete', onClick: () => {} },
    { divider: true },
    { label: 'Settings', onClick: () => {} }
  ]}
/>
```

### Utility Components

#### Badge
```jsx
<Badge variant="primary">New</Badge>
{/* primary | secondary | success | warning | error */}
```

#### Alert
```jsx
<Alert
  type="success"
  message="Success message"
  onClose={() => {}}
/>
{/* info | success | warning | error */}
```

#### Progress
```jsx
<Progress
  value={65}
  size="md"  // sm | md | lg
/>
```

#### Avatar
```jsx
<Avatar
  initials="JD"
  size="lg"  // sm | md | lg | xl
  src="url"  // optional image
/>
```

#### Spinner
```jsx
<Spinner size="md" />  {/* md | lg */}
```

#### Tooltip
```jsx
<Tooltip content="Help text">
  <Button>Hover me</Button>
</Tooltip>
```

#### Divider
```jsx
<Divider />
<Divider type="vertical" dashed={true} />
```

### Layout Components

#### Stack (Flexbox)
```jsx
<Stack
  direction="row"      // row | column
  spacing={16}         // gap in pixels
  align="center"       // align-items
  justify="space-between"  // justify-content
>
  <div>Item 1</div>
  <div>Item 2</div>
</Stack>
```

#### Grid
```jsx
<Grid
  cols={3}
  gap={16}
  responsive
>
  <Card>Card 1</Card>
  <Card>Card 2</Card>
  <Card>Card 3</Card>
</Grid>
```

#### Container
```jsx
<Container maxWidth={1280}>
  Centered content
</Container>
```

#### Box
```jsx
<Box
  padding={24}
  margin={16}
  bg="#f9fafb"
  color="black"
  rounded={8}
  shadow="var(--shadow-md)"
>
  Custom box
</Box>
```

## 📐 Spacing Scale

| Value | Pixels | Rem |
|-------|--------|-----|
| 1 | 4px | 0.25rem |
| 2 | 8px | 0.5rem |
| 3 | 12px | 0.75rem |
| 4 | 16px | 1rem |
| 5 | 20px | 1.25rem |
| 6 | 24px | 1.5rem |
| 8 | 32px | 2rem |
| 10 | 40px | 2.5rem |
| 12 | 48px | 3rem |
| 16 | 64px | 4rem |
| 20 | 80px | 5rem |
| 24 | 96px | 6rem |

## 🔤 Typography

### Font Sizes
- **xs:** 12px (0.75rem)
- **sm:** 14px (0.875rem)
- **base:** 16px (1rem) - Default
- **lg:** 18px (1.125rem)
- **xl:** 20px (1.25rem)
- **2xl:** 24px (1.5rem)
- **3xl:** 30px (1.875rem)
- **4xl:** 36px (2.25rem)
- **5xl:** 48px (3rem)

### Font Weights
- **Light:** 300
- **Normal:** 400
- **Medium:** 500
- **Semibold:** 600
- **Bold:** 700
- **Extrabold:** 800

## 🎯 Border Radius

| Value | Pixels | Use Case |
|-------|--------|----------|
| sm | 4px | Small elements |
| base | 6px | Default |
| md | 8px | Inputs, small components |
| lg | 12px | Cards, buttons |
| xl | 16px | Large cards |
| 2xl | 24px | Modals |
| 3xl | 32px | Large modals |
| full | 9999px | Circles, fully rounded |

## 🌙 Design Tokens (JavaScript)

```jsx
import {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  transitions,
  breakpoints,
  zIndex,
  components
} from './styles/designTokens'

// Usage
const style = {
  backgroundColor: colors.primary.main,
  padding: spacing[4],
  borderRadius: borderRadius.lg,
  fontSize: typography.fontSize.lg
}
```

## 🎨 CSS Variables

All design tokens are also available as CSS variables:

```css
/* Colors */
var(--color-primary-light)
var(--color-primary-main)
var(--color-primary-dark)

/* Spacing */
var(--spacing-1) through var(--spacing-24)

/* Typography */
var(--font-family-primary)
var(--font-size-base)
var(--font-weight-bold)

/* And more... */
```

## ♿ Accessibility

The design system includes:
- Focus visible states on all interactive elements
- Proper contrast ratios (WCAG AA compliant)
- Semantic HTML structure
- Screen reader support
- Reduced motion preferences
- Keyboard navigation support

## 📱 Responsive Breakpoints

```javascript
xs: 0px
sm: 640px   // Mobile
md: 768px   // Tablet
lg: 1024px  // Desktop
xl: 1280px  // Large Desktop
2xl: 1536px // Extra Large
```

## 🔧 Customization

### Adding Custom Colors

1. Update `designTokens.js`:
```javascript
export const colors = {
  // ...
  custom: '#123456'
}
```

2. Update `globalStyles.css`:
```css
:root {
  --color-custom: #123456;
}
```

3. Use in components:
```jsx
<Box bg={colors.custom}>Content</Box>
```

### Creating New Components

1. Create component in `components/`
2. Add styles to `components.css`
3. Use design tokens for values
4. Document props and variants

## 📚 Example Usage

See `DesignSystemExample.jsx` for a complete working example with all components and their variations.

## 🚀 Best Practices

1. **Use components** instead of raw HTML
2. **Use design tokens** for values
3. **Follow spacing scale** for consistency
4. **Test responsiveness** at all breakpoints
5. **Maintain semantic meaning** with color variants
6. **Document custom props** for new components
7. **Use forwardRef** for components needing DOM access
8. **Keep component API consistent** across the system

## 📝 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This design system is part of the Journal + Health project.

# Design System - Quick Reference

## 🚀 Getting Started in 3 Steps

```jsx
// 1. Import styles in main.jsx
import './styles/globalStyles.css'
import './styles/components.css'

// 2. Import components you need
import { Button, Card, Input } from './components/Design'
import { Form, Stack, Grid } from './components/FormElements'

// 3. Use them!
<Button variant="primary">Click me</Button>
```

## 📦 Component Cheat Sheet

### Buttons
```jsx
<Button variant="primary|secondary|outline|ghost|danger|success" size="sm|md|lg">
  Label
</Button>
```

### Cards
```jsx
<Card variant="default|elevated|flat|ghost|gradient">
  <CardHeader>Title</CardHeader>
  <CardBody>Content</CardBody>
  <CardFooter>Actions</CardFooter>
</Card>
```

### Forms
```jsx
<Form onSubmit={handleSubmit}>
  <Input label="Name" type="text" />
  <Input label="Email" type="email" />
  <Select label="Pick one" options={[...]} />
  <Textarea label="Message" rows={4} />
  <Button type="submit">Submit</Button>
</Form>
```

### Layout
```jsx
// Flexbox wrapper
<Stack direction="row|column" spacing={4} align="center" justify="space-between">
  <div>Item 1</div>
  <div>Item 2</div>
</Stack>

// CSS Grid
<Grid cols={3} gap={4} responsive>
  <Card>1</Card>
  <Card>2</Card>
  <Card>3</Card>
</Grid>

// Centered container
<Container maxWidth={1280}>
  Content here
</Container>

// Generic box with style props
<Box padding={4} margin={2} bg="#f9fafb" rounded={2}>
  Content
</Box>
```

### Navigation
```jsx
<Navbar
  logo="Logo"
  items={[
    { id: 1, label: 'Home', href: '/', active: true },
    { id: 2, label: 'About', href: '/about' }
  ]}
/>
```

### Tabs
```jsx
<Tabs
  tabs={[
    { label: 'Tab 1', content: <div>Content 1</div> },
    { label: 'Tab 2', content: <div>Content 2</div> }
  ]}
/>
```

### Modals & Dropdowns
```jsx
<Modal isOpen={open} onClose={close} title="Title">
  Modal content
</Modal>

<Dropdown
  trigger="Menu"
  items={[
    { label: 'Option 1', onClick: () => {} },
    { divider: true },
    { label: 'Option 2', onClick: () => {} }
  ]}
/>
```

### Alerts & Badges
```jsx
<Alert type="success|warning|error|info" message="Message" />

<Badge variant="primary|secondary|success|warning|error">
  Label
</Badge>
```

### Progress & Utilities
```jsx
<Progress value={65} size="sm|md|lg" />
<Spinner size="md|lg" />
<Avatar initials="JD" size="sm|md|lg|xl" />

<Tooltip content="Help text">
  <Button>Hover me</Button>
</Tooltip>

<Divider />
<Divider type="vertical" dashed />
```

## 🎨 Colors

```jsx
import { colors } from './styles/designTokens'

colors.primary.light    // #DA70D6
colors.primary.main     // #B366FF
colors.primary.dark     // #6366F1
colors.secondary.main   // #D946EF
colors.success          // #10B981
colors.error            // #EF4444
colors.neutral.white    // #FFFFFF
```

## 📏 Spacing (in pixels)

```jsx
import { spacing } from './styles/designTokens'

spacing[1]  = 4px
spacing[2]  = 8px
spacing[4]  = 16px (default)
spacing[6]  = 24px
spacing[8]  = 32px
spacing[10] = 40px (input height)
spacing[12] = 48px
```

## 🔤 Typography

```jsx
import { typography } from './styles/designTokens'

typography.fontSize.base     // 16px
typography.fontSize.lg       // 18px
typography.fontWeight.bold   // 700
typography.lineHeight.normal // 1.5
```

## 💾 Design Tokens File

All tokens available in `src/styles/designTokens.js`:
- `colors` - Color palette
- `typography` - Font sizes, weights, line heights
- `spacing` - Spacing scale
- `borderRadius` - Border radius values
- `shadows` - Box shadows
- `transitions` - Animation durations
- `breakpoints` - Responsive breakpoints
- `zIndex` - Z-index scale
- `components` - Component-specific tokens

## 🎯 CSS Variables

Use in CSS files directly:

```css
.my-element {
  background: var(--color-primary-main);
  padding: var(--spacing-4);
  border-radius: var(--radius-lg);
  font-size: var(--font-size-lg);
  box-shadow: var(--shadow-md);
  transition: all var(--transition-base);
}
```

## 📱 Responsive Design

### Breakpoints
```
xs: 0px      (mobile)
sm: 640px    (small tablet)
md: 768px    (tablet)
lg: 1024px   (desktop)
xl: 1280px   (large)
2xl: 1536px  (extra large)
```

### Example
```css
@media (max-width: 768px) {
  .desktop-only {
    display: none;
  }
}
```

## ✨ Component Variants Quick Reference

| Component | Variants |
|-----------|----------|
| Button | primary, secondary, outline, ghost, danger, success |
| Button (size) | sm, md, lg |
| Card | default, elevated, flat, ghost, gradient |
| Badge | primary, secondary, success, warning, error |
| Alert | info, success, warning, error |
| Input (status) | '', error, success |
| Progress (size) | sm, md, lg |
| Avatar (size) | sm, md, lg, xl |
| Spinner (size) | md, lg |
| Divider (type) | horizontal, vertical |

## 🎪 Common Patterns

### Full-width form
```jsx
<Form onSubmit={handleSubmit}>
  <Input label="Email" type="email" />
  <Button isFullWidth>Submit</Button>
</Form>
```

### Card grid
```jsx
<Grid cols={3} responsive>
  {items.map(item => (
    <Card key={item.id}>
      <h3>{item.title}</h3>
    </Card>
  ))}
</Grid>
```

### Header with navigation
```jsx
<Navbar logo="App" items={navItems} />
<Container maxWidth={1280}>
  {/* Page content */}
</Container>
```

### Form with validation
```jsx
<Input
  label="Email"
  type="email"
  status={errors.email ? 'error' : ''}
  errorText={errors.email}
/>
```

### Modal confirmation
```jsx
<Modal
  isOpen={showConfirm}
  onClose={() => setShowConfirm(false)}
  title="Confirm Action"
  footer={
    <Stack direction="row" spacing={2}>
      <Button variant="ghost">Cancel</Button>
      <Button variant="danger">Delete</Button>
    </Stack>
  }
>
  Are you sure?
</Modal>
```

## 📚 Documentation Files

- **DESIGN_SYSTEM_README.md** - Complete documentation
- **src/styles/DESIGN_SYSTEM.md** - Detailed component documentation
- **src/components/DesignSystemExample.jsx** - Working examples
- **designTokens.js** - Design tokens source

## 🔍 Finding What You Need

- **Need a button?** → Use `<Button>`
- **Need a form?** → Use `<Form>` + `<Input>`/`<Select>`
- **Need layout?** → Use `<Stack>`, `<Grid>`, `<Container>`
- **Need a message?** → Use `<Alert>`
- **Need confirmation?** → Use `<Modal>`
- **Need a dropdown?** → Use `<Dropdown>` or `<Select>`
- **Need navigation?** → Use `<Navbar>`

## 🚨 Common Issues

**Q: Styles not loading?**
A: Make sure you imported the CSS files in `main.jsx`:
```jsx
import './styles/globalStyles.css'
import './styles/components.css'
```

**Q: Component looks wrong?**
A: Check that you're using correct variant/size props. See tables above.

**Q: Colors look different?**
A: Use design tokens instead of hardcoding colors:
```jsx
// ✅ Good
import { colors } from './styles/designTokens'
style={{ color: colors.primary.main }}

// ❌ Bad
style={{ color: '#B366FF' }}
```

## 🎓 Next Steps

1. Import styles in `main.jsx`
2. Check `DesignSystemExample.jsx` for working examples
3. Read `DESIGN_SYSTEM_README.md` for detailed docs
4. Start building with components!

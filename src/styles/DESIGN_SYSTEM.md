/**
 * DESIGN SYSTEM DOCUMENTATION
 * 
 * This design system is based on the Journal + Health app design
 * Color scheme: Purple, Blue, and Pink gradients
 * 
 * Structure:
 * - designTokens.js: Design tokens (colors, spacing, typography, etc.)
 * - globalStyles.css: Global styles and resets
 * - components.css: Component-specific styles
 * - Design.jsx: Reusable UI components
 * - FormElements.jsx: Form-related components
 */

/**
 * GETTING STARTED
 * 
 * 1. Import styles in your main file (main.jsx):
 *    import './styles/globalStyles.css'
 *    import './styles/components.css'
 * 
 * 2. Import components:
 *    import { Button, Card, Input, Alert } from './components/Design'
 *    import { Form, Navbar, Tabs } from './components/FormElements'
 * 
 * 3. Import design tokens (optional):
 *    import { colors, typography, spacing } from './styles/designTokens'
 */

/**
 * COLOR SYSTEM
 * 
 * Primary Gradient: #DA70D6 → #B366FF → #6366F1
 * Secondary Colors: #F472B6 (light pink) → #D946EF (magenta) → #7C3AED (purple)
 * Neutrals: White, Light Gray, Medium Gray, Dark Gray, Black
 * Semantic: Success (#10B981), Warning (#F59E0B), Error (#EF4444), Info (#3B82F6)
 * 
 * CSS Variables:
 * - --color-primary-light, --color-primary-main, --color-primary-dark
 * - --color-secondary-light, --color-secondary-main, --color-secondary-dark
 * - --color-neutral-*
 * - --color-success, --color-warning, --color-error, --color-info
 */

/**
 * BUTTON COMPONENT
 * 
 * Variants: primary, secondary, outline, ghost, danger, success
 * Sizes: sm (32px), md (40px), lg (48px)
 * 
 * Example:
 * <Button variant="primary" size="md">Click me</Button>
 * <Button variant="danger" isFullWidth>Delete</Button>
 * <Button variant="outline" isLoading>Loading...</Button>
 */

/**
 * CARD COMPONENT
 * 
 * Variants: default, elevated, flat, ghost, gradient
 * 
 * Example:
 * <Card variant="default">
 *   <CardHeader>
 *     <h2>Title</h2>
 *   </CardHeader>
 *   <CardBody>Content</CardBody>
 *   <CardFooter>Footer</CardFooter>
 * </Card>
 */

/**
 * INPUT COMPONENT
 * 
 * Status: '' | 'error' | 'success'
 * 
 * Example:
 * <Input 
 *   label="Email"
 *   type="email"
 *   placeholder="user@example.com"
 *   status="error"
 *   errorText="Invalid email"
 * />
 */

/**
 * FORM COMPONENT
 * 
 * Example:
 * <Form onSubmit={(e) => console.log(e)}>
 *   <Input label="Name" type="text" required />
 *   <Textarea label="Message" rows={5} />
 *   <Select 
 *     label="Category"
 *     options={[
 *       { value: 'health', label: 'Health' },
 *       { value: 'wellness', label: 'Wellness' }
 *     ]}
 *   />
 *   <Button type="submit">Submit</Button>
 * </Form>
 */

/**
 * TABS COMPONENT
 * 
 * Example:
 * <Tabs 
 *   defaultTab={0}
 *   onChange={(index) => console.log(index)}
 *   tabs={[
 *     { label: 'Overview', content: <div>Overview content</div> },
 *     { label: 'Details', content: <div>Details content</div> }
 *   ]}
 * />
 */

/**
 * MODAL COMPONENT
 * 
 * Example:
 * <Modal 
 *   isOpen={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   title="Confirm Action"
 *   footer={
 *     <>
 *       <Button variant="ghost">Cancel</Button>
 *       <Button variant="danger">Delete</Button>
 *     </>
 *   }
 * >
 *   Are you sure?
 * </Modal>
 */

/**
 * NAVBAR COMPONENT
 * 
 * Example:
 * <Navbar
 *   logo="Journal + Health"
 *   items={[
 *     { id: 1, label: 'Home', href: '/', active: true },
 *     { id: 2, label: 'Journal', href: '/journal' },
 *     { id: 3, label: 'Health', href: '/health' }
 *   ]}
 *   rightItems={[
 *     { id: 4, label: 'Profile', href: '/profile' }
 *   ]}
 * />
 */

/**
 * DROPDOWN COMPONENT
 * 
 * Example:
 * <Dropdown
 *   trigger="Menu"
 *   items={[
 *     { label: 'Edit', onClick: () => {} },
 *     { label: 'Delete', onClick: () => {} },
 *     { divider: true },
 *     { label: 'Settings', onClick: () => {} }
 *   ]}
 * />
 */

/**
 * UTILITY COMPONENTS
 * 
 * Badge:
 * <Badge variant="primary">New</Badge>
 * 
 * Alert:
 * <Alert type="success" message="Success!" onClose={() => {}} />
 * 
 * Progress:
 * <Progress value={65} size="md" />
 * 
 * Spinner:
 * <Spinner size="md" />
 * 
 * Avatar:
 * <Avatar initials="JD" size="lg" />
 * 
 * Tooltip:
 * <Tooltip content="Help text">
 *   <Button>Hover me</Button>
 * </Tooltip>
 * 
 * Divider:
 * <Divider />
 * <Divider type="vertical" />
 */

/**
 * LAYOUT COMPONENTS
 * 
 * Stack (Flexbox):
 * <Stack direction="row" spacing={16} align="center">
 *   <div>Item 1</div>
 *   <div>Item 2</div>
 * </Stack>
 * 
 * Grid:
 * <Grid cols={3} gap={16}>
 *   <Card>Card 1</Card>
 *   <Card>Card 2</Card>
 *   <Card>Card 3</Card>
 * </Grid>
 * 
 * Container:
 * <Container maxWidth={1280}>
 *   <h1>Centered content</h1>
 * </Container>
 * 
 * Box:
 * <Box padding={24} bg="#f9fafb" rounded={8}>
 *   Custom box
 * </Box>
 */

/**
 * SPACING SCALE
 * 
 * 1 = 4px    (0.25rem)
 * 2 = 8px    (0.5rem)
 * 3 = 12px   (0.75rem)
 * 4 = 16px   (1rem)     - Default
 * 5 = 20px   (1.25rem)
 * 6 = 24px   (1.5rem)   - Card padding
 * 8 = 32px   (2rem)
 * 10 = 40px  (2.5rem)   - Input height
 * 12 = 48px  (3rem)
 * 16 = 64px  (4rem)
 * 20 = 80px  (5rem)
 * 24 = 96px  (6rem)
 */

/**
 * FONT SIZES
 * 
 * xs = 12px (0.75rem)
 * sm = 14px (0.875rem)
 * base = 16px (1rem) - Default
 * lg = 18px (1.125rem)
 * xl = 20px (1.25rem)
 * 2xl = 24px (1.5rem)
 * 3xl = 30px (1.875rem)
 * 4xl = 36px (2.25rem)
 * 5xl = 48px (3rem)
 */

/**
 * BORDER RADIUS
 * 
 * sm = 4px       (0.25rem)
 * base = 6px     (0.375rem)
 * md = 8px       (0.5rem)   - Inputs
 * lg = 12px      (0.75rem)
 * xl = 16px      (1rem)     - Cards
 * 2xl = 24px     (1.5rem)   - Modals
 * 3xl = 32px     (2rem)
 * full = 9999px  - Perfect circles/rounded buttons
 */

/**
 * SHADOWS
 * 
 * sm = subtle
 * base = default
 * md = cards (default)
 * lg = elevated states
 * xl = modals, popovers
 * purple = gradient accent shadow
 */

/**
 * TRANSITIONS
 * 
 * fast = 150ms ease-out
 * base = 200ms ease-out (default)
 * slow = 300ms ease-out
 * slower = 500ms ease-out
 * 
 * Easing: linear, easeIn, easeOut, easeInOut
 */

/**
 * Z-INDEX SCALE
 * 
 * hide = -1
 * base = 0
 * dropdown = 1000
 * sticky = 1010
 * fixed = 1020
 * backdrop = 1030
 * offcanvas = 1040
 * modal = 1050
 * popover = 1060
 * tooltip = 1070
 */

/**
 * RESPONSIVE BREAKPOINTS
 * 
 * xs = 0px
 * sm = 640px  - Mobile
 * md = 768px  - Tablet
 * lg = 1024px - Desktop
 * xl = 1280px - Large
 * 2xl = 1536px - Extra Large
 * 
 * Usage:
 * @media (max-width: 768px) { }
 */

/**
 * ACCESSIBILITY FEATURES
 * 
 * - Focus visible states on all interactive elements
 * - Screen reader only text (.sr-only)
 * - Proper contrast ratios (WCAG AA compliant)
 * - Semantic HTML
 * - ARIA labels where needed
 * - Reduced motion preferences supported
 */

/**
 * BEST PRACTICES
 * 
 * 1. Use CSS variables from globalStyles.css
 * 2. Use components instead of raw HTML when possible
 * 3. Maintain consistent spacing using the spacing scale
 * 4. Use semantic color variables for meaning
 * 5. Test components at different breakpoints
 * 6. Keep component props consistent with design system
 * 7. Document custom props and variants
 * 8. Use forwardRef for components that need DOM access
 */

/**
 * EXTENDING THE DESIGN SYSTEM
 * 
 * 1. Add new colors to designTokens.js and globalStyles.css
 * 2. Create new components in components/
 * 3. Add component styles to components.css
 * 4. Document the component and its props
 * 5. Test with different states and props
 */

export default {};

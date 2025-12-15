## Design system (based on provided screenshots)

This project uses a **token-first CSS design system** under `src/styles/`.

### Files

- `src/styles/tokens.css`: design tokens (CSS variables)
- `src/styles/base.css`: reset + typography primitives
- `src/styles/components.css`: component classes (button/input/badge/nav/etc.)
- `src/styles/layout.css`: app frame (sidebar + main) + simple layout utilities

### Tokens (most used)

- **Surfaces**: `--ds-color-bg`, `--ds-color-surface`, `--ds-color-surface-2`
- **Text**: `--ds-color-text`, `--ds-color-text-muted`
- **Borders**: `--ds-color-border`
- **Primary action**: `--ds-color-primary` (yellow)
- **Radius**: `--ds-radius-12`, `--ds-radius-16`, `--ds-radius-20`
- **Spacing**: `--ds-space-8`, `--ds-space-12`, `--ds-space-16`, `--ds-space-24`

### Component classes

- **Buttons**: `.ds-button`, `.ds-button--primary`, `.ds-button--ghost`
- **Inputs**: `.ds-input`
- **Cards**: `.ds-card`
- **Sidebar items**: `.ds-nav-item`, `.ds-pill-count`
- **Badges/Tags**: `.ds-badge`, `.ds-chip`, `.ds-dot`
- **Segmented control**: `.ds-segmented`, `.ds-segmented__button`
- **Task rows**: `.ds-task-row`, `.ds-checkbox`

### Usage example

Use classes directly in React:

```jsx
<button className="ds-button ds-button--primary">Save changes</button>
<input className="ds-input" placeholder="Search" />
<div className="ds-card" style={{ padding: 16 }}>...</div>
```

### Conventions

- **Prefix**: all design-system classes start with `ds-`
- **Tokens**: only use `var(--ds-...)` inside the design system CSS (avoid hard-coded colors unless it’s a deliberate “palette dot”)
- **Extending**: add new tokens to `src/styles/tokens.css`, then consume them in `components.css`/`layout.css`



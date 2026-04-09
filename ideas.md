# BioCLIQ Admin Dashboard Design Philosophy

## Chosen Design Approach: **Clinical Clarity with Modern Minimalism**

We are building a **professional healthcare admin dashboard** that prioritizes clarity, data accessibility, and clinical credibility. The design emphasizes clean information hierarchy, precise typography, and strategic use of medical-grade color coding.

### Core Design Principles

1. **Data-First Hierarchy**: Every element serves information delivery. No decorative flourishes—only purposeful visual structure.
2. **Clinical Precision**: Medical color conventions (green=healthy, amber=warning, red=critical) embedded throughout.
3. **Scannable Layouts**: Generous whitespace, clear visual separation, and left-aligned text for rapid scanning.
4. **Accessibility First**: High contrast ratios, clear focus states, and semantic color coding for colorblind users.

### Color Philosophy

- **Primary**: Deep slate blue (`#1e3a5f`) — trust, stability, professionalism
- **Accent**: Vibrant teal (`#0891b2`) — action, interactivity, clinical precision
- **Status Colors**:
  - Green (`#10b981`) — healthy, active, compliant
  - Amber (`#f59e0b`) — warning, expiring soon, attention needed
  - Red (`#ef4444`) — critical, expired, error
  - Gray (`#6b7280`) — inactive, neutral
- **Background**: Clean white (`#ffffff`) with subtle gray accents (`#f9fafb`)
- **Text**: Charcoal (`#1f2937`) for body, slate (`#374151`) for secondary

### Layout Paradigm

- **Sidebar Navigation**: Persistent left sidebar with icon+label navigation for quick access
- **Content Grid**: Two-column layouts for dashboards (KPIs + charts), single-column for forms
- **Card-Based Sections**: Clear visual separation using subtle borders and soft shadows
- **Asymmetric Spacing**: Varied column widths (2/3 + 1/3 for dashboard charts) to avoid monotony

### Signature Elements

1. **Medical Badge System**: Product badges (UROLOGIQ, Corsight) with consistent color coding
2. **Status Indicators**: Dot + text combinations for client status (active/inactive)
3. **Progress Bars**: Horizontal bars with color transitions (green → amber → red) for usage tracking
4. **Alert Strip**: Amber top-of-page warning banner for urgent alerts

### Interaction Philosophy

- **Hover States**: Subtle background color shift (not scale/lift) to maintain focus
- **Loading States**: Skeleton screens with pulse animation for perceived performance
- **Feedback**: Toast notifications (sonner) for all mutations with clear success/error messaging
- **Confirmation Dialogs**: Destructive actions (delete, deactivate) require explicit confirmation

### Animation Guidelines

- **Entrance**: Fade-in (200ms) for page loads and modal opens
- **Transitions**: Smooth color/opacity changes (150ms) on hover
- **Pulse**: Subtle pulse animation on loading skeletons
- **No Bounce**: Avoid playful animations—maintain clinical professionalism

### Typography System

- **Display**: IBM Plex Sans Bold (24-28px) for page titles
- **Headings**: IBM Plex Sans SemiBold (18-20px) for section headers
- **Body**: IBM Plex Sans Regular (14-16px) for content
- **Monospace**: IBM Plex Mono (12-13px) for data/codes
- **Line Height**: 1.6 for body text, 1.3 for headings

---

## Implementation Checklist

- [ ] Install IBM Plex Sans and Plex Mono from Google Fonts
- [ ] Update CSS variables in `index.css` with clinical color palette
- [ ] Build sidebar with icon navigation
- [ ] Create KPI card component with subtle shadows
- [ ] Implement product badge system
- [ ] Build usage progress bars with color logic
- [ ] Create alert strip component
- [ ] Build form components with validation feedback

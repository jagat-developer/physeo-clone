# AI_CONTEXT.md - Project Development Context

**Last Updated:** 2026-03-19

---

## Project Purpose

Physiotherapy and healthcare services website (Physeo clone) featuring:
- Service listings and details
- Team/therapist profiles
- Appointment booking
- Corporate wellness programs
- Senior care telehealth rehabilitation

---

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Package Manager | Bun |
| Routing | React Router DOM v6 |
| UI Components | shadcn/ui (Radix UI) |
| Styling | Tailwind CSS |
| State/Fetching | TanStack React Query |
| Forms | React Hook Form + Zod |
| Validation | Zod |
| Animation | Framer Motion |
| Charts | Recharts |
| Icons | Lucide React |
| Testing | Vitest |

---

## Route Structure

| Route | File | Description |
|-------|------|-------------|
| `/` | `pages/Index.tsx` | Home page |
| `/about` | `pages/About.tsx` | About company |
| `/services` | `pages/Services.tsx` | Services listing |
| `/services/:slug` | `pages/ServiceDetail.tsx` | Service detail |
| `/book-appointment` | `pages/BookAppointment.tsx` | Booking form |
| `/contact` | `pages/Contact.tsx` | Contact page |
| `/team` | `pages/Team.tsx` | Team listing |
| `/team/:slug` | `pages/TeamMemberProfile.tsx` | Team member profile |
| `/corporate-ergonomics` | `pages/CorporateErgonomics.tsx` | Corporate ergonomics |
| `/corporate-health` | `pages/CorporateHealth.tsx` | Corporate health |
| `/senior-care-telerehab` | `pages/SeniorCareTeleRehab.tsx` | Senior telehealth |
| `/senior-care-telerehab-2` | `pages/SeniorCareTeleRehab2.tsx` | Senior telehealth v2 |
| `*` | `pages/NotFound.tsx` | 404 page |

---

## Important Components

### Layout
- `src/components/layout/Navbar.tsx` - Main navigation
- `src/components/layout/Footer.tsx` - Site footer
- `src/components/layout/TopBar.tsx` - Top info bar
- `src/components/layout/Layout.tsx` - Main layout wrapper
- `src/components/layout/PageHeader.tsx` - Page header with breadcrumbs

### UI Components
- All in `src/components/ui/` - shadcn/ui components
- Button, Card, Dialog, Form, Input, Select, Tabs, etc.

---

## Data Sources

| Source | File | Type |
|--------|------|------|
| Services | `src/data/services.ts` | Static TypeScript object |
| Team | `src/data/team.ts` | Static TypeScript object |

---

## Form Handling Approach

- **Library:** React Hook Form
- **Validation:** Zod schemas
- **Resolver:** `@hookform/resolvers/zod`
- **Pattern:** Component-level forms with local state submission

Example pattern:
```typescript
const form = useForm<FormSchema>({
  resolver: zodResolver(formSchema),
  defaultValues: { ... }
});

<Form {...form}>
  <form onSubmit={form.handleSubmit(onSubmit)}>
    <FormField name="field" render={({field}) => <Input {...field}/>}/>
  </form>
</Form>
```

---

## Validation Approach

- **Library:** Zod
- **Location:** Usually inline in the component or in a `schema` const
- **Types:** Generated from schema using `z.infer<typeof schema>`

---

## Styling System

- **Framework:** Tailwind CSS
- **Configuration:** `tailwind.config.ts`
- **Custom colors:** `apex` color palette (dark, darker, teal, blue, navy variants)
- **Fonts:** Outfit (heading), DM Sans (body)
- **Prefix:** Empty (no prefix)

---

## Animation System

- **Primary:** Framer Motion
- **Usage:** Page transitions, scroll animations, component reveals
- **Pattern:** `motion.div`, `motion.button`, `<AnimatePresence>`

---

## Commands

```bash
# Install dependencies
bun install

# Start dev server (port 8080)
bun run dev

# Build for production
bun run build

# Run tests
bun test

# Watch tests
bun run test:watch

# Lint
bun run lint

# Type check
bun tsc --noEmit

# Preview production build
bun run preview
```

---

## Known Issues

| Issue | Severity | Notes |
|-------|----------|-------|
| Bundle size 637KB | Medium | Consider code-splitting with React.lazy() |
| Browserslist outdated | Minor | Run `npx update-browserslist-db@latest` |
| Fast refresh warnings | Minor | 7 warnings in UI components |

---

## Safe Editing Guidelines

1. **Do NOT** modify `tailwind.config.ts` without understanding the custom `apex` color scheme
2. **Do NOT** remove Radix UI dependencies - many components depend on them
3. **Do NOT** change the port (8080) in vite.config.ts without updating docs
4. **Do NOT** modify the path alias `@/` mapping
5. **DO** use the existing form pattern with Zod + React Hook Form
6. **DO** follow the existing component patterns in `src/components/ui/`
7. **DO** use Framer Motion for animations (existing pattern)
8. **DO** add new routes in `src/App.tsx`

---

## Recent Fixes Applied

1. Fixed lint errors in `command.tsx`, `textarea.tsx`, `tailwind.config.ts`
2. Converted empty interfaces to type aliases
3. Converted `require()` to ESM import for tailwindcss-animate

# ARCHITECTURE_NOTES.md - Internal Architecture Analysis

**Last Updated:** 2026-03-19

---

## 1. Route Structure

| Route | Page Component | Status |
|-------|----------------|--------|
| `/` | `Index.tsx` | Active |
| `/about` | `About.tsx` | Active |
| `/services` | `Services.tsx` | Active |
| `/services/:slug` | `ServiceDetail.tsx` | Active |
| `/contact` | `Contact.tsx` | Active |
| `/team` | `Team.tsx` | Active |
| `/team/:slug` | `TeamMemberProfile.tsx` | Active |
| `/blog` | `Blog.tsx` | Active |
| `/services/corporate-ergonomics` | `CorporateErgonomics.tsx` | Active |
| `/services/senior-care-telerehab` | `SeniorCareTeleRehab.tsx` | Active |
| `/corporate-health` | `CorporateHealth.tsx` | Active |
| `/seniorcare-tele-rehab` | `SeniorCareTeleRehab2.tsx` | Active (duplicate?) |
| `/book-appointment` | `BookAppointment.tsx` | Active |
| `*` | `NotFound.tsx` | Active |

---

## 2. Shared Layout Structure

```
App
├── HelmetProvider
├── QueryClientProvider
├── TooltipProvider
├── Toaster + Sonner (toast notifications)
└── BrowserRouter
    └── ScrollToTop
    └── Routes
        └── Page (uses Layout)
            ├── TopBar (info bar)
            ├── Navbar (navigation)
            ├── PageContent
            └── Footer
```

### Layout Components

| Component | File | Purpose |
|-----------|------|---------|
| Layout | `layout/Layout.tsx` | Main wrapper with TopBar, Navbar, Footer |
| Navbar | `layout/Navbar.tsx` | Main navigation menu |
| Footer | `layout/Footer.tsx` | Site footer with links |
| TopBar | `layout/TopBar.tsx` | Contact info, hours |
| PageHeader | `layout/PageHeader.tsx` | Page title + breadcrumbs |

---

## 3. Reusable UI Components

### Actively Used (in pages/components)

| Component | Used By |
|-----------|---------|
| button | Multiple pages |
| input | BookAppointment, Footer, AppointmentSection |
| textarea | BookAppointment, AppointmentSection |
| accordion | CorporateErgonomics, ServiceDetail, SeniorCareTeleRehab |
| card | CorporateHealth |
| badge | SeniorCareTeleRehab2 |
| dialog | command.tsx (internal) |
| sheet | sidebar.tsx (internal) |
| toast/sonner | BookAppointment, AppointmentSection |
| label | form.tsx (internal) |
| separator | sidebar.tsx (internal) |
| skeleton | sidebar.tsx (internal) |

### Installed But NOT Used

| Component | Reason |
|-----------|--------|
| alert-dialog | Not imported anywhere |
| alert | Not imported anywhere |
| aspect-ratio | Not imported anywhere |
| avatar | Not imported anywhere |
| breadcrumb | Not imported anywhere |
| calendar | Not imported anywhere |
| carousel | Not imported anywhere |
| chart | Not imported anywhere |
| checkbox | Not imported anywhere |
| collapsible | Not imported anywhere |
| command | Not imported anywhere |
| context-menu | Not imported anywhere |
| drawer | Not imported anywhere |
| dropdown-menu | Not imported anywhere |
| hover-card | Not imported anywhere |
| input-otp | Not imported anywhere |
| menubar | Not imported anywhere |
| navigation-menu | Not imported anywhere |
| pagination | Not imported anywhere |
| popover | Not imported anywhere |
| progress | Not imported anywhere |
| radio-group | Not imported anywhere |
| resizable | Not imported anywhere |
| scroll-area | Not imported anywhere |
| select | Not imported anywhere |
| slider | Not imported anywhere |
| switch | Not imported anywhere |
| table | Not imported anywhere |
| tabs | Not imported anywhere |
| toggle | Not imported anywhere |
| toggle-group | Not imported anywhere |
| use-toast | Only used by toast.ts |

---

## 4. Data Sources

All data is **static** - no API calls, no database.

| Data | File | Type |
|------|------|------|
| Services | `src/data/services.ts` | TypeScript const array |
| Team members | `src/data/team.ts` | TypeScript const array |
| Blog posts | `src/pages/Blog.tsx` | Inline const array |
| Form options | `src/pages/BookAppointment.tsx` | Inline const array |

---

## 5. React Query Usage

**Status:** Installed but NOT actively used

- `QueryClient` is created in App.tsx
- No `useQuery` or `useMutation` hooks found anywhere in src/
- Provider is present but unnecessary - could be removed

---

## 6. Form Handling

**Status:** Frontend-only, no backend

### BookAppointment Form
- Uses controlled React state (not React Hook Form)
- Simple validation (required fields check)
- On submit: shows toast notification via `setTimeout`
- No network request - purely cosmetic

### AppointmentSection (Contact page)
- Also frontend-only
- Same pattern - shows success toast

### Forms are NOT connected to any backend/API

---

## 7. Potential Issues

### Duplicate Pages

| Issue | Details |
|-------|---------|
| SeniorCareTeleRehab vs SeniorCareTeleRehab2 | Both exist at different routes (`/services/senior-care-telerehab` and `/seniorcare-tele-rehab`). Appear to be variations of the same page type. |

### Dead Code / Unused Dependencies

| Category | Items |
|----------|-------|
| Unused UI components | ~30 Radix components not imported |
| Unused TanStack Query | Provider present but no queries |
| Unused react-hook-form | Installed but forms use plain React state |
| Unused zod | Installed but not used for validation |

### Unused Dependencies in package.json

Based on code analysis:
- `@tanstack/react-query` - Not used
- `react-hook-form` - Not used
- `@hookform/resolvers` - Not used
- `zod` - Not used
- `recharts` - chart.tsx exists but not imported
- Most Radix UI components (~30) - Not imported

---

## Summary

| Aspect | Status |
|--------|--------|
| Routes | 13 routes, all functional |
| Layout | Consistent Layout wrapper |
| Data | 100% static |
| Forms | Frontend-only (no backend) |
| React Query | Installed but unused |
| Dead code | ~30 unused UI components |
| Duplicates | SeniorCareTeleRehab v1/v2 |

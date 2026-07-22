# iosXFrontend — Screens & Navigation

## How to run
cd /home/ryzen/frontend_generator_backend/frontend_runs/run_92c9f144_20260722_062805/project
npm install && npx expo start
# Press 'a' for Android, 'i' for iOS simulator, 'w' for web,
# or scan the QR code with the Expo Go app on a physical iOS/Android device.

## Screens
| Screen | File | Description |
|--------|------|-------------|
| Login | src/screens/LoginScreen.tsx | Email/password login with role selection routing into Customer/Agent/Admin flows. |
| Signup | src/screens/SignupScreen.tsx | Account creation form that returns to login. |
| My Tickets | src/screens/MyTicketsScreen.tsx | Customer ticket list with status filtering, sorting, and pagination. |
| Create Ticket | src/screens/CreateTicketScreen.tsx | Ticket submission form with category/priority selection and recent ticket preview. |
| Queue | src/screens/QueueScreen.tsx | Agent/Admin ticket queue with status/priority/category filters and assign-to-self actions. |
| Ticket Detail | src/screens/TicketDetailScreen.tsx | Ticket overview, comments, attachments, status controls, and reply form. |
| Dashboard | src/screens/DashboardScreen.tsx | Admin summary metrics and resolution time chart. |
| Categories | src/screens/CategoriesScreen.tsx | Admin category create/rename/delete management. |
| Users | src/screens/UsersScreen.tsx | Admin user creation and deactivation flow. |
| Not Found | src/screens/NotFoundScreen.tsx | Fallback screen for invalid routes. |

## Navigation map
- Login -> CustomerTabs (Sign In as Customer)
- Login -> AgentQueue (Sign In as Agent)
- Login -> AdminTabs (Sign In as Admin)
- Login -> Signup (tap Create an account)
- Signup -> Login (Create Account / Back to sign in)
- My Tickets -> Ticket Detail (tap ticket card)
- Queue -> Ticket Detail (tap ticket card)
- Create Ticket -> My Tickets (submit ticket)

## Shared components
- src/components/HeaderBar.tsx — Section header with title, subtitle, and optional action button.
- src/components/StatusBadge.tsx — Color-coded ticket status pill.
- src/components/FilterChip.tsx — Toggleable filter/segment chip.
- src/components/StatCard.tsx — Dashboard metric card.
- src/components/TicketCard.tsx — Ticket list card with optional secondary action.
- src/components/SectionCard.tsx — Card wrapper for grouped detail sections.

## Design tokens
primary, primaryDark, primaryLight, accent, background, surface, card, border, textPrimary, textSecondary, textDisabled, textInverse, success, warning, error, info, shadowColor.

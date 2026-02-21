# AGENTS.md - Development Guidelines for Agentic Coding

## Build, Lint, and Test Commands

### Development

```bash
pnpm dev          # Start development server
pnpm preview      # Preview production build
```

### Build

```bash
pnpm build        # Build for production
pnpm tsc          # TypeScript compilation check
```

### Linting

```bash
pnpm lint         # Run ESLint on all files
```

### API Documentation

```bash
pnpm swag           # Update OpenAPI spec from backend
node .scripts/swag.js  # Alternative direct call
```

### Testing

No test framework is currently configured. If tests are added later, check for:

- `vitest.config.*` or `jest.config.*` files
- `**/*.test.*` or `**/*.spec.*` files
- Test scripts in `package.json`

## Code Style Guidelines

### Imports

- **Absolute imports**: Use `@/` prefix for all imports from `src/`
  ```typescript
  import showErrorAlert from "@/utils/functions/showErrorAlert";
  import { menuKeys } from "@/utils/constants/menuKeys";
  ```
- **Third-party imports**: Group and order imports: React, external libraries, internal modules
- **Type imports**: Use `import type` for TypeScript types when appropriate

### Formatting

- **ESLint**: Configured with TypeScript ESLint and React hooks
- **No Prettier**: No Prettier configuration found - follow existing code style
- **Line length**: Aim for ~80-100 characters
- **Indentation**: 2 spaces (no tabs)

### TypeScript

- **Strict mode**: TypeScript is configured with strict settings
- **Type definitions**: Always define proper TypeScript interfaces/types
- **Avoid `any`**: Use specific types whenever possible
- **Zod schemas**: Define form validation schemas in separate `formSchema.ts` files

### Naming Conventions

- **Components**: PascalCase (e.g., `UpdateStudentForm`, `ResponsiveDialog`)
- **Files**: kebab-case for non-component files (e.g., `form-schema.ts`, `show-error-alert.ts`)
- **Variables/Functions**: camelCase
- **Constants**: UPPER_SNAKE_CASE for true constants, camelCase for exported constants
- **Types/Interfaces**: PascalCase (e.g., `StudentData`, `ApiResponse`)

### Component Structure

- **Form components**: Follow naming patterns:
  - Update forms: `UpdateSomethingForm`
  - Create forms: `CreateSomethingForm` or `InviteSomethingForm`
- **Schema separation**: Always define Zod schemas in separate `formSchema.ts` files in the same directory
- **Page components**: Wrap with `withPageAccess` HOC for private pages (except Home and Profile)

### API & State Management

- **TanStack Query**: Use for async data management
- **Query keys**: Use API function name as query key
  ```typescript
  queryKey: [GetAllQuotasAPI.name, ...params];
  ```
- **Mutation error handling**: Standardize `onError` callbacks:
  ```typescript
  onError: (error: AxiosError) => {
    showErrorAlert(error.response?.data);
  },
  ```
- **Zustand**: Use for global state management

### UI & Styling

- **Tailwind CSS**: Use utility classes for styling
- **Shadcn UI**: Use pre-built components from Shadcn
- **Responsive design**: Use Tailwind responsive prefixes (`sm:`, `md:`, `lg:`)
- **Form components**: Use reusable components from `@/components/FormElements/**`:
  - `BasicFormField`, `SelectFormField`, `ComboboxFormField`
  - `DatePickerFormField`, `SwitchFormField`, `TextAreaFormField`
- **Required fields**: Use `required` prop on form components for Zod-required fields
- **Modals**: Prefer `ResponsiveDialog` over `Dialog` or `Sheet` for forms

### Error Handling

- **Toast notifications**: Use `sonner` for user feedback
  ```typescript
  toast.success("Success message");
  toast.error("Error message");
  ```
- **API errors**: Use `showErrorAlert` utility for consistent error display
- **Error boundaries**: Consider implementing React error boundaries for production

### Date Handling

- **Never use manual string manipulation**: Avoid `toISOString().split('T')[0]`
- **Always use date-fns**: Use format function with constants:

  ```typescript
  import { format } from "date-fns";
  import {
    globalDateInputFormat,
    globalDateDisplayFormat,
  } from "@/utils/constants";

  format(new Date(), globalDateInputFormat);
  ```

### Colors & Theming

- **CSS variables**: Use CSS variables from `@/src/global.css` (e.g., `var(--primary)`)
- **No hardcoded colors**: Avoid direct color values in components

### File Organization

- **Components**: `src/components/` with subdirectories by feature
- **Pages**: `src/pages/` organized by public/private and feature
- **Utils**: `src/utils/` for helper functions and constants
- **Services**: `src/services/` for API calls and types
- **Store**: `src/store/` for Zustand stores
- **Hooks**: `src/hooks/` for custom React hooks

### Performance

- **React.memo**: Use for expensive components that re-render frequently
- **useCallback/useMemo**: Use for expensive calculations and function references
- **Code splitting**: Consider lazy loading for large components
- **Image optimization**: Use appropriate image formats and sizes

### Accessibility

- **Semantic HTML**: Use proper HTML elements
- **ARIA labels**: Add when necessary for screen readers
- **Keyboard navigation**: Ensure all interactive elements are keyboard accessible
- **Focus management**: Manage focus for modals and dialogs

### Security

- **Environment variables**: Use `import.meta.env` for Vite environment variables
- **Input validation**: Always validate on both client (Zod) and server
- **XSS protection**: Use React's built-in XSS protection, avoid `dangerouslySetInnerHTML`
- **API security**: Follow backend authentication/authorization patterns

### Debugging Tips

- **Firefox JSON Viewer**: Be aware that copying JSON from Firefox DevTools may include internal formatting
- **Always inspect "Raw" response** or use `console.log` to verify actual API structure
- **TypeScript interfaces**: Verify against actual API responses before defining

### Command Line Tools

- **Use GNU coreutils**: Leverage tools like `jq`, `curl`, `grep`, `sed`, `awk` for faster data processing
- **API reference**: `api.json` contains the OpenAPI spec from backend - use it for API documentation
- **Update API spec**: Run `node .scripts/swag.js` to fetch latest OpenAPI spec from `VITE_API_URL/v3/api-docs`

### Project-Specific Patterns

- **Page access control**: Use `withPageAccess` HOC with menu keys from `@/utils/constants/menuKeys.ts`
- **API selectors**: Create reusable components in `@/components/ApiSelects/**` for dropdowns that fetch data
- **Form field components**: Always use the reusable form components from `@/components/FormElements/**`
- **Padding**: Always add padding to page containers (e.g., `className="p-4 space-y-4"`)

## Libraries Used

- **Build**: Vite
- **UI**: Tailwind CSS, Shadcn UI
- **Forms**: React Hook Form, Zod
- **State**: Zustand, TanStack Query
- **Routing**: React Router
- **Notifications**: Sonner
- **Dates**: date-fns
- **HTTP**: Axios
- **Drag & Drop**: @dnd-kit
- **Icons**: lucide-react

## Integrating New CRUD Pages

When adding a new CRUD management page (e.g., Sections, Programs, etc.), follow this pattern:

### 1. API Integration

- **Extract API schema**: Use `jq` to inspect `api.json`:
  ```bash
  jq '.paths | to_entries[] | select(.key | contains("sections")) | .key' api.json
  jq '.components.schemas.SectionResponseDTO' api.json
  jq '.components.schemas.SectionCreateRequestDTO' api.json
  jq '.components.schemas.SectionUpdateRequestDTO' api.json
  ```
- **Add types**: Update `src/services/types.ts` with DTO interfaces
- **Add API functions**: Update `src/services/api.ts` with CRUD operations
  - Use existing patterns for `GetAllXAPI`, `CreateXAPI`, `UpdateXAPI`, `GetXByIdAPI`
  - Match return types: `PageableDirectResponse<T>` for list endpoints, `T` for single item

### 2. Page Components

- **Directory structure**: Create under `src/pages/private/admin/masters/[resource]/`
  ```
  [resource]/
    components/
      [Resource]List/
        index.tsx
      Create[Resource]Form/
        formSchema.ts
        index.tsx
      Update[Resource]Form/
        formSchema.ts
        index.tsx
    index.tsx
  ```
- **List component**: Use `Table`, `SearchBar`, status badges, action buttons
- **Form components**: Use `ResponsiveDialog`, form fields, `BasicFormField`, `SwitchFormField`
- **Schema files**: Define Zod schemas with proper validation

### 3. Routing & Navigation

- **Menu key**: Add to `src/utils/constants/menuKeys.ts`
- **Route path**: Add to `src/router/routePath.ts`
- **Route registration**: Add lazy import and route in `src/router/routes/privateRoutes/index.tsx`
- **Menu config**: Update `src/components/SideMenu/menuConfig/index.ts`
- **Mock permissions**: Update `src/utils/constants/mockMenuApiResponse.ts`

### 4. Form Patterns

- **Use reusable selects**: Leverage existing `@/components/ApiSelects/**` components
- **Mutation handling**: Standardize `onError` with `showErrorAlert`
- **Form reset**: Reset form and close dialog on success
- **Query invalidation**: Invalidate list queries after mutations

### 5. Type Safety

- **Avoid `any`**: Use specific types; fix ESLint `@typescript-eslint/no-explicit-any` errors
- **Resolver typing**: Use `type Resolver` from react-hook-form with Zod schemas
- **Payload typing**: Extract `id` for update operations, use proper DTO types

## Important Notes for Agents

1. **Always check existing patterns** - This codebase has established conventions
2. **Follow the Development Guidelines** in README.md and LIBRARIES.md
3. **Use absolute imports** with `@/` prefix
4. **Separate form schemas** into `formSchema.ts` files
5. **Wrap private pages** with `withPageAccess` HOC
6. **Use reusable form components** from `@/components/FormElements/**`
7. **Handle API errors consistently** with `showErrorAlert`
8. **Format dates properly** with `date-fns` and constants
9. **Run linting** after making changes: `pnpm lint`
10. **Check TypeScript** after changes: `pnpm tsc`
11. **Use command line tools** like `jq`, `curl`, `grep` for faster data processing
12. **Update API spec** regularly with `node .scripts/swag.js`

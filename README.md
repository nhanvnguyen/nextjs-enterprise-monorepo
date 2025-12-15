# Next.js Enterprise Monorepo

This repository is a modern, scalable monorepo for enterprise-grade web applications using Next.js, TypeScript, and TurboRepo. It is organized for maximum code sharing, maintainability, and developer productivity.

## Monorepo Structure

```
.
├── apps/                # Application entry points
│   ├── admin/           # Admin dashboard (Next.js app)
│   └── web/             # Main web app (Next.js app)
├── packages/            # Shared packages (libraries, UI, types, etc.)
│   ├── constants/       # Shared constants
│   ├── core/            # Core business logic
│   ├── hooks/           # React hooks
│   ├── mocks/           # Mock data for testing
│   ├── translations/    # i18n translations
│   ├── tsconfig/        # Shared TypeScript config
│   ├── types/           # Shared TypeScript types
│   └── ui/              # Design system & UI components
├── scripts/             # Utility scripts
├── tests/               # End-to-end and integration tests
├── turbo.json           # TurboRepo configuration
├── package.json         # Root dependencies and scripts
├── tsconfig.json        # Root TypeScript config
├── eslint.config.mjs    # ESLint configuration
├── stylelint.config.mjs # Stylelint configuration
└── ...
```

## Getting Started

1. **Install dependencies:**
	```sh
	pnpm install
	```
2. **Run all apps in development:**
	```sh
	pnpm dev
	```
3. **Build all apps and packages:**
	```sh
	pnpm build
	```
4. **Run tests:**
	```sh
	pnpm test
	```

## Key Features

- **Next.js** for fast, modern web apps
- **TypeScript** for type safety
- **TurboRepo** for high-performance monorepo workflows
- **Reusable packages** for UI, hooks, types, and more
- **Shared ESLint/Stylelint** for consistent code quality
- **Playwright** for end-to-end testing
- **pnpm** for fast, efficient package management

## Apps

- `apps/web`: Main user-facing web application
- `apps/admin`: Admin dashboard for internal users

## Packages

- `ui`: Design system and reusable React components
- `core`: Business logic and utilities
- `hooks`: Custom React hooks
- `types`: Shared TypeScript types
- `constants`: Shared constants
- `translations`: i18n support
- `mocks`: Mock data for testing

## Scripts

- `pnpm dev` – Start all apps in development mode
- `pnpm build` – Build all apps and packages
- `pnpm lint` – Lint all code
- `pnpm test` – Run all tests

## Testing

- **Unit/Integration:** Jest
- **E2E:** Playwright (see `tests/`)

## Contributing

1. Fork the repo and create your branch from `main`.
2. Make your changes and add tests.
3. Run `pnpm lint` and `pnpm test`.
4. Submit a pull request.

## License

NHANDZ

# List available recipes
default:
    @just --list

# Install dependencies
install:
    pnpm install

# Start the Vite+ development server
dev:
    vp dev

# Build for production
build:
    ./node_modules/.bin/vp build

# Preview the production build locally
preview:
    ./node_modules/.bin/vp preview

# Sync SvelteKit types and run svelte-check
check:
    ./node_modules/.bin/svelte-kit sync && ./node_modules/.bin/svelte-check --tsconfig ./tsconfig.json

# Watch mode for svelte-check
check-watch:
    ./node_modules/.bin/svelte-kit sync && ./node_modules/.bin/svelte-check --tsconfig ./tsconfig.json --watch

# Format code using Vite+
fmt:
    ./node_modules/.bin/vp fmt

# Lint code using Vite+
lint:
    ./node_modules/.bin/vp lint

# Compile Paraglide i18n messages
i18n:
    ./node_modules/.bin/paraglide-js compile --project ./project.inlang --outdir ./src/lib/paraglide

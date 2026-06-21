/**
 * Build the static stylesheet (replaces the runtime Tailwind CDN):
 *   npx tailwindcss@3 -c tailwind.config.js -i src/input.css -o tailwind.css --minify
 *
 * Tailwind scans index.html (including the class strings inside <script>), so
 * dynamically-applied classes are picked up. The safelist below is a guard for
 * the few status colours that are assembled at runtime.
 */
module.exports = {
    content: ['./index.html'],
    safelist: [
        'border-red-500', 'bg-red-900/50', 'text-red-400',
        'border-emerald-500', 'bg-emerald-900/50', 'text-emerald-400',
        'border-yellow-500', 'bg-yellow-900/50', 'text-yellow-400',
        'text-amber-500', 'text-secondary', 'text-primary',
        'bg-primary', 'border-primaryDark', 'bg-secondary', 'border-secondaryDark',
        'translate-x-[150%]', 'opacity-0',
    ],
    theme: {
        extend: {
            colors: {
                primary: 'var(--color-primary)',
                primaryDark: 'var(--color-primary-dark)',
                primaryLight: 'var(--color-primary-light)',
                secondary: 'var(--color-secondary)',
                secondaryDark: 'var(--color-secondary-dark)',
                ink: 'var(--color-ink)',
                surface: 'var(--color-surface)',
                surfaceAlt: 'var(--color-surface-alt)',
                edge: 'var(--color-edge)',
                fg: 'var(--color-fg)',
                muted: 'var(--color-muted)',
            },
            fontFamily: {
                sans: ['"Zen Kaku Gothic New"', 'system-ui', 'sans-serif'],
                display: ['"Shippori Mincho"', 'Georgia', 'serif'],
            },
            borderRadius: {
                DEFAULT: '3px',
            },
        },
    },
};

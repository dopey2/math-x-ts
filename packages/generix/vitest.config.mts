import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        include: ['__test__/**/*.test.ts'],
        globals: true,
        coverage: {
            provider: 'v8',
            include: ['src/**/*.ts'],
            reporter: ['text', 'text-summary', 'cobertura'],
            reportsDirectory: '.coverage',
        },
    },
});
import {defineConfig} from 'vitest/config';
import {quickpickle} from 'quickpickle';

export default defineConfig({
    plugins: [quickpickle()],
    test: {
        include: ['__tests_unit/**/*.test.ts', '__tests_unit2/**/*.test.ts', '__tests_specs/features/**/*.feature'],
        setupFiles: ['__tests_specs/definitions/expression.ts'],
        globals: true,
        coverage: {
            provider: 'v8',
            include: ['src/**/*.ts'],
            reporter: ['text', 'text-summary', 'cobertura'],
            reportsDirectory: '.coverage',
        },
    },
});
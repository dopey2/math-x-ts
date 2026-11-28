import { defineConfig } from 'tsdown';

export default defineConfig({
    entry: ['src/index.ts'],
    format: ['esm', 'cjs'],
    dts: true,
    outDir: 'lib',
    platform: 'neutral',
    target: 'es2020',
    fixedExtension: true,
    exports: true,
});
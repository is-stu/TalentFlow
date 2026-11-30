import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

// SWC compiles NestJS decorators (esbuild does not emit decorator metadata).
export default defineConfig({
  test: {
    include: ['src/**/*.spec.ts'],
  },
  plugins: [swc.vite({ module: { type: 'es6' } })],
});

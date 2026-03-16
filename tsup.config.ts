import { defineConfig } from 'tsup';

export default defineConfig({
  dts: true,
  clean: true,
  minify: true,
  sourcemap: false,
  splitting: false,
  minifySyntax: true,
  format: ['cjs', 'esm'],
  minifyWhitespace: true,
  entry: ['src/index.ts'],
  minifyIdentifiers: true,
  external: ['react', 'react-dom'],
});

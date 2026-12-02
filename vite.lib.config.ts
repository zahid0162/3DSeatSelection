import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist-lib',
    emptyOutDir: true,
    lib: {
      entry: path.resolve(__dirname, 'src/library/index.js'),
      name: 'FlightSeatPicker',
      formats: ['es', 'umd'],
      fileName: (format) => `flight-seat-picker.${format}.js`,
    },
    rollupOptions: {
      external: ['three'],
      output: {
        exports: 'named',
        globals: {
          three: 'THREE',
        },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'style.css';
          }
          return assetInfo.name || 'asset';
        },
      },
    },
  },
});

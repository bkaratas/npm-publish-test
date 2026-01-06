import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import babel from '@rollup/plugin-babel';
import typescript from '@rollup/plugin-typescript';
import postcss from 'rollup-plugin-postcss';
import dts from 'rollup-plugin-dts';

// package.json'dan bilgi al
import pkg from './package.json' with { type: 'json' };

// Dışarıda tutulacak bağımlılıklar (bundle'a dahil edilmeyecek)
const external = [
  ...Object.keys(pkg.peerDependencies || {}),
  'react/jsx-runtime', // React 17+ JSX transform
];

// Ana bundle konfigürasyonu
const mainConfig = {
  input: 'src/index.ts',
  output: [
    {
      file: pkg.main,        // dist/index.cjs.js
      format: 'cjs',
      sourcemap: true,
      exports: 'named',
    },
    {
      file: pkg.module,      // dist/index.esm.js
      format: 'esm',
      sourcemap: true,
    },
  ],
  plugins: [
    // Node modüllerini çöz
    resolve({
      extensions: ['.ts', '.tsx', '.js', '.jsx'],
    }),
    
    // CommonJS modüllerini ESM'e dönüştür
    commonjs(),
    
    // TypeScript desteği (sadece type checking için)
    typescript({
      tsconfig: './tsconfig.json',
      declaration: false, // dts plugin bunu yapacak
      declarationDir: undefined,
    }),
    
    // Babel ile transpile
    babel({
      babelHelpers: 'bundled',
      extensions: ['.ts', '.tsx', '.js', '.jsx'],
      exclude: 'node_modules/**',
    }),
    
    // CSS işleme
    postcss({
      extract: 'index.css',  // Tüm CSS'i tek dosyaya topla
      minimize: true,        // CSS'i minify et
      sourceMap: true,
      modules: false,        // CSS Modules kullanmıyoruz
    }),
  ],
  external,
};

// Type declarations için ayrı konfigürasyon
const dtsConfig = {
  input: 'src/index.ts',
  output: {
    file: pkg.types,       // dist/index.d.ts
    format: 'esm',
  },
  plugins: [
    dts({
      tsconfig: './tsconfig.json',
    }),
  ],
  // CSS dosyalarını type generation'da yoksay
  external: [/\.css$/],
};

export default [mainConfig, dtsConfig];


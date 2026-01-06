module.exports = {
  presets: [
    [
      '@babel/preset-env',
      {
        // Hedef ortamlar - modern tarayıcılar ve Node.js
        targets: {
          browsers: [
            'last 2 Chrome versions',
            'last 2 Firefox versions',
            'last 2 Safari versions',
            'last 2 Edge versions',
          ],
          node: '16',
        },
        // ES modüllerini koru (Rollup tree-shaking için)
        modules: false,
        // Gereksiz polyfill'leri dahil etme
        useBuiltIns: false,
      },
    ],
    [
      '@babel/preset-react',
      {
        // React 17+ automatic JSX runtime
        runtime: 'automatic',
      },
    ],
    [
      '@babel/preset-typescript',
      {
        // TypeScript'in sadece type'larını sil, dönüşüm yapma
        isTSX: true,
        allExtensions: true,
      },
    ],
  ],
};


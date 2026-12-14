import react from '@vitejs/plugin-react';
import autoprefixer from 'autoprefixer';
import browserslistToEsbuild from 'browserslist-to-esbuild';
import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';

export default defineConfig(({ command, mode }) => {
  const configuredUrl = loadEnv(mode, process.cwd()).VITE_GRAPHQL_URL?.trim();

  if (command === 'build' && !configuredUrl) {
    throw new Error('Set VITE_GRAPHQL_URL to the deployed GraphQL endpoint before building.');
  }

  let graphqlUrl = 'http://localhost:4000/graphql';
  if (configuredUrl) {
    const url = URL.parse(configuredUrl);
    if (!url || !/^https?:\/\//i.test(configuredUrl) || url.username || url.password || configuredUrl.includes('#')) {
      throw new Error('VITE_GRAPHQL_URL must be an absolute HTTP(S) URL without credentials or a fragment.');
    }
    graphqlUrl = url.href;
  }

  return {
    plugins: [react()],
    define: { __GRAPHQL_URL__: JSON.stringify(graphqlUrl) },
    server: { port: 3000 },
    build: {
      outDir: 'build',
      target: browserslistToEsbuild(undefined, { env: 'production' }),
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              { name: 'react', test: /node_modules[\\/](react|react-dom|react-router-dom)[\\/]/ },
              { name: 'graphql', test: /node_modules[\\/](@apollo[\\/]react-hooks|apollo-boost)[\\/]/ },
            ],
          },
        },
      },
    },
    css: { postcss: { plugins: [autoprefixer()] } },
    test: { environment: 'jsdom' },
  };
});

/**
 * server.cjs — CommonJS startup wrapper for LiteSpeed Node.js (Hostingial)
 *
 * LiteSpeed's lsnode.js loads the startup file via require(), which cannot
 * handle ESM modules with top-level await. This file is a plain CommonJS
 * module (.cjs) that uses dynamic import() with Promise chaining — no
 * top-level await, fully compatible with LiteSpeed's CJS loader.
 *
 * Hostingial startup file: server.cjs
 * Equivalent to: node --import tsx server/index.ts
 */

'use strict';

function startServer() {
  // tsx/esm/api must be imported dynamically since the package is ESM-only.
  // We chain .then() to avoid top-level await.
  import('tsx/esm/api')
    .then(function (tsxApi) {
      // Register the tsx TypeScript/ESM loader
      tsxApi.register();

      // Now dynamically import the TypeScript application entry point.
      // tsx will transparently compile server/index.ts at runtime.
      return import('./server/index.ts');
    })
    .catch(function (err) {
      console.error('[server.cjs] Fatal startup error:', err);
      process.exitCode = 1;
    });
}

startServer();

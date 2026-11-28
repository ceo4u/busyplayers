/**
 * server.js — Production entry point for Hostingial shared hosting.
 *
 * Hostingial expects a plain .js file at the application root.
 * This loader uses tsx to transparently compile and run the TypeScript
 * server in server/index.ts without a separate build step.
 *
 * Usage:  node server.js   (called by Hostingial's application manager)
 * Equivalent to:  node --import tsx server/index.ts
 */

import { register } from 'tsx/esm/api';

// Register the tsx TypeScript loader for all subsequent imports
register();

// Now import the actual application — tsx handles .ts compilation
await import('./server/index.ts');

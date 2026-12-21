import { defineCliConfig } from 'sanity/cli';
import { projectId, dataset } from './studio.env.js';

// on the live site the panel sits at /sai-properties/SM-ADMIN (scripts/build-admin.mjs sets it); locally at localhost:3333
export default defineCliConfig({ api: { projectId, dataset }, project: { basePath: process.env.SANITY_STUDIO_BASE_PATH || '/' }, autoUpdates: false });

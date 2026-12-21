import { defineCliConfig } from 'sanity/cli';
import { projectId, dataset } from './studio.env.js';

export default defineCliConfig({ api: { projectId, dataset }, studioHost: 'saiproperties' });

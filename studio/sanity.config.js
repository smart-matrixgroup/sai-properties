import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { presentationTool, defineLocations } from 'sanity/presentation';
import { visionTool } from '@sanity/vision';
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list';
import { schemaTypes } from './schemaTypes/index.js';
import { projectId, dataset } from './studio.env.js';

// "Website": the real website beside the editor; a click on a card, an update, a service or a contact detail opens it.
// Locally the preview is the built site served by _check/pages.cjs on port 8796.
const SITE = process.env.SANITY_STUDIO_PREVIEW_ORIGIN || (import.meta.env?.DEV ? 'http://localhost:8796' : 'https://smart-matrixgroup.github.io');
const PAGE = '/sai-properties/?sm-preview=1';
const onHome = field => defineLocations({ select: { t: field }, resolve: d => ({ locations: [{ title: (d && d.t) || 'Home page', href: PAGE }] }) });

// The admin panel for the website content. Contact details is a single page; lists can be dragged into the order the website shows.
export default defineConfig({
  name: 'sai-properties',
  title: 'SAI Properties website',
  projectId, dataset,
  plugins: [
    presentationTool({
      name: 'website', title: 'Website',
      previewUrl: { origin: SITE, preview: PAGE },
      resolve: { locations: { project: onHome('name'), update: onHome('project'), service: onHome('title'), settings: onHome('company') } }
    }),
    structureTool({
      title: 'All content',
      structure: (S, context) => S.list().title('Website content').items([
        S.listItem().title('Contact details').id('settings').child(S.document().schemaType('settings').documentId('settings')),
        S.divider(),
        orderableDocumentListDeskItem({ type: 'project', title: 'Projects', S, context }),
        orderableDocumentListDeskItem({ type: 'update', title: 'Construction updates', S, context }),
        orderableDocumentListDeskItem({ type: 'service', title: 'Services', S, context }),
        S.documentTypeListItem('developer').title('Developers')
      ])
    }),
    ...(import.meta.env?.DEV ? [visionTool()] : [])
  ],
  schema: {
    types: schemaTypes,
    templates: t => t.filter(x => x.schemaType !== 'settings')
  },
  document: {
    actions: (prev, ctx) => ctx.schemaType === 'settings' ? prev.filter(a => !['unpublish', 'delete', 'duplicate'].includes(a.action)) : prev
  }
});

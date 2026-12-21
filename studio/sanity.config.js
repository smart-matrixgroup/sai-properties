import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list';
import { schemaTypes } from './schemaTypes/index.js';
import { projectId, dataset } from './studio.env.js';

// The admin panel for the website content. Contact details is a single page; lists can be dragged into the order the website shows.
export default defineConfig({
  name: 'sai-properties',
  title: 'SAI Properties website',
  projectId, dataset,
  plugins: [
    structureTool({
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

import { defineType, defineField } from 'sanity';
import { orderRankField } from '@sanity/orderable-document-list';
import { text, required, link, photo } from './rules.js';

export default defineType({
  name: 'update', title: 'Construction updates', type: 'document',
  fields: [
    orderRankField({ type: 'update' }),
    defineField({ name: 'project', title: 'Project name', type: 'string', validation: text(28) }),
    defineField({ name: 'developer', title: 'Developer', type: 'reference', to: [{ type: 'developer' }], validation: required }),
    defineField({ name: 'location', title: 'Location', type: 'string', validation: text(36) }),
    defineField({ name: 'status', title: 'Status', type: 'string', options: { list: ['New Launch', 'Under Construction', 'Advanced Construction', 'Completed'] }, validation: required }),
    defineField({ name: 'progress', title: 'Built so far (%)', type: 'number', description: 'Leave empty when there is only a site video and no percentage.', validation: Rule => Rule.min(0).max(100).integer() }),
    defineField({ name: 'stage', title: 'Stage (optional)', type: 'string', description: 'e.g. "Foundations". Empty shows a stage from the status.', validation: text(14, false) }),
    defineField({ name: 'handover', title: 'Handover', type: 'string', validation: text(24) }),
    defineField({ name: 'text', title: 'Update', type: 'text', rows: 3, validation: text(210) }),
    defineField({ name: 'updated', title: 'Updated on', type: 'string', description: 'e.g. "30 Nov 2026" or "Oct 2026".', validation: text(12, false) }),
    defineField({ name: 'officialLink', title: 'Official progress page or video', type: 'url', validation: Rule => link(Rule).required() }),
    defineField(photo('Photo'))
  ],
  preview: { select: { title: 'project', subtitle: 'status', media: 'image' } }
});

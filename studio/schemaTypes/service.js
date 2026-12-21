import { defineType, defineField } from 'sanity';
import { orderRankField } from '@sanity/orderable-document-list';
import { text, photo } from './rules.js';

export default defineType({
  name: 'service', title: 'Services', type: 'document',
  fields: [
    orderRankField({ type: 'service' }),
    defineField({ name: 'title', title: 'Service', type: 'string', validation: text(24) }),
    defineField({ name: 'category', title: 'Small line above the title', type: 'string', description: 'e.g. "Buy and sell".', validation: text(20) }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3, validation: text(130) }),
    defineField({ name: 'badge', title: 'Badge (optional)', type: 'string', description: 'e.g. "Most Popular".', validation: text(14, false) }),
    defineField(photo('Photo'))
  ],
  preview: { select: { title: 'title', subtitle: 'category', media: 'image' } }
});

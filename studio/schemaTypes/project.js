import { defineType, defineField } from 'sanity';
import { orderRankField } from '@sanity/orderable-document-list';
import { text, required, link, photo } from './rules.js';

export default defineType({
  name: 'project', title: 'Projects', type: 'document',
  fields: [
    orderRankField({ type: 'project' }),
    defineField({ name: 'name', title: 'Project name', type: 'string', validation: text(24) }),
    defineField({ name: 'developer', title: 'Developer', type: 'reference', to: [{ type: 'developer' }], validation: required }),
    defineField({ name: 'location', title: 'Location', type: 'string', description: 'Area, city. e.g. "Business Bay, Dubai".', validation: text(36) }),
    defineField({ name: 'type', title: 'Property type', type: 'string', description: 'e.g. "Apartment / Penthouse".', validation: text(32) }),
    defineField({ name: 'bedrooms', title: 'Bedrooms', type: 'string', description: 'e.g. "Studio–3" or "1–4".', validation: text(10) }),
    defineField({ name: 'area', title: 'Size in sq ft (optional)', type: 'string', description: 'e.g. "700–3,500". Leave empty if unknown.', validation: text(12, false) }),
    defineField({ name: 'priceFrom', title: 'Starting price in AED', type: 'number', description: 'Numbers only, e.g. 1650000. Put 0 to show "Price on request".', validation: Rule => Rule.required().min(0).max(1e9).integer() }),
    defineField({ name: 'status', title: 'Status', type: 'string', options: { list: ['Off-Plan', 'Ready'], layout: 'radio', direction: 'horizontal' }, initialValue: 'Off-Plan', validation: required }),
    defineField({ name: 'handover', title: 'Handover', type: 'string', description: 'e.g. "Q4 2029", "Completed" or "Ask us".', validation: text(12) }),
    defineField({ name: 'highlights', title: 'Highlights', type: 'string', description: 'One line, e.g. "1,346 apartments · 30/60 payment plan".', validation: text(90) }),
    defineField(photo('Main photo')),
    defineField({ name: 'officialLink', title: 'Official project page', type: 'url', validation: Rule => link(Rule).required() })
  ],
  preview: { select: { title: 'name', subtitle: 'location', media: 'image' } }
});

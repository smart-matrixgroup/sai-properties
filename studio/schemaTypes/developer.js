import { defineType, defineField } from 'sanity';
import { text, link } from './rules.js';

export default defineType({
  name: 'developer', title: 'Developers', type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', description: 'As it appears on the filters, e.g. "Danube".', validation: text(12) }),
    defineField({ name: 'website', title: 'Official website', type: 'url', validation: link })
  ]
});

import { defineType, defineField } from 'sanity';
import { text, link } from './rules.js';

export default defineType({
  name: 'settings', title: 'Contact details', type: 'document',
  fields: [
    defineField({ name: 'company', title: 'Company name', type: 'string', validation: text(40) }),
    defineField({ name: 'phone', title: 'Phone for calls', type: 'string', description: 'International format without spaces, e.g. +971567986455.', validation: Rule => Rule.required().regex(/^\+\d{8,15}$/, { name: 'phone' }).error('Use + and digits only, e.g. +971567986455.') }),
    defineField({ name: 'phoneDisplay', title: 'Phone as shown', type: 'string', description: 'e.g. +971 56 798 6455.', validation: text(20) }),
    defineField({ name: 'whatsapp', title: 'WhatsApp number', type: 'string', description: 'Digits only with country code, e.g. 971567986455.', validation: Rule => Rule.required().regex(/^\d{8,15}$/, { name: 'digits' }).error('Digits only, with the country code.') }),
    defineField({ name: 'email', title: 'Email shown on the website', type: 'string', validation: Rule => Rule.required().email() }),
    defineField({ name: 'formEmail', title: 'Email for contact form messages', type: 'string',
      description: 'Where messages from the website form go. Leave empty to use the email above. After changing it, send a test message from the website, then open the new inbox (check Spam too) and click "Activate Form" in the email from FormSubmit. Until then, form messages do not arrive.',
      validation: Rule => Rule.email() }),
    defineField({ name: 'address', title: 'Office address', type: 'string', validation: text(110) }),
    defineField({ name: 'mapsSearch', title: 'Address for Google Maps', type: 'string', description: 'The words you would type into Google Maps to find the office.', validation: text(110) }),
    defineField({ name: 'reviewLink', title: 'Google review link', type: 'url', validation: Rule => link(Rule).required() })
  ],
  preview: { prepare: () => ({ title: 'Contact details' }) }
});

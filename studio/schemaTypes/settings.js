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
    defineField({ name: 'formKey', title: 'Contact form key (Web3Forms)', type: 'string',
      description: 'Form messages go to the email this key was made for. To send them to a new email: open web3forms.com, enter the new email, copy the key from the email they send, paste it here and publish.',
      validation: Rule => Rule.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, { name: 'key' }).error('Paste the whole key from the Web3Forms email, e.g. 1a2b3c4d-1234-5678-9abc-1a2b3c4d5e6f.') }),
    defineField({ name: 'address', title: 'Office address', type: 'string', validation: text(110) }),
    defineField({ name: 'area', title: 'Office area (short)', type: 'string', description: 'Shown where the website names the office area in a few words, e.g. "Hor Al Anz, Deira".', validation: text(30) }),
    defineField({ name: 'mapsSearch', title: 'Address for Google Maps', type: 'string', description: 'The words you would type into Google Maps to find the office.', validation: text(110) }),
    defineField({ name: 'reviewLink', title: 'Google review link', type: 'url', validation: Rule => link(Rule).required() })
  ],
  preview: { prepare: () => ({ title: 'Contact details' }) }
});

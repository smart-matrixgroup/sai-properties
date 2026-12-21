// Limits that keep the layout intact: every text field has a maximum length that fits its place on the page.
export const text = (max, required = true) => Rule => {
  let r = Rule.max(max).error(`Keep it to ${max} characters so it fits the design.`);
  return required ? r.required().error('This is needed on the website.') : r;
};
export const required = Rule => Rule.required().error('This is needed on the website.');
export const link = Rule => Rule.uri({ scheme: ['https', 'http'] }).error('Paste a full link that starts with https://');
export const photo = (title, description) => ({
  name: 'image', title, type: 'image', options: { hotspot: true },
  description: description || 'Any size works; it is cropped automatically. Click the photo to set the part that must always stay visible.',
  validation: required,
  fields: [{ name: 'alt', title: 'What the photo shows', type: 'string', description: 'For Google and screen readers, e.g. "Pool terrace at dusk".', validation: text(90) }]
});

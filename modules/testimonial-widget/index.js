export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    'format-quote-open': 'FormatQuoteOpen'
  },
  options: {
    label: 'project:testimonial',
    icon: 'format-quote-open',
    previewImage: 'svg',
    description: 'project:testimonialDescription'
  },
  fields: {
    add: {
      quote: {
        label: 'project:testimonialQuote',
        type: 'string',
        textarea: true,
        required: true
      },
      name: {
        label: 'project:testimonialName',
        type: 'string'
      },
      role: {
        label: 'project:testimonialRole',
        help: 'project:testimonialRoleHelp',
        type: 'string'
      },
      _photo: {
        label: 'project:testimonialPhoto',
        type: 'relationship',
        withType: '@apostrophecms/image',
        max: 1
      }
    }
  },
  styles: {
    add: {
      backgroundColor: {
        type: 'color',
        label: 'project:backgroundColor',
        selector: '.testimonial-widget',
        property: 'background-color',
        options: {
          presetColors: [
            '--surface-color',
            '--accent-color',
            '--default-color',
            '--heading-color'
          ]
        }
      },
      quoteMarkColor: {
        type: 'color',
        label: 'project:testimonialMarkColor',
        selector: '.testimonial-widget',
        property: '--testimonial-mark-color',
        def: '--accent-color',
        options: {
          presetColors: [
            '--accent-color',
            '--heading-color',
            '#fb5607',
            '#ff006e',
            '#8338ec',
            '#3a86ff'
          ]
        }
      },
      padding: 'padding'
    }
  }
};

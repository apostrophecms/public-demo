import linkConfig from '../../lib/link.js';
import { klona } from 'klona';

// Each logo can link somewhere, using the shared link fields from lib/link.js.
// The logo itself is the link, so the link text field is left out. klona
// copies the fields first, so deleting one here leaves the other widgets alone.
const logoLinkConfig = klona(linkConfig.link);
delete logoLinkConfig.linkText;

export default {
  extend: '@apostrophecms/widget-type',
  icons: {
    domain: 'Domain'
  },
  options: {
    label: 'project:logoRow',
    icon: 'domain',
    previewImage: 'svg',
    description: 'project:logoRowDescription'
  },
  fields: {
    add: {
      heading: {
        label: 'project:logoRowHeading',
        help: 'project:logoRowHeadingHelp',
        type: 'string'
      },
      logos: {
        label: 'project:logos',
        type: 'array',
        titleField: 'name',
        fields: {
          add: {
            // Required because it is the image's alt text. Without an image,
            // the name is shown as text, so a row can be filled in before the
            // logo files arrive.
            name: {
              label: 'project:logoName',
              help: 'project:logoNameHelp',
              type: 'string',
              required: true
            },
            _image: {
              label: 'project:logoImage',
              type: 'relationship',
              withType: '@apostrophecms/image',
              max: 1
            },
            ...logoLinkConfig
          }
        }
      }
    }
  },
  styles: {
    add: {
      backgroundColor: {
        type: 'color',
        label: 'project:backgroundColor',
        selector: '.logo-row-widget',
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
      padding: 'padding'
    }
  }
};

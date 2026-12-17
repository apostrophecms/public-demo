import linkConfig from '../../../lib/link.js';

export default {
  fields: {
    add: {
      siteTitle: {
        label: 'project:siteTitle',
        type: 'string',
        def: 'ApostropheCMS Site'
      },
      _siteLogo: {
        label: 'project:siteLogo',
        type: 'relationship',
        withType: '@apostrophecms/image',
        max: 1
      },
      _siteLogoDark: {
        label: 'project:siteLogoDark',
        type: 'relationship',
        withType: '@apostrophecms/image',
        max: 1
      },
      // A single call-to-action button at the end of the nav bar. Nothing is
      // rendered until it has both a label and somewhere to go, so existing
      // sites look the same until an editor fills it in.
      headerButton: {
        label: 'project:headerButton',
        help: 'project:headerButtonHelp',
        type: 'object',
        fields: {
          add: {
            ...linkConfig.link
          }
        }
      },
      // A one-line bar above the header, for an announcement or a note such
      // as "This is a demo site". Hidden while `text` is empty.
      siteNotice: {
        label: 'project:siteNotice',
        help: 'project:siteNoticeHelp',
        type: 'object',
        fields: {
          add: {
            text: {
              label: 'project:siteNoticeText',
              type: 'string'
            },
            ...linkConfig.link
          }
        }
      },
      // Full width: the nav bar spans the window with square corners instead
      // of the rounded bar centered at its own width. Off by default, so
      // existing sites keep the look they had.
      headerFullWidth: {
        label: 'project:headerFullWidth',
        help: 'project:headerFullWidthHelp',
        type: 'boolean',
        def: false
      },
      // Flags stand for countries, not languages. Sites whose languages don't
      // map to one country each can show a globe icon instead.
      localeFlags: {
        label: 'project:localeFlags',
        help: 'project:localeFlagsHelp',
        type: 'boolean',
        def: true
      },
      // Footer link columns. While this is empty the footer shows the
      // built-in ApostropheCMS columns from views/layout.jsx, so sites that
      // never set it keep the footer they had, wordmark included.
      footerColumns: {
        label: 'project:footerColumns',
        help: 'project:footerColumnsHelp',
        type: 'array',
        titleField: 'heading',
        max: 4,
        fields: {
          add: {
            heading: {
              label: 'project:footerColumnHeading',
              type: 'string',
              required: true
            },
            links: {
              label: 'project:footerColumnLinks',
              type: 'array',
              titleField: 'linkText',
              fields: {
                add: {
                  // The shared link fields from lib/link.js, repeated per link.
                  ...linkConfig.link
                }
              }
            }
          }
        }
      },
      // Shown under the logo when the site has its own footer columns.
      footerTagline: {
        label: 'project:footerTagline',
        type: 'string',
        textarea: true
      },
      // The left side of the footer's bottom line. Empty means
      // "© <year> <site title>".
      footerCopyright: {
        label: 'project:footerCopyright',
        help: 'project:footerCopyrightHelp',
        type: 'string'
      }
    },
    group: {
      general: {
        label: 'project:general',
        fields: [ 'siteTitle', '_siteLogo', '_siteLogoDark', 'favicon' ]
      },
      header: {
        label: 'project:header',
        fields: [ 'headerButton', 'siteNotice', 'headerFullWidth', 'localeFlags' ]
      },
      footer: {
        label: 'project:footer',
        fields: [ 'footerColumns', 'footerTagline', 'footerCopyright' ]
      }
    }
  }
};

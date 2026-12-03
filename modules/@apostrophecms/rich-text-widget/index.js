export default {
  options: {
    label: 'project:richText',
    description: 'project:richTextDescription',
    previewImage: 'svg',
    className: 'widget demo-rte',
    // How the AI assistant uses the styles below (see lib/area.js). The card
    // widget's rich text variants opt out in app.js.
    aiHow: 'Start sections with H2, then H3 and H4 below it. The page title is ' +
      'already the H1. Large Paragraph (p.large) is the one intro paragraph under a ' +
      'heading. Meta (h6.meta) is a short uppercase label above a heading, never a ' +
      'heading itself. Highlights (span.highlight-*) color a few words for emphasis, ' +
      'never whole paragraphs.',
    imageStyles: [
      {
        value: 'image-full',
        label: 'project:fullWidth'
      },
      {
        value: 'image-center',
        label: 'project:center'
      },
      {
        value: 'image-float-left',
        label: 'project:left'
      },
      {
        value: 'image-float-right',
        label: 'project:right'
      }
    ]
  },
  styles: {
    add: {
      width: 'width',
      alignment: {
        type: 'radio',
        buttons: true,
        class: true,
        choices: [
          {
            label: 'apostrophe:styleLeft',
            value: 'apos-left'
          },
          {
            label: 'apostrophe:styleCenter',
            value: 'apos-center'
          },
          {
            label: 'apostrophe:styleRight',
            value: 'apos-right'
          }
        ]
      }
    }
  }
};

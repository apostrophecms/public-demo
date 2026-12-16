import { fullConfigExpandedGroups } from '../../../lib/area.js';

// The widgets a reusable section may hold: the same ones as a page's main
// area, so any widget on a page can be saved as a section. The library reads
// only `widgets`, not `groups`, so the page area's groups are flattened.
const widgets = Object.assign(
  {},
  ...Object.values(fullConfigExpandedGroups).map(group => group.widgets)
);

export default {
  fields: {
    add: {
      content: {
        label: 'project:content',
        type: 'area',
        options: {
          widgets
        }
      }
    },
    group: {
      // This group name shows the field in the existing "Sections" tab
      aposSectionTemplate: {
        fields: [ 'content' ]
      }
    }
  }
};

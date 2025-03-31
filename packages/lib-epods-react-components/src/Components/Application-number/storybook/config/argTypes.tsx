import React from 'react';

export const argTypes = {
  size: {
    description: 'Defines the size variant of the component',
    defaultValue: 'default',
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'default',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'select',
      options: ['mini', 'compact', 'default'],
    },
  },
  language: {
    description: 'Language of the component',
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'EN',
      },
    },
    defaultValue: 'EN',
  },
  phase: {
    description: 'Phase of the component',
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'search',
      },
    },
    defaultValue: 'search',
  },
  procedureType: {
    description: 'Background colour is changed depending on procedure type value',
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'PCT',
      },
    },
    defaultValue: 'PCT',
  },
  number: {
    description: 'Application number of the component',
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: '1234 567 89',
      },
    },
    defaultValue: '1234 567 89',
  },
  dossierNumber: {
    description: 'Renders dossier number of the component',
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: false,
      },
    },
    defaultValue: false,
  },
  publicationNumber: {
    description: 'Renders publication number of the component',
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: false,
      },
    },
    defaultValue: false,
  },
  applicationNumberCopyCallback: {
    description: 'TBD',
    table: { category: 'Control' },
  },
  dossierNumberCopyCallback: {
    description: 'TBD',
    table: { category: 'Control' },
  },
  phaseProps: {
    description: 'TBD',
    table: { category: 'Control' },
  },
  dossierNumberProps: {
    description: 'TBD',
    table: { category: 'Control' },
  },
  languageProps: {
    description: 'TBD',
    table: { category: 'Control' },
  },
  contextMenu: {
    description: 'TBD',
    table: { disable: true },
  },

  theme: {
    description: 'Defines the variant of the component',
    defaultValue: 'primary',
    name: (
      <>
        <h5 className="m-0 mb-xs">theme</h5>
        <div>
          <span className="table-tag">v2.0</span>
          <span className="table-tag">v3.0</span>
        </div>
      </>
    ),
    table: {
      category: 'Theme',
      disable: false,
      type: {
        summary: 'String',
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: 'primary',
        //detail: 'Something'
      },
    },
    control: {
      type: 'select',
      options: ['primary', 'secondary', 'tertiary', 'toggle', 'tertiary-phantom', 'toggle-phantom'],
    },
  },
  story: { table: { disable: true }, hide: true },
};

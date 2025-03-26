export const argTypes = {
  userData: {
    table: { disable: true },
    description: 'Data of the logged-in user',
    control: {
      type: 'object',
    },
  },
  isDraggable: {
    description: 'Enables drag and drop for the app switcher',
    control: {
      type: 'boolean',
    },
    defaultValue: true,
  },
  hasLocalStoragePersistency: {
    description: 'Enables LocalStorage persistency for the app switcher',
    control: {
      type: 'boolean',
    },
    defaultValue: false,
  },
  localStorageKey: {
    description: 'Key for LocalStorage',
    control: {
      type: 'text',
    },
    defaultValue: 'ds-app-switcher',
  },
  dragOverlayZIndex: {
    table: { disable: true },
    description:
      'Z-index for the overlay while dragging. This Z-index should be higher than the container of the component',
    control: {
      type: 'number',
    },
  },
  eventHandlers: {
    description: 'The object with the custom event handlers applied on the app cards (for analytics purposes, shouldn\'t modify the cards behavior)',
    control: {
      type: 'object',
    },
  },
  onStateChange: {
    table: { disable: true },
    description:
      'Event triggered once a drag and drop is finished. Updated state of the UserData (allProjects & highlightProject)',
    control: {
      type: 'function',
    },
  },
  ariaLabel: { table: { disable: true } },
  id: { table: { disable: true } },
  ref: { table: { disable: true } },
  className: { table: { disable: true } },
  'root-ref': { table: { disable: true } },
  'root-role': { table: { disable: true } },
  'root-tabindex': { table: { disable: true } },
  'root-props': { table: { disable: true } },
  story: { table: { disable: true }, hide: true },
  children: { table: { disable: true }, hide: true },
};

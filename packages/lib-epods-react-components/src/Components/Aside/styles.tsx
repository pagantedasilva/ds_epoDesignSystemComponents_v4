import { StyleObject } from 'styletron-react';

export const STYLES: Record<string, StyleObject> = {
  CONTAINER: {
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--epods--color-bg)',
    height: '100%',
  },
  SCROLLABLE_CONTAINER: {
    overflowY: 'auto',
    height: '100%',
  },
};

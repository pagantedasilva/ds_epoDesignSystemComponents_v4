import { StyleObject } from 'styletron-react';

export const STYLES: Record<string, StyleObject> = {
  CONTAINER: {
    display: 'flex',
    height: '100%',
    position: 'relative',
  },
  PLACEHOLDER: {
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--epods--color-bg)',
    position: 'relative',
    borderTopColor: 'var(--epods--color-bluegrey-100)',
    borderBottomColor: 'var(--epods--color-bluegrey-100)',
    borderRightColor: 'var(--epods--color-bluegrey-100)',
    borderLeftColor: 'var(--epods--color-bluegrey-100)',
    borderStyle: 'solid',
    borderWidth: '1px',
    height: '100%',
  },
  SLIDER: {
    backgroundColor: '#ccc',
    width: '7px',
    height: '100%',
    position: 'relative',
    ':hover': {
      cursor: 'ew-resize',
      backgroundColor: 'var(--epods--color-bluegrey-200)',
    },
  },
  GRABBING_CURSOR: {
    cursor: 'ew-resize',
  },
  CLOSE: {
    marginTop: '4px',
    marginBottom: '4px',
    marginRight: '4px',
    marginLeft: 'auto',
  },
  RIGHT_ACTION_CONTAINER: {
    display: 'flex',
    alignItems: 'center',
  },
  SIZES_ACTION: {
    paddingLeft: '7px',
    paddingRight: '7px',
  },
  HEADER_CONTAINER: {
    display: 'flex',
    padding: 'var(--epods--space-inset-s)',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  OVERLAY: {
    backgroundColor: 'var(--epods--color-bg)',
    display: 'flex',
    position: 'absolute',
    height: '100%',
    overflow: 'visible',
    borderTopColor: 'var(--epods--color-bluegrey-100)',
    borderBottomColor: 'var(--epods--color-bluegrey-100)',
    borderRightColor: 'var(--epods--color-bluegrey-100)',
    borderLeftColor: 'var(--epods--color-bluegrey-100)',
    borderStyle: 'solid',
    borderWidth: '1px',
  },
};

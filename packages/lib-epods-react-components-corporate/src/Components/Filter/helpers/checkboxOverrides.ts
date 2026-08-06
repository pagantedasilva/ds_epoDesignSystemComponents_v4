import { SyntheticEvent, KeyboardEvent } from 'react';

export const checkboxOverrides = (handleCheckbox?: (e: KeyboardEvent | SyntheticEvent) => void) => ({
  Root: {
    style: {
      paddingBottom: '0 !important',
      paddingTop: '0 !important',
    },
    props: {
      onKeyDown: (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          handleCheckbox?.(e);
        }
      },
    },
  },
  Label: {
    props: {
      onClick: (e: SyntheticEvent) => {
        e.preventDefault();
        handleCheckbox?.(e);
      },
    },
  },
});

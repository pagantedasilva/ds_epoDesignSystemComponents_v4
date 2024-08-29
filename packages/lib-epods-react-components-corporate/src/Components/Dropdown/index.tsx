import React from 'react';

import { Dropdown as BaseDropdown } from '@epo/epods-react-components/src/Components/Dropdown';
import { DropdownProps } from './types';

export const Dropdown = React.forwardRef((props: DropdownProps, ref) => {
  const { error, ...rest } = props;

  return (
    <BaseDropdown
      {...rest}
      ref={ref}
      clearable={false}
      searchable={false}
      size="default"
      error={error}
      overrides={{
        Root: {
          style: ({ $isFocused }) => {
            return {
              borderRadius: 'var(--epods--border-radius)',
              ...($isFocused &&
                !error && {
                  borderBottomColor: 'var(--epods--color-corporate-focus-inverted) !important',
                  borderTopColor: 'var(--epods--color-corporate-focus-inverted) !important',
                  borderLeftColor: 'var(--epods--color-corporate-focus-inverted) !important',
                  borderRightColor: 'var(--epods--color-corporate-focus-inverted) !important',
                  boxShadow:
                    '0 0 0px 2px var(--epods--color-corporate-focus-inverted), 0 0 0px 5px var(--epods--color-corporate-focus) !important',
                }),
              ...(error && {
                boxShadow: '0 0 0px 1px var(--epods--color-signal-error-border) !important',
              }),
            };
          },
        },
      }}
    ></BaseDropdown>
  );
});

import React from 'react';
import { MIcon } from '../../Icon';
import { StyleObject } from 'styletron-react';
import { inputIconColor } from '../styles';

export const SelectArrow = React.forwardRef(
  (
    props: { isOpen?: boolean; disabled?: boolean; css: (a: StyleObject) => string },
    ref: React.Ref<HTMLSpanElement>
  ) => {
    const { isOpen, disabled, css } = props;

    return (
      <span
        ref={ref}
        className={css({
          pointerEvents: 'none',
          display: 'flex',
          height: '100%',
          lineHeight: 'var(--epods--select-chevron-line-height)',
          alignItems: 'center',
        })}
      >
        <MIcon
          icon={isOpen ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
          color={inputIconColor(disabled)}
          size="small"
        />
      </span>
    );
  }
);

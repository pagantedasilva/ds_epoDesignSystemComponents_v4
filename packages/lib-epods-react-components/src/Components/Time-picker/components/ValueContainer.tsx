import React from 'react';
import { MIcon } from '../../Icon';
import { StyleObject } from 'styletron-react';
import meta from '../../../meta-data.json';
import { inputIconColor } from '../styles';

export const ValueContainer = React.forwardRef(
  (
    props: { children?: React.ReactNode; css: (a: StyleObject) => string; size: string; disabled: boolean },
    ref: React.Ref<HTMLDivElement>
  ) => {
    const { children, css, size = 'default', disabled, ...rest } = props;

    const styletronProps = Object.fromEntries(Object.entries(rest).filter(([key]) => !key.startsWith('$')));
    return (
      <div
        ref={ref}
        {...styletronProps}
        data-epo={`epo-input-${meta.version}`}
        className={css({
          display: 'flex',
          alignItems: 'center',
          flex: '1',
          minHeight: `var(--epods--dropdown-${size}-height)`,
          paddingLeft: 'var(--epods--dropdown-padding-sides)',
        })}
      >
        <MIcon icon="schedule" size="small" color={inputIconColor(disabled)} className="mr-xs" />
        {children}
      </div>
    );
  }
);

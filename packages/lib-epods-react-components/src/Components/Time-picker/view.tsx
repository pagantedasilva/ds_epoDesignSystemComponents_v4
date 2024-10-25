import React, { useState } from 'react';
import { useStyletron } from '../../Themes';
import { overrides as customOverrides } from './overrides';
import { IDummyProps } from './types';

import { TimePicker } from 'baseui/timepicker';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const [css] = useStyletron();
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const localOverrides = customOverrides(props, isExpanded, props.positive || false, props.icon || '', css) as any;

  return (
    <TimePicker
      ref={ref}
      {...props}
      overrides={{
        Select: {
          props: {
            overrides: localOverrides,
          },
        },
      }}
    />
  );
});

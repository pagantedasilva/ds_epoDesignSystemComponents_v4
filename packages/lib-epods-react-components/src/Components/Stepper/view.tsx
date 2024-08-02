import React from 'react';

import { Steps } from 'primereact/steps';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { IDummyProps } from './types';
import * as meta from '../../meta-data.json';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const { testId = 'epo-step', model, variant, ...rest } = props;
  const cssVersion = `epo-stepper-${meta.version}`;
  let stepShape = '';
  let stepContent = '';
  let stepAlignment = '';
  switch (variant) {
    case 'dot':
      stepShape = 'circle';
      stepContent = 'no-content';
      break;
    case 'circle-number':
      stepShape = 'circle';
      break;
    case 'square-icon':
      stepContent = 'content-icon';
      break;
    case 'square-icon-center':
      stepContent = 'content-icon';
      stepAlignment = 'alignment-center';
      break;
    default:
      stepContent = 'no-content';
  }

  const _icon = props.icon ? { '--epods--stepper-icon': props.icon } : {};

  return (
    <div data-testid={testId} data-epo={cssVersion} className={cssVersion} style={_icon as any}>
      <Steps
        ref={ref}
        {...rest}
        model={model}
        className={`epo-stepper-variant-${variant} ${stepShape} ${stepContent} ${stepAlignment}`}
        {...getBaseCustomProps(props)}
      />
    </div>
  );
});

import * as meta from '../../../meta-data.json';
import React from 'react';

export const BaseComponentStyling = (props: any) => ({
  RadioGroupRoot: {
    style: () => {
      return {
        alignItems: 'flex-top',
        flexDirection: props.align === 'horizontal' ? 'row' : 'column',
        flexWrap: 'wrap',
      };
    },
    props: {
      ...props,
      'data-epo': `epo-radio-group-${meta.version}`,
      part: `epo-radio-group-${meta.version}`,
    },
  },
});

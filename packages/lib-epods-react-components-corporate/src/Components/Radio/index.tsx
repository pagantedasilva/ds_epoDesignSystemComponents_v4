import { Radio as BaseRadio } from '@epo/epods-react-components/src/Components/Radio';
import React from 'react';
import { RadioProps } from './types';

export const Radio = React.forwardRef((props: RadioProps, ref: any) => {
  return <BaseRadio {...props} ref={ref} />;
});

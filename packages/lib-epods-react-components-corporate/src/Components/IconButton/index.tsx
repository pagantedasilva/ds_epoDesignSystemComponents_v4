import React from 'react';
import { Button } from '../Button';
import { IconButtonExtendedProps } from './types';

export const IconButton = React.forwardRef((props: IconButtonExtendedProps, ref) => (
  <Button ref={ref} iconBefore={props.icon} onlyIcon {...props} />
));

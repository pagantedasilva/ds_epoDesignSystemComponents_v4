import { StyleObject } from 'styletron-react';
import { borderRadius } from '@epo/epods-react-components/lib/Utilities/utils/Theming';

export const radiusRight = (value: string): StyleObject => borderRadius('0', value, value, '0') as StyleObject;

export const radiusLeft = (value: string): StyleObject => borderRadius(value, '0', '0', value) as StyleObject;

export const circleRadius: StyleObject = {
  ...borderRadius('50%'),
};

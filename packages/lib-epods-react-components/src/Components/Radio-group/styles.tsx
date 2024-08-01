import { StyleObject } from 'styletron-standard';

export const RadioGroupRoot = (props): StyleObject => {
  return {
    alignItems: 'flex-top',
    flexDirection: props.align === 'horizontal' ? 'row' : 'column',
    flexWrap: 'wrap',
  };
};

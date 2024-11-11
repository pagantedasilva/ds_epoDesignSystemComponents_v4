import { stepStyle, stepTitleStyle, stepCurrentStyle } from '../Progress-steps/styles';
import meta from '../../meta-data.json';

export const overrides = (props: any) => {
  return {
    Root: {
      style: stepStyle,
    },
    Title: {
      style: props.isActive ? stepTitleStyle : stepCurrentStyle,
    },
  };
};

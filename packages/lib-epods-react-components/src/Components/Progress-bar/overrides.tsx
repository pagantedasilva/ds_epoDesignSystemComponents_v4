import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import meta from '../../meta-data.json';
import { barContainerStyle, barLabelStyle, barProgressLargeStyle, barStyle } from './styles';
import { ISmartProps } from './types';
import { OverrideObject } from 'baseui/helpers/overrides';

export const overrides = (props: ISmartProps, HTMLAttrs: any): { [key in string]: OverrideObject } => {
  const { showLabel, getProgressLabel, ...rest } = props;
  return {
    Root: {
      props: {
        ...getBaseCustomProps(props),
        ...rest,
        'data-epo': `epo-progressbar-${meta.version}`,
        role: `progressbar`,
        part: `epo-progressbar-${meta.version}`,
      },
    },
    BarContainer: {
      style: () => {
        return {
          ...barContainerStyle(),
        };
      },
    },
    BarProgress: {
      style: () => {
        const barColor = props.barcolor
          ? { background: props.barcolor }
          : { backgroundColor: 'var(--epods--color-bg-primary)' };

        let barSize =
          props.size === 'large' ? barProgressLargeStyle(props.value, props.showLabel, props.outsideLabel) : {};

        return {
          ...barColor,
          ...barSize,
        };
      },
    },
    Bar: {
      style: () => {
        return {
          ...barStyle(props),
        };
      },
    },
    Label: {
      style: () => {
        return {
          ...barLabelStyle(),
        };
      },
    },
  };
};

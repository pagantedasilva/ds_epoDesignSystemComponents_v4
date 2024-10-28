import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import * as meta from '../../meta-data.json';
import { barContainerStyle, barLabelStyle, barProgressLargeStyle, barStyle } from './styles';
import { ISmartProps } from './types';

export const overrides = (props: ISmartProps, HTMLAttrs: any) => {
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
      style: ({ $theme }: any) => {
        const barColor = props.barcolor ? { background: props.barcolor } : { backgroundColor: $theme.colors.primary };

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

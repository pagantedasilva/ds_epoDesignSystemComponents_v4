import meta from '../../meta-data.json';
import { TooltipProps } from './';
import { commonTooltipArrowOverrides, commonTooltipBodyOverrides, commonTooltipInnerOverrides } from './styles';

export const overrides = (props: TooltipProps) => ({
  Body: {
    props: {
      'data-epo': `epo-tooltip-${meta.version}`,
      part: `epo-tooltip-${meta.version}`,
      className: props.className,
    },
    style: () => {
      return { ...commonTooltipBodyOverrides };
    },
  },
  Inner: {
    props: {
      id: props.id,
      onMouseEnter: (e: any) => {
        e.stopPropagation();
      },
    },
    style: () => {
      return { ...commonTooltipInnerOverrides(props.size) };
    },
  },
  Arrow: {
    style: () => {
      return { ...commonTooltipArrowOverrides };
    },
  },
});

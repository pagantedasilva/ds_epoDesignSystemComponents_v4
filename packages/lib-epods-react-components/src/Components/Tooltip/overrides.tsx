import meta from '../../meta-data.json';
import { TooltipProps } from './';
import { commonTooltipArrowOverrides, commonTooltipBodyOverrides, commonTooltipInnerOverrides } from './styles';

export const overrides = (props: TooltipProps & { accessibilityRelation?: string }) => {
  const isLabel = props.accessibilityRelation === 'label';

  return {
    Body: {
      props: {
        'data-epo': `epo-tooltip-${meta.version}`,
        part: `epo-tooltip-${meta.version}`,
        className: props.className,
        ...(isLabel && { id: props.id, role: 'tooltip' }),
      },
      style: () => {
        return { ...commonTooltipBodyOverrides };
      },
    },
    Inner: {
      props: {
        id: isLabel ? undefined : props.id,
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
  };
};

import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import meta from '../../meta-data.json';
import { TooltipProps } from './';
import { tooltipArrow, tooltipBaseStyle, tooltipBody } from './styles';

export const overrides = (props: TooltipProps) => {
  const HTMLAttrs = getHTMLAttributes(props);
  return {
    Inner: {
      props: {
        'data-epo': `epo-tooltip-${meta.version}`,
        part: `epo-tooltip-${meta.version}`,
        className: props.className,
        ...HTMLAttrs.dataProps,
        ...HTMLAttrs.ariaProps,
        ...getBaseCustomProps(props),
        id: props.id,
        onHover: (e: any) => {
          e.stopPropagation();
        },
      },
      style: () => {
        return {
          ...tooltipBaseStyle(props),
        };
      },
    },
    Body: {
      style: () => {
        return { ...tooltipBody() };
      },
    },

    Arrow: {
      style: () => {
        return {
          ...tooltipArrow(),
        };
      },
    },
  };
};

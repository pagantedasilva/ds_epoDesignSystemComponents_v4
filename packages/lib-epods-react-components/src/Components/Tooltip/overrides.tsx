import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import * as meta from '../../meta-data.json';
import { TooltipProps } from './';
import { tooltipArrow, tooltipBaseStyle, tooltipBody } from './styles';

export const overrides = (props: TooltipProps) => {
  const HTMLAttrs = getHTMLAttributes(props);
  return {
    Inner: {
      props: {
        id: props.id,
        onHover: (e: any) => {
          e.stopPropagation();
        },
      },
      style: ({ $theme }: any) => {
        return {
          ...tooltipBaseStyle($theme, props),
        };
      },
    },
    Body: {
      props: {
        'data-epo': `epo-tooltip-${meta.version}`,
        part: `epo-tooltip-${meta.version}`,
        className: props.className,
        ...HTMLAttrs.dataProps,
        ...HTMLAttrs.ariaProps,
        ...getBaseCustomProps(props),
      },
      style: ({ $theme }: any) => {
        return { ...tooltipBody($theme, props) };
      },
    },
    Arrow: {
      style: ({ $theme }: any) => {
        return {
          ...tooltipArrow($theme),
        };
      },
    },
  };
};

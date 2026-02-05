import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import meta from '../../meta-data.json';
import {
  sliderInnerThumbStyles,
  sliderInnerTrackStyles,
  sliderRootStyles,
  sliderThumbStyles,
  sliderThumbValueStyles,
  sliderTrackStyles,
} from './styles';
import { ISmartProps } from './types';
import { ThumbWithKey } from './SliderThumb';

export const overrides = (props: ISmartProps, ref: any) => {
  const HTMLAttrs = getHTMLAttributes(props);
  const { className, children, onFinalChange, onChange, ...rest } = HTMLAttrs.rest;

  return {
    Root: {
      ...sliderRootStyles(),
      props: {
        ...getBaseCustomProps(props),
        className: props.className,
        'data-epo': `epo-slider-${meta.version}`,
        ...HTMLAttrs.dataProps,
        key: props.key,
        ref: ref,
      },
    },
    Track: {
      ...sliderTrackStyles(),
    },
    Tick: {
      style: () => {
        return {
          fontFamily: 'var(--epods--font-base)',
          color: 'var(--epods--color-text-primary)',
          fontSize: 'var(--epods--slider--tickFontSize)',
          lineHeight: 'var(--epods--slider--tickLineHeight)',
        };
      },
    },
    InnerTrack: {
      ...sliderInnerTrackStyles(props),
    },
    Thumb: {
      component: ThumbWithKey,
      ...sliderThumbStyles(props),
      props: {
        ...getFormCustomProps(props),
        ...HTMLAttrs.ariaProps,
        ...rest,
        onChange,
        name: props.name,
        tabIndex: props.disabled ? 0 : props.tabIndex || 0,
        'aria-disabled': props.disabled,
      },
    },
    InnerThumb: {
      ...sliderInnerThumbStyles(props.kind),
    },
    ThumbValue: {
      ...sliderThumbValueStyles(props.kind),
    },
  };
};

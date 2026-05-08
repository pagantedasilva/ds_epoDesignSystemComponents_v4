import { borderRadius, borderWidth } from '../../Utilities/utils/Theming';
import { focusRing } from '../../Themes/base/focusRing';
import { IDummyProps, KIND } from './types';

export const sliderRootStyles = () => {
  return {
    style: () => {
      return {
        fontFamily: 'var(--epods--font-base)',
        paddingTop: 'var(--epods--space-inset-m)',
      };
    },
  };
};

export const sliderTrackStyles = () => {
  return {
    style: () => {
      return {
        paddingBottom: 'var(--epods-slider-trackPaddingBottom)',
      };
    },
  };
};

export const sliderInnerTrackStyles = (props: IDummyProps) => {
  const minP = props.min || 0;
  const maxP = props.max || 100;
  const percent0 = ((props.value[0] - minP) / (maxP - minP)) * 100;
  const percent1 = ((props.value[1] - minP) / (maxP - minP)) * 100;

  const thumbsNumber = props.value.length;

  return {
    style: () => {
      const trackActiveBackground = props.disabled
        ? 'var(--epods--color-bg-primary-disabled)'
        : 'var(--epods--slider--trackActiveBackgroundColor)';
      const trackBackground = props.disabled
        ? 'var(--epods--slider--trackInactiveBackgroundColor)'
        : 'var(--epods--slider--trackInactiveBackgroundColor)';

      return {
        background:
          thumbsNumber > 1
            ? `linear-gradient(to right, ${trackBackground} 0%, ${trackBackground} ${percent0}%, ${trackActiveBackground} ${percent0}%, ${trackActiveBackground} ${percent1}%, ${trackBackground} ${percent1}%, ${trackBackground} 100%)`
            : `linear-gradient(to right, ${trackActiveBackground} 0%, ${trackActiveBackground} ${percent0}%, ${trackBackground} ${percent0}%, ${trackBackground} 100%)`,
        height: 'var(--epods-slider-trackHeight)',
      };
    },
  };
};

export const sliderThumbStyles = (props: IDummyProps) => {
  const sliderThumbMode = props.value.length == 1 ? 'default' : 'range';

  return {
    style: ({ $thumbIndex }) => {
      if (props.kind === 'circle') {
        return {
          height: 'var(--epods-slider-thumbCircleWidh)',
          width: 'var(--epods-slider-thumbCircleHeight)',
          display: 'flex' as any,
          alignItems: 'center',
          justifyContent: 'center',
          ...borderRadius('50%'),
          ...borderWidth('1px'),
          borderColor: props.disabled ? 'var(--epods--color-border-light)' : 'var(--epods--color-border)',
          borderStyle: 'solid',
          textAlign: 'center' as 'center',
          backgroundColor: 'var(--epods--color-grey-0) !important',
          color: props.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
          fontSize: 'var(--epods--font-size-p)',
          boxShadow: 'var(--epods--slider--thumbShadow)',
          ':focus': focusRing,
        };
      }
      return {
        height: '24px',
        width:
          sliderThumbMode == 'default'
            ? 'var(--epods--slider--thumb-defaultModeWidth)'
            : 'var(--epods--slider--thumb-rangeModeWidth)',
        borderTopLeftRadius:
          $thumbIndex === 0
            ? 'var(--epods--slider--thumbBorderRadius)'
            : 'var(--epods--slider--splittingThumbBorderRadius)',
        borderBottomLeftRadius:
          $thumbIndex === 0
            ? 'var(--epods--slider--thumbBorderRadius)'
            : 'var(--epods--slider--splittingThumbBorderRadius)',
        borderBottomRightRadius:
          $thumbIndex === 0 && sliderThumbMode === 'range'
            ? 'var(--epods--slider--splittingThumbBorderRadius)'
            : 'var(--epods--slider--thumbBorderRadius)',
        borderTopRightRadius:
          $thumbIndex === 0 && sliderThumbMode === 'range'
            ? 'var(--epods--slider--splittingThumbBorderRadius)'
            : 'var(--epods--slider--thumbBorderRadius)',
        ...borderWidth('1px'),
        borderColor: props.disabled ? 'var(--epods--color-border-light)' : 'var(--epods--color-border)',
        borderStyle: 'solid',
        backgroundColor: 'var(--epods--color-grey-0) !important',
        boxShadow: 'var(--epods--slider--thumbShadow)',
        ':focus': focusRing,
        ':after': {
          width: 'var(--epods--slider--thumb-height)',
          content: '""',
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translate(-50%, 0)',
          bottom: 0,
        },
      };
    },
  };
};

export const sliderInnerThumbStyles = (kind?: keyof typeof KIND) => {
  return {
    style: () => {
      if (kind === 'circle') {
        return {
          display: 'none' as any,
        };
      }
      return {
        width: 'var(--epods--slider--inner-thumb-width)',
        height: 'var(--epods--slider--inner-thumb-height)',
        position: 'absolute',
        top: '6px',
        backgroundColor: 'var(--epods--slider--innerThumbColor)',
      };
    },
  };
};

export const sliderThumbValueStyles = (kind?: keyof typeof KIND) => {
  return {
    style: () => {
      if (kind === 'circle') {
        return {
          top: 'unset',
          fontFamily: 'var(--epods--font-base)',
          color: 'inherit',
          outline: 'none',
          backgroundColor: 'none',
        };
      }
      return {
        fontFamily: 'var(--epods--font-base)',
        color: 'var(--epods--slider--thumbValueColor)',
        fontSize: 'var(--epods--slider--thumbValueFontSize)',
        lineHeight: 'var(--epods--slider--thumbValueLineHeight)',
        top: 'var(--epods-slider-thumbValueTop)',
        width: 'auto',
        height: 'var(--epods--slider--inner-thumb-width)',
        outline: 'none',
        backgroundColor: 'none',
        paddingTop: 0,
        paddingRight: 0,
        paddingBottom: 0,
        paddingLeft: 0,
      };
    },
  };
};

import {
  borderColor,
  borderRadius,
  borderStyle,
  borderWidth,
  marginSize,
  paddingSize,
} from '../../Utilities/utils/Theming';
import { focusRing } from '../../Themes/base/focusRing';
import { ISmartCustomProps, Size } from './types';
import { StyleObject } from 'src/Themes';

// Toggle base styles
export const ToggleBaseStyles: StyleObject = {
  alignItems: 'center',
  display: 'inline-flex',
  marginBottom: 0,
  position: 'relative',
};

export const ToggleTrackBaseStyles = (props: ISmartCustomProps): StyleObject => {
  const size = props?.toggleSize ? props.toggleSize : 'default';
  return {
    minHeight: `var(--epods--${size}-toggle-height)`,
    ...borderRadius(`var(--epods--${size}-toggle-border-radius)`),
    paddingLeft: `var(--epods--${size}-toggle-padding)`,
    width: props.innerLabels
      ? `var(--epods--${size}-toggle-width)`
      : `var(--epods--${size}-no-inner-label-toggle-width)`,
  };
};

export const ToggleCircleStyles = ({ $error, $checked, $isHovered }, size: keyof typeof Size = 'default') => ({
  width: `var(--epods--${size}-toggle-circle-width)`,
  height: `var(--epods--${size}-toggle-circle-height)`,
  backgroundColor: 'var(--epods--color-text-inverted)',
  ...borderWidth($error && !$checked ? '1px' : '0'),
  ...borderStyle('solid'),
  ...borderColor($isHovered ? 'var(--epods--color-bg-toggle-off-hover)' : 'var(--epods--color-bg-toggle-error)'),
  ...marginSize('0px !important', '0px !important', '0px !important', '0px !important'),
  boxShadow: 'none',
});

// Toggle track default styles
export const ToggleTrack = (
  $isHovered: boolean,
  $error: boolean,
  $checked: boolean,
  $disabled: boolean,
  $isFocused: boolean
) => {
  // Default
  let result: {} = {
    backgroundColor: 'var(--epods--color-bg-toggle-off)',
    ...borderWidth('1px'),
    ...($isFocused ? focusRing : {}),
  };

  if ($isHovered) {
    result = { ...result, backgroundColor: 'var(--epods--color-bg-toggle-off-hover)' };
  }

  // Checked
  if ($checked) {
    result = { ...result, backgroundColor: 'var(--epods--color-bg-primary)' };
    if ($isHovered) {
      result = { ...result, backgroundColor: 'var(--epods--color-bg-primary-hover)' };
    }
  }

  // Error
  if ($error) {
    result = {
      ...result,
      ...borderWidth('1px'),
      ...borderStyle('solid'),
      ...borderColor('var(--epods--color-bg-toggle-error)'),
      // override focusRing color
      '--epods--color-bg-primary': 'var(--epods--color-bg-toggle-error)',
    };

    if ($isHovered) {
      result = {
        ...result,
        backgroundColor: 'var(--epods--color-bg-toggle-off-hover)',
        ...borderColor('var(--epods--color-bg-toggle-off-hover)'),
      };
    }
    if ($checked) {
      result = {
        ...result,
        ...borderStyle('solid'),
        backgroundColor: 'var(--epods--color-bg-toggle-error)',
      };

      if ($isHovered) {
        result = {
          ...result,
          backgroundColor: 'var(--epods--color-bg-toggle-error-hover)',
          ...borderColor('var(--epods--color-bg-toggle-error-hover)'),
        };
      }
    }
  }

  // Disabled
  if ($disabled) {
    result = {
      ...result,
      backgroundColor: 'var(--epods--color-bg-toggle-off-disabled)',
    };
    if ($checked) {
      result = {
        ...result,
        backgroundColor: 'var(--epods--color-bg-primary-disabled)',
      };
    }
  }

  return result;
};

export const ToggleTrackInnerLabelStyles = ({ $checked }, props: ISmartCustomProps): StyleObject => {
  const size = props?.toggleSize ? props.toggleSize : 'default';
  return props.innerLabels
    ? {
        position: 'relative',
        '::before': {
          position: 'absolute',
          left: `var(--epods--${size}-toggle-on-label-left-offset)`,
          top: '50%',
          transform: 'translateY(-50%)',
          // Note: what comes after "/" is the alternative text
          content: props.innerLabels && '"' + props.innerLabels[0] + '"',
          opacity: $checked ? 1 : 0,
          color: 'var(--epods--color-text-inverted)',
          transition: 'opacity 200ms ease-out',
          fontSize: `var(--epods--${size}-toggle-font-size)`,
        },
        '::after': {
          position: 'absolute',
          right: `var(--epods--${size}-toggle-off-label-right-offset)`,
          top: '50%',
          transform: 'translateY(-50%)',
          // Note: what comes after "/" is the alternative text
          content: props.innerLabels && '"' + props.innerLabels[1] + '"',
          opacity: $checked ? 0 : 1,
          color: 'var(--epods--color-text-inverted)',
          transition: 'opacity 200ms ease-out',
          fontSize: `var(--epods--${size}-toggle-font-size)`,
        },
      }
    : {};
};
export const ToggleInnerLabelStyles = ({ $checked }, props: ISmartCustomProps): StyleObject => {
  const size = props?.toggleSize ? props.toggleSize : 'default';
  return props.innerLabels
    ? {
        transform: $checked
          ? `var(--epods--${size}-toggle-circle-on-offset)`
          : `var(--epods--${size}-toggle-circle-off-offset)`,
      }
    : {
        transform: $checked
          ? `var(--epods--${size}-no-inner-toggle-circle-on-offset)`
          : `var(--epods--${size}-no-inner-toggle-circle-off-offset)`,
      };
};

export const ToggleLabelStyles = (): StyleObject => ({
  ...marginSize('0', '0', '0', '0'),
  ...paddingSize('0', '0', '0', '0'),
  lineHeight: 'var(--epods--line-height-p)',
  fontFamily: 'var(--epods--font-base)',
  fontSize: 'var(--epods--font-size-p)',
  color: 'var(--epods--color-text-primary)',
});

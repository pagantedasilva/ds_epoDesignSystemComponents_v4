import {
  ToggleTrackBaseStyles,
  ToggleBaseStyles,
  ToggleTrack,
  ToggleCircleStyles,
  ToggleTrackInnerLabelStyles,
  ToggleInnerLabelStyles,
  ToggleLabelStyles,
} from './styles';
import { IDummyProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { CheckboxOverrides } from 'baseui/checkbox';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import meta from '../../meta-data.json';

export const overrides = (props: IDummyProps): CheckboxOverrides => {
  const HTMLAttrs = getHTMLAttributes(props);
  return {
    Root: {
      style: ToggleBaseStyles,
      props: {
        'data-epo': `epo-toggle-${meta.version}`,
        part: `epo-toggle-${meta.version}`,
        ...HTMLAttrs.dataProps,
        className: props.className,
        ...getBaseCustomProps(props),
      },
    },
    Input: {
      props: {
        id: props.id,
        ['aria-checked']: props.checked,
        ...HTMLAttrs.ariaProps,
        ...getFormCustomProps(props),
      },
    },
    Label: {
      style: (props) => {
        return ToggleLabelStyles(props);
      },
    },
    Toggle: {
      style: ({ $theme, $error, $checked, $isHovered }) => {
        const styles = ToggleCircleStyles({ $theme, $error, $checked, $isHovered }, props.toggleSize);
        return {
          ...styles,
          ...ToggleInnerLabelStyles({ $checked }, props),
        };
      },
    },
    ToggleTrack: {
      style: ({ $theme, $checked, $isHovered, $error, $disabled, $isFocused }) => {
        let toggleProps = {};
        toggleProps = ToggleTrack($theme, $isHovered, $error, $checked, $disabled, $isFocused);
        return {
          ...toggleProps,
          ...ToggleTrackBaseStyles(props),
          ...(props.innerLabels ? ToggleTrackInnerLabelStyles({ $checked }, props) : {}),
        };
      },
      props: {
        $as: 'span',
      },
    },
  };
};

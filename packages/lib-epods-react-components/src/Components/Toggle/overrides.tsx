import { CheckboxOverrides } from 'baseui/checkbox';
import meta from '../../meta-data.json';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import {
  ToggleBaseStyles,
  ToggleCircleStyles,
  ToggleInnerLabelStyles,
  ToggleLabelStyles,
  ToggleTrack,
  ToggleTrackBaseStyles,
  ToggleTrackInnerLabelStyles,
} from './styles';
import { IDummyProps } from './types';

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
      style: ({ $disabled }) => {
        return ToggleLabelStyles($disabled);
      },
    },
    Toggle: {
      style: ({ $error, $checked, $isHovered }) => {
        const styles = ToggleCircleStyles({ $error, $checked, $isHovered }, props.toggleSize);
        return {
          ...styles,
          ...ToggleInnerLabelStyles({ $checked }, props),
        };
      },
    },
    ToggleTrack: {
      style: ({ $checked, $isHovered, $error, $disabled, $isFocused }) => {
        let toggleProps = {};
        toggleProps = ToggleTrack($isHovered, $error, $checked, $disabled, $isFocused);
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

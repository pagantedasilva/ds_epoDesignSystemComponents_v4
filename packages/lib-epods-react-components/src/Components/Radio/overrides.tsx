import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { RadioCheckmark, RadioCheckmarkInner, RadioDescription, RadioInput, RadioLabel, RadioRoot } from './styles';
import meta from '../../meta-data.json';

export const overrides = (props, dataProps, dataAria) => {
  const { ...rest } = props;
  return {
    Root: {
      style: () => {
        return RadioRoot();
      },
      props: {
        'data-epo': `epo-radio-${meta.version}`,
        part: `epo-radio-${meta.version}`,
        className: props.className,
        ...dataProps,
        ...getBaseCustomProps(props),
      },
    },
    Label: {
      style: ({ $disabled }) => {
        return RadioLabel($disabled, props);
      },
    },
    Input: {
      style: () => {
        return RadioInput(props);
      },
      props: {
        id: props.id,
        ...dataAria,
        ...getFormCustomProps(props),
        tabIndex: props.tabIndex || 0,
      },
    },
    Description: {
      style: () => {
        return {
          ...RadioDescription(props),
        };
      },
      props: {
        'data-epo': `epo-radio-${meta.version}`,
        part: `epo-radio-${meta.version}`,
      },
    },
    RadioMarkOuter: {
      style: ({ $isFocused, $isHovered, $disabled, $checked }) => {
        return RadioCheckmark($isFocused, $isHovered, $disabled, $checked, rest);
      },
    },
    RadioMarkInner: {
      style: ({ $disabled, $checked }) => {
        return {
          ...RadioCheckmarkInner($disabled, $checked),
        };
      },
    },
  };
};

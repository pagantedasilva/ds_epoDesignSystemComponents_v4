import { RadioOverrides } from 'baseui/radio';
import * as meta from '../../meta-data.json';
import { StyleObject } from '../../Themes';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { RadioCheckmark, RadioCheckmarkInner, RadioInput, RadioLabel, RadioRoot } from './styles';

export const overrides = (props: any, dataProps: any, dataAria: any): RadioOverrides => {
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
      style: ({ $theme, $disabled }: any) => {
        return RadioLabel($theme, $disabled, props) as StyleObject;
      },
    },
    Input: {
      style: () => {
        return RadioInput(props) as StyleObject;
      },
      props: {
        id: props.id,
        ...dataAria,
        ...getFormCustomProps(props),
        tabIndex: props.tabIndex || 0,
      },
    },
    RadioMarkOuter: {
      style: ({ $isFocused, $isHovered, $disabled, $checked, $isIndeterminate }: any) => {
        return RadioCheckmark($isFocused, $isHovered, $disabled, $checked, $isIndeterminate, rest);
      },
    },
    RadioMarkInner: {
      style: ({ $disabled, $checked, $isActive }: any) => {
        return {
          ...RadioCheckmarkInner($isActive, $disabled, $checked),
        };
      },
    },
  };
};

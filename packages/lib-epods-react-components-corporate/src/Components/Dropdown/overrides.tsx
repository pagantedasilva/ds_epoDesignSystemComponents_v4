import { DropdownProps } from './types';
import { useStyletron } from '../../Themes';
import React from 'react';
import { optionWrapper, rootFocusRing, optionText, optionTick, dropdownStyles } from './styles';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

export const overrides = (props: DropdownProps): any => {
  const { error } = props;
  return {
    Root: {
      style: ({ $isFocused }) => {
        return { ...rootFocusRing(error, $isFocused) };
      },
    },
    Dropdown: {
      style: {
        ...dropdownStyles,
      },
    },
    OptionContent: {
      component: (props) => <OptionOverride {...props} />,
    },
  };
};

const OptionOverride = (props: any) => {
  const [css]: any = useStyletron();

  return (
    <div className={css(optionWrapper(props))}>
      <div className={css(optionTick)}>{props.$selected && <MIcon icon="check" />}</div>
      <div className={css(optionText)}>{props.children}</div>
    </div>
  );
};

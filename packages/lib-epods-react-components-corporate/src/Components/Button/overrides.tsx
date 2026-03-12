import { buttonKinds, buttonStyles } from './styles';
import { ButtonProps } from './types';
import { focusRing } from '../../Themes/base/focusRing';
import { ButtonOverrides } from 'baseui/button';

export const overrides = (props: ButtonProps): ButtonOverrides => {
  const _buttonStyles = buttonStyles(props);

  return {
    BaseButton: {
      style: {
        ..._buttonStyles.onlyIconsWidth,
        ..._buttonStyles.roundedIconButton,
        justifyContent: 'center',
        ...buttonKinds(props),
        ':focus-visible': focusRing,
      },
    },
  };
};

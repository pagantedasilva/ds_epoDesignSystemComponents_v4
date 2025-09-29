import { buttonKinds, buttonStyles } from './styles';
import { ButtonProps } from './types';
import { focusRing } from '../../Themes/base/focusRing';

export const overrides = (props: ButtonProps) => {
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

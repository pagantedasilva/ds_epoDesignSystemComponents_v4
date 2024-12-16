import { CustomButtonProps } from '../CustomButton/types';
import { buttonStyles } from './styles';
import { ButtonProps } from './types';

export const overrides = (props: ButtonProps | CustomButtonProps) => {
  const _buttonStyles = buttonStyles(props);

  return {
    BaseButton: {
      style: {
        ..._buttonStyles.onlyIconsWidth,
        ..._buttonStyles.roundedIconButton,
        justifyContent: 'center',
      },
    },
  };
};

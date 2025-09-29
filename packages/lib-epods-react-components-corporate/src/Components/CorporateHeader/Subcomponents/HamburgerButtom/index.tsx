import React, { forwardRef } from 'react';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { IconButton } from '../../../IconButton';
import { burgerButtonRootStyles } from './styles';

interface CorporateHeaderHamburgerButtonProps {
  onClick: () => void;
  ariaLabel: string;
}

const CorporateHeaderHamburgerButton = forwardRef<HTMLButtonElement, CorporateHeaderHamburgerButtonProps>(
  ({ onClick, ariaLabel }, ref) => {
    const [css] = useStyletron();

    return (
      <div className={css(burgerButtonRootStyles)}>
        <IconButton icon="menu" onClick={onClick} size="medium" theme="minimal" aria-label={ariaLabel} ref={ref} />
      </div>
    );
  }
);

CorporateHeaderHamburgerButton.displayName = 'CorporateHeaderHamburgerButton';

export default CorporateHeaderHamburgerButton;

import React from 'react';
import { useStyletron } from '@epo/epods-react-components/src/Themes';
import { Button } from '../../../Button';
import { rootStyles, notScrolledRootStyles, scrolledRootStyles } from './styles';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';

interface CorporateHeaderHamburgerButtonProps {
  ariaLabel: string;
  opened: boolean;
  scrolled?: boolean;
  onToggle: () => void;
}

const CorporateHeaderHamburgerButton: React.FC<CorporateHeaderHamburgerButtonProps> = ({
  opened,
  scrolled,
  onToggle,
  ariaLabel,
}) => {
  const [css] = useStyletron();

  return (
    <div className={css({ ...rootStyles, ...(scrolled && !opened ? scrolledRootStyles : notScrolledRootStyles) })}>
      {opened ? (
        <Button size="large" theme="minimal" aria-label={ariaLabel} onClick={onToggle}>
          <MIcon icon="close" size="35px"></MIcon>
        </Button>
      ) : (
        <Button size="large" theme="minimal" aria-label={ariaLabel} onClick={onToggle}>
          <MIcon icon="menu" size="35px"></MIcon>
        </Button>
      )}
    </div>
  );
};

export default CorporateHeaderHamburgerButton;

import { useStyletron } from '@epo/epods-react-components';
import React from 'react';
import { Button } from '../../Button';

export const MenuButton = (props) => {
  const { isOpen, onClick, label } = props;
  const [css] = useStyletron();
  const buttonLabel = label || 'Open / Close menu button';

  return (
    <>
      <div className={`${css({ '@media (min-width: 992px)': { display: 'none' } })}`}>
        <Button
          aria-label={buttonLabel}
          aria-expanded={isOpen ? true : false}
          size="default"
          shape="round"
          theme="minimal"
          onlyIcon
          iconBefore={isOpen ? 'close' : 'menu'}
          onClick={onClick}
        />
      </div>
      <div className={`${css({ display: 'none', '@media (min-width: 992px)': { display: 'block' } })}`}>
        <Button
          aria-label={buttonLabel}
          aria-expanded={isOpen ? true : false}
          shape="round"
          theme="minimal"
          iconBefore={isOpen ? 'menu_close' : 'menu_open'}
          onClick={onClick}
        ></Button>
      </div>
    </>
  );
};

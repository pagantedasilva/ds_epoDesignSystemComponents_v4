import { useStyletron } from '@epo/epods-react-components';
import React from 'react';
import { Button } from '../Button';

export const MenuButton = (props) => {
  const { isOpen, onClick } = props;
  const [css] = useStyletron();

  return (
    <>
      <div className={`${css({ '@media (min-width: 992px)': { display: 'none' } })}`}>
        <Button size="default" shape="round" theme="minimal" onlyIcon iconBefore="menu" onClick={onClick}></Button>
      </div>
      <div className={`${css({ display: 'none', '@media (min-width: 992px)': { display: 'block' } })}`}>
        <Button
          shape="round"
          theme="minimal"
          iconBefore={isOpen ? 'menu_close' : 'menu_open'}
          onClick={onClick}
        ></Button>
      </div>
    </>
  );
};

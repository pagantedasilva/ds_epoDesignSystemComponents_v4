import React from 'react';
import { useStyletron } from '../../../Themes';
import { ButtonGroup } from '../../Button-group';
import { Button } from '../../Button';

export const DrupalHeader = () => {
  const [selected, setSelected] = React.useState<any>([1]);
  const [css] = useStyletron();

  const onClickHandle = (_event, index) => {
    if (index == 0) {
      location.href = 'https://designsystem.internal.epo.org/corporate-home';
    }
  };

  return (
    <header
      className={
        'align-items-center d-flex ' +
        css({
          borderBottom: '4px solid var(--epods--color-text-button-secondary-active)',
          height: '79px',
          minHeight: '79px',
          backgroundColor: '#F6F7F8',
        })
      }
    >
      <img
        src="https://designsystem.internal.epo.org/themes/custom/epo_intranet/logo.svg"
        alt="EPO logo"
        className={'ml-s2 ' + css({ height: '56px' })}
      />
      <h1 className="h4 d-inline-block mr-l text-semibold ml-m2 my-0">DESIGN SYSTEM</h1>
      <ButtonGroup className="d-inline-block" theme="toggle" selected={selected} onClick={onClickHandle}>
        <Button className="text-regular">Corporate</Button>
        <Button className="text-regular">Neutral</Button>
      </ButtonGroup>
    </header>
  );
};

import React from 'react';

import { ButtonGroup } from '..';
import { Button } from '../../Button';
import { DropdownButton } from '../../Dropdown-button';

export default {
  title: 'Basics/ButtonGroup/ThemeAndLayout/Vertical Pills',
  component: ButtonGroup,
  args: {
    story: 'prod', // STORYBOOK :: SEARCH AND REPLACE
  },
  argTypes: {},
  parameters: {
    docs: {},
  },
};

export const VerticalPills = () => {
  const [selected, setSelected] = React.useState<any>([0]);

  const onClickHandle = (_event: MouseEvent, index: number) => {
    if (index >= -1) {
      if (!selected.includes(index)) {
        setSelected([...selected, index]);
      } else {
        setSelected(selected.filter((value) => value !== index));
      }
    }
  };
  return (
    <div className="p-s">
      <ButtonGroup
        theme="secondary"
        mode={'checkbox'}
        onClick={(_event: any, index: any) => onClickHandle(_event, index)}
        selected={selected}
        orientation="vertical"
        size="mini"
        className="gap-m"
        shape='pill'
      >
        <Button aria-hidden="true" iconBefore="apps" className="force-square-width-based"></Button>
        <Button aria-hidden="true" iconBefore="pin" className="force-square-width-based"></Button>
        <Button aria-hidden="true" iconBefore="mode_edit" className="force-square-width-based"></Button>
        <Button aria-hidden="true" iconBefore="tune" className="force-square-width-based"></Button>
      </ButtonGroup>
    </div>
  );
};

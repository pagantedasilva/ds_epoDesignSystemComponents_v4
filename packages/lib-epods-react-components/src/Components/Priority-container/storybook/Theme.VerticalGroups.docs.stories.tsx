import React, { useState } from 'react';

import { PriorityContainer } from '..';

import ToggleDropdownButton from '../Components/ToggleDropdownButton';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { ButtonGroup } from '../../Button-group';
import { Button, TButton } from '../../Button';
import { RadioGroup } from '../../Radio-group';
import { Radio } from '../../Radio';
import { DropdownButton } from '../../Dropdown-button';
import { useStyletron } from 'styletron-react';

export default {
  title: 'Navigation/PriorityContainer/Theme/Customise Item Properties When Collapsed',
  component: PriorityContainer,
  argTypes: {},
  parameters: {
    docs: {
      source: {
        type: 'code', // It shows all code of story not only the Drawer definition
        code: `export const CustomiseItemPropertiesWhenCollapsed = () => {
    return (
        <div className="resizable border p-l rounded border-dashed" style={{minHeight: '200px', maxWidth: '600px'}}>
        <PriorityContainer
            minWidth="0"
            dropdown={({ dropdownItems }) => (
                <ToggleDropdownButton children={dropdownItems} size="default" itemProps={{orientation: "vertical", hideLabel: false, style: {width: '100%'}}}/>
            )}
            parentStyle={{columnGap: "var(--epods--space-inset-s)"}}
        >
            <ButtonGroup mode="checkbox" theme="toggle" hideLabel>
                <Button iconBefore="mode_edit" className="justify-content-start">Edit</Button>
                <Button iconBefore="search" className="justify-content-start">Search</Button>
                <Button iconBefore="chat" className="justify-content-start">Open chat window</Button>
            </ButtonGroup>

            <ButtonGroup mode="checkbox" selected={[1]} theme="toggle" hideLabel>
                <Button iconBefore="mode_edit" aria-label="icon button" className="justify-content-start">Edit</Button>
                <Button iconBefore="search" aria-label="icon button" className="justify-content-start">Search</Button>
                <Button iconBefore="chat" aria-label="icon button" className="justify-content-start">Open chat window</Button>
            </ButtonGroup>

            <ButtonGroup mode="radio" theme="tertiary" hideLabel>
                <TButton iconBefore="hdr_on" tooltip={{ content: "HDR on", placement: "bottom" }} className="justify-content-start">HDR on</TButton>
                <TButton iconBefore="hdr_off" tooltip={{ content: "HDR off", placement: "bottom" }} className="justify-content-start">HDR off</TButton>
                <TButton iconBefore="mode_edit" tooltip={{ content: "Edit", placement: "bottom" }} className="justify-content-start">Edit configuration</TButton>
            </ButtonGroup>
        </PriorityContainer>
        </div>
    );
};`,
      },
      description: {
        // component: ''
      },
    },
  },
};

export const CustomiseItemPropertiesWhenCollapsed = () => {
  const [css]: any = useStyletron();
  return (
    <div className="resizable border p-l rounded border-dashed">
      <div
        style={{
          backgroundColor: 'var(--epods--color-bg-heading)',
          borderBottom: '1px solid var(--epods--color-border-light)',
          height: '45px',
          display: 'flex',
          paddingRight: 'var(--epods--space-inset-s)',
          paddingLeft: 'var(--epods--space-inset-s)',
          alignItems: 'center',
        }}
      >
        <PriorityContainer
          minWidth="0"
          dropdown={({ dropdownItems }) => (
            <ToggleDropdownButton
              children={dropdownItems}
              size="default"
              popoverPlacement="bottom"
              itemProps={{
                orientation: 'vertical',
                hideLabel: false,
                style: { width: '100%', fontFamily: 'var(--epods--font-secondary)', marginBottom: '8px' },
              }}
            />
          )}
          containerClassName="flex-grow-1"
          parentStyle={{ columnGap: 'var(--epods--space-inset-s)' }}
        >
          <ButtonGroup mode="checkbox" theme="toggle" hideLabel>
            <Button iconBefore="mode_edit" className="justify-content-start text-regular">
              Edit
            </Button>
            <Button iconBefore="search" className="justify-content-start text-regular">
              Search
            </Button>
            <Button iconBefore="chat" className="justify-content-start text-regular">
              Open chat window
            </Button>
          </ButtonGroup>

          <ButtonGroup mode="checkbox" selected={[1]} theme="toggle" hideLabel>
            <Button iconBefore="mode_edit" aria-label="icon button" className="justify-content-start text-regular">
              Edit
            </Button>
            <Button iconBefore="search" aria-label="icon button" className="justify-content-start text-regular">
              Search
            </Button>
            <Button iconBefore="chat" aria-label="icon button" className="justify-content-start text-regular">
              Open chat window
            </Button>
          </ButtonGroup>

          <ButtonGroup mode="radio" theme="tertiary" hideLabel>
            <TButton
              iconBefore="hdr_on"
              tooltip={{ content: 'HDR on', placement: 'bottom' }}
              className="justify-content-start text-regular"
            >
              HDR on
            </TButton>
            <TButton
              iconBefore="hdr_off"
              tooltip={{ content: 'HDR off', placement: 'bottom' }}
              className="justify-content-start text-regular"
            >
              HDR off
            </TButton>
            <TButton
              iconBefore="mode_edit"
              tooltip={{ content: 'Edit', placement: 'bottom' }}
              className="justify-content-start text-regular"
            >
              Edit configuration
            </TButton>
          </ButtonGroup>
        </PriorityContainer>

        <ButtonGroup mode="checkbox" selected={[1]} theme="toggle" hideLabel className="ml-auto">
          <Button iconBefore="mode_edit" aria-label="icon button" className="justify-content-start">
            Edit
          </Button>
          <Button iconBefore="search" aria-label="icon button" className="justify-content-start">
            Search
          </Button>
          <Button iconBefore="chat" aria-label="icon button" className="justify-content-start">
            Open chat window
          </Button>
        </ButtonGroup>
      </div>
    </div>
  );
};

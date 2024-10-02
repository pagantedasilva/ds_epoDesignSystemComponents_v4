import React from 'react';
import { PriorityContainer } from '..';
import { Button, TButton } from '../../Button';
import { ButtonGroup } from '../../Button-group';
import ToggleDropdownButton from '../Components/ToggleDropdownButton';

export default {
  title: 'Navigation/PriorityContainer/Theme/Button Groups Horizontal',
  component: PriorityContainer,
  argTypes: {},
  parameters: {
    docs: {
      description: {
        // component: ''
      },
    },
  },
};

export const ButtonGroupsHorizontal = () => {
  return (
    <div className="resizable border p-l rounded border-dashed" style={{ minHeight: '300px', width: '600px' }}>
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
          containerClassName="flex-grow-1"
          dropdown={({ dropdownItems }) => {
            return (
              <ToggleDropdownButton
                children={dropdownItems}
                size="default"
                popoverPlacement="bottomLeft"
                itemProps={{
                  hideLabel: false,
                  className: "w-100 my-s"
                }}
              />
            );
          }}
        >
          <ButtonGroup mode="checkbox" theme="toggle" className="mx-s">
            <Button iconBefore="mode_edit">One</Button>
            <Button iconBefore="search">Two</Button>
            <Button iconBefore="chat">Three</Button>
          </ButtonGroup>

          <ButtonGroup mode="checkbox" selected={[1]} theme="toggle" className="mx-s" hideLabel>
            <Button iconBefore="mode_edit" aria-label="icon button">
              One
            </Button>
            <Button iconBefore="search" aria-label="icon button">
              Two
            </Button>
            <Button iconBefore="chat" aria-label="icon button">
              Three
            </Button>
          </ButtonGroup>

          <ButtonGroup mode="radio" theme="tertiary" className="mx-s" hideLabel>
            <TButton iconBefore="hdr_on" tooltip={{ content: 'HDR on', placement: 'bottom' }}>
              One
            </TButton>
            <TButton iconBefore="hdr_off" tooltip={{ content: 'HDR off', placement: 'bottom' }}>
              Two
            </TButton>
            <TButton iconBefore="mode_edit" tooltip={{ content: 'Edit', placement: 'bottom' }}>
              Three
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

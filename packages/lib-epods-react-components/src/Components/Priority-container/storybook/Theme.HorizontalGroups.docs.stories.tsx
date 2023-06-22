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

export default {
    title: 'Navigation/PriorityContainer/Theme/Button Groups Horizontal',
    component: PriorityContainer,
    argTypes: {},
    parameters: {
        docs: {
            source: {
                // type: 'code', // It shows all code of story not only the Drawer definition
            },
            description: {
                // component: ''
            },
        },
    },
};

export const ButtonGroupsHorizontal = () => {
    return (
        <div className="resizable border p-l rounded border-dashed" style={{minHeight: '200px', maxWidth: '600px'}}>
        <PriorityContainer
            minWidth="0"
            dropdown={({ dropdownItems }) => (
                <ToggleDropdownButton children={dropdownItems} size="default" />
            )}
        >
            <ButtonGroup mode="checkbox" theme="toggle" className="mx-s">
                <Button iconBefore="mode_edit">One</Button>
                <Button iconBefore="search">Two</Button>
                <Button iconBefore="chat">Three</Button>
            </ButtonGroup>

            <ButtonGroup mode="checkbox" selected={[1]} theme="toggle" className="mx-s">
                <Button iconBefore="mode_edit" aria-label="icon button"></Button>
                <Button iconBefore="search" aria-label="icon button"></Button>
                <Button iconBefore="chat" aria-label="icon button"></Button>
            </ButtonGroup>

            <ButtonGroup mode="radio" theme="tertiary" className="mx-s">
                <TButton iconBefore="hdr_on" tooltip={{ content: "HDR on", placement: "bottom" }}></TButton>
                <TButton iconBefore="hdr_off" tooltip={{ content: "HDR off", placement: "bottom" }}></TButton>
                <TButton iconBefore="mode_edit" tooltip={{ content: "Edit", placement: "bottom" }}></TButton>
            </ButtonGroup>
        </PriorityContainer>
        </div>
    );
};



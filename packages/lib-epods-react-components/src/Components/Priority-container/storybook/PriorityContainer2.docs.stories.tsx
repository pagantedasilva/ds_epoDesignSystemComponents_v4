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
    title: 'Navigation/PriorityContainer/Pattern/Responsive Button Groups Vertical Components',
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


export const ResponsiveButtonGroupsVerticalComponents = () => {
    return (
        <div className="resizable border border-dashed rounded p-m" style={{maxWidth: '800px', minHeight: '250px'}}>
        <PriorityContainer
            minWidth="0"
            dropdown={({ dropdownItems }) => (
                <ToggleDropdownButton children={dropdownItems} />
            )}
        >
            <ButtonGroup mode="checkbox" theme="toggle" className="mx-s" aria-orientation="vertical">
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

import React, { useState } from 'react';

import { PriorityContainer } from '..';

import { ToggleDropdownButton } from '../Components/ToggleDropdownButton';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { ButtonGroup } from '../../Button-group';
import { Button, TButton } from '../../Button';
import { RadioGroup } from '../../Radio-group';
import { Radio } from '../../Radio';
import { DropdownButton } from '../../Dropdown-button';

export default {
    title: 'Navigation/PriorityContainer',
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

export const ResponsiveButtonGroupsHorizontalComponents = () => {
    return (
        <PriorityContainer
            minWidth="0"
            dropdown={({ dropdownItems }) => (
                <ToggleDropdownButton children={dropdownItems} />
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
    );
};

export const ResponsiveButtonGroupsVerticalComponents = () => {
    return (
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
    );
};

export const ResponsiveRadioGroupsComponents = () => {
    const [value, setValue] = useState('');

    const radioHandler = (e: any) => {
        setValue(e.target.value);
    };

    return (
        <PriorityContainer
            minWidth="0"
            dropdown={({ dropdownItems }) => (
                <ToggleDropdownButton children={dropdownItems} />
            )}
        >
            <RadioGroup name="option2" value={value} onChange={radioHandler} align="horizontal">
                <Radio
                    value="1"
                    description="Medium description. Medium description. "
                >
                    Medium label. Medium label.
                </Radio>
            </RadioGroup>

            <RadioGroup name="option2" value={value} onChange={radioHandler} align="horizontal">
                <Radio
                    value="1"
                    description="Medium description. Medium description. "
                >
                    Medium label. Medium label.
                </Radio>
                <Radio
                    value="2"
                    description="Short Description"
                >
                    Long label. Very long label. Very very long label.
                </Radio>
            </RadioGroup>
        </PriorityContainer>
    );
};

export const ResponsiveGeneralComponents = () => {
    return (
        <PriorityContainer
            minWidth="0"
            dropdown={({ dropdownItems }) => (
                <ToggleDropdownButton children={dropdownItems} />
            )}
        >
            <Link className="mx-s" href="www.epo.com" target="_blank">Short Link</Link>
            <Badge className="mx-s">Short Badge</Badge>
            <div className="mx-s">This is a verrrrryyyyy lllloonnnngggg div</div>
        </PriorityContainer>
    );
};

export const ResponsiveGeneralComponentsWithDropdownButton = () => {
    return (
        <PriorityContainer
            minWidth="0"
            dropdown={({ dropdownItems }) => (
                <ToggleDropdownButton children={dropdownItems} />
            )}
        >
            <Link className="mx-s" href="www.epo.com" target="_blank">Short Link</Link>
            <Badge className="mx-s">Short Badge</Badge>
            <div className="mx-s">This is a verrrrryyyyy lllloonnnngggg div</div>
            <DropdownButton
                icon="mode_edit"
                aria-label="edit"
                theme="secondary"
                className="mx-s"
                styleListContainer={{
                    width: '300px',
                }}
                onItemSelect={(item: any) => console.log('selected item', item)}
                items={[
                    { label: 'Item One', icon: 'mode_edit' },
                    { label: 'Item Two', icon: 'search' },
                    { label: 'Item Three', icon: 'home' },
                    { label: 'Item Four', icon: 'mode_edit' },
                ]}
            />
        </PriorityContainer>
    );
};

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
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
    title: 'Navigation/PriorityContainer/Theme/Show More Button Props',
    component: PriorityContainer,
    argTypes: {},
    parameters: {
        docs: {
            page: () => (
                <div className="docstable">
                    <style>{playgroundStyles}</style>
                    <Primary />
                </div>
            ),
            source: {
                // type: 'code', // It shows all code of story not only the Drawer definition
            },
            description: {
                // component: ''
            },
        },
    },
};


export const ShowMoreButtonProps = () => {
    return (
        <div className="resizable border p-l rounded border-dashed" style={{minHeight: '200px', maxWidth: '600px'}}>
        <PriorityContainer
            minWidth="0"
            dropdown={({ dropdownItems }) => (
                <ToggleDropdownButton children={dropdownItems}  size="large" theme="primary" shape="square" />
            )}
        >
            <Link className="mx-s" href="www.epo.com" target="_blank">Short Link</Link>
            <Badge className="mx-s">Short Badge</Badge>
            <p className="mx-s">This is a large paragraph</p>
        </PriorityContainer>
        </div>
    );
};

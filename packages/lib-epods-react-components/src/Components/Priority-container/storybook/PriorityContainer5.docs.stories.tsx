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
    title: 'Navigation/PriorityContainer/Pattern/Responsive General Components',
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


export const ResponsiveGeneralComponents = () => {
    return (
        <div className="resizable border border-dashed rounded p-m" style={{maxWidth: '800px', minHeight: '250px'}}>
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
        </div>
    );
};

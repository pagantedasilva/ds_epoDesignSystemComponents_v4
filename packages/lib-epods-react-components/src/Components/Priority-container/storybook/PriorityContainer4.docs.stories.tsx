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
    title: 'Navigation/PriorityContainer/Pattern/Responsive Radio Groups Components',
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


export const ResponsiveRadioGroupsComponents = () => {
    const [value, setValue] = useState('');

    const radioHandler = (e: any) => {
        setValue(e.target.value);
    };

    return (
        <div className="resizable border border-dashed rounded p-m" style={{maxWidth: '800px', minHeight: '250px'}}>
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
        </div>
    );
};

import React, { useState } from 'react';

import { PriorityContainer } from '..';

import ToggleDropdownButton from '../Components/ToggleDropdownButton';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { Button, TButton } from '../../Button';
import { DropdownButton } from '../../Dropdown-button';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig'

export default {
	title: 'Navigation/PriorityContainer',
	component: PriorityContainer,
	argTypes: {},
	
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, {})
	},
};

export const Playground = () => {
	return (
        <div className="resizable border p-l rounded border-dashed" style={{minHeight: '200px', maxWidth: '600px'}}>
        <PriorityContainer
            minWidth="0"
            dropdown={({ dropdownItems }) => (
                <ToggleDropdownButton children={dropdownItems} />
            )}
        >
            <Link className="mx-s" href="www.epo.com" target="_blank">Short Link</Link>
            <Badge className="mx-s">Short Badge</Badge>
            <p className="mx-m my-0">This is a large paragraph</p>
        </PriorityContainer>
        </div>
	);
};

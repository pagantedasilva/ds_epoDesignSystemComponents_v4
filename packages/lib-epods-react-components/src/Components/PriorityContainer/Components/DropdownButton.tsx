import React from 'react';
import { DivElement } from '../types';
import { DropdownButton } from '../../Dropdown-button';
import { MoreHoriz } from 'src/Icons/MoreHoriz';

export const ToggleButton = (props: DivElement) => (
    <DropdownButton
        icon="more_horiz"
        iconChevron={false}
        theme="tertiary"
        size="compact"
        className="priority-dropdown"
        styleListContainer={{ width: '300px' }}
        nestedComponent={
            props.children || <MoreHoriz />
        }
    />
);
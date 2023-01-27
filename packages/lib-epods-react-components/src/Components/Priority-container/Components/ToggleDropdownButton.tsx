import React from 'react';
import { useStyletron } from '../../../Themes';
import { DropdownButton } from '../../Dropdown-button';
import { dropdownItem, dropdownItemContainer } from './styles';

const ToggleDropdownButton = (props: any) => {
    const [css] = useStyletron();

    return (
        <DropdownButton
            icon="more_horiz"
            iconChevron={false}
            theme="tertiary"
            size="compact"
            className="priority-dropdown"
            styleListContainer={{ width: '300px' }}
            nestedComponent={
                <ul className={`dropdown-item-container bg p-xs w-auto ${css(dropdownItemContainer())}`}>
                    {props.children?.map((item: any, i: any) => (
                        <li className={`dropdown-item ${css(dropdownItem())}`} key={i}>
                            {item}
                        </li>
                    ))}
                </ul>
            }
        />)
}

export default ToggleDropdownButton;
import React from 'react';
import { Button, ButtonProps } from '../../Button';
import { useStyletron } from 'baseui';

import { DropdownButton, DropdownButtonProps } from '../../Dropdown-button';

import { MoreHoriz } from '../../../Icons/MoreHoriz';
import { ModeEdit } from '../../../Icons/ModeEdit';
import { Search } from '../../../Icons/Search';
import { Chat } from '../../../Icons/Chat';

import { focusRingInset } from '../../../Themes/base/focusRing'
import { Badge } from '../../Badge';
import { NestedComponentWrapper, StyledButtonGroup, dropdownNestedButtonStyle, dropdownNestedButtonIconStyle } from './styles';


const ToolbarMoreOption = (props: ButtonProps & { label: string, icon: any }) => {
    const [css]: any = useStyletron();
    const { className, startEnhancer, icon, label, ...rest } = props

    return (
        <Button
            className={css({ ':focus': { ...focusRingInset } }) + " " + className + " "}
            style={dropdownNestedButtonStyle()}
            startEnhancer={() => icon}
            {...rest}
        >
            {label}
        </Button>
    )
}

export const ToolbarMoreButton = (props: DropdownButtonProps) => {
    const [selected, setSelected] = React.useState<any>(null);
    return (
        <>
            <DropdownButton
                iconChevron={false}
                theme="tertiary"
                callToClose={selected}
                ignoreBoundary
                {...props}
                buttonClassName="px-s"
                nestedComponent={<NestedComponentWrapper>
                    <StyledButtonGroup theme="toggle">
                        <ToolbarMoreOption label="Search" icon={<Search style={dropdownNestedButtonIconStyle()} />} />
                        <ToolbarMoreOption label="Chat" icon={<Chat style={dropdownNestedButtonIconStyle()} />} />
                    </StyledButtonGroup>
                    <ToolbarMoreOption label="Edit" theme="tertiary" className="my-xs" icon={<ModeEdit style={dropdownNestedButtonIconStyle()} />} />
                </NestedComponentWrapper>}>
                <MoreHoriz size="small" />
                <Badge theme="grey" className="ml-xs">1</Badge>
            </DropdownButton>
        </>
    );
};

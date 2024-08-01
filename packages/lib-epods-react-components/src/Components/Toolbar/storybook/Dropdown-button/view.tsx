import { useStyletron } from 'baseui';
import React from 'react';
import { Button, ButtonProps } from '../../../Button';

import { DropdownButton, DropdownButtonProps } from '../../../Dropdown-button';

import { Chat } from '@epo/epods-svg-icons/lib/Icons/Chat';
import { ModeEdit } from '@epo/epods-svg-icons/lib/Icons/ModeEdit';
import { MoreHoriz } from '@epo/epods-svg-icons/lib/Icons/MoreHoriz';
import { Search } from '@epo/epods-svg-icons/lib/Icons/Search';

import { focusRingInset } from '../../../../Themes/base/focusRing';
import { Badge } from '../../../Badge';
import {
  NestedComponentWrapper,
  StyledButtonGroup,
  dropdownNestedButtonIconStyle,
  dropdownNestedButtonStyle,
} from './styles';

const ToolbarMoreOption = (props: ButtonProps & { label: string; icon: React.ReactNode }) => {
  const [css] = useStyletron();
  const { className, startEnhancer, icon, label, ...rest } = props;

  return (
    <Button
      className={css({ ':focus': { ...focusRingInset } }) + ' ' + className + ' '}
      style={dropdownNestedButtonStyle()}
      startEnhancer={() => icon}
      {...rest}
    >
      {label}
    </Button>
  );
};

export const ToolbarMoreButton = (props: DropdownButtonProps) => {
  return (
    <>
      <DropdownButton
        iconChevron={false}
        theme="tertiary"
        ignoreBoundary
        {...props}
        buttonClassName="px-s"
        nestedComponent={
          <NestedComponentWrapper>
            <StyledButtonGroup theme="toggle">
              <ToolbarMoreOption label="Search" icon={<Search style={dropdownNestedButtonIconStyle()} />} />
              <ToolbarMoreOption label="Chat" icon={<Chat style={dropdownNestedButtonIconStyle()} />} />
            </StyledButtonGroup>
            <ToolbarMoreOption
              label="Edit"
              theme="tertiary"
              className="my-xs"
              icon={<ModeEdit style={dropdownNestedButtonIconStyle()} />}
            />
          </NestedComponentWrapper>
        }
      >
        <MoreHoriz size="small" />
        <Badge theme="grey" className="ml-xs">
          1
        </Badge>
      </DropdownButton>
    </>
  );
};

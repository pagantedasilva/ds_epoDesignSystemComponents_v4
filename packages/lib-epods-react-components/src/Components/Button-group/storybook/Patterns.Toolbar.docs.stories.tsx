import { MoreHoriz } from '@epo/epods-svg-icons/lib/Icons/MoreHoriz';
import React from 'react';
import { ButtonGroup } from '..';
import { Container } from '../../../Lib/Container';
import { ArrowDirection, FocusManager } from '../../../Lib/FocusManager';
import { useStyletron } from '../../../Themes';
import { focusRingInset } from '../../../Themes/base/focusRing';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Button, ButtonProps, TButton } from '../../Button';
import { DropdownButton } from '../../Dropdown-button';

import { DropdownButtonProps } from '../../Dropdown-button';

import { Chat } from '@epo/epods-svg-icons/lib/Icons/Chat';
import { ModeEdit } from '@epo/epods-svg-icons/lib/Icons/ModeEdit';
import { Search } from '@epo/epods-svg-icons/lib/Icons/Search';

import { styled, StyletronComponent } from 'styletron-react';
import { borderColor, borderRadius, marginSize, paddingSize } from '../../../Utilities/utils/Theming';
import { Badge } from '../../Badge';

export default {
  title: 'Basics/ButtonGroup/Patterns/Toolbar',
  component: ButtonGroup,
  argTypes: {
    size: { table: { category: 'Control' } },
    children: { table: { category: 'Content' } },
    ...getStorybookBaseTableConfig,
  },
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

const ButtonWrapperStyle = {
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  marginBottom: '8px',
};

const breakpoint1 = 460;
const breakpoint2 = 370;

export const ToolbarBasicPattern = (props: { children: React.ReactNode }) => {
  const [css] = useStyletron();
  const [size, setSize] = React.useState(0);
  const [selected, setSelected] = React.useState<any>(null);

  return (
    <div className="p-m">
      <Container
        definition={[]}
        refreshRate={50}
        className="card resizable border border-light p-m"
        onChange={(_vars: any, _size: any) => {
          setSize(_size);
        }}
      >
        <div className="d-flex">
          <div className="mr-m">
            <ButtonGroup mode={'checkbox'} theme="tertiary">
              <Button>One</Button>
              <Button>Two</Button>
              <Button>Three</Button>
            </ButtonGroup>
          </div>
          <div className={size <= breakpoint2 ? 'd-none' : 'mr-m'}>
            <ButtonGroup mode={'checkbox'} selected={[1]} theme="tertiary">
              <Button iconBefore="mode_edit"></Button>
              <Button iconBefore="search"></Button>
              <Button iconBefore="chat"></Button>
            </ButtonGroup>
          </div>
          <div className={size <= breakpoint1 ? 'd-none' : ''}>
            <ButtonGroup mode="radio" theme="tertiary">
              <TButton iconBefore="hdr_on" tooltip={{ content: 'HDR on', placement: 'bottom' }}></TButton>
              <TButton iconBefore="hdr_off" tooltip={{ content: 'HDR off', placement: 'bottom' }}></TButton>
              <TButton iconBefore="mode_edit" tooltip={{ content: 'Edit', placement: 'bottom' }}></TButton>
            </ButtonGroup>
          </div>
          <div className={size > breakpoint1 ? 'd-none' : 'mr-m'}>
            <DropdownButton
              iconChevron={false}
              theme="tertiary"
              callToClose={selected}
              ignoreBoundary
              nestedComponent={
                <>
                  <FocusManager direction={ArrowDirection.UpDown}>
                    {/* <ContextMenuItem
											className={` bg-light  ${size > breakpoint2 && 'd-none'} ${css(
												ButtonWrapperStyle as StyleObject,
											)}`}
										>
											<div style={{ width: '250px' }}>
												<BasicItem
													autoFocus
													label="Edit"
													icon={'mode_edit'}
													onClick={(e) => {
														setSelected(e);
													}}
													onKeyPress={(e) => {
														setSelected(e);
													}}
												/>
												<BasicItem
													label="Search"
													icon={'search'}
													onClick={(e) => {
														setSelected(e);
													}}
													onKeyPress={(e) => {
														setSelected(e);
													}}
												/>
												<BasicItem
													label="Chat"
													icon={'chat'}
													onClick={(e) => {
														setSelected(e);
													}}
													onKeyPress={(e) => {
														setSelected(e);
													}}
												/>
											</div>
										</ContextMenuItem>
										<ContextMenuItem
											className={` bg-light ${size > breakpoint1 && 'd-none'} ${css(
												ButtonWrapperStyle as StyleObject,
											)}`}
										>
											<div style={{ width: '250px' }}>
												<BasicItem
													autoFocus
													label="HDR on"
													icon={'hdr_on'}
													onClick={(e) => {
														setSelected(e);
													}}
													onKeyPress={(e) => {
														setSelected(e);
													}}
												/>
												<BasicItem
													label="HDR off"
													icon={'hdr_off'}
													onClick={(e) => {
														setSelected(e);
													}}
													onKeyPress={(e) => {
														setSelected(e);
													}}
												/>
												<BasicItem
													label="Edit"
													icon={'mode_edit'}
													onClick={(e) => {
														setSelected(e);
													}}
													onKeyPress={(e) => {
														setSelected(e);
													}}
													Tooltip={'asdf'}
												/>
											</div>
										</ContextMenuItem> */}
                  </FocusManager>
                </>
              }
            >
              <MoreHoriz size="small" />
            </DropdownButton>
          </div>
        </div>
      </Container>
    </div>
  );
};

const NestedComponentWrapper: StyletronComponent<any, any> = styled('div', {
  backgroundColor: 'var(--epods--color-bg-heading)',
  ...borderRadius('var(--epods--border-radius)'),
  ...paddingSize('0', 'var(--epods--space-inset-s)', '0', 'var(--epods--space-inset-s)'),
  width: '200px',
});

const StyledButtonGroup: StyletronComponent<any, any> = styled(ButtonGroup, {
  ...marginSize('var(--epods--space-inset-xs)', '0', 'var(--epods--space-inset-xs)', '0'),
  display: 'flex',
  flexDirection: 'column',
});

const dropdownNestedButtonStyle = () => {
  return {
    justifyContent: 'start',
    ...borderRadius('var(--epods--border-radius)'),
    ...borderColor('var(--epods--color-border-light)'),
    height: 'var(--epods--toolbar-dropdown-button-height)',
    margin: '0 !important',
    width: '100%',
  };
};

const dropdownNestedButtonIconStyle = () => {
  return {
    height: 'var(--epods--toolbar-dropdown-button-icon-size)',
    ...marginSize('0', 'var(--epods--space-inset-s)', '0', '0'),
  };
};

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

const ToolbarMoreButton = (props: DropdownButtonProps) => {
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

export const Responsive = () => {
  const [size, setSize] = React.useState(0);
  return (
    <div>
      <Container
        definition={[]}
        className="card resizable border border-light p-m"
        onChange={(_vars: any, _size: any) => {
          setSize(_size);
        }}
      >
        <div className="d-flex">
          <ButtonGroup className="mr-m" mode={'checkbox'} theme="toggle">
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>
          <div className={size <= breakpoint2 ? 'd-none' : 'mr-m'}>
            <ButtonGroup mode={'checkbox'} selected={[1]} theme="toggle">
              <Button iconBefore="mode_edit" aria-label="icon button"></Button>
              <Button iconBefore="search" aria-label="icon button"></Button>
              <Button iconBefore="chat" aria-label="icon button"></Button>
            </ButtonGroup>
          </div>
          <div className={size <= breakpoint1 ? 'd-none' : ''}>
            <ToolbarMoreButton />
          </div>
        </div>
      </Container>
    </div>
  );
};

import React from 'react';

import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { useStyletron } from '../../../Themes';
import { Toolbar, ToolbarProps } from '..';
import { Button } from '../../Button';
import { TButton } from '../../Button';
import { ButtonGroup } from '../../Button-group';
import { StatefulTooltip } from '../../Tooltip';
import { Container } from '../../../Lib/Container';
import { DropdownPanel } from '../../Dropdown-panel';
import { DropdownButton } from '../../Dropdown-button';
import { MoreHoriz } from '../../../Icons/MoreHoriz';
import { ArrowDirection, FocusManager } from '../../../Lib/FocusManager';
import { ContextMenuItem } from '../../Contextmenu-next';
import { BasicItem } from '../../List';

export default {
    title: 'Navigation/Toolbar',
    component: Toolbar,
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
}

const breakpoint1 = 440;
const breakpoint2 = 350;

export const Resizable = ({ ...args }: ToolbarProps) => {
    const [css] = useStyletron();
    const [size, setSize] = React.useState(0);
    const [expanded, setExpanded] = React.useState(false);
    const [selected, setSelected] = React.useState<any>(null);

    const handleClick = (_e: any) => {
        setExpanded(!expanded);
    };


    return (
        <div className="p-m">
            <Container definition={[]} className="card resizable border border-light p-m"
                onChange={(_vars: any, _size: any) => {
                    setSize(_size);
                    console.log(size)
                }}>
                <Toolbar>
                    <div>
                        <ButtonGroup mode={'checkbox'} theme="tertiary">
                            <Button>One</Button>
                            <Button>Two</Button>
                            <Button>Three</Button>
                        </ButtonGroup>
                    </div>
                    <div className={size < breakpoint2 ? 'd-none' : 'mr-m'}>
                        <ButtonGroup mode={'checkbox'} selected={[1]} theme="tertiary">
                            <Button iconBefore="mode_edit"></Button>
                            <Button iconBefore="search"></Button>
                            <Button iconBefore="chat"></Button>
                        </ButtonGroup>
                    </div>
                    <div className={size < breakpoint1 && 'd-none'}>
                        <ButtonGroup mode="radio" theme="tertiary">
                            <TButton iconBefore="hdr_on" tooltip={{ content: "HDR on", placement: "bottom" }}></TButton>
                            <TButton iconBefore="hdr_off" tooltip={{ content: "HDR off", placement: "bottom" }}></TButton>
                            <TButton iconBefore="mode_edit" tooltip={{ content: "Edit", placement: "bottom" }}></TButton>
                        </ButtonGroup>
                    </div>
                    <div className={size > breakpoint1 ? 'd-none' : 'mr-m'}>
                        {/* <Button
                            theme="tertiary"
                            onClick={(e: any) => handleClick(e)}
                            className={size > breakpoint1 && 'd-none'}
                        >...
                        </Button> */}
                        <DropdownButton iconChevron={false}
                            theme="tertiary"
                            callToClose={selected}
                            nestedComponent={<>
                                <FocusManager direction={ArrowDirection.UpDown}>
                                    {/* <div className={`${size > breakpoint2 && 'd-none'} ${css(ButtonWrapperStyle)}`}>
                                <Button iconBefore="mode_edit"></Button>
                                <Button iconBefore="search"></Button>
                                <Button iconBefore="chat"></Button>
                            </div> */}
                                    <ContextMenuItem className={` bg-light  ${size > breakpoint2 && 'd-none'} ${css(ButtonWrapperStyle)}`}>
                                        <div style={{ width: '250px' }}>
                                            <BasicItem
                                                autoFocus
                                                label="Edit"
                                                icon={"mode_edit"}
                                                onClick={(e) => { setSelected(e); }}
                                                onKeyPress={(e) => { setSelected(e); }}
                                            />
                                            <BasicItem
                                                label="Search"
                                                icon={"search"}
                                                onClick={(e) => { setSelected(e); }}
                                                onKeyPress={(e) => { setSelected(e); }}
                                            />
                                            <BasicItem
                                                label="Chat"
                                                icon={"chat"}
                                                onClick={(e) => { setSelected(e); }}
                                                onKeyPress={(e) => { setSelected(e); }}
                                            />
                                        </div>
                                    </ContextMenuItem>
                                    <ContextMenuItem className={` bg-light ${size > breakpoint1 && 'd-none'} ${css(ButtonWrapperStyle)}`}>
                                        <div style={{ width: '250px' }}>
                                            <BasicItem
                                                autoFocus
                                                label="HDR on"
                                                icon={"hdr_on"}
                                                onClick={(e) => { setSelected(e); }}
                                                onKeyPress={(e) => { setSelected(e); }}
                                            />
                                            <BasicItem
                                                label="HDR off"
                                                icon={"hdr_off"}
                                                onClick={(e) => { setSelected(e); }}
                                                onKeyPress={(e) => { setSelected(e); }}
                                            />
                                            <BasicItem
                                                label="Edit"
                                                icon={"mode_edit"}
                                                onClick={(e) => { setSelected(e); }}
                                                onKeyPress={(e) => { setSelected(e); }}
                                                Tooltip={"asdf"}
                                            />
                                        </div>
                                    </ContextMenuItem>
                                </FocusManager>

                                {/* <div className={`${size > breakpoint1 && 'd-none'} ${css(ButtonWrapperStyle)}`}>
                                    <StatefulTooltip content="HDR on" placement="bottom">
                                        <span>
                                            <Button iconBefore="hdr_on"></Button>
                                        </span>
                                    </StatefulTooltip>
                                    <StatefulTooltip content="HDR off" placement="auto">
                                        <span>
                                            <Button iconBefore="hdr_off"></Button>
                                        </span>
                                    </StatefulTooltip>
                                    <StatefulTooltip content="Edit" placement="bottom">
                                        <span>
                                            <Button iconBefore="mode_edit"></Button>
                                        </span>
                                    </StatefulTooltip>
                                </div> */}</>}>
                            <MoreHoriz size="small" />
                        </DropdownButton>
                    </div>
                    {/* <div style={{ width: '100px', marginTop: '25px' }}>
                        <DropdownPanel expanded={expanded}>
                            <div className={`${size > breakpoint2 && 'd-none'} ${css(ButtonWrapperStyle)}`}>
                                <Button iconBefore="mode_edit"></Button>
                                <Button iconBefore="search"></Button>
                                <Button iconBefore="chat"></Button>
                            </div>
                            <div className={`${size > breakpoint1 && 'd-none'} ${css(ButtonWrapperStyle)}`}>
                                <StatefulTooltip content="HDR on" placement="bottom">
                                    <span>
                                        <Button iconBefore="hdr_on"></Button>
                                    </span>
                                </StatefulTooltip>
                                <StatefulTooltip content="HDR off" placement="auto">
                                    <span>
                                        <Button iconBefore="hdr_off"></Button>
                                    </span>
                                </StatefulTooltip>
                                <StatefulTooltip content="Edit" placement="bottom">
                                    <span>
                                        <Button iconBefore="mode_edit"></Button>
                                    </span>
                                </StatefulTooltip>
                            </div>
                        </DropdownPanel>
                    </div> */}
                </Toolbar>
            </Container>
        </div>
    );
};

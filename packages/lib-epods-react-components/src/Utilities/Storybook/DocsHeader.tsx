import React from "react";
import { useDecorator } from './decoratorContext'
import { Button } from '../../Components/Button';
import { Tabs } from '../../Components/Tabs';
import { TrackChanges } from '../../Icons/TrackChanges';
import { Help } from '../../Icons/Help';
import { Info } from '../../Icons/Info';
import { C6 } from "../../Components/Typography";
import { Link } from "../../Components/Link";
import { StatefulPopover } from "../../Components/Popover";
import { DrupalImg, FigmaImg, GitHubImg } from "./Images/logos";
import { useStyletron } from "styletron-react";


export const SubHeaderContainer = (props: any) => {
    const [css]: any = useStyletron();
    const { size = 'default' } = props;
    const _size: any = {
        mini: '35px',
        compact: '45px',
        default: '55px',
        large: '65px',
    };
    return (
        <div
            className={`${css({
                backgroundColor: 'var(--epods--color-bg-heading)',
                borderBottom: '1px solid var(--epods--color-border-light)',
                height: _size[size],
                display: 'flex',
                alignItems: 'center',
            })} ${props.className} `}
        >
            {props.children}
        </div>
    );
};

const WithPopover = ({ content, ...args }: any) => {
    return (
        <StatefulPopover
            content={content}
            placement='bottom'
            inverted
            overrides={{
                Body: {
                    style: {
                        boxShadow: 'var(--epods--box-shadow-third-bottom)'
                    }
                }
            }}>
            <Button {...args}></Button>
        </StatefulPopover>
    );
};

export const UtilityComponent = ({ infoDescription }: any) => {
    const defaultConfig = {
        info: false,
        changelog: false,
    };
    const [activeKeyDrawer, setActiveKeyDrawer] = React.useState(defaultConfig);
    const { dispatch } = useDecorator();

    return (
        <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
            {/* <WithPopover
                theme="toggle-phantom"
                className="ml-xs"
                size="compact"
                startEnhancer={() => <Help size="small" color="inherit" />}
                content={<div className="p-s">
                    <div>
                        <p className="mt-0 mb-s text-semibold">Open doors:</p>
                        <p className="mt-0 mb-s">Tuesdays and Thursdays at 13:00</p>
                        <p className="mt-0 mb-s"><Link>MS Teams link</Link></p>
                    </div>
                    <span className="hr mx-l" />
                    <div>
                        <p className="mb-0 text-semibold">Support:</p>
                        <ul>
                            <li>Do you need for support?</li>
                            <li>Do you want to report a bug?</li>
                            <li>Do you need a variant of a component?</li>
                            <li>Do you want to contribute?</li>
                        </ul>
                        <Button className="ml-s" theme="tertiary" as="link" target="_blank" href="#">Open a support ticket</Button>
                    </div>
                    <span className="hr mx-l" />
                    <div>
                        <p className="mb-0 text-semibold">Resources:</p>
                        <Button as="link" theme="tertiary-phantom" target="_blank" href={infoDescription.drupal} className="w-8-24 h-auto d-inline-block">
                            <DrupalImg style={{ height: '45px' }} />
                            <C6 className="text-semibold mb-0 mt-0">Design system</C6>
                        </Button>
                        <Button as="link" theme="tertiary-phantom" target="_blank" href={infoDescription.figma} className="w-8-24 h-auto d-inline-block">
                            <FigmaImg style={{ height: '42px' }} />
                            <C6 className="text-semibold mt-0">UI kit</C6>
                        </Button>
                        <Button as="link" theme="tertiary-phantom" target="_blank" href={infoDescription.repository} className="w-8-24 h-auto d-inline-block">
                            <GitHubImg style={{ height: '42px' }} />
                            <C6 className="text-semibold mt-0">Repository</C6>
                        </Button>
                    </div>
                </div>}
            /> */}
            {/* <Button
                theme="toggle-phantom"
                className="ml-xs"
                size="compact"
                startEnhancer={() => <TrackChanges size="small" color="inherit" />}
                isSelected={activeKeyDrawer['changelog']}
                onClick={() => {
                    dispatch({ type: 'changelog', status: !activeKeyDrawer.changelog });
                    setActiveKeyDrawer({ ...activeKeyDrawer, changelog: !activeKeyDrawer.changelog })
                }}
            />
            <Button
                theme="toggle-phantom"
                className="ml-xs"
                startEnhancer={() => <Info size="small" color="inherit" />}
                size="compact"
                isSelected={activeKeyDrawer['info']}
                onClick={() => {
                    dispatch({ type: 'info', status: !activeKeyDrawer.info });
                    setActiveKeyDrawer({ ...activeKeyDrawer, info: !activeKeyDrawer.info })
                }}
            /> */}
            {/* <ThemeSwitcher
                className="ml-s"
                size="compact" /> */}
        </div>
    );
};

export const HeaderMenu = (props: any) => {
    const { dispatch } = useDecorator();
    const [_activeKey, setActiveKey] = React.useState<React.Key>(0);
    const handleChange = (tabIndex: number) => {
        setActiveKey(tabIndex);
        if (tabIndex == 0) {

            dispatch({ type: 'playground' });
        }
        if (tabIndex == 1) {

            dispatch({ type: 'examples' });
        }
        if (tabIndex == 2) {
            dispatch({ type: 'API' });
        }
        if (tabIndex == 3) {
            dispatch({ type: 'overrides' });
        }
    }

    return (
        <Tabs
            size="mini"
            activeKey={_activeKey}
            onChange={({ activeKey }: any) => {
                handleChange(activeKey);
            }}
            className="h-100"
            overrides={{
                TabList: {
                    style: {
                        height: 'calc(100% - 0px)'
                    }
                },
                TabBorder: {
                    style: {
                        display: 'none'
                    }
                }
            }}
            items={[
                {
                    value: '0',
                    title: 'Playground',
                },
                {
                    value: '1',
                    title: 'Examples',
                    disabled: props.examplesJson?.length == 0 ? true : false
                },
                /* {
                    value: '2',
                    title: 'API',
                },
                {
                    value: '3',
                    title: 'Overrides',
                }, */
            ]}
        ></Tabs>
    );
};

export const HeaderElement = ({ onGlobalMenu, componentName, mode, infoDescription, examplesJson, ...args }: any) => {
    const [css]: any = useStyletron();
    return (
        <SubHeaderContainer
            /* appName={componentName}
            leftSide={mode != 'page' && <HeaderMenu />}
            globalMenu={mode != 'page'}
            onClickGlobalMenu={(e: any) => onGlobalMenu(e)}
            rightSide={<UtilityComponent infoDescription={infoDescription} />} */
            zIndex={9999}
            size="compact"
            className={"justify-content-between px-m " + css({backgroundColor: '#f8f9fa !important'})}
        >
            {/* <div><h4>{componentName}</h4></div> */}
            <div className="h-100">{mode != 'page' && <HeaderMenu examplesJson={examplesJson} />}</div>
            <div><UtilityComponent infoDescription={infoDescription} /></div>
        </SubHeaderContainer>
    )
};
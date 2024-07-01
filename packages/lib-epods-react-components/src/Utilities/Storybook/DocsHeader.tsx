import React from "react";
import { useStyletron } from "styletron-react";
import { Tabs } from '../../Components/Tabs';
import { useDecorator } from './decoratorContext';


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
            ]}
        ></Tabs>
    );
};

export const HeaderElement = ({ onGlobalMenu, componentName, mode, infoDescription, examplesJson, ...args }: any) => {
    const [css]: any = useStyletron();
    return (
        <SubHeaderContainer
            zIndex={9999}
            size="compact"
            className={"justify-content-between align-items-end px-m " + css({backgroundColor: '#f8f9fa !important'})}
        >
            <div className="">{mode != 'page' && <HeaderMenu examplesJson={examplesJson} />}</div>
        </SubHeaderContainer>
    )
};
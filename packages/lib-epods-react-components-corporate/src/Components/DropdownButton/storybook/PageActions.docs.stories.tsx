import React from 'react';
import { DropdownButton } from '..';
import { DropdownButtonProps } from '../types';
import { argTypes } from './config/argTypes';
import { Tooltip } from '../../Tooltip';
import { Button } from '../../Button';

import { useStyletron } from '../../../Themes';

export default {
    title: 'Basics/DropdownButton/PageActions',
    component: DropdownButton,
    argTypes: argTypes,
};

export const PageActionsDropDownButton = (props: DropdownButtonProps & { exampleItems: string }) => {

    const {
        icon,
        disabled,
        isPopoverOpen,
        theme,
        multiselect,
        styleListContainer,
        popoverPlacement,
        closeOnScroll,
        ignoreBoundary,
        isLoading,
        size = 'default',
        exampleItems = 'iconItems',
        iconChevron,
        showArrow,
        shape,
        ...args
    } = props;

    const items = [
        { id: 'icons_1', label: 'Search', icon: 'search' },
        { id: 'icons_2', label: 'Print', icon: 'print' },
        { id: 'icons_3', label: 'RSS Feed', icon: 'rss_feed' },
        { id: 'icons_4', label: 'Contact the editor team', icon: 'flag' },
    ];

    const myRef = React.useRef(null);

    const [css] = useStyletron();

    return (
        <>
            <div className={`position-absolute mr-xs mt-xs d-flex gap-xs ${css({ right: '0', top: '0' })}`}>
                <Button
                    theme="minimal"
                    iconAfter="link_variant_plus"
                    aria-label="action_name"
                    onlyIcon
                    shape="pill"
                    size="compact"
                />
                <Button
                    theme="minimal"
                    iconAfter="content_copy"
                    aria-label="action_name"
                    onlyIcon
                    shape="pill"
                    size="compact"
                />
                <Button theme="minimal"
                    iconAfter="visibility"
                    aria-label="action_name"
                    onlyIcon
                    shape="pill"
                    size="compact"
                />
                <Tooltip
                    triggerType="hover"
                    mouseTooltipLifetime={5000}
                    mouseTooltipDelay={0}
                    placement="right"
                    content={
                        <>Select an option</>
                    }
                >
                    <span>
                        <DropdownButton
                            showArrow={false}
                            icon='more_horiz'
                            size={size}
                            popoverPlacement='bottomLeft'
                            theme='minimal'
                            items={items}
                            shape='pill'
                            popoverOverrides={args.popoverOverrides}
                            popoverListOverrides={{ List: { props: { 'data-testid': 'test id list' } } }}
                            popoverMountNode={myRef.current || undefined}
                            buttonOverrides={{
                                BaseButton: {
                                    style: () => ({
                                        padding: '0px 0px 0px 6px',
                                        margin: '0px 0px 0px 0px'
                                    })
                                }
                            }}
                        />
                    </span>
                </Tooltip>
            </div>
        </>
    );
};


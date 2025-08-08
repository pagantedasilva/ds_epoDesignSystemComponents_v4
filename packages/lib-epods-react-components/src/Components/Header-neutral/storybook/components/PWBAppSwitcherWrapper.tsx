import React, { useEffect, useState } from 'react';

import { AppSwitcher } from '../../../AppSwitcher';
import { ProjectData } from '../../../AppSwitcher/types';

interface Link {
    url: string;
    isExternal: boolean;
}

interface Links {
    defaultLink: Link;
    remoteLink: Link;
    showOnRemote: boolean;
}

interface Page {
    readonly id: string;
    readonly label: string;
    readonly links: Links | null;
    readonly icon: string | null;
    readonly isExternal: boolean;
    readonly category: number;
    readonly order: number;
    readonly subMenu?: Page[] | null;
}

const traversePages = ({ pages, pageSet, callback, isIpad, icon }) => {
    pages.forEach((page: Page) => {
        const { icon: pageIcon, subMenu, links } = page;
        const { showOnRemote } = links || {};
        const hasSubMenu = subMenu && subMenu.length;

        if (isIpad && hasSubMenu) return;
        if (hasSubMenu) {
            traversePages({
                pages: subMenu,
                pageSet,
                callback,
                isIpad,
                icon: pageIcon,
            });
        } else if (!hasSubMenu && (!isIpad || showOnRemote)) {
            callback(page, pageSet, icon);
        }
    });
};

const PWBAppSwitcherWrapper = ({ apps, ...rest }) => {
    const [isIpad] = useState(false);
    const [appList, setAppList] = useState<ProjectData[]>([])

    useEffect(() => {
        if (!apps || apps.length === 0) return;

        const pageSet: ProjectData[] = [];

        const addPageToSet = (page, pageSet, groupIcon) => {
            const { id, links, label, icon } = page;
            const { defaultLink, remoteLink } = links || {};
            const remoteLinkData = remoteLink && remoteLink.url ? remoteLink : defaultLink;
            const linkData = isIpad ? remoteLinkData : defaultLink;
            const { url } = linkData || {};

            pageSet.push({
                id,
                label,
                icon: icon || groupIcon,
                iconSource: 'ICON',
                url,
            });
        };

        traversePages({ pages: apps, pageSet, callback: addPageToSet, isIpad, icon: null });

        setAppList([...pageSet]);
    }, [apps, isIpad]);

    const onUserStateChange = (newUserData) => {
        console.log(newUserData);
    };

    // Project event handlers
    const handleOnClick = (event, id: string) => {
        console.log('handleOnClick: ', { id, event });
    };

    const handleOnKeyDown = (event, id: string) => {
        console.log('handleOnKeyDown: ', { id, event });
    };

    const handleOnTouchStart = (event: any, id: string) => {
        console.log('handleOnTouchStart: ', { id, event });
    };

    const eventHandlers = {
        onClick: handleOnClick,
        onTouchStart: handleOnTouchStart,
        onKeyDown: handleOnKeyDown,
    };

    return (
        appList.length ?
            <AppSwitcher
                onStateChange={(newUserData) => onUserStateChange(newUserData)}
                applications={appList}
                eventHandlers={eventHandlers}
                {...rest}
            />
            : <p>No available applications</p>
    );
};

export default PWBAppSwitcherWrapper;
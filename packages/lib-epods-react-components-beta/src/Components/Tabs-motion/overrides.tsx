import { StyleObject } from 'styletron-react';
import {
	tabHighlightStyles,
	tabBorderStyles,
	tabListStyles,
	tabRootStyles,
} from './styles';

export const overrides = (props: any, reverse: any, orientation: any) => {
    return {
        Root: {
            style: () => {
                return {
                    ...tabRootStyles(!!reverse, orientation),
                } as StyleObject;
            },
            props: {
                'data-epo': 'epo-tabs',
            },
        },
        TabBorder: {
            style: tabBorderStyles(props),
        },
        TabHighlight: {
            style: () => {
                return {
                    ...tabHighlightStyles(props),
                } as StyleObject;
            },
        },
        TabList: {
            style: () => {
                return {
                    ...tabListStyles(props),
                };
            },
        },
    }
}
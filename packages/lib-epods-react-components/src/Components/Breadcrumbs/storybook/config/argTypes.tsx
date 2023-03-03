import React from "react";
import { themeColoursArray } from '../../../../Utilities/Storybook/_helpers';

export const argTypes = {
    displayHomeIcon: {
        control: { type: 'boolean' },
        table: { category: 'Non-properties' },
    },
    collapse: {
        table: { category: 'Options' },
        defaultValue: true
    },
    collapsePopover: {
        table: { category: 'Options' },
        control: { type: 'boolean' },
        defaultValue: false
    },
    uncollapsedItems: {
        table: { category: 'Options' }, defaultValue: 2
    },
    items: {
        table: {
            category: 'Content',
            type: {
                summary: `{
                    home?: boolean;
                    icon?: string;
                    label?: string;
                    ellipsis?: boolean;
                    href?: string;
                    navLink?: any;
                }[]`,
            },
        },
        defaultValue: [
            {
                href: 'javascript:void(0)',
                label: 'Home'
            },
            {
                href: 'javascript:void(0)',
                label: 'Services'
            },
            {
                href: 'javascript:void(0)',
                label: 'Technologies'
            },
            {
                href: 'javascript:void(0)',
                label: 'Prices'
            },
            {
                href: 'javascript:void(0)',
                label: 'Offers'
            },
            {
                label: 'Current'
            }
        ],
        control: { disable: true }
    },
    children: {
        table: { category: 'Content', disable: true }
    },
    story: { table: { disable: true } },
    id: { table: { disable: true } },
    key: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
}
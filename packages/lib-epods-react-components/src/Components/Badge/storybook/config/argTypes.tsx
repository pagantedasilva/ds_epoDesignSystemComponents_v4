import React from "react";
import { themeColoursArray } from '../../../../Utilities/Storybook/_helpers';

export const argTypes = {
    theme: {
        description: 'Defines the variant of the component',
        table: { category: 'Theme and layout' },
        control: {
            type: 'select',
            options: ['green', 'red', 'grey', 'default','indigo','purple','blue','neutral','amber','outline', 'test', 'pct']
        },
    },
    size: {
        description: 'Defines the size of the component based on a list of presets',
        table: { category: 'Theme and layout' },
        control: {
            type: 'select',
            options: ['default', 'compact', 'large']
        },
        defaultValue: 'default'
    },
    disabled: {
        description: '',
        table: {
            disable: true,
            category: 'Theme and layout'
        },
        control: { type: 'boolean' },
    },
    children: {
        description: 'Content of the badge',
        table: {
            category: 'Content'
        },
        control: { type: 'text' }
    },
    backgroundColor: {
        description: 'Background color of the badge',
        table: { category: 'Theme options' },
        control: {
            type: 'select',
            options: themeColoursArray
        },
    },
    disabledBackgroundColor: {
        description: 'Disabled background color of the badge',
        table: {
            disable: true,
            category: 'Theme options'
        },
        control: {
            type: 'select',
            options: themeColoursArray
        },
    },
    textColor: {
        description: 'Text color of the badge',
        table: { category: 'Theme options' },
        control: {
            type: 'select',
            options: themeColoursArray
        },
    },
    disabledTextColor: {
        description: 'Disabled text color of the badge',
        table: {
            disable: true,
            category: 'Theme options'
        },
        control: {
            type: 'select',
            options: themeColoursArray
        },
    },
    borderColor: {
        description: 'Border color of the badge',
        table: { category: 'Theme options' },
        control: {
            type: 'select',
            options: themeColoursArray
        },
    },
    disabledBorderColor: {
        description: 'Disabled border color of the badge',
        table: {
            disable: true,
            category: 'Theme options'
        },
        control: {
            type: 'select',
            options: themeColoursArray
        },
    },
    borderWidth: {
        description: 'Border width of the badge',
        table: { category: 'Theme options' },
    },
    borderRadius: {
        description: 'Border radius of the badge',
        table: { category: 'Theme options' },
        control: {
            type: 'select',
            options: [
                'square',
                'rounded',
                'rounded-sm',
                'rounded-lg'],
        },
    },
    borderStyle: {
        description: 'Border style of the badge',
        table: { category: 'Theme options' },
        control: {
            type: 'select',
            options: [
                'solid',
                'dashed',
                'dotted'],
        },
    },
    fontSize: {
        description: 'Font size of the badge',
        table: { category: 'Theme options' },
        control: {
            type: 'select',
            options: [
                'compact',
                'default'],
        },
    },
    fontWeight: {
        description: 'Font weight of the badge',
        table: { category: 'Theme options' },
        control: {
            type: 'select',
            options: [
                'regular',
                'semibold',
                'bold'],
        },
        defaultValue: 'regular'
    },
    ariaLabel: { table: { disable: true } },
    id: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    story: { table: { disable: true }, hide: true },
}
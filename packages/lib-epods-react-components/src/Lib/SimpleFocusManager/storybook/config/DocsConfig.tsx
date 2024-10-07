
import { ViewCompact } from '@epo/epods-svg-icons/lib/Icons/ViewCompact'; // patterns
import React from 'react';

// TODO: to have one only place for all assets

export const infoDescription = {
    name: "Menus",
    version: "v3.1.x",
    category: "Basics",
    type: "Pattern",
    based: "Custom",
    drupal: "",
    figma: "",
    storybook: "",
    repository: "",
    original: "",
    usedby: [],
    uses: [],
    changelog: [],
}

// GROUPS: responsive (DevicesOther)
export const examplesJson = [
    {
        group: "Basic examples",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Simple menu",
                storyId: "navigation-itemlist-menu--menu",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                ]
            },{
                title: "Nested menu",
                storyId: "navigation-itemlist-submenu--submenu",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                ]
            },{
                title: "Secondary actions",
                storyId: "navigation-itemlist-actions--actions",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                ]
            }
        ]
    },
    {
        group: "Selection modes",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Select and de-select",
                storyId: "navigation-itemlist-deselect--deselect",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                ]
            },{
                title: "Multi-select",
                storyId: "navigation-itemlist-multi-select--multi-select",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                ]
            },{
                title: "Multi-select with checkboxes",
                storyId: "navigation-itemlist-multi-select-2--multi-select-2",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                ]
            },{
                title: "Nested multi-select with checkboxes",
                storyId: "navigation-itemlist-nested-multi-select-2--nested-multi-select-2",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                ]
            },{
                title: "Combined selection modes",
                storyId: "navigation-itemlist-combined-menu--combined-menu",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                ]
            }
        ]
    },
    {
        group: "Theme variants",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Compact mode",
                storyId: "navigation-itemlist-size-compact--size-compact",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                ]
            },{
                title: "Signal colours",
                storyId: "navigation-itemlist-signals--signals",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                ]
            },{
                title: "Groups and separators",
                storyId: "navigation-itemlist-groups--groups",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                ]
            }
        ]
    },
    {
        group: "Patterns",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Select",
                storyId: "navigation-itemlist-select--select",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                ]
            },{
                title: "Select with nested options",
                storyId: "navigation-itemlist-nested-select--nested-select",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                ]
            },{
                title: "Combobox",
                storyId: "navigation-itemlist-combobox--combo-box",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                ]
            },{
                title: "Context menu",
                storyId: "navigation-itemlist-contextual-menu--contextual-menu",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                ]
            }
        ]
    },
]
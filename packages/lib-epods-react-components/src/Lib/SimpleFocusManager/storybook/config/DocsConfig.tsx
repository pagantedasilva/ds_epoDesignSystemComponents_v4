
import { Style } from '../../../../Icons/Style'; // theme
import { ViewCompact } from '../../../../Icons/ViewCompact'; // patterns
import { Transform } from '../../../../Icons/Transform'; // Variants
import { Sitemap } from '../../../../Icons/Sitemap'; // STATUS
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
                storyId: "utils-menus-menu--menu",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.1", theme: "positive" },
                ]
            },{
                title: "Nested menu",
                storyId: "utils-menus-submenu--submenu",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.1", theme: "positive" },
                ]
            },{
                title: "Secondary actions",
                storyId: "utils-menus-actions--actions",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.1", theme: "positive" },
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
                storyId: "utils-menus-deselect--deselect",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.1", theme: "positive" },
                ]
            },{
                title: "Multi-select",
                storyId: "utils-menus-multi-select--multi-select",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.1", theme: "positive" },
                ]
            },{
                title: "Multi-select with checkboxes",
                storyId: "utils-menus-multi-select-2--multi-select-2",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.1", theme: "positive" },
                ]
            },{
                title: "Nested multi-select with checkboxes",
                storyId: "utils-menus-nested-multi-select-2--nested-multi-select-2",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.1", theme: "positive" },
                ]
            },{
                title: "Combined selection modes",
                storyId: "utils-menus-combined-menu--combined-menu",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.1", theme: "positive" },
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
                storyId: "utils-menus-size-compact--size-compact",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.1", theme: "positive" },
                ]
            },{
                title: "Signal colours",
                storyId: "utils-menus-signals--signals",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.1", theme: "positive" },
                ]
            },{
                title: "Groups and separators",
                storyId: "utils-menus-groups--groups",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.1", theme: "positive" },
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
                storyId: "utils-menus-select--select",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.1", theme: "positive" },
                ]
            },{
                title: "Select with nested options",
                storyId: "utils-menus-nested-select--nested-select",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.1", theme: "positive" },
                ]
            },{
                title: "Combobox",
                storyId: "utils-menus-combobox--combo-box",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.1", theme: "positive" },
                ]
            },{
                title: "Context menu",
                storyId: "utils-menus-contextual-menu--contextual-menu",
                cols: "col-md-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.1", theme: "positive" },
                ]
            }
        ]
    },
]
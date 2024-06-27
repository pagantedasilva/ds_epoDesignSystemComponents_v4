
import { Style } from '@epo/epods-svg-icons/lib/Icons/Style'; // theme
import { ViewCompact } from '@epo/epods-svg-icons/lib/Icons/ViewCompact'; // patterns
import { Transform } from '@epo/epods-svg-icons/lib/Icons/Transform'; // Variants
import { Sitemap } from '@epo/epods-svg-icons/lib/Icons/Sitemap'; // STATUS
import { ButtonOverrides } from './DocsOverrides'
import React from 'react';

export const infoDescription = {
    name: "Data table",
    version: "v3.0.25",
    category: "Basics",
    type: "Atomic component",
    based: "PrimeReact",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/assets/form/checkbox",
    figma: "https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0-Checkbox",
    storybook: "https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/checkbox--playground-lite",
    repository: "ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git",
    original: "https://v9.baseweb.design/components/checkbox/",
    usedby: [],
    uses: ["Column"],
    changelog: [
        { type: "RELEASE", version: "3.0.0", description: "New major version released." },
        { type: "Feature", version: "3.0.20", description: "New sizes available." },
    ],
    overridesID: <ButtonOverrides />
}

// GROUPS: responsive (DevicesOther)
export const examplesJson = [
    {
        group: "Theme and layout",
        icon: ({ size, color }: any) => <Transform size={size} color={color} />,
        examples: [
            {
                title: "Sizes",
                storyId: "information-datatable-themeandlayout-sizes--sizes",
                cols: "col-12",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "warning" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Borders",
                storyId: "information-datatable-themeandlayout-borders--borders",
                cols: "col-12",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "warning" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Stripped",
                storyId: "information-datatable-themeandlayout-stripped--stripped",
                cols: "col-12",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "warning" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
        ]
    },
    {
        group: "Behaviours",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Sticky columns",
                storyId: "information-datatable-beharvious-columnsticky--example",
                cols: "col-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Resize columns",
                storyId: "information-datatable-beharvious-columnsresize--example",
                cols: "col-md-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Reorder columns",
                storyId: "information-datatable-beharvious-columnsreorder--drag-and-drop",
                cols: "col-md-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Export",
                storyId: "information-datatable-export--example",
                cols: "col-md-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Hiding columns",
                storyId: "information-datatable-columnshide--example",
                cols: "col-md-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            }
        ]
    },
    {
        group: "Expandable rows",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Expand",
                storyId: "information-datatable-expands--expand",
                cols: "col-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Row group expand",
                storyId: "information-datatable-expands--row-groups-expand",
                cols: "col-md-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
        ]
    },
    {
        group: "Selection",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Basic",
                storyId: "information-datatable-selection-basic--example",
                cols: "col-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Multiple",
                storyId: "information-datatable-selection-multiple--example",
                cols: "col-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Checkbox",
                storyId: "information-datatable-selection-checkbox--example",
                cols: "col-md-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Radio",
                storyId: "information-datatable-selection-radio--example",
                cols: "col-md-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
        ]
    },
    {
        group: "Responsiveness",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Resize detector",
                storyId: "information-datatable-responsivenesss-resize-detector--resize-detector",
                cols: "col-12",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
        ]
    },
    {
        group: "Groups",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Column groups",
                storyId: "information-datatable-groups--column-groups",
                cols: "col-12",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Row groups",
                storyId: "information-datatable-groups--row-groups",
                cols: "col-12",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Row span groups",
                storyId: "information-datatable-groups--row-span-groups",
                cols: "col-12",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
        ]
    },
]
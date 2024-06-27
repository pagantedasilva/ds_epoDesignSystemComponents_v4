
import { Style } from '@epo/epods-svg-icons/lib/Icons/Style'; // theme
import { ViewCompact } from '@epo/epods-svg-icons/lib/Icons/ViewCompact'; // patterns
import { Transform } from '@epo/epods-svg-icons/lib/Icons/Transform'; // Variants
import { Sitemap } from '@epo/epods-svg-icons/lib/Icons/Sitemap'; // STATUS
import React from 'react';
import { ButtonGroupOverrides } from './DocsOverrides';

// GROUPS: responsive (DevicesOther)


export const infoDescription = {
    name: "ButtonGroup",
    version: "v3.0.25",
    category: "Basics",
    type: "Molecule component",
    based: "BaseWeb",
    drupal: "",
    figma: "",
    storybook: "",
    repository: "",
    original: "",
    usedby: ["Header", "Toolbar"],
    uses: ["Button", "DropdownButton", "Tooltip", "Popover", "FocusManager"],
    changelog: [
        { type: "RELEASE", version: "3.0.0", description: "New major version released." },
        { type: "Feature", version: "3.0.2", description: "New 'large' size available." },
        { type: "Feature", version: "3.0.6", description: "New property: 'ellipsis', it changes the responsive behaviour of the label." },
    ],
    overridesID: <ButtonGroupOverrides />
}

export const examplesJson = [
    {
        group: "Theme and layout",
        icon: ({ size, color }: any) => <Style size={size} color={color} />,
        examples: [
            {
                title: "Themes",
                storyId: "basics-button-group-themeandlayout-themes--themes",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Sizes",
                storyId: "basics-button-group-themeandlayout-sizes--sizes",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v2.1", theme: "warning" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Shapes",
                storyId: "basics-button-group-themeandlayout-shapes--shapes",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            }
        ]
    },
    {
        group: "Patterns",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "With a DropdownButton component",
                storyId: "basics-button-group-patterns-dropdown--dropdown",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Different tooltip implementations",
                storyId: "basics-button-group-patterns-tooltips--tooltips",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Like a checkbox group",
                storyId: "basics-button-group-beharviours-checkbox--checkbox",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Like a radio group",
                storyId: "basics-button-group-beharviours-radio--radio",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            }
        ]
    },
    {
        group: "Variants",
        icon: ({ size, color }: any) => <Transform size={size} color={color} />,
        examples: [
            {
                title: "Disable keyboard support",
                storyId: "basics-button-group-variants-keyboard--keyboard",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Stateful variants",
                storyId: "basics-button-group-variants-stateful--stateful",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            }
        ]
    },
]
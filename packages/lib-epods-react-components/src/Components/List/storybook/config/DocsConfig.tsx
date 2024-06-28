
import { Style } from '@epo/epods-svg-icons/lib/Icons/Style'; // theme
import { ViewCompact } from '@epo/epods-svg-icons/lib/Icons/ViewCompact'; // patterns
import { Transform } from '@epo/epods-svg-icons/lib/Icons/Transform'; // Variants
import { Sitemap } from '@epo/epods-svg-icons/lib/Icons/Sitemap'; // STATUS
import React from 'react';
import { ButtonGroupOverrides } from './DocsOverrides';
import { dialogSignalsBase64 } from './img/signals';
import { ButtonOverrides } from '../../../Button/storybook/config/DocsOverrides';

// GROUPS: responsive (DevicesOther)


export const infoDescription = {
    name: "List",
    version: "v3.0.25",
    category: "Basics",
    type: "Molecule component",
    based: "Custom",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/assets/navigation/list",
    figma: "https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0-List",
    storybook: "https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/list--playground-lite",
    repository: "ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git",
    original: "",
    usedby: ["sidebar", "treeview"],
    uses: ["Icon", "Button"],
    changelog: [
        { type: "RELEASE", version: "3.0.0", description: "New major version released." },
        { type: "Feature", version: "3.0.2", description: "New sizes available." },
    ],
    overridesID: <ButtonOverrides />
}

export const examplesJson = [
    {
        group: "Theme and layout",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Icons",
                storyId: "information-list-theme-and-layout-icons--icons",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Grouped items",
                storyId: "information-list-theme-and-layout-grouped-items--grouped-items",
                description: "The default size inherits the size from the parent HTML element.",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "positive" },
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
                title: "Checkboxes",
                storyId: "information-list-behaviours-checkboxes--checkboxes",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "warning" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Nested list",
                storyId: "information-list-behaviours-nested-lists--nested-lists",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Tooltips",
                storyId: "information-list-behaviours-tooltips--tooltips",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
        ]
    },
    {
        group: "Patterns",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Custom items",
                storyId: "information-list-theme-and-layout-custom-items--custom-items",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Patterns", theme: "info" },
                    { label: "v2.0", theme: "warning" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
        ]
    },
]
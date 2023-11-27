
import { Style } from '../../../../Icons/Style'; // theme
import { ViewCompact } from '../../../../Icons/ViewCompact'; // patterns
import { Transform } from '../../../../Icons/Transform'; // Variants
import { Sitemap } from '../../../../Icons/Sitemap'; // STATUS
import React from 'react';
import { ButtonGroupOverrides } from './DocsOverrides';
import { dialogSignalsBase64 } from './img/signals';
import { ButtonOverrides } from '../../../Button/storybook/config/DocsOverrides';

// GROUPS: responsive (DevicesOther)


export const infoDescription = {
    name: "Link",
    version: "v3.0.25",
    category: "Basics",
    type: "Atomic component",
    based: "Custom",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/assets/navigation/link",
    figma: "https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0-Link",
    storybook: "https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/link--playground-lite",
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
                title: "Sizes",
                storyId: "navigation-link-theme-and-layout-sizes--sizes",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Inherit size",
                storyId: "navigation-link-theme-and-layout-inherit-sizes--inherit-sizes",
                description: "The default size inherits the size from the parent HTML element.",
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
        group: "Variants",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "React router integration",
                storyId: "navigation-link-variants-router-conf--router-conf",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v2.0", theme: "warning" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
        ]
    },
]
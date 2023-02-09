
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
    name: "Panel",
    version: "v3.0.25",
    category: "Basics",
    type: "Molecule component",
    based: "BaseWeb",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/assets/information/panel",
    figma: "https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0-Panel",
    storybook: "https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/panel--playground-lite",
    repository: "ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git",
    original: "",
    usedby: ["Accordion", "External Panel"],
    uses: ["Icon", "Button"],
    changelog: [
        { type: "RELEASE", version: "3.0.0", description: "New major version released." },
        { type: "Feature", version: "3.0.2", description: "New sizes available." },
        { type: "Feature", version: "3.0.40", description: "New variants." },
    ],
    overridesID: <ButtonOverrides />
}

export const examplesJson = [
    {
        group: "Patterns",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Custom Header",
                storyId: "information-panel-theme-and-layout-custom-header--custom-header",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "DFR header",
                storyId: "information-panel-theme-and-layout-dfr-header--dfr-header",
                description: "The default size inherits the size from the parent HTML element.",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "Footer",
                storyId: "information-panel-theme-and-layout-footer--footer",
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
                title: "Accordion",
                storyId: "information-panel-patterns-accordion--accordion",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "warning" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
        ]
    },
]
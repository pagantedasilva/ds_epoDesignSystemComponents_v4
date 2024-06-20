
import { Style } from '../../../../Icons/Style'; // theme
import { ViewCompact } from '../../../../Icons/ViewCompact'; // patterns
import { Transform } from '../../../../Icons/Transform'; // Variants
import { Sitemap } from '../../../../Icons/Sitemap'; // STATUS
import React from 'react';

// TODO: to have one only place for all assets

export const infoDescription = {
    name: "File-number-input",
    description: "File-number-input",
    version: "v3.0.64",
    category: "Basics",
    type: "Internal component",
    based: "BaseWeb",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/epo/fileinput/",
    figma: "https://www.figma.com/file/y4uuRPB9gh8v8qxIVKr8Mt/branch/GHxUERk9wdzzukVJtyddH4/UI-kit-3.1---Next-(BETA)?type=design&node-id=4064-347458&mode=design&t=SrhOYTckQ1Ao4x0W-0",
    storybook: "https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/epo-fileInput--playground-lite",
    repository: "ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git",
    original: "/",
    usedby: [],
    uses: ["Input", "Popover", "Tooltip", "Button", "Form-control" ],
    changelog: [
        { type: "RELEASE", version: "3.1.64", description: "New major version released." },
    ],
    overridesID: ""
}

// GROUPS: responsive (DevicesOther)
export const examplesJson = [
    {
        group: "Variants",
        icon: ({ size, color }: any) => <Sitemap size={size} color={color} />,
        examples: [
            {
                title: "FileNumberInput with context menu enabled",
                storyId: "epo-filenumberinput-variants--file-number-input-with-context-menu",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "FileNumberInput with a default value set after loading",
                storyId: "epo-filenumberinput-variants--file-number-input-with-default-value",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "FileNumberInput receives an error after selectiong an item",
                storyId: "epo-filenumberinput-variants--file-number-input-error-state-based-on-backend",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "FileNumberInput is loaded later. Initially the list was empty",
                storyId: "epo-filenumberinput-variants--file-number-input-dossiers",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
            {
                title: "FileNumberInput error state",
                storyId: "epo-filenumberinput-variants--file-number-input-error-state",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.0", theme: "positive" }
                ]
            },
        ]
    },
]
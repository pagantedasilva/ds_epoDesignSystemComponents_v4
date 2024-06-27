import { Sitemap } from '@epo/epods-svg-icons/lib/Icons/Sitemap'; // STATUS
import React from 'react';

// TODO: to have one only place for all assets

export const infoDescription = {
    name: "File-number-input",
    description: "File-number-input",
    version: "v4.0.0",
    category: "Basics",
    type: "Internal component",
    based: "BaseWeb",
    drupal: "https://designsystem.internal.epo.org/neutral-components/file-number-input",
    figma: "https://www.figma.com/design/y4uuRPB9gh8v8qxIVKr8Mt/branch/GHxUERk9wdzzukVJtyddH4/UI-kit-3.1---Next-(BETA)?node-id=331-571215&t=N75QnGNW5LAzlD0A-0",
    storybook: "https://pages.git.epo.org/web/ds_epoDesignSystemComponents/?path=/story/epo-filenumberinput--playground-lite",
    repository: "https://git.epo.org/web/ds_epoDesignSystemComponents.git",
    original: "/",
    usedby: [],
    uses: ["Input", "Popover", "Tooltip", "Button", "Form-control" ],
    changelog: [
        { type: "RELEASE", version: "4.0.0", description: "New major version released." },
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
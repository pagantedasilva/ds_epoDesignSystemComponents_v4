
import { Style } from '@epo/epods-svg-icons/lib/Icons/Style'; // theme
import React from 'react';

// TODO: to have one only place for all assets

export const infoDescription = {
    name: "Header-neutral",
    version: "v4.0.0",
    category: "Basics",
    type: "Internal component",
    based: "BaseWeb",
    drupal: "https://designsystem.internal.epo.org/neutral-components/header-next-wip",
    figma: "https://www.figma.com/design/y4uuRPB9gh8v8qxIVKr8Mt/branch/iGKUJw3rkXw5XuybIe6Kdi/UI-kit-3.1---Next-(BETA)?m=auto&node-id=10272-21445&t=MNJLd9JTWAIxxA95-1",
    storybook: "https://pages.git.epo.org/web/ds_epoDesignSystemComponents/?path=/story/epo-headerneutral--playground-lite",
    repository: "https://git.epo.org/web/ds_epoDesignSystemComponents.git",
    original: "/",
    usedby: [],
    uses: ["MIcon", "Button", "DropdownButton", "SideCanvas" ],
    changelog: [
        { type: "RELEASE", version: "4.0.0", description: "New major version released." },
    ],
    overridesID: ""
}

export const examplesJson = [
    {
        group: "Theme and layout",
        icon: ({ size, color }: any) => <Style size={size} color={color} />,
        examples: [
            {
                title: "DFR implementation",
                storyId: "epo-headerneutral-variants--dfr-use-case",
                cols: "col",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v3.1", theme: "positive" }
                ]
            },
            {
                title: "Header without utilities buttons",
                storyId: "epo-headerneutral-variants--no-utilities-use-case",
                cols: "col",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v3.1", theme: "positive" }
                ]
            },
            {
                title: "Header only with extra utilities buttons",
                storyId: "epo-headerneutral-variants--only-extra-utilities-button-use-case",
                cols: "col",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v3.1", theme: "positive" }
                ]
            },
            {
                title: "Header only with no logo",
                storyId: "epo-headerneutral-variants--without-logo-use-case",
                cols: "col",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v3.1", theme: "positive" }
                ]
            },
        ]
    }
]
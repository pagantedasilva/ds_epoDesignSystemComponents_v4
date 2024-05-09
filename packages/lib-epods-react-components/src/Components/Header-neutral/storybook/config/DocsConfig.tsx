
import { Style } from '../../../../Icons/Style'; // theme
import { ViewCompact } from '../../../../Icons/ViewCompact'; // patterns
import { Transform } from '../../../../Icons/Transform'; // Variants
import { Sitemap } from '../../../../Icons/Sitemap'; // STATUS
import React from 'react';

// TODO: to have one only place for all assets

export const infoDescription = {
    name: "Header-neutral",
    version: "v3.1.75",
    category: "Basics",
    type: "Internal component",
    based: "BaseWeb",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/epo/header-neutral/",
    figma: "https://www.figma.com/file/y4uuRPB9gh8v8qxIVKr8Mt/branch/iGKUJw3rkXw5XuybIe6Kdi/UI-kit-3.1---Next-(BETA)?type=design&node-id=2377-112980&mode=design&t=o8waEv3QQs104xzj-0",
    storybook: "https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/story/epo-headerneutral--playground-lite",
    repository: "ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git",
    original: "/",
    usedby: [],
    uses: ["MIcon", "Button", "DropdownButton", "SideCanvas" ],
    changelog: [
        { type: "RELEASE", version: "3.1.75", description: "New major version released." },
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
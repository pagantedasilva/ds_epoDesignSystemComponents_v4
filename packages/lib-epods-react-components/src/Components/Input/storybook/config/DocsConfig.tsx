
import { Style } from '@epo/epods-svg-icons/lib/Icons/Style'; // theme
import { ViewCompact } from '@epo/epods-svg-icons/lib/Icons/ViewCompact'; // patterns
import { Transform } from '@epo/epods-svg-icons/lib/Icons/Transform'; // Variants
import { Sitemap } from '@epo/epods-svg-icons/lib/Icons/Sitemap'; // STATUS
import React from 'react';
import { ButtonOverrides } from '../../../Button/storybook/config/DocsOverrides';

// GROUPS: responsive (DevicesOther)

export const infoDescription = {
    name: "Input",
    version: "v4.0.0",
    category: "Basics",
    type: "Atomic component",
    based: "BaseWeb",
    drupal: "https://designsystem.internal.epo.org/neutral-components/input-field",
    figma: "https://www.figma.com/design/y4uuRPB9gh8v8qxIVKr8Mt/UI-kit-3.1---Next-(BETA)?node-id=183-18869&t=4DWDtRa2Tv5MvSWr-0",
    storybook: "https://pages.git.epo.org/web/ds_epoDesignSystemComponents/?path=/story/drupal-forms-input--playground-lite",
    repository: "ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git",
    original: "",
    usedby: ["Upload", "Table"],
    uses: ["Icon", "Link", "Button", "Tooltip"],
    changelog: [
        { type: "RELEASE", version: "3.0.0", description: "New major version released." },
        { type: "Feature", version: "3.0.2", description: "New sizes available." },
        { type: "RELEASE", version: "4.0.0", description: "New major version released." }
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
                storyId: "forms-input-theme-and-layout-icons--icons",
                cols: "col-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" },
                    { label: "v4.0", theme: "positive" }
                ]
            },
            {
                title: "Themes",
                storyId: "forms-input-theme-and-layout-themes--themes",
                cols: "col-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" },
                    { label: "v4.0", theme: "positive" }
                ]
            },
            {
                title: "Captions",
                storyId: "forms-input-theme-and-layout-captions--captions",
                cols: "col-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "danger" },
                    { label: "v3.0", theme: "positive" },
                    { label: "v4.0", theme: "positive" }
                ]
            },
        ]
    },
    {
        group: "Types",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Color",
                storyId: "forms-input-types-colour--colour",
                cols: "col-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" },
                    { label: "v4.0", theme: "positive" }
                ]
            },
            {
                title: "Number",
                storyId: "forms-input-types-number--number",
                cols: "col-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" },
                    { label: "v4.0", theme: "positive" }
                ]
            },
            {
                title: "Password",
                storyId: "forms-input-types-password--password",
                cols: "col-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" },
                    { label: "v4.0", theme: "positive" }
                ]
            },
        ]
    },
    {
        group: "Behaviours",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Define value",
                storyId: "forms-input-behaviours-define-value--define-value",
                cols: "col-md-12 col-lg-6",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v2.0", theme: "positive" },
                    { label: "v3.0", theme: "positive" },
                    { label: "v4.0", theme: "positive" }
                ]
            },
        ]
    },
]
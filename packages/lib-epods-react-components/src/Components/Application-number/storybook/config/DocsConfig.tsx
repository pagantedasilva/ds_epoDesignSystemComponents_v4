
import { Style } from '../../../../Icons/Style'; // theme
import { ViewCompact } from '../../../../Icons/ViewCompact'; // patterns
import { Transform } from '../../../../Icons/Transform'; // Variants
import { DevicesOther } from '../../../../Icons/DevicesOther'; // STATUS
import { AvatarOverrides } from './DocsOverrides'
import React from 'react';

export const infoDescription = {
    name: "Application number",
    version: "v3.0.25",
    category: "EPO custom",
    type: "Atomic component",
    drupal: "https://batavia.internal.epo.org/designsystemmaster/assets/information/avatar",
    figma: "https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0-Button",
    storybook: "https://batavia.internal.epo.org/designsystemmaster/sites/storybook-docs/?path=/docs/button--playground-lite",
    repository: "ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git",
    changelog: [
        { type: "RELEASE", version: "4.0.0", description: "New major version released." },
    ],
}

// GROUPS: responsive (DevicesOther)
export const examplesJson = [
    {
        group: "Theme and layout",
        icon: ({ size, color }: any) => <Style size={size} color={color} />,
        examples: [
            {
                title: "Basic usage",
                storyId: "epo-applicationnumber-patterns-menu--basic",
                cols: "col-md-4 col-lg-4",
                tags: [
                    { label: "Basic", theme: "info" },
                    { label: "v4.0", theme: "positive" },
                ]
            },
            {
                title: "Application number without phase",
                storyId: "epo-applicationnumber-patterns-menu--application-number-without-phase",
                cols: "col-md-4 col-lg-4",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v4.0", theme: "positive" },
                ]
            },
            {
                title: "Application number with dossier number",
                storyId: "epo-applicationnumber-patterns-menu--display-dossier-number",
                cols: "col-md-4 col-lg-4",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v4.0", theme: "positive" },
                ]
            },
            {
                title: "Application number with context menu",
                storyId: "epo-applicationnumber-patterns-menu--menu",
                cols: "col-md-4 col-lg-4",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v4.0", theme: "positive" },
                ]
            },
            {
                title: "Application number with custom format before copy",
                storyId: "epo-applicationnumber-patterns-menu--apply-custom-format-value-before-copy",
                cols: "col-md-4 col-lg-4",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v4.0", theme: "positive" },
                ]
            },
            {
                title: "Application number with dossier and publication number",
                storyId: "epo-applicationnumber-patterns-menu--display-dossier-number-and-publication-number",
                cols: "col-md-4 col-lg-4",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v4.0", theme: "positive" },
                ]
            },
            {
                title: "Application number with publication number",
                storyId: "epo-applicationnumber-patterns-menu--display-only-publication-number",
                cols: "col-md-4 col-lg-4",
                tags: [
                    { label: "Full code", theme: "info" },
                    { label: "v4.0", theme: "positive" },
                ]
            }
        ]
    },
]
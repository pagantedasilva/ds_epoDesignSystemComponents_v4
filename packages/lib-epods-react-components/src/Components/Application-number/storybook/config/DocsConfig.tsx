
import { Style } from '@epo/epods-svg-icons/lib/Icons/Style'; // theme
import React from 'react';

export const infoDescription = {
    name: "Application number",
    version: "v4.0.0",
    category: "EPO custom",
    type: "Atomic component",
    drupal: "https://designsystem.internal.epo.org/neutral-components/application-number",
    figma: "https://www.figma.com/design/y4uuRPB9gh8v8qxIVKr8Mt/branch/GHxUERk9wdzzukVJtyddH4/UI-kit-3.1---Next-(BETA)?node-id=385-21580&t=N75QnGNW5LAzlD0A-0",
    storybook: "https://pages.git.epo.org/web/ds_epoDesignSystemComponents/?path=/story/epo-applicationnumber--playground-lite",
    repository: "https://git.epo.org/web/ds_epoDesignSystemComponents.git",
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
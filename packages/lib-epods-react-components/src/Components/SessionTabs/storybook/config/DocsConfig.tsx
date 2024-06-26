import React from 'react';
import { ViewCompact } from '@epo/epods-svg-icons/lib/Icons/ViewCompact';

export const infoDescription = {}
export const examplesJson = [
    {
        group: "Component",
        icon: ({ size, color }: any) => <ViewCompact size={size} color={color} />,
        examples: [
            {
                title: "Default",
                storyId: "navigation-sessiontabs--playground-lite",
                cols: "col-12",
                tags: [
                    { label: "Pattern", theme: "info" },
                    { label: "v3.0", theme: "danger" }
                ]
            }
        ]
    }
]
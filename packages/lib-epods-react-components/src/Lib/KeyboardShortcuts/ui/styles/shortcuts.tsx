import React from "react";
import { marginSize, paddingSize } from "../../../../Utilities/utils/Theming";
import { TView } from "../types";
import { StyleObject } from "src/Themes";

export const asideStyling = {
    overflowY: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    color: 'var(--epods--color-grey-950)',

    // TODO: this needs to be integrated with the header panels
    height: '100%',
}

export const shortcutsScrollableContainerStyle = {
    // overflowY: 'auto',
    //width: '400px',
    flex: '1 1 auto',
    ...paddingSize('2px', '2px', '2px', '2px'),
    //...paddingSize('var(--epods--space-inset-m)', 'var(--epods--space-inset-m)', 'var(--epods--space-inset-m)', 'var(--epods--space-inset-m)'),
};

export const labelStyle = {
    color: 'var(--epods--color-text-primary)',
    marginRight: 'var(--epods--space-inset-s)',
    flexGrow: 1,
    lineClamp: 2,
    alignSelf: 'center',    
    width: '250px',
    maxWidth: '70%',
}

export const itemStyle = {
    display: 'flex',
    justifyContent: 'space-between'
}

export const shortcutActionsStyle: StyleObject = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    ...paddingSize('var(--epods--space-inset-m)', 'var(--epods--space-inset-m)', '2px', 'var(--epods--space-inset-m)'),
    position: 'relative',
}
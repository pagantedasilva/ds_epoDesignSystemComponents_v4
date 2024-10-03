import React from "react";
import { Accordion } from "../../Components/Accordion";
import { Panel } from "../../Components/Panel";
import { capitalizeFirstLetter } from "./theme.designer.utils";
import { AssetOption } from "./theme.designer.utils.assets";

export const boxesDefaultVariables = {

    label: {
        "--epods--checkbox-label-color": { label: "var(--epods--color-text-primary)", id: "var(--epods--color-text-primary)" },
        "--epods--checkbox-label-horizontal-padding": { label: "12px", id: "12px" },
        "--epods--checkbox-label-large-font-size": { label: "font-size-p", id: "var(--epods--font-size-p)" },
        "--epods--checkbox-label-default-font-size": { label: "font-size-p", id: "var(--epods--font-size-p)" },
        "--epods--checkbox-label-compact-font-size": { label: "font-size-c5", id: "var(--epods--font-size-c5)" },
        "--epods--checkbox-label-mini-font-size": { label: "font-size-c6", id: "var(--epods--font-size-c6)" },
        "--epods--checkbox-label-large-line-height": { label: "line-height-p", id: "var(--epods--line-height-p)" },
        "--epods--checkbox-label-default-line-height": { label: "line-height-p", id: "var(--epods--line-height-p)" },
        "--epods--checkbox-label-compact-line-height": { label: "line-height-c5", id: "var(--epods--line-height-c5)" },
        "--epods--checkbox-label-mini-line-height": { label: "line-height-c6", id: "var(--epods--line-height-c6)" },
    },
    caption: {

        "--epods--checkbox-caption-size": { label: "font-size-c6", id: "var(--epods--font-size-c6)" },
        "--epods--checkbox-caption-height": { label: "line-height-c", id: "var(--epods--line-height-c6)" },
        "--epods--checkbox-caption-color": { label: "var(--epods--color-text-disabled)", id: "var(--epods--color-text-disabled)" },
        "--epods--checkbox-caption-margin-large": { label: "26px", id: "26px" },
        "--epods--checkbox-caption-margin-default": { label: "24px", id: "24px" },
        "--epods--checkbox-caption-margin-mini": { label: "22px", id: "22px" },
        "--epods--checkbox-caption-margin": { label: "28px", id: "28px" },
        "--epods--checkbox-caption-large-size": { label: "font-size-c5", id: "var(--epods--font-size-c5)" },
        "--epods--checkbox-caption-large-line-height": { label: "line-height-c5", id: "var(--epods--line-height-c5)" },
        "--epods--checkbox-caption-default-size": { label: "font-size-c6", id: "var(--epods--font-size-c6)" },
        "--epods--checkbox-caption-default-line-height": { label: "line-height-c6", id: "var(--epods--line-height-c6)" },
    },

    sizing: {
        "--epods--checkbox-outer-size": { label: "18px", id: "18px" },
        "--epods--checkbox-outer-size-large": { label: "18px", id: "18px" },
        "--epods--checkbox-outer-size-default": { label: "16px", id: "16px" },
        "--epods--checkbox-outer-size-mini": { label: "14px", id: "14px" },
        "--epods--radio-size-inner": { label: "6px", id: "6px" },
        "--epods--checkbox-size-base": { label: "var(--epods--checkbox-outer-size)", id: "var(--epods--checkbox-outer-size)" },
        "--epods--checkbox-size-large": { label: "var(--epods--checkbox-outer-size-large)", id: "var(--epods--checkbox-outer-size-large)" },
        "--epods--checkbox-size-default": { label: "var(--epods--checkbox-outer-size-default)", id: "var(--epods--checkbox-outer-size-default)" },
        "--epods--checkbox-size-mini": { label: "var(--epods--checkbox-outer-size-mini)", id: "var(--epods--checkbox-outer-size-mini)" },
    },

    checkbox: {
        "--epods--checkbox-tickFill": { label: "var(--epods--color-bg-inactive-boxes)", id: "var(--epods--color-bg-inactive-boxes)" },
        "--epods--checkbox-tickFillHover": { label: "var(--epods--color-bg-inactive-boxes-hover)", id: "var(--epods--color-bg-inactive-boxes-hover)" },
        "--epods--checkbox-tickFillActive": { label: "var(--epods--color-bg-inactive-boxes)", id: "var(--epods--color-bg-inactive-boxes)" },
        "--epods--checkbox-tickFillSelected": { label: "var(--epods--color-bg-primary)", id: "var(--epods--color-bg-primary)" },
        "--epods--checkbox-tickFillSelectedHover": { label: "var(--epods--color-bg-primary-hover)", id: "var(--epods--color-bg-primary-hover)" },
        "--epods--checkbox-tickFillSelectedHoverActive": { label: "var(--epods--color-bg-primary-active)", id: "var(--epods--color-bg-primary-active)" },
        "--epods--checkbox-tickFillSelectedDisabled": { label: "var(--epods--color-bg-primary-disabled)", id: "var(--epods--color-bg-primary-disabled)" },
        "--epods--checkbox-tickFillError": { label: "var(--epods--color-bg-inactive-boxes)", id: "var(--epods--color-bg-inactive-boxes)" },
        "--epods--checkbox-tickFillErrorHover": { label: "var(--epods--color-bg-inactive-boxes-hover)", id: "var(--epods--color-bg-inactive-boxes-hover)" },
        "--epods--checkbox-tickFillErrorHoverActive": { label: "var(--epods--color-deeporange-200)", id: "var(--epods--color-deeporange-200)" },
        "--epods--checkbox-tickFillErrorSelected": { label: "var(--epods--color-deeporange-a-700)", id: "var(--epods--color-deeporange-a-700)" },
        "--epods--checkbox-tickFillErrorSelectedHover": { label: "var(--epods--color-deeporange-600)", id: "var(--epods--color-deeporange-600)" },
        "--epods--checkbox-tickFillErrorSelectedHoverActive": { label: "var(--epods--color-deeporange-900)", id: "var(--epods--color-deeporange-900)" },
        "--epods--checkbox-tickFillDisabled": { label: "var(--epods--color-blue-100)", id: "var(--epods--color-blue-100)" },
        "--epods--checkbox-tickBorder": { label: "var(--epods--color-border)", id: "var(--epods--color-border)" },
        "--epods--checkbox-tickBorderDisabled": { label: "var(--epods--color-border-light)", id: "var(--epods--color-border-light)" },
        "--epods--checkbox-tickBorderError": { label: "var(--epods--color-signal-error-border)", id: "var(--epods--color-signal-error-border)" },
        "--epods--checkbox-tickMarkFill": { label: "var(--epods--color-text-inverted)", id: "var(--epods--color-text-inverted)" },
        "--epods--checkbox-tickMarkFillError": { label: "var(--epods--color-text-inverted)", id: "var(--epods--color-text-inverted)" },
        "--epods--checkbox-tickMarkFillDisabled": { label: "var(--epods--color-text-inverted)", id: "var(--epods--color-text-inverted)" },
        "--epods--checkbox-tickBorderErrorWidth": { label: "1px", id: "1px" },
        "--epods--checkbox-tickBorderErrorWidthUnchecked": { label: "1px", id: "1px" },
        "--epods--checkbox-tickShadow": { label: "var(--epods--color-bg) 0px 0px 0px 2.01px inset !important", id: "var(--epods--color-bg) 0px 0px 0px 2.01px inset !important" },
        "--epods--checkbox-tickShadowHover": { label: "var(--epods--color-bg) 0px 0px 0px 2.01px inset !important", id: "var(--epods--color-bg) 0px 0px 0px 2.01px inset !important" },
        "--epods--checkbox-tickShadowFocus": { label: "0 0 0 2.01px var(--epods--color-bg), 0 0 0 4.01px var(--epods--color-border-focus) !important", id: "0 0 0 2.01px var(--epods--color-bg), 0 0 0 4.01px var(--epods--color-border-focus) !important" },
        "--epods--checkbox-tickShadowFocusNoGap": { label: "0 0 0px 2.01px var(--epods--color-border-focus) !important", id: "0 0 0px 2.01px var(--epods--color-border-focus) !important" },
        "--epods--checkbox-tickShadowFocusNoGapHover": { label: "var(--epods--color-bg) 0px 0px 0px 2.01px inset, 0 0 0px 2.01px var(--epods--color-border-focus) !important", id: "var(--epods--color-bg) 0px 0px 0px 2.01px inset, 0 0 0px 2.01px var(--epods--color-border-focus) !important" },
        "--epods--checkbox-tickShadowFocusError": { label: "0 0 0 2.01px var(--epods--color-bg), 0 0 0 4.01px var(--epods--color-signal-error-border) !important", id: "0 0 0 2.01px var(--epods--color-bg), 0 0 0 4.01px var(--epods--color-signal-error-border) !important" },
        "--epods--checkbox-tickShadowFocusErrorNoGap": { label: "0 0 0 2.01px var(--epods--color-signal-error-border) !important", id: "0 0 0 2.01px var(--epods--color-signal-error-border) !important" },
        "--epods--checkbox-tickShadowFocusErrorNoGapHover": { label: "var(--epods--color-bg) 0px 0px 0px 2.01px inset, 0 0 0 2.01px var(--epods--color-signal-error-border) !important", id: "var(--epods--color-bg) 0px 0px 0px 2.01px inset, 0 0 0 2.01px var(--epods--color-signal-error-border) !important" },
    },

    radio: {
        "--epods--radioGroup-tickFillErrorSelected": { label: "var(--epods--color-deeporange-a-700)", id: "var(--epods--color-deeporange-a-700)" },
    },

    toggle: {
        "--epods--toggle-tickFill": { label: "var(--epods--color-bg-toggle-off)", id: "var(--epods--color-bg-toggle-off)" },
        "--epods--toggle-tickFillHover": { label: "var(--epods--color-bg-toggle-off-hover)", id: "var(--epods--color-bg-toggle-off-hover)" },
        "--epods--toggle-tickFillSelected": { label: "var(--epods--color-bg-primary)", id: "var(--epods--color-bg-primary)" },
        "--epods--toggle-tickFillSelectedHover": { label: "var(--epods--color-bg-primary-hover)", id: "var(--epods--color-bg-primary-hover)" },
        "--epods--toggle-tickFillErrorHover": { label: "var(--epods--color-bg-toggle-off-hover)", id: "var(--epods--color-bg-toggle-off-hover)" },
    },

    others: {
        "--epods--color-text-error": { label: "var(--epods--color-text-inverted)", id: "var(--epods--color-text-inverted)" },
    }
}

export const _boxesVariablesState = {
    "--epods--checkbox-tickFill": "var(--epods--color-bg-inactive-boxes)",
    "--epods--toggle-tickFill": "var(--epods--color-bg-toggle-off)",
    "--epods--checkbox-tickFillHover": "var(--epods--color-bg-inactive-boxes-hover)",
    "--epods--toggle-tickFillHover": "var(--epods--color-bg-toggle-off-hover)",
    "--epods--checkbox-tickFillActive": "var(--epods--color-bg-inactive-boxes)",
    "--epods--checkbox-tickFillSelected": "var(--epods--color-bg-primary)",
    "--epods--toggle-tickFillSelected": "var(--epods--color-bg-primary)",
    "--epods--checkbox-tickFillSelectedHover": "var(--epods--color-bg-primary-hover)",
    "--epods--toggle-tickFillSelectedHover": "var(--epods--color-bg-primary-hover)",
    "--epods--checkbox-tickFillSelectedHoverActive": "var(--epods--color-bg-primary-active)",
    "--epods--checkbox-tickFillSelectedDisabled": "var(--epods--color-bg-primary-disabled)",
    "--epods--checkbox-tickFillError": "var(--epods--color-bg-inactive-boxes)",
    "--epods--checkbox-tickFillErrorHover": "var(--epods--color-bg-inactive-boxes-hover)",
    "--epods--toggle-tickFillErrorHover": "var(--epods--color-bg-toggle-off-hover)",
    "--epods--checkbox-tickFillErrorHoverActive": "var(--epods--color-deeporange-200)",
    "--epods--checkbox-tickFillErrorSelected": "var(--epods--color-deeporange-a-700)",
    "--epods--radioGroup-tickFillErrorSelected": "var(--epods--color-deeporange-a-700)",
    "--epods--checkbox-tickFillErrorSelectedHover": "var(--epods--color-deeporange-600)",
    "--epods--checkbox-tickFillErrorSelectedHoverActive": "var(--epods--color-deeporange-900)",
    "--epods--checkbox-tickFillDisabled": "var(--epods--color-blue-100)",
    "--epods--checkbox-tickBorder": "var(--epods--color-border)",
    "--epods--checkbox-tickBorderDisabled": "var(--epods--color-border-light)",
    "--epods--checkbox-tickBorderError": "var(--epods--color-signal-error-border)",
    "--epods--checkbox-tickMarkFill": "var(--epods--color-text-inverted)",
    "--epods--checkbox-tickMarkFillError": "var(--epods--color-text-inverted)",
    "--epods--checkbox-tickMarkFillDisabled": "var(--epods--color-text-inverted)",
    "--epods--checkbox-tickBorderErrorWidth": "1px",
    "--epods--checkbox-tickBorderErrorWidthUnchecked": "1px",
    "--epods--checkbox-tickShadow": "var(--epods--color-bg) 0px 0px 0px 2.01px inset !important",
    "--epods--checkbox-tickShadowHover": "var(--epods--color-bg) 0px 0px 0px 2.01px inset !important",
    "--epods--checkbox-tickShadowFocus": "0 0 0 2.01px var(--epods--color-bg), 0 0 0 4.01px var(--epods--color-border-focus) !important",
    "--epods--checkbox-tickShadowFocusNoGap": "0 0 0px 2.01px var(--epods--color-border-focus) !important",
    "--epods--checkbox-tickShadowFocusNoGapHover": "var(--epods--color-bg) 0px 0px 0px 2.01px inset, 0 0 0px 2.01px var(--epods--color-border-focus) !important",
    "--epods--checkbox-tickShadowFocusError": "0 0 0 2.01px var(--epods--color-bg), 0 0 0 4.01px var(--epods--color-signal-error-border) !important",
    "--epods--checkbox-tickShadowFocusErrorNoGap": "0 0 0 2.01px var(--epods--color-signal-error-border) !important",
    "--epods--checkbox-tickShadowFocusErrorNoGapHover": "var(--epods--color-bg) 0px 0px 0px 2.01px inset, 0 0 0 2.01px var(--epods--color-signal-error-border) !important",
    "--epods--color-text-error": "var(--epods--color-text-inverted)",
    "--epods--checkbox-label-color": "var(--epods--color-text-primary)",
    "--epods--checkbox-label-horizontal-padding": "12px",
    "--epods--checkbox-caption-size": "var(--epods--font-size-base-c6)",
    "--epods--checkbox-caption-height": "var(--epods--line-height-c6)",
    "--epods--checkbox-caption-color": "var(--epods--color-text-disabled)",
    "--epods--checkbox-caption-margin-large": "26px",
    "--epods--checkbox-caption-margin-default": "24px",
    "--epods--checkbox-caption-margin-mini": "22px",
    "--epods--checkbox-outer-size": "18px",
    "--epods--checkbox-outer-size-large": "18px",
    "--epods--checkbox-outer-size-default": "16px",
    "--epods--checkbox-outer-size-mini": "14px",
    "--epods--radio-size-inner": "6px",
    "--epods--checkbox-size-base": "var(--epods--checkbox-outer-size)",
    "--epods--checkbox-size-large": "var(--epods--checkbox-outer-size-large)",
    "--epods--checkbox-size-default": "var(--epods--checkbox-outer-size-default)",
    "--epods--checkbox-size-mini": "var(--epods--checkbox-outer-size-mini)",
    "--epods--checkbox-label-large-font-size": "var(--epods--font-size-p)",
    "--epods--checkbox-label-default-font-size": "var(--epods--font-size-p)",
    "--epods--checkbox-label-compact-font-size": "var(--epods--font-size-c5)",
    "--epods--checkbox-label-mini-font-size": "var(--epods--font-size-c6)",
    "--epods--checkbox-caption-large-size": "var(--epods--font-size-c5)",
    "--epods--checkbox-caption-large-line-height": "var(--epods--line-height-c5)",
    "--epods--checkbox-label-large-line-height": "var(--epods--line-height-p)",
    "--epods--checkbox-label-default-line-height": "var(--epods--line-height-p)",
    "--epods--checkbox-label-compact-line-height": "var(--epods--line-height-c5)",
    "--epods--checkbox-label-mini-line-height": "var(--epods--line-height-c6)",
    "--epods--checkbox-caption-default-size": "var(--epods--font-size-c6)",
    "--epods--checkbox-caption-default-line-height": "var(--epods--line-height-c6)",
    "--epods--checkbox-caption-margin": "28px",
}

export const _boxesCorporateVariablesState = {
    "--epods--checkbox-tickFill": "var(--epods--color-bg-inactive-boxes)",
    "--epods--toggle-tickFill": "var(--epods--color-corporate-cool-grey-47)",
    "--epods--checkbox-tickFillHover": "var(--epods--color-bg-inactive-boxes-hover)",
    "--epods--toggle-tickFillHover": "var(--epods--color-corporate-cool-grey-47)",
    "--epods--checkbox-tickFillActive": "var(--epods--color-bg-inactive-boxes)",
    "--epods--checkbox-tickFillSelected": "var(--epods--color-bg-primary)",
    "--epods--toggle-tickFillSelected": "var(--epods--color-corporate-blue-500)",
    "--epods--checkbox-tickFillSelectedHover": "var(--epods--color-bg-primary)",
    "--epods--toggle-tickFillSelectedHover": "var(--epods--color-corporate-blue-500)",
    "--epods--checkbox-tickFillSelectedHoverActive": "var(--epods--color-bg-primary-active)",
    "--epods--checkbox-tickFillSelectedDisabled": "var(--epods--color-corporate-cool-grey-94)",
    "--epods--checkbox-tickFillError": "var(--epods--color-signal-error-bg)",
    "--epods--checkbox-tickFillErrorHover": "var(--epods--color-signal-error-bg)",
    "--epods--toggle-tickFillErrorHover": "var(--epods--color-corporate-cool-grey-47)",
    "--epods--checkbox-tickFillErrorHoverActive": "var(--epods--color-deeporange-200)",
    "--epods--checkbox-tickFillErrorSelected": "var(--epods--color-signal-error-bg)",
    "--epods--radioGroup-tickFillErrorSelected": "var(--epods--color-corporate-error)",
    "--epods--checkbox-tickFillErrorSelectedHover": "var(--epods--color-deeporange-600)",
    "--epods--checkbox-tickFillErrorSelectedHoverActive": "var(--epods--color-deeporange-900)",
    "--epods--checkbox-tickFillDisabled": "var(--epods--color-corporate-cool-grey-94)",
    "--epods--checkbox-tickBorder": "var(--epods--color-bg-inactive-boxes)",
    "--epods--checkbox-tickBorderDisabled": "var(--epods--color-corporate-cool-grey-94)",
    "--epods--checkbox-tickBorderErrorWidth": "1px",
    "--epods--checkbox-tickBorderErrorWidthUnchecked": "2px",
    "--epods--checkbox-tickBorderError": "var(--epods--color-corporate-error)",
    "--epods--checkbox-tickMarkFill": "var(--epods--color-text-inverted)",
    "--epods--checkbox-tickMarkFillError": "var(--epods--color-corporate-error)",
    "--epods--checkbox-tickMarkFillDisabled": "var(--epods--color-corporate-cool-grey-73)",
    "--epods--checkbox-tickShadow": "0 !important",
    "--epods--checkbox-tickShadowHover": "0 !important",
    "--epods--checkbox-tickShadowFocus": "0 0 0 2px var(--epods--color-border-focus) !important",
    "--epods--checkbox-tickShadowFocusNoGap": "0 0 0px 2.01px var(--epods--color-border-focus) !important",
    "--epods--checkbox-tickShadowFocusNoGapHover": "0 0 0px 2.01px var(--epods--color-border-focus) !important",
    "--epods--checkbox-tickShadowFocusError": "0 !important",
    "--epods--checkbox-tickShadowFocusErrorNoGap": "0 !important",
    "--epods--checkbox-tickShadowFocusErrorNoGapHover": "0 !important",
    "--epods--color-text-error": "var(--epods--color-corporate-error)",
    "--epods--checkbox-label-color": "var(--epods--color-text-primary)",
    "--epods--checkbox-caption-size": "var(--epods--font-size-base-c6)",
    "--epods--checkbox-caption-height": "var(--epods--line-height-c6)",
    "--epods--checkbox-caption-color": "var(--epods--color-text-disabled)",
    "--epods--checkbox-caption-margin-large": "0px",
    "--epods--checkbox-caption-margin-default": "0px",
    "--epods--checkbox-caption-margin-mini": "0px",
    "--epods--checkbox-outer-size": "20px",
    "--epods--checkbox-outer-size-large": "20px",
    "--epods--checkbox-outer-size-default": "20px",
    "--epods--checkbox-outer-size-mini": "20px",
    "--epods--radio-size-inner": "8px",
    "--epods--checkbox-size-base": "var(--epods--checkbox-outer-size)",
    "--epods--checkbox-size-large": "var(--epods--checkbox-outer-size-large)",
    "--epods--checkbox-size-default": "var(--epods--checkbox-outer-size-default)",
    "--epods--checkbox-size-mini": "var(--epods--checkbox-outer-size-mini)",
    "--epods--checkbox-label-large-font-size": "14px",
    "--epods--checkbox-label-default-font-size": "14px",
    "--epods--checkbox-label-compact-font-size": "14px",
    "--epods--checkbox-label-mini-font-size": "14px",
    "--epods--checkbox-caption-large-size": "var(--epods--font-size-c5)",
    "--epods--checkbox-caption-large-line-height": "var(--epods--line-height-c5)",
    "--epods--checkbox-label-large-line-height": "var(--epods--line-height-p)",
    "--epods--checkbox-label-default-line-height": "var(--epods--line-height-p)",
    "--epods--checkbox-label-compact-line-height": "var(--epods--line-height-c5)",
    "--epods--checkbox-label-mini-line-height": "var(--epods--line-height-c6)",
    "--epods--checkbox-caption-default-size": "var(--epods--font-size-c6)",
    "--epods--checkbox-caption-default-line-height": "var(--epods--line-height-c6)",
    "--epods--checkbox-caption-margin": "0px",
    "--epods--checkbox-label-horizontal-padding": "12px",
}

export const BoxesSelectors = ({ selectCallback, buttonOptions, sizeOptions, theme }) => {

    return (<>
        <Accordion
            size="mini"
            rounded="rounded-lg"
            accordion
            chevronPlacement="right"
        >
            {Object.keys(boxesDefaultVariables).map((_val, _key) => {

                return (<Panel title={capitalizeFirstLetter(_val)} key={_key}>
                    {Object.keys(boxesDefaultVariables[_val]).map((_val2, _key2) => {
                        return (<AssetOption
                            assetGroupVars={_val}
                            assetVar={_val2}
                            selectCallback={selectCallback}
                            assetOptions={buttonOptions}
                            assetDefaultVariables={boxesDefaultVariables}
                            sizeOptions={sizeOptions}
                            theme={theme} />)
                    })}
                </Panel>)
            })}
        </Accordion>
    </>)
}

export const buildBoxesStyles = (boxesOptions) => {
    let _returnString = '';
    Object.keys(boxesOptions).forEach((_val) => {
        _returnString += `
${_val}: ${boxesOptions[_val]};`;
    });
    _returnString;
    return `
.custom-theme [data-epo='epo-checkbox-30x'],
.custom-theme [data-epo='epo-radio-30x'],
.custom-theme [data-epo='epo-toggle-30x'],
.custom-theme [data-epo='epo-data-tree-30x'],
.custom-theme [data-epo='epo-data-table-30x'],
.custom-theme .p-datatable-30x,
.custom-theme .p-treetable-30x,
.custom-theme ::part(epo-checkbox-30x),
.custom-theme ::part(epo-radio-30x),
.custom-theme ::part(epo-toggle-30x),
.custom-theme ::part(epo-table-30x),
.custom-theme ::part(p-datatable-30x),
.custom-theme ::part(p-treetable-30x) { ${_returnString}
}
@media screen and (min-width: 1600px) {
.custom-theme [data-epo='epo-checkbox-30x'],
.custom-theme [data-epo='epo-radio-30x'],
.custom-theme [data-epo='epo-toggle-30x'],
.custom-theme [data-epo='epo-data-tree-30x'],
.custom-theme [data-epo='epo-data-table-30x'],
.custom-theme .p-datatable-30x,
.custom-theme .p-treetable-30x,
.custom-theme ::part(epo-checkbox-30x),
.custom-theme ::part(epo-radio-30x),
.custom-theme ::part(epo-toggle-30x),
.custom-theme ::part(epo-table-30x),
.custom-theme ::part(p-datatable-30x),
.custom-theme ::part(p-treetable-30x) { ${_returnString}
}
}`
}
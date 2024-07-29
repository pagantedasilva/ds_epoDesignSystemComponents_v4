import React from "react";
import { Accordion } from "../../Components/Accordion";
import { Panel } from "../../Components/Panel";
import { capitalizeFirstLetter } from "./theme.designer.utils";
import { AssetOption } from "./theme.designer.utils.assets";

export const feedbackDefaultVariables = {
    spacing: {
        "--epods--feedback-body-padding-topBottom": { label: "inset-s", id: "var(--epods--space-inset-s)" },
        "--epods--feedback-body-padding-rightLeft": { label: "inset-s2", id: "var(--epods--space-inset-s2)" },
        "--epods--feedback-title-margin": { label: "inset-xs2", id: "var(--epods--space-inset-xs2)" },
        "--epods--feedback-link-padding": { label: "inset-s2", id: "var(--epods--space-inset-s2)" },
    },
    borders: {
        "--epods--feedback-border-width-top": { label: "1px", id: "1px" },
        "--epods--feedback-border-width-right": { label: "1px", id: "1px" },
        "--epods--feedback-border-width-bottom": { label: "1px", id: "1px" },
        "--epods--feedback-border-width-left": { label: "1px", id: "1px" },
        "--epods--feddback-border-radius": { label: "border-radius", id: "var(--epods--border-radius)" },
    },

    sizing: {
        "--epods--feedback-height": { label: "40px", id: "40px" },
    },

    typography: {
        "--epods--feedback-text-line-height": { label: "line-height-p", id: "var(--epods--line-height-p)" },
        "--epods--feedback-text-font-size": { label: "font-size-p", id: "var(--epods--font-size-p)" },
        "--epods--feedback-static-text-line-height": { label: "24px", id: "24px" },
    },

    iconography: {
        "--epods--feddback-icon-size": { label: "24px", id: "24px" },
    },

    others: {
        "--epods--feedback-title-diaplay-mode": { label: "inline", id: "inline" },
        "--epods--feedback-align-items": { label: "center", id: "center" },
    }
}

export const _feedbackVariablesState = {
    "--epods--feedback-height": "40px",
    "--epods--feedback-body-padding-topBottom": "var(--epods--space-inset-s)",
    "--epods--feedback-body-padding-rightLeft": "var(--epods--space-inset-s2)",
    "--epods--feedback-title-margin": "var(--epods--space-inset-xs2)",
    "--epods--feedback-link-padding": "var(--epods--space-inset-s2)",
    "--epods--feedback-text-line-height": "var(--epods--line-height-p)",
    "--epods--feedback-text-font-size": "var(--epods--font-size-p)",
    "--epods--feedback-static-text-line-height": "24px",
    "--epods--feedback-border-width-top": "1px",
    "--epods--feedback-border-width-right": "1px",
    "--epods--feedback-border-width-bottom": "1px",
    "--epods--feedback-border-width-left": "1px",
    "--epods--feddback-icon-size": "24px",
    "--epods--feedback-title-diaplay-mode": "inline",
    "--epods--feedback-align-items": "center",
    "--epods--feddback-border-radius": "var(--epods--border-radius)",
}

export const FeedbackSelectors = ({ selectCallback, buttonOptions, sizeOptions }) => {
    return (<>
        <Accordion
            size="mini"
            rounded="rounded-lg"
            accordion
            chevronPlacement="right"
        >
            {Object.keys(feedbackDefaultVariables).map((_val, _key) => {

                return (<Panel title={capitalizeFirstLetter(_val)} key={_key}>
                    {Object.keys(feedbackDefaultVariables[_val]).map((_val2, _key2) => {
                        return (<AssetOption 
                            assetGroupVars={_val} 
                            assetVar={_val2} 
                            selectCallback={selectCallback} 
                            assetOptions={buttonOptions} 
                            assetDefaultVariables={feedbackDefaultVariables}
                            sizeOptions={sizeOptions}
                            theme={"01"}
                            />)
                    })}
                </Panel>)
            })}
        </Accordion>
    </>)
}

export const buildFeedbackStyles = (feedbackOptions) => {
    let _returnString = '';
    Object.keys(feedbackOptions).forEach((_val) => {
        _returnString += `
${_val}: ${feedbackOptions[_val]};`;
    });
    _returnString;
    return `
.custom-theme [data-epo='epo-feedback-30x'],
.custom-theme ::part(epo-feedback-30x) { ${_returnString}
}
@media screen and (min-width: 1600px) {
.custom-theme [data-epo='epo-feedback-30x'],
.custom-theme ::part(epo-feedback-30x) { ${_returnString}
}
}`
}
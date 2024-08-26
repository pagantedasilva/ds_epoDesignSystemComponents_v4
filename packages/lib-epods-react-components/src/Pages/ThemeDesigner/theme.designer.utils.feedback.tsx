import React, { useEffect, useState } from "react";
import { Accordion } from "../../Components/Accordion";
import { Button } from "../../Components/Button";
import { Dropdown } from "../../Components/Dropdown";
import { MIcon } from "../../Components/Icon";
import { Input } from "../../Components/Input";
import { Panel } from "../../Components/Panel";
import { RadioGroup } from "../../Components/Radio-group";
import { Label } from "../../Components/Typography";
import { assetsNeutralVariablesTypes, capitalizeFirstLetter } from "./theme.designer.utils";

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

const AssetOption = ({ assetGroupVars, assetVar, selectCallback, buttonOptions, sizeOptions }) => {
    const [radioValue, setRadioValue] = useState('0');
    const [inputValue, setInputValue] = useState<any>();
    const [valueOption, setValueOptions] = useState<any>();

    const optionInfo = feedbackDefaultVariables[assetGroupVars][assetVar];
    const dropdownControl = assetsNeutralVariablesTypes[assetGroupVars].vars.length

    const getValueOptionFromState = () => {
        const _baseValue = buttonOptions[assetVar]
        const arraySearch = assetsNeutralVariablesTypes[assetGroupVars].vars
        let newValue;
        arraySearch.forEach(element => {
            if (element.id == _baseValue) {
                newValue = element
            }
        });
        return [newValue]
    }

    useEffect(() => {
        if (optionInfo.id == optionInfo.label) {
            setRadioValue('1')
            setInputValue(buttonOptions[assetVar])
        } else {
            setValueOptions(getValueOptionFromState())
        }
    }, [])

    const handleRadio = (e: any) => {
        setRadioValue(e.target.value);
    };
    const handleSelectValue = (params) => {
        setValueOptions(params.value)
        selectCallback && selectCallback(params.value[0].id, assetVar)
    }
    const handleInputValue = (e) => {
        setInputValue(e.target.value)
        selectCallback && selectCallback(e.target.value, assetVar)
    }
    const handleReset = (e) => {
        if (optionInfo.id == optionInfo.label) {
            setRadioValue('1')
            setInputValue(feedbackDefaultVariables[assetGroupVars][assetVar].id)
            selectCallback && selectCallback(feedbackDefaultVariables[assetGroupVars][assetVar], assetVar)
        } else {
            setRadioValue('0')
            setValueOptions([feedbackDefaultVariables[assetGroupVars][assetVar]])
            selectCallback && selectCallback(feedbackDefaultVariables[assetGroupVars][assetVar].id, assetVar)
        }
    }

    return (<div className="d-flex flex-column gap-s w-100 pb-s2">
        <Label>{capitalizeFirstLetter(
            assetVar.replace('--epods--', '').split('-').join(' '),
        )}</Label>

        <RadioGroup
            name="option"
            align={'horizontal'}
            items={dropdownControl == 0
                ? [{ label: 'Custom value', value: '1' }]
                : [
                    { label: 'Base variables', value: '0' },
                    { label: 'Custom value', value: '1' },
                ]
            }
            value={dropdownControl == 0 ? '1' : radioValue}
            onChange={handleRadio}
        ></RadioGroup>
        <div className="d-flex gap-s w-100">
            <div className="flex-grow-1">
                {radioValue == '0' &&
                    <Dropdown
                                value={valueOption}
                                onChange={(params) => {
                                    handleSelectValue(params);
                                }}
                                options={assetsNeutralVariablesTypes[assetGroupVars].vars}
                                escapeClearsValue
                                onBlurResetsInput
                                backspaceRemoves
                                onSelectResetsInput
                                creatable
                                searchable
                                clearable={false}
                            />
                }
                {radioValue == '1' &&
                    <Input value={inputValue} onChange={handleInputValue} />
                }
            </div>
            <Button
                theme='secondary'
                className=''
                startEnhancer={<MIcon icon="undo" size='small' />}
                onClick={handleReset}
            />
        </div>
        { }
    </div>)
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
                        return (<AssetOption assetGroupVars={_val} assetVar={_val2} selectCallback={selectCallback} buttonOptions={buttonOptions} sizeOptions={sizeOptions} />)
                    })}
                </Panel>)
            })}
        </Accordion>
    </>)
}
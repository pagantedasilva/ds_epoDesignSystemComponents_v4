import React, { useEffect, useState } from "react";
import { Dropdown } from "../../Components/Dropdown";
import { FormControl } from "../../Components/Form-control";
import { Label } from "../../Components/Typography";
import { RadioGroup } from "../../Components/Radio-group";
import { Input } from "../../Components/Input";
import { MIcon } from "../../Components/Icon";
import { Button } from "../../Components/Button";
import { Tab } from "baseui/tabs-motion";
import { useStyletron } from "../../Themes";
import { Accordion } from "../../Components/Accordion";
import { Panel } from "../../Components/Panel";
import { forEach } from "lodash";

//GLOBAL
export const assetsNeutralVariablesTypes = {
    spacing: {
        id: "spacing", label: "Spacing",
        vars: [
            { label: "inset-xxxs", id: "var(--epods--space-inset-xxxs)" },
            { label: "inset-xxs", id: "var(--epods--space-inset-xxs)" },
            { label: "inset-xs", id: "var(--epods--space-inset-xs)" },
            { label: "inset-xs2", id: "var(--epods--space-inset-xs2)" },
            { label: "inset-s", id: "var(--epods--space-inset-s)" },
            { label: "inset-s2", id: "var(--epods--space-inset-s2)" },
            { label: "inset-s3", id: "var(--epods--space-inset-s3)" },
            { label: "inset-m", id: "var(--epods--space-inset-m)" },
            { label: "inset-m1", id: "var(--epods--space-inset-m1)" },
            { label: "inset-m2", id: "var(--epods--space-inset-m2)" },
            { label: "inset-l", id: "var(--epods--space-inset-l)" },
            { label: "inset-xl", id: "var(--epods--space-inset-xl)" },
            { label: "inset-xxl", id: "var(--epods--space-inset-xxl)" },
        ]
    },
    sizing: { id: "sizing", label: "Sizing", vars: [] },
    typography: {
        id: "typography", label: "Typography",
        vars: [

            { label: "font-size-p", id: "var(--epods--font-size-p)" },
            { label: "font-size-h1", id: "var(--epods--font-size-h1)" },
            { label: "font-size-h2", id: "var(--epods--font-size-h2)" },
            { label: "font-size-h3", id: "var(--epods--font-size-h3)" },
            { label: "font-size-h4", id: "var(--epods--font-size-h4)" },
            { label: "font-size-h5", id: "var(--epods--font-size-h5)" },
            { label: "font-size-h6", id: "var(--epods--font-size-h6)" },
            { label: "font-size-link", id: "var(--epods--font-size-link)" },
            { label: "font-size-c5", id: "var(--epods--font-size-c5)" },
            { label: "font-size-c5s", id: "var(--epods--font-size-c5s)" },
            { label: "font-size-c6", id: "var(--epods--font-size-c6)" },

            { label: "line-height-p", id: "var(--epods--line-height-p)" },
            { label: "line-height-h1", id: "var(--epods--line-height-h1)" },
            { label: "line-height-h2", id: "var(--epods--line-height-h2)" },
            { label: "line-height-h3", id: "var(--epods--line-height-h3)" },
            { label: "line-height-h4", id: "var(--epods--line-height-h4)" },
            { label: "line-height-h5", id: "var(--epods--line-height-h5)" },
            { label: "line-height-h6", id: "var(--epods--line-height-h6)" },
            { label: "line-height-link", id: "var(--epods--line-height-link)" },
            { label: "line-height-c5", id: "var(--epods--line-height-c5)" },
            { label: "line-height-c5s", id: "var(--epods--line-height-c5s)" },
            { label: "line-height-c6", id: "var(--epods--line-height-c6)" },
        ]
    },
    iconography: {
        id: "iconography", label: "Iconography",
        vars: [
            { label: "icon-x-small", id: "var(--epods--icon-x-small)" },
            { label: "icon-small", id: "var(--epods--icon-small)" },
            { label: "icon-size-small", id: "var(--epods--icon-size-small)" },
            { label: "icon-medium", id: "var(--epods--icon-medium)" },
            { label: "icon-medium-2", id: "var(--epods--icon-medium-2)" },
            { label: "icon-large", id: "var(--epods--icon-large)" },
            { label: "icon-x-large", id: "var(--epods--icon-x-large)" },
        ]
    },
    borders: {
        id: "borders", label: "Borders",
        vars: [
            { label: "border-radius", id: "var(--epods--border-radius)" },
            { label: "border-radius-sm", id: "var(--epods--border-radius-sm)" },
            { label: "border-radius-lg", id: "var(--epods--border-radius-lg)" },
            { label: "border-radius-badge", id: "var(--epods--border-radius-badge)" },
            { label: "border-radius-tag", id: "var(--epods--border-radius-tag)" },
            { label: "border-width", id: "var(--epods--border-width)" },
        ]
    },
}

//BUTTON
export const buttonDefaultVariables = {
    spacing: {
        "--epods--button-large-vertical-padding": { label: "inset-s", id: "var(--epods--space-inset-s)" },
        "--epods--button-default-vertical-padding": { label: "inset-xs", id: "var(--epods--space-inset-xs)" },
        "--epods--button-compact-vertical-padding": { label: "inset-xs", id: "var(--epods--space-inset-xs)" },
        "--epods--button-mini-vertical-padding": { label: "inset-xxxs", id: "var(--epods--space-inset-xxxs)" },

        "--epods--button-large-horizontal-padding": { label: "inset-s2", id: "var(--epods--space-inset-s2)" },
        "--epods--button-default-horizontal-padding": { label: "inset-s2", id: "var(--epods--space-inset-s2)" },
        "--epods--button-compact-horizontal-padding": { label: "inset-s", id: "var(--epods--space-inset-s)" },
        "--epods--button-mini-horizontal-padding": { label: "inset-s", id: "var(--epods--space-inset-s)" },

        "--epods--button-large-icon-margin": { label: "inset-xs2", id: "var(--epods--space-inset-xs2)" },
        "--epods--button-default-icon-margin": { label: "inset-xs2", id: "var(--epods--space-inset-xs2)" },
        "--epods--button-compact-icon-margin": { label: "inset-xxxs", id: "var(--epods--space-inset-xxxs)" },
        "--epods--button-mini-icon-margin": { label: "inset-xs2", id: "var(--epods--space-inset-xs2)" },
    },

    sizing: {
        "--epods--button-large-height": { label: "38px", id: "38px" },
        "--epods--button-default-height": { label: "30px", id: "30px" },
        "--epods--button-compact-height": { label: "26px", id: "26px" },
        "--epods--button-mini-height": { label: "22px", id: "22px" },

        "--epods--button-onlyicon-large-width": { label: "38px", id: "38px" },
        "--epods--button-onlyicon-default-width": { label: "30px", id: "30px" },
        "--epods--button-onlyicon-compact-width": { label: "26px", id: "26px" },
        "--epods--button-onlyicon-mini-width": { label: "22px", id: "22px" },
    },

    typography: {
        "--epods--button-font-weight": { label: "600", id: "600" },

        "--epods--button-large-font-size": { label: "font-size-h4", id: "var(--epods--font-size-h4)" },
        "--epods--button-default-font-size": { label: "font-size-p", id: "var(--epods--font-size-p)" },
        "--epods--button-compact-font-size": { label: "font-size-p", id: "var(--epods--font-size-p)" },
        "--epods--button-mini-font-size": { label: "font-size-h6", id: "var(--epods--font-size-h6)" },

        "--epods--button-large-line-height": { label: "line-height-p", id: "var(--epods--line-height-p)" },
        "--epods--button-default-line-height": { label: "line-height-c5", id: "var(--epods--line-height-c5)" },
        "--epods--button-compact-line-height": { label: "line-height-c5", id: "var(--epods--line-height-c5)" },
        "--epods--button-mini-line-height": { label: "line-height-h6", id: "var(--epods--line-height-h6)" },
    },

    borders: {
        "--epods--button-primary-border-width": { label: "0px", id: "0px" },
        "--epods--button-secondary-border-width": { label: "1px", id: "1px" },
        "--epods--button-tertiary-border-width": { label: "1px", id: "1px" },
        "--epods--button-toggle-border-width": { label: "1px", id: "1px" },
    },

    iconography: {
        "--epods--button-large-icon-size": { label: "icon-small", id: "var(--epods--icon-small)" },
        "--epods--button-default-icon-size": { label: "icon-small", id: "var(--epods--icon-small)" },
        "--epods--button-mini-icon-size": { label: "icon-small", id: "var(--epods--icon-small)" }
    }
}

export const _buttonVariablesState = {
    "--epods--button-large-vertical-padding": "var(--epods--space-inset-s)",
    "--epods--button-default-vertical-padding": "var(--epods--space-inset-xs)",
    "--epods--button-compact-vertical-padding": "var(--epods--space-inset-xs)",
    "--epods--button-mini-vertical-padding": "var(--epods--space-inset-xxxs)",
    "--epods--button-large-horizontal-padding": "var(--epods--space-inset-s2)",
    "--epods--button-default-horizontal-padding": "var(--epods--space-inset-s2)",
    "--epods--button-compact-horizontal-padding": "var(--epods--space-inset-s)",
    "--epods--button-mini-horizontal-padding": "var(--epods--space-inset-s)",
    "--epods--button-large-icon-margin": "var(--epods--space-inset-xs2)",
    "--epods--button-default-icon-margin": "var(--epods--space-inset-xs2)",
    "--epods--button-compact-icon-margin": "var(--epods--space-inset-xxxs)",
    "--epods--button-mini-icon-margin": "var(--epods--space-inset-xs2)",
    "--epods--button-large-height": "38px",
    "--epods--button-default-height": "30px",
    "--epods--button-compact-height": "26px",
    "--epods--button-mini-height": "22px",
    "--epods--button-onlyicon-large-width": "var(--epods--button-large-height)",
    "--epods--button-onlyicon-default-width": "var(--epods--button-default-height)",
    "--epods--button-onlyicon-compact-width": "var(--epods--button-compact-height)",
    "--epods--button-onlyicon-mini-width": "var(--epods--button-mini-height)",
    "--epods--button-font-weight": "600",
    "--epods--button-large-font-size": "var(--epods--font-size-h4)",
    "--epods--button-default-font-size": "var(--epods--font-size-h5)",
    "--epods--button-compact-font-size": "var(--epods--font-size-h5)",
    "--epods--button-mini-font-size": "var(--epods--font-size-h6)",
    "--epods--button-large-line-height": "var(--epods--line-height-p)",
    "--epods--button-default-line-height": "var(--epods--line-height-c5)",
    "--epods--button-compact-line-height": "var(--epods--line-height-c5)",
    "--epods--button-mini-line-height": "var(--epods--line-height-h6)",
    "--epods--button-primary-border-width": "0px",
    "--epods--button-secondary-border-width": "1px",
    "--epods--button-tertiary-border-width": "1px",
    "--epods--button-toggle-border-width": "1px",
    "--epods--button-large-icon-size": "var(--epods--icon-small)",
    "--epods--button-default-icon-size": "var(--epods--icon-small)",
    "--epods--button-mini-icon-size": "var(--epods--icon-small)",
}

const capitalizeFirstLetter = string => {
    return string.charAt(0).toUpperCase() + string.slice(1);
};


const AssetOption = ({ assetGroupVars, assetVar, selectCallback, buttonOptions, sizeOptions }) => {
    const [radioValue, setRadioValue] = useState('0');
    const [inputValue, setInputValue] = useState<any>();
    const [valueOption, setValueOptions] = useState<any>();

    const optionInfo = buttonDefaultVariables[assetGroupVars][assetVar];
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
            //setInputValue(buttonDefaultVariables[assetGroupVars][assetVar].id)
            setInputValue(buttonOptions[assetVar])
        } else {
            //setValueOptions([buttonDefaultVariables[assetGroupVars][assetVar]])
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
        console.log("Input: ", e.target.value)
        setInputValue(e.target.value)
        selectCallback && selectCallback(e.target.value, assetVar)
    }
    const handleReset = (e) => {
        if (optionInfo.id == optionInfo.label) {
            setRadioValue('1')
            setInputValue(buttonDefaultVariables[assetGroupVars][assetVar].id)
            selectCallback && selectCallback(buttonDefaultVariables[assetGroupVars][assetVar], assetVar)
        } else {
            setRadioValue('0')
            setValueOptions([buttonDefaultVariables[assetGroupVars][assetVar]])
            selectCallback && selectCallback(buttonDefaultVariables[assetGroupVars][assetVar].id, assetVar)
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
                        onChange={params => {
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
                    ></Dropdown>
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

export const AssetsSelectors = ({ selectCallback, buttonOptions, sizeOptions }) => {
    return (<>
        <Accordion
            size="mini"
            rounded="rounded-lg"
            accordion
            chevronPlacement="right"
        >
            {Object.keys(buttonDefaultVariables).map((_val, _key) => {

                return (<Panel title={capitalizeFirstLetter(_val)} key={_key}>
                    {Object.keys(buttonDefaultVariables[_val]).map((_val2, _key2) => {
                        console.log(_val, _val2, buttonOptions)
                        return (<AssetOption assetGroupVars={_val} assetVar={_val2} selectCallback={selectCallback} buttonOptions={buttonOptions} sizeOptions={sizeOptions} />)
                    })}
                </Panel>)
            })}
        </Accordion>
    </>)
}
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

export const _buttonCorporateVariablesState = {
	"--epods--button-large-vertical-padding": "var(--epods--space-inset-m)",
	"--epods--button-default-vertical-padding": "var(--epods--space-inset-s)",
	"--epods--button-compact-vertical-padding": "var(--epods--space-inset-s)",
	"--epods--button-mini-vertical-padding": "var(--epods--space-inset-s)",
	"--epods--button-large-horizontal-padding": "var(--epods--space-inset-m1)",
	"--epods--button-default-horizontal-padding": "var(--epods--space-inset-s3)",
	"--epods--button-compact-horizontal-padding": "var(--epods--space-inset-s3)",
	"--epods--button-mini-horizontal-padding": "var(--epods--space-inset-xs)",
	"--epods--button-large-icon-margin": "var(--epods--space-inset-xs2)",
	"--epods--button-default-icon-margin": "var(--epods--space-inset-xs2)",
	"--epods--button-compact-icon-margin": "var(--epods--space-inset-xxxs)",
	"--epods--button-mini-icon-margin": "var(--epods--space-inset-xs2)",
	"--epods--button-large-height": "52px",
	"--epods--button-default-height": "36px",
	"--epods--button-compact-height": "32px",
	"--epods--button-mini-height": "20px",
	"--epods--button-onlyicon-large-width": "52px",
	"--epods--button-onlyicon-default-width": "36px",
	"--epods--button-onlyicon-compact-width": "32px",
	"--epods--button-onlyicon-mini-width": "20px",
	"--epods--button-font-weight": "600",
	"--epods--button-large-font-size": "var(--epods--font-size-p)",
	"--epods--button-default-font-size": "var(--epods--font-size-p)",
	"--epods--button-compact-font-size": "var(--epods--font-size-p)",
	"--epods--button-mini-font-size": "var(--epods--font-size-p)",
	"--epods--button-large-line-height": "var(--epods--line-height-p)",
	"--epods--button-default-line-height": "var(--epods--line-height-p)",
	"--epods--button-compact-line-height": "var(--epods--line-height-p)",
	"--epods--button-mini-line-height": "var(--epods--line-height-p)",
	"--epods--button-primary-border-width": "0px",
	"--epods--button-secondary-border-width": "0px",
	"--epods--button-tertiary-border-width": "0px",
	"--epods--button-toggle-border-width": "1px",
	"--epods--button-large-icon-size": "var(--epods--icon-medium)",
	"--epods--button-default-icon-size": "var(--epods--icon-small)",
	"--epods--button-mini-icon-size": "var(--epods--icon-x-small)",
}


const AssetOption = ({ assetGroupVars, assetVar, selectCallback, buttonOptions, sizeOptions, theme }) => {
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
        console.log(arraySearch, _baseValue)
        return [newValue]
    }

    useEffect(() => {
        console.log(assetVar)
        if (optionInfo.id == optionInfo.label) {//buttonOptions[assetVar]) { //optionInfo.label) {
            setRadioValue('1')
            //setInputValue(buttonDefaultVariables[assetGroupVars][assetVar].id)
            setInputValue(buttonOptions[assetVar])
            console.log("Input Value :: 1 :: ", buttonOptions[assetVar])
        } else {
            //setValueOptions([buttonDefaultVariables[assetGroupVars][assetVar]])
            setValueOptions(getValueOptionFromState())
            console.log("DD Value :: 0 :: ", getValueOptionFromState())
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
        if (optionInfo.id == optionInfo.label) {//buttonOptions[assetVar]) { //optionInfo.label) {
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

export const ButtonSelectors = ({ selectCallback, buttonOptions, sizeOptions, theme }) => {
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
                        return (<AssetOption assetGroupVars={_val} assetVar={_val2} selectCallback={selectCallback} buttonOptions={buttonOptions} sizeOptions={sizeOptions} theme={theme} />)
                    })}
                </Panel>)
            })}
        </Accordion>
    </>)
}
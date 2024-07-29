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


export const AssetOption = ({ assetGroupVars, assetVar, selectCallback, assetOptions, assetDefaultVariables, sizeOptions, theme }) => {
    const [radioValue, setRadioValue] = useState('0');
    const [inputValue, setInputValue] = useState<any>();
    const [valueOption, setValueOptions] = useState<any>();

    const optionInfo = assetDefaultVariables[assetGroupVars][assetVar];
    const dropdownControl = assetsNeutralVariablesTypes[assetGroupVars].vars.length

    const getValueOptionFromState = () => {
        const _baseValue = assetOptions[assetVar]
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
        if (optionInfo.id == optionInfo.label) {//assetOptions[assetVar]) { //optionInfo.label) {
            setRadioValue('1')
            //setInputValue(assetDefaultVariables[assetGroupVars][assetVar].id)
            setInputValue(assetOptions[assetVar])
            console.log("Input Value :: 1 :: ", assetOptions[assetVar])
        } else {
            //setValueOptions([assetDefaultVariables[assetGroupVars][assetVar]])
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
        if (optionInfo.id == optionInfo.label) {//assetOptions[assetVar]) { //optionInfo.label) {
            setRadioValue('1')
            setInputValue(assetDefaultVariables[assetGroupVars][assetVar].id)
            selectCallback && selectCallback(assetDefaultVariables[assetGroupVars][assetVar], assetVar)
        } else {
            setRadioValue('0')
            setValueOptions([assetDefaultVariables[assetGroupVars][assetVar]])
            selectCallback && selectCallback(assetDefaultVariables[assetGroupVars][assetVar].id, assetVar)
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
					    maxDropdownHeight='500px'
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

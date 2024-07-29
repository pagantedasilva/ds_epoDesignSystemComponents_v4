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

export const notificationDefaultVariables = {
    spacing: {
        "--epods--notification-body-padding-topBottom": { label: "space-inset-s2", id: "var(--epods--space-inset-s2)" },
        "--epods--notification-body-padding-right": { label: "space-inset-s2", id: "var(--epods--space-inset-s2)" },
        "--epods--notification-body-padding-left": { label: "16px", id: "16px" },
        "--epods--notification-action-margin-top": { label: "space-inset-s2", id: "var(--epods--space-inset-s2)" },
        "--epods--notification-action-margin-between": { label: "space-inset-s", id: "var(--epods--space-inset-s)" },
    },
    borders: {
        "--epods--notification-border-width-top": { label: "1px", id: "1px" },
        "--epods--notification-border-width-right": { label: "1px", id: "1px" },
        "--epods--notification-border-width-bottom": { label: "1px", id: "1px" },
        "--epods--notification-border-width-left": { label: "1px", id: "1px" },
    }
}

export const _notificationVariablesState = {
    "--epods--notification-body-padding-topBottom": "var(--epods--space-inset-s2)",
    "--epods--notification-body-padding-right": "var(--epods--space-inset-s2)",
    "--epods--notification-body-padding-left": "16px",
    "--epods--notification-action-margin-top": "var(--epods--space-inset-s2)",
    "--epods--notification-action-margin-between": "var(--epods--space-inset-s)",
    "--epods--notification-border-width-top": "1px",
    "--epods--notification-border-width-right": "1px",
    "--epods--notification-border-width-bottom": "1px",
    "--epods--notification-border-width-left": "1px",
}

const AssetOption = ({ assetGroupVars, assetVar, selectCallback, buttonOptions, sizeOptions }) => {
    const [radioValue, setRadioValue] = useState('0');
    const [inputValue, setInputValue] = useState<any>();
    const [valueOption, setValueOptions] = useState<any>();

    const optionInfo = notificationDefaultVariables[assetGroupVars][assetVar];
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
        console.log("Input: ", e.target.value)
        setInputValue(e.target.value)
        selectCallback && selectCallback(e.target.value, assetVar)
    }
    const handleReset = (e) => {
        if (optionInfo.id == optionInfo.label) {
            setRadioValue('1')
            setInputValue(notificationDefaultVariables[assetGroupVars][assetVar].id)
            selectCallback && selectCallback(notificationDefaultVariables[assetGroupVars][assetVar], assetVar)
        } else {
            setRadioValue('0')
            setValueOptions([notificationDefaultVariables[assetGroupVars][assetVar]])
            selectCallback && selectCallback(notificationDefaultVariables[assetGroupVars][assetVar].id, assetVar)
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

export const NotificationSelectors = ({ selectCallback, buttonOptions, sizeOptions }) => {
    return (<>
        <Accordion
            size="mini"
            rounded="rounded-lg"
            accordion
            chevronPlacement="right"
        >
            {Object.keys(notificationDefaultVariables).map((_val, _key) => {

                return (<Panel title={capitalizeFirstLetter(_val)} key={_key}>
                    {Object.keys(notificationDefaultVariables[_val]).map((_val2, _key2) => {
                        return (<AssetOption assetGroupVars={_val} assetVar={_val2} selectCallback={selectCallback} buttonOptions={buttonOptions} sizeOptions={sizeOptions} />)
                    })}
                </Panel>)
            })}
        </Accordion>
    </>)
}

export const buildNotificationStyles = (notificationOptions) => {
    let _returnString = '';
    Object.keys(notificationOptions).forEach((_val) => {
        _returnString += `
${_val}: ${notificationOptions[_val]};`;
    });
    _returnString;
    return `
.custom-theme [data-epo='epo-notification-30x'],
.custom-theme ::part(epo-notification-30x) { ${_returnString}
}
@media screen and (min-width: 1600px) {
.custom-theme [data-epo='epo-notification-30x'],
.custom-theme ::part(epo-notification-30x) { ${_returnString}
}
}`
}
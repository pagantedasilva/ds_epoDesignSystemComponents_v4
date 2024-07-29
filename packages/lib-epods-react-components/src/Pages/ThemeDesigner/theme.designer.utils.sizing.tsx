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

export const sizesNeutralDefaultVariables = {
    'font-size': {
        "--epods--font-size-p": { label: "16px", id: "16px" },
        "--epods--font-size-h1": { label: "28px", id: "28px" },
        "--epods--font-size-h2": { label: "24px", id: "24px" },
        "--epods--font-size-h3": { label: "22px", id: "22px" },
        "--epods--font-size-h4": { label: "18px", id: "18px" },
        "--epods--font-size-h5": { label: "16px", id: "16px" },
        "--epods--font-size-h6": { label: "14px", id: "14px" },
        "--epods--font-size-link": { label: "16px", id: "16px" },
        "--epods--font-size-c5": { label: "16px", id: "16px" },
        "--epods--font-size-c5s": { label: "16px", id: "16px" },
        "--epods--font-size-c6": { label: "14px", id: "14px" },
    },
    'line-height': {
        "--epods--line-height-p": { label: "24px", id: "24px" }, 
        "--epods--line-height-h1": { label: "42px", id: "42px" }, 
        "--epods--line-height-h2": { label: "30px", id: "30px" }, 
        "--epods--line-height-h3": { label: "28px", id: "28px" }, 
        "--epods--line-height-h4": { label: "24px", id: "24px" }, 
        "--epods--line-height-h5": { label: "22px", id: "22px" }, 
        "--epods--line-height-h6": { label: "18px", id: "18px" }, 
        "--epods--line-height-link": { label: "22px", id: "22px" }, 
        "--epods--line-height-c5": { label: "22px", id: "22px" }, 
        "--epods--line-height-c5s": { label: "19.5px", id: "19.5px" }, 
        "--epods--line-height-c6": { label: "18px", id: "18px" }, 
    },
    'space-inset': {
        "--epods--space-inset-xxxs": { label: "2px", id: "2px" },
        "--epods--space-inset-xxs": { label: "2px", id: "2px" },
        "--epods--space-inset-xs": { label: "4px", id: "4px" },
        "--epods--space-inset-xs2": { label: "4px", id: "4px" },
        "--epods--space-inset-s": { label: "8px", id: "8px" },
        "--epods--space-inset-s2": { label: "12px", id: "12px" },
        "--epods--space-inset-s3": { label: "14px", id: "14px" },
        "--epods--space-inset-m": { label: "16px", id: "16px" },
        "--epods--space-inset-m1": { label: "20px", id: "20px" },
        "--epods--space-inset-m2": { label: "24px", id: "24px" },
        "--epods--space-inset-l": { label: "32px", id: "32px" },
        "--epods--space-inset-xl": { label: "64px", id: "64px" },
        "--epods--space-inset-xxl": { label: "64px", id: "64px" },
    },
    'icons': {
        "--epods--icon-x-small": { label: "16px", id: "16px" },
        "--epods--icon-small": { label: "20px", id: "20px" },
        "--epods--icon-size-small": { label: "18px", id: "18px" },
        "--epods--icon-medium": { label: "24px", id: "24px" },
        "--epods--icon-medium-2": { label: "26px", id: "26px" },
        "--epods--icon-large": { label: "36px", id: "36px" },
        "--epods--icon-x-large": { label: "48px", id: "48px" },
    },
    'border-radius': {
        "--epods--border-radius": { label: "4px", id: "4px" },
        "--epods--border-radius-sm": { label: "2px", id: "2px" },
        "--epods--border-radius-lg": { label: "8px", id: "8px" },
        "--epods--border-radius-badge": { label: "8px", id: "8px" },
        "--epods--border-radius-tag": { label: "12px", id: "12px" },
    },
}

export const _sizeVariablesState = {
    "--epods--font-size-p": "16px",
    "--epods--font-size-h1": "28px",
    "--epods--font-size-h2": "24px",
    "--epods--font-size-h3": "22px",
    "--epods--font-size-h4": "18px",
    "--epods--font-size-h5": "16px",
    "--epods--font-size-h6": "14px",
    "--epods--font-size-link": "16px",
    "--epods--font-size-c5": "16px",
    "--epods--font-size-c5s": "16px",
    "--epods--font-size-c6": "14px",

    "--epods--line-height-p": "24px",
    "--epods--line-height-h1": "42px",
    "--epods--line-height-h2": "30px",
    "--epods--line-height-h3": "28px",
    "--epods--line-height-h4": "24px",
    "--epods--line-height-h5": "22px",
    "--epods--line-height-h6": "18px",
    "--epods--line-height-link": "22px",
    "--epods--line-height-c5": "22px",
    "--epods--line-height-c5s": "19.5px",
    "--epods--line-height-c6": "18px",

    "--epods--space-inset-xxxs": "2px",
    "--epods--space-inset-xxs": "2px",
    "--epods--space-inset-xs": "4px",
    "--epods--space-inset-xs2": "4px",
    "--epods--space-inset-s": "8px",
    "--epods--space-inset-s2": "12px",
    "--epods--space-inset-s3": "14px",
    "--epods--space-inset-m": "16px",
    "--epods--space-inset-m1": "20px",
    "--epods--space-inset-m2": "24px",
    "--epods--space-inset-l": "32px",
    "--epods--space-inset-xl": "64px",
    "--epods--space-inset-xxl": "64px",

    "--epods--icon-x-small": "16px",
    "--epods--icon-small": "20px",
    "--epods--icon-size-small": "18px",
    "--epods--icon-medium": "24px",
    "--epods--icon-medium-2": "26px",
    "--epods--icon-large": "36px",
    "--epods--icon-x-large": "48px",

    "--epods--border-radius": "4px",
    "--epods--border-radius-sm": "2px",
    "--epods--border-radius-lg": "8px",
    "--epods--border-radius-badge": "8px",
    "--epods--border-radius-tag": "12px",
}

const capitalizeFirstLetter = string => {
    return string.charAt(0).toUpperCase() + string.slice(1);
};


const SizeOption = ({ assetGroupVars, assetVar, selectCallback, sizeOptions }) => {
    const [inputValue, setInputValue] = useState<any>();

    useEffect(() => {
        //setInputValue(sizesNeutralDefaultVariables[assetGroupVars][assetVar].id)
        setInputValue(sizeOptions[assetVar])
    }, [])

    const handleInputValue = (e) => {
        setInputValue(e.target.value)
        selectCallback && selectCallback(e.target.value, assetVar)
    }
    const handleReset = (e) => {
        setInputValue(sizesNeutralDefaultVariables[assetGroupVars][assetVar].id)
        selectCallback && selectCallback(sizesNeutralDefaultVariables[assetGroupVars][assetVar], assetVar)
    }

    return (<div className="d-flex flex-column gap-s w-100 pb-s2">
        <Label>{capitalizeFirstLetter(
            assetVar.replace('--epods--', '').split('-').join(' '),
        )}</Label>
        <div className="d-flex gap-s w-100">
            <div className="flex-grow-1">
                <Input value={inputValue} onChange={handleInputValue} />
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

export const SizesSelectors = ({ selectCallback, sizeOptions }) => {
    return (<>
        <Accordion
            size="compact"
            rounded="rounded-sm"
            accordion
            chevronPlacement="right"
        >
            {Object.keys(sizesNeutralDefaultVariables).map((_val, _key) => {

                return (<Panel title={capitalizeFirstLetter(_val)} key={_key} hideShadow>
                    {Object.keys(sizesNeutralDefaultVariables[_val]).map((_val2, _key2) => {
                        return (<SizeOption assetGroupVars={_val} assetVar={_val2} selectCallback={selectCallback} sizeOptions={sizeOptions} />)
                    })}
                </Panel>)
            })}
        </Accordion>
    </>)
}
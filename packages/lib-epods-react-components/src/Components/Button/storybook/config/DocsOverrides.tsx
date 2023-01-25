import React from "react";
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from "../../../../Utilities/utils/Storybook/Customs";
import { Button } from "../..";
import { FormControl } from "../../../Form-control";
import { Checkbox } from "../../../Checkbox";
import { Input } from "../../../Input";
import { Toggle } from "../../../Toggle";
import { Link } from "../../../Link";
import { FileDownload } from "../../../../Icons/FileDownload";
import { Send } from "../../../../Icons/Send";

export const ButtonOverrides = () => {
    const [showCode, setShowCode] = React.useState(true);
    const [showClass, setShowClass] = React.useState(false);
    const [inputVal, setInputVal] = React.useState("p-xs text-danger border-danger");
    const [root, setRoot] = React.useState(false);
    const [baseButton, setBaseButton] = React.useState(false);
    const [startEnhancer, setStartEnhancer] = React.useState(false);
    const [endEnhancer, setEndEnhancer] = React.useState(false);
    const [loadingSpinnerContainer, setLoadingSpinnerContainer] = React.useState(false);
    const [loadingSpinner, setLoadingSpinner] = React.useState(false);

    return (
        <div className="bg-canvas h-100 d-flex border border-light rounded">
            <style>
                {`#story--button-docs-overrides--example, #story--button-docs-overrides--example > div { height: 100%; }`}
            </style>
            <div
                style={{
                    width: '250px',
                    boxShadow: '3px 0px 3px -3px gray',
                }}
                className="bg scrollable-y h-100 p-m"
            >
                <h2>Overrides</h2>
                <div id="override-options">
                    <p className="mt-0"><Checkbox size="mini" labelPlacement="right" checked={root} onChange={() => setRoot(!root)} >Root</Checkbox></p>
                    <p className="mt-0"><Checkbox size="mini" labelPlacement="right" checked={baseButton} onChange={() => setBaseButton(!baseButton)} >BaseButton</Checkbox></p>
                    <p className="mt-0"><Checkbox size="mini" labelPlacement="right" checked={startEnhancer} onChange={() => setStartEnhancer(!startEnhancer)} >StartEnhancer</Checkbox></p>
                    <p className="mt-0"><Checkbox size="mini" labelPlacement="right" checked={endEnhancer} onChange={() => setEndEnhancer(!endEnhancer)} >EndEnhancer</Checkbox></p>
                    <p className="mt-0"><Checkbox size="mini" labelPlacement="right" checked={loadingSpinnerContainer} onChange={() => setLoadingSpinnerContainer(!loadingSpinnerContainer)} >LoadingSpinnerContainer</Checkbox></p>
                    <p className="mt-0"><Checkbox size="mini" labelPlacement="right" checked={loadingSpinner} onChange={() => setLoadingSpinner(!loadingSpinner)} >LoadingSpinner</Checkbox></p>
                </div>
                <FormControl label="ClassName" htmlFor="class-name" size="mini">
                    <div>
                        <p className="">
                            <Checkbox
                                size="mini"
                                labelPlacement="right"
                                checked={showClass}
                                onChange={() => setShowClass(!showClass)} >
                                Add className
                            </Checkbox>
                        </p>
                        {showClass &&
                            <Input id="class-name"
                                size="compact"
                                value={inputVal}
                                onChange={(e: any) => {
                                    setInputVal(e.target.value)
                                }} />}
                    </div>
                </FormControl>
                <span className="hr mx-n-m" />
                <Toggle labelPlacement="right" checked={showCode} onChange={() => setShowCode(!showCode)} >Show code</Toggle>
                <span className="hr mx-n-m" />
                <h4 className="mb-m">Resources:</h4>
                <ul className="m-0">
                    <li>
                        <p className="mt-0 mb-s">
                            <Link href="https://v9.baseweb.design/guides/understanding-overrides/" target="_blank">
                                More about overrides
                            </Link>
                        </p>
                    </li>
                    <li>
                        <p className="mt-0 mb-s">
                            <Link >More about CSS utilities</Link>
                        </p>
                    </li>
                </ul>
            </div>
            <div className={'p-m d-flex flex-grow-1'}>
                <Button
                    startEnhancer={() => <FileDownload color="currentColor" />}
                    endEnhancer={() => <Send color="currentColor" />}
                    isLoading={(loadingSpinnerContainer || loadingSpinner)}
                    className={showClass ? inputVal : ""}
                    text="Button"
                    theme="tertiary"
                    overrides={{
                        Root: root ? {
                            style: {
                                outline: `var(--epods--color-signal-warning-border) solid`,
                                backgroundColor: 'var(--epods--color-signal-warning-bg)'
                            }
                        } : {},
                        BaseButton: baseButton ? {
                            style: {
                                outline: `var(--epods--color-signal-warning-border) solid`,
                                backgroundColor: 'var(--epods--color-signal-warning-bg)'
                            }
                        } : {},
                        StartEnhancer: startEnhancer ? {
                            style: {
                                outline: `var(--epods--color-signal-warning-border) solid`,
                                backgroundColor: 'var(--epods--color-signal-warning-bg)'
                            }
                        } : {},
                        EndEnhancer: endEnhancer ? {
                            style: {
                                outline: `var(--epods--color-signal-warning-border) solid`,
                                backgroundColor: 'var(--epods--color-signal-warning-bg)'
                            }
                        } : {},
                        LoadingSpinnerContainer: loadingSpinnerContainer ? {
                            style: {
                                outline: `var(--epods--color-signal-warning-border) solid`,
                                backgroundColor: 'var(--epods--color-signal-warning-bg)'
                            }
                        } : {},
                        LoadingSpinner: loadingSpinner ? {
                            style: {
                                outline: `var(--epods--color-signal-warning-border) solid`,
                                backgroundColor: 'var(--epods--color-signal-warning-bg)'
                            }
                        } : {}
                    }}
                />
            </div>
            {showCode && <div className={'p-m d-flex flex-grow-2 bg-overlays text-inverted'} style={{ maxWidth: '500px' }}>
                <pre className=" w-100 h-100 scrollable-y m-0">
                    <div className="mr-l">
                        <code className="text-inverted text-small">
                            {`<Button
    className="${showClass ? inputVal : ""}"
    startEnhancer={() => <FileDownload />}
    endEnhancer={() => <Send />}
    theme="tertiary"
    `}
                            {(loadingSpinnerContainer || loadingSpinner) && `isLoading
    `}
                            {`text="Button"
    overrides={{
        `}

                            {root && `Root: {
            style: {
                outline: "var(--epods--color-signal-warning-border) solid",
                backgroundColor: 'var(--epods--color-signal-warning-bg)'
            }
        },
        `}
                            {baseButton && `BaseButton: {
            style: {
                outline: "var(--epods--color-signal-warning-border) solid",
                backgroundColor: 'var(--epods--color-signal-warning-bg)'
            }
        },
        `}
                            {startEnhancer && `StartEnhancer: {
            style: {
                outline: "var(--epods--color-signal-warning-border) solid",
                backgroundColor: 'var(--epods--color-signal-warning-bg)'
            }
        },
        `}
                            {endEnhancer && `EndEnhancer: {
            style: {
                outline: "var(--epods--color-signal-warning-border) solid",
                backgroundColor: 'var(--epods--color-signal-warning-bg)'
            }
        },
        `}
                            {loadingSpinnerContainer && `LoadingSpinnerContainer: {
            style: {
                outline: "var(--epods--color-signal-warning-border) solid",
                backgroundColor: 'var(--epods--color-signal-warning-bg)'
            }
        },
        `}
                            {loadingSpinner && ` LoadingSpinner: {
            style: {
                outline: "var(--epods--color-signal-warning-border) solid",
                backgroundColor: 'var(--epods--color-signal-warning-bg)'
            }
        }
    `}
                            {`}}
/>
`}
                        </code>
                    </div>
                </pre>
            </div>}
        </div >
    );
};

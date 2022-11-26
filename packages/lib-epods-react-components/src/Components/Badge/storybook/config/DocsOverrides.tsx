import React from "react";
import { ButtonGroup } from "../../../Button-group";
import { Button } from "../../../Button";
import { Checkbox } from "../../../Checkbox";
import { Toggle } from "../../../Toggle";
import { Link } from "../../../Link";
import { FileDownload } from "../../../../Icons/FileDownload";
import { Send } from "../../../../Icons/Send";

export const ButtonGroupOverrides = () => {
    const [showCode, setShowCode] = React.useState(true);
    const [root, setRoot] = React.useState(false);
    const [selected, setSelected] = React.useState<any>([0]);

    const onClickHandle = (_event: MouseEvent, index: number) => {
        if (index >= -1) {
            if (!selected.includes(index)) {
                setSelected([...selected, index]);
            } else {
                setSelected(selected.filter((value: any) => value !== index));
            }
        }
    };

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
                </div>
                <span className="hr mx-n-m" />
                <Toggle size="mini" labelPlacement="right" checked={showCode} onChange={() => setShowCode(!showCode)} >Show code</Toggle>
                <span className="hr mx-n-m" />
                <Link href="https://v9.baseweb.design/guides/understanding-overrides/" target="_blank">More about overrides</Link>
            </div>
            <div className={'p-m d-flex flex-grow-1'}>
                <div>
                    <ButtonGroup
                        mode='checkbox'
                        onClick={(_event: any, index: any) => onClickHandle(_event, index)}
                        selected={selected}
                        overrides={{
                            Root: root ? {
                                style: {
                                    outline: `var(--epods--color-signal-warning-border) solid`,
                                    backgroundColor: 'var(--epods--color-signal-warning-bg)'
                                }
                            } : {},
                        }}
                    >
                        <Button>Button</Button>
                        <Button iconBefore="mode_edit">Button</Button>
                        <Button iconAfter="mode_edit">Button</Button>
                        <Button iconBefore="mode_edit"></Button>
                    </ButtonGroup>
                </div>
            </div>
            {showCode && <div className={'p-m d-flex flex-grow-2 bg-overlays text-inverted'} style={{ maxWidth: '500px' }}>
                <pre className=" w-100 h-100 scrollable-y m-0">
                    <div className="mr-l">
                        <code className="text-inverted text-small">
                            {`<ButtonGroup
    mode='checkbox'
    onClick={(_event: any, index: any) => onClickHandle(_event, index)}
    selected={selected}
    overrides={{
        `}

                            {root && `Root: {
            style: {
                outline: "var(--epods--color-signal-warning-border) solid",
                backgroundColor: 'var(--epods--color-signal-warning-bg)'
            }
        },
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

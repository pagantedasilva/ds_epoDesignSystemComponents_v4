import React from "react";
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from "../../../../Utilities/utils/Storybook/Customs";
import { Avatar } from "../..";
import { FormControl } from "../../../Form-control";
import { Checkbox } from "../../../Checkbox";
import { Input } from "../../../Input";
import { Toggle } from "../../../Toggle";
import { Link } from "../../../Link";
import { FileDownload } from "../../../../Icons/FileDownload";
import { Send } from "../../../../Icons/Send";

export const AvatarOverrides = () => {
    const [showCode, setShowCode] = React.useState(true);
    const [showClass, setShowClass] = React.useState(false);
    const [inputVal, setInputVal] = React.useState("m-l bg-danger text-danger border border-danger shadow");

    const [root, setRoot] = React.useState(false);
    const [avatar, setAvatar] = React.useState(false);
    const [initials, setInitials] = React.useState(false);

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
                    <p className="mt-0"><Checkbox size="mini" labelPlacement="right" checked={avatar} onChange={() => setAvatar(!avatar)} >Avatar</Checkbox></p>
                    <p className="mt-0"><Checkbox size="mini" labelPlacement="right" checked={initials} onChange={() => setInitials(!initials)} >Initials</Checkbox></p>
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
                <Avatar
                    name="Manuel Calvo Catalán"
                    className={showClass ? inputVal : ""}
                    size="42px"
                    overrides={{
                        Root: root ? {
                            style: {
                                outline: `var(--epods--color-signal-warning-border) solid`,
                                backgroundColor: 'var(--epods--color-signal-warning-bg)'
                            }
                        } : {},
                        Avatar: avatar ? {
                            style: {
                                outline: `var(--epods--color-signal-warning-border) solid`,
                                backgroundColor: 'var(--epods--color-signal-warning-bg)'
                            }
                        } : {},
                        Initials: initials ? {
                            style: {
                                outline: `var(--epods--color-signal-warning-border) solid`,
                                backgroundColor: 'var(--epods--color-signal-warning-bg)'
                            }
                        } : {},
                    }}
                />
                <span className="mx-m">

                    <Avatar
                        src="https://picsum.photos/130"
                        size="42px"
                        name=""
                        className={showClass ? inputVal : ""}
                        overrides={{
                            Root: root ? {
                                style: {
                                    outline: `var(--epods--color-signal-warning-border) solid`,
                                    backgroundColor: 'var(--epods--color-signal-warning-bg)'
                                }
                            } : {},
                            Avatar: avatar ? {
                                style: {
                                    outline: `var(--epods--color-signal-warning-border) solid`,
                                    backgroundColor: 'var(--epods--color-signal-warning-bg)'
                                }
                            } : {},
                            Initials: initials ? {
                                style: {
                                    outline: `var(--epods--color-signal-warning-border) solid`,
                                    backgroundColor: 'var(--epods--color-signal-warning-bg)'
                                }
                            } : {},
                        }}
                    />
                </span>

            </div>
            {showCode && <div className={'p-m d-flex flex-grow-2 bg-overlays text-inverted'} style={{ maxWidth: '500px' }}>
                <pre className=" w-100 h-100 scrollable-y m-0">
                    <div className="mr-l">
                        <code className="text-inverted text-small">
                            {`<Avatar
    className="${showClass ? inputVal : ""}"
    size="42px"
    text="Manuel Calvo"
    overrides={{
        `}

                            {root && `Root: {
            style: {
                outline: "var(--epods--color-signal-warning-border) solid",
                backgroundColor: 'var(--epods--color-signal-warning-bg)'
            }
        },
        `}
                            {avatar && `Avatar: {
            style: {
                outline: "var(--epods--color-signal-warning-border) solid",
                backgroundColor: 'var(--epods--color-signal-warning-bg)'
            }
        },
        `}
                            {initials && ` Initials: {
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

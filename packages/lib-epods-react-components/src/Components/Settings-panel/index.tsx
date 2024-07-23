import React, { useState } from 'react';

import { Button } from '../Button';
import { Checkbox } from '../Checkbox';
import { PlaceholderComponent } from '../../Utilities/utils/Storybook/Customs';
import { Breadcrumbs } from '../Breadcrumbs';
import { DropdownButton } from '../Dropdown-button';
import { focusRingInset } from '../../Themes/base/focusRing';
import { Tooltip } from '../Tooltip';
import { settingPanelProps } from './types';

export const SettingsPanel = ({
    mainTitle = "Settings name",
    breadcrumbs,
    secondLevelList,
    secondaryTitle = "What setting control",
    settingsContent = <PlaceholderComponent />,
    showAutosave,
    onAutosaveClick,
    onResetSettings,
    onCancel,
    onSave,
    closeable,
    onClose
}: settingPanelProps) => {

    const [autosave, setAutosave] = useState(false);

    return (
        <div className="border border-light rounded py-m position-relative d-flex flex-column h-100"
            data-epo="settings-panel" style={{ cursor: 'default' }}>
            <div className="px-m flex-shrink-0">
                <h3 className="m-0 p-0" data-epo="settings-panel-title">{mainTitle}</h3>
                {breadcrumbs && <div data-epo="settings-panel-breadcrumbs">
                    <Breadcrumbs className="mt-s" items={breadcrumbs} />
                </div>
                }
            </div>
            <hr className="p-0 mx-0 my-m bg-transparent border-0 border-top border-light flex-shrink-0" />
            <div className="scrollable-y flex-grow-1">
                {secondLevelList &&
                    <>
                        <div className="px-m flex-shrink-0" data-epo="settings-panel-secondlevel-list">
                            {secondLevelList}
                        </div>
                        <hr className="p-0 mx-0 my-m bg-transparent border-0 border-top border-light flex-shrink-0" />
                    </>
                }
                <div className="px-m" data-epo="settings-panel-secondary-title">
                    <h4 className="m-0 mb-l p-0">{secondaryTitle}</h4>
                </div>
                {settingsContent && <div className="px-m mt-m" data-epo="settings-panel-content">
                    {settingsContent}
                </div>}
            </div>
            {(showAutosave || onResetSettings || onCancel || onSave) && <>
                <hr className="p-0 mx-0 my-m bg-transparent border-0 border-top border-light flex-shrink-0" />
                {showAutosave && <div className={`px-m flex-shrink-0 ${(onResetSettings || onCancel || onSave) && 'mb-l'}`} data-epo="settings-panel-autosave">
                    <Checkbox
                        checked={autosave}
                        onChange={(e: any) => {
                            setAutosave((current) => {
                                const newStatus = e.target.checked;
                                onAutosaveClick && onAutosaveClick(newStatus);
                                return newStatus;
                            });
                        }}>
                        <div className="d-flex align-items-center">
                            Autosave
                            <Tooltip content="Autosave settings on every change" >
                                <Button theme="minimal" size="mini" iconBefore="info"
                                    aria-label="autocomplete info"
                                    className="force-square-height-based ml-xs"
                                    overrides={{
                                        BaseButton: {
                                            style: {
                                                ':focus': focusRingInset
                                            }
                                        }
                                    }} />
                            </Tooltip>
                        </div>
                    </Checkbox>
                </div>}
                <div className="px-m d-flex justify-content-between flex-shrink-0">
                    <div>
                        {onResetSettings &&
                            <Button iconBefore="reset" size="compact" theme="tertiary"
                                data-epotest="settings-panel-reset"
                                onClick={(e) => { onResetSettings && onResetSettings(e) }}>
                                Reset settings
                            </Button>}
                    </div>
                    <div>
                        {onCancel && <Button className="mr-s" size="compact" theme="secondary"
                            data-epotest="settings-panel-cancel"
                            onClick={(e) => { onCancel && onCancel(e) }}>
                            Cancel
                        </Button>}
                        {onSave && <Button size="compact"
                            data-epotest="settings-panel-save"
                            onClick={(e) => { onSave && onSave(e) }}>
                            Save
                        </Button>}
                    </div>
                </div>
            </>}
            {closeable && <div className="position-absolute flex-shrink-0"
                data-epo="settings-panel-close"
                style={{
                    top: 'var(--epods--space-inset-m)',
                    right: 'var(--epods--space-inset-m)'
                }}>
                <Tooltip content="Close settings" >
                    <Button theme="minimal" size="mini" aria-label="close settings"
                        className="force-square-height-based" iconBefore="close"
                        onClick={(e) => { onClose && onClose(e) }}
                        overrides={{
                            BaseButton: {
                                style: {
                                    ':focus': focusRingInset
                                }
                            }
                        }} />
                </Tooltip>
            </div>}
        </div>
    );
};


export const Example = () => {
    const [isPopoverOpen, setPopoverOpen] = useState(false);
    const [isLevel, setLevel] = useState(1);

    const mainTitle = "Settings name";
    const breadcrumbs = [
        { label: '1st level', href: 'javascript:void(0)', onClick: () => { setLevel(1) } },
        { label: '2nd level' },
    ];
    const secondLevelList = <Button theme="minimal" className="w-100"
        onClick={() => { setLevel(2) }}
        size="compact" iconAfter="navigate_next"
        overrides={{
            BaseButton: {
                style: {
                    textAlign: 'left',
                    justifyContent: 'space-between',
                    borderWidth: '1px',
                    borderStyle: 'solid',
                    borderColor: 'transparent',
                    ':hover': {
                        borderColor: 'var(--epods--color-border)'
                    },
                    ':focus': focusRingInset
                }
            }
        }}>
        Go to 2th level
    </Button>;
    const secondaryTitle = "What setting control";
    const settingsContent = <PlaceholderComponent info={(isLevel == 2)} />;
    const showAutosave = true;
    const onAutosaveClick = (value) => { alert("On autosave click: " + value.toString()) };
    const onResetSettings = (e) => { alert("Reset settings") };
    const onCancel = (e) => { setPopoverOpen(false) };
    const onSave = (e) => { setPopoverOpen(false) };
    const closeable = true;
    const onClose = (e) => { setPopoverOpen(false) };

    return (
        <DropdownButton
            isPopoverOpen={isPopoverOpen}
            icon="settings"
            aria-label="edit"
            styleListContainer={{
                width: '300px',
            }}
            onOpenCallback={() => { setPopoverOpen(true) }}
            onClose={() => { setPopoverOpen(false) }}
            nestedComponent={<SettingsPanel
                mainTitle={mainTitle}
                breadcrumbs={(isLevel == 2) ? breadcrumbs : undefined}
                secondLevelList={(isLevel == 1) ? secondLevelList : undefined}
                secondaryTitle={secondaryTitle}
                settingsContent={settingsContent}
                showAutosave={(isLevel == 2)}
                onAutosaveClick={isLevel == 2 ? onAutosaveClick : undefined}
                onResetSettings={isLevel == 2 ? onResetSettings : undefined}
                onCancel={onCancel}
                onSave={onSave}
                closeable={closeable}
                onClose={onClose}
            />}
        />
    );
};
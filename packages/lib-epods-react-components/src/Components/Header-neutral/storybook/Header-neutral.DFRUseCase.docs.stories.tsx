import React from 'react';

import { HeaderNeutral, HeaderNeutralProps, HeaderDivider } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { argTypes } from './config/argTypes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { MIcon } from '../../Icon';
import { FileNumberInput } from '../../File-number-input';
import { Button } from '../../Button';
import { EqualizeViewers } from '@epo/epods-svg-icons/lib/Icons/EqualizeViewers';
import { ApplicationNumber } from '../../Application-number';
import { DropdownButton } from '../../Dropdown-button';
import { Badge } from '../../Badge';
import { useStyletron } from '../../../Themes';

import './DFR.scss';
import { ApplicationNumberSampleContextMenu, ApplicationNumberWithMenu } from '../../Application-number/storybook/ApplicationNumber.drupal.stories';

export default {
  title: 'EPO/HeaderNeutral/Variants',
  component: HeaderNeutral,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/y4uuRPB9gh8v8qxIVKr8Mt/branch/GHxUERk9wdzzukVJtyddH4/UI-kit-3.1---Next-(BETA)?type=design&node-id=5668-11578&mode=design&t=6gf4OP4Q5tpEieDX-0', // <-- paste here!
    },
  },
};

export const DFRUseCase = ({ ...args }: HeaderNeutralProps) => {
  const [isFamilyCCDOpen, setIsFamilyCCDOpen] = React.useState(false);
  const [isOCROpen, setIsOCROpen] = React.useState(false);
  const [isTOCOpen, setIsTOCOpen] = React.useState(false);
  const [isRightLayoutDisplayed, setIsRightLayoutDisplayed] = React.useState(true);
  const [isLeftLayoutDisplayed, setIsLeftLayoutDisplayed] = React.useState(true);

  const [isSettingsEnabled, setIsSettingsEnabled] = React.useState(true);
  const [isAppSwitcherEnabled, setIsAppSwitcherEnabled] = React.useState(true);
  const [css]: any = useStyletron();

  const leftLayout = (
    <div className="d-flex align-items-center">
      <ApplicationNumber
        number="EP20177698"
        procedureType="EP"
        contextMenu={<ApplicationNumberSampleContextMenu applicationNumber='EP20177698' dossierNumber="EP20177698" aria-label="More actions" />}
      />
      <HeaderDivider />
    </div>
  );

  const dossiers = ['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899'];
  const items = [
    {
      id: 1,
      label: 'OCR',
      callback: () => {
        setIsOCROpen(!isOCROpen);
        console.log('OCR dropdown called');
      },
    },
    { id: 2, label: 'Family CCD', callback: () => setIsFamilyCCDOpen(!isFamilyCCDOpen) },
  ];
  const rightLayout = (
    <>
      <div
        data-epo="epo-header-neutral-demo-dfr"
        className={css({ display: 'var(--epods--right-layout-dropdown-button-display)' })}
      >
        <DropdownButton
          size={args.size}
          icon="more_horiz"
          iconChevron=""
          theme="tertiary"
          styleListContainer={{
            width: '300px',
          }}
          onItemSelect={({ item }: any) => {
            console.log(item);
            if (item.callback) {
              item.callback();
            }
          }}
          items={items}
        >
          <Badge theme="green" className="ml-xs" size={args.size}>
            {items.length}
          </Badge>
        </DropdownButton>
      </div>
      <div
        data-epo="epo-header-neutral-demo-dfr"
        className={css({ display: 'var(--epods--right-layout-container-button-display)' })}
      >
        <Button
          theme="toggle"
          isSelected={isOCROpen}
          onClick={() => {
            setIsOCROpen(!isOCROpen);
          }}
          iconBefore="reports_statistics"
          style={{
            marginRight: 'var(--epods--space-inset-s2)',
            textWrap: 'nowrap',
          }}
          size={args.size}
          aria-label="OCR"
        >
          OCR
        </Button>
        <Button
          theme="toggle"
          isSelected={isFamilyCCDOpen}
          style={{
            textWrap: 'nowrap',
          }}
          onClick={() => {
            console.log('Family CCD panel open');
            setIsFamilyCCDOpen(!isFamilyCCDOpen);
          }}
          size={args.size}
          aria-label="Family CCD"
        >
          Family CCD
        </Button>
      </div>
      <HeaderDivider />
      <FileNumberInput
        dossiers={dossiers}
        inputPlaceholder="Enter file number"
        actionButtonTooltip="Open"
        arialLabel="Enter file number"
        onItemSelect={(item) => console.log('item selected', item)}
        onInputSelect={(value) => console.log('input selected', value)}
        onButtonClick={(value) => console.log('button clicked', value)}
        size={args.size}
      />
      <HeaderDivider />
    </>
  );

  return (
    <>
      <HeaderNeutral
        {...args}
        tooltipProductLogo={'Digital File Repository'}
        showProductLogoTooltipWhenViewportWidthHas={900}
        productLogo
        productLogoContainer={<MIcon icon="toolbar_position_top" size="var(--epods--icon-medium)" />}
        productName="Digital file repository"
        enableAppSwitcher={isAppSwitcherEnabled}
        enableSettings={isSettingsEnabled}
        settingsTitle="Settings"
        appSwitcherTitle="Apps and services"
        onClickEnableSettings={(event) => console.log('Settings was clicked')}
        settingsContainer={({ close }) => {
          return (
            <div>
              <div className="h-100">Content of settings</div>
              <div>
                <hr className="p-0 mx-0 my-m bg-transparent border-0 border-top border-light flex-shrink-0" />
                <div className="px-m d-flex justify-content-end">
                  <div>
                    <Button onClick={() => close()}>Apply</Button>
                  </div>
                </div>
              </div>
            </div>
          );
        }}
        helpContainer={({ close }) => {
          return (
            <div>
              <hr className="p-0 mx-0 my-m bg-transparent border-0 border-top border-light flex-shrink-0" />
              <div className="px-m d-flex justify-content-end">
                <div>
                  <Button onClick={() => close()}>Close</Button>
                </div>
              </div>
            </div>
          );
        }}
        leftLayoutClassname={css({ width: '50%', display: 'flex' })}
        leftLayout={isLeftLayoutDisplayed ? leftLayout : null}
        rightLayoutClassname={css({ width: '50%', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' })}
        rightLayout={isRightLayoutDisplayed ? rightLayout : null}
      />
      <div>
        <p className="text-bold">Status</p>
        <p>Family CCD is {isFamilyCCDOpen ? 'open' : 'closed'}</p>
        <p>OCR panel is {isOCROpen ? 'open' : 'closed'}</p>
        <p className="text-bold">Change the state show/hide Header elements</p>
        <div>
          <Button
            theme="toggle"
            isSelected={isLeftLayoutDisplayed}
            onClick={() => {
              setIsLeftLayoutDisplayed(!isLeftLayoutDisplayed);
            }}
            iconBefore={isLeftLayoutDisplayed ? 'visibility_off' : 'visibility'}
            style={{
              marginRight: 'var(--epods--space-inset-m)',
            }}
          >
            {isLeftLayoutDisplayed ? 'Hide Left Layout' : 'Show Left Layout'}
          </Button>
          <Button
            theme="toggle"
            isSelected={isRightLayoutDisplayed}
            onClick={() => {
              setIsRightLayoutDisplayed(!isRightLayoutDisplayed);
            }}
            iconBefore={isSettingsEnabled ? 'visibility_off' : 'visibility'}
            style={{
              marginRight: 'var(--epods--space-inset-m)',
            }}
          >
            {isRightLayoutDisplayed ? 'Hide Right Layout' : 'Show Right Layout'}
          </Button>
        </div>
        <hr></hr>
        <div>
          <Button
            theme="toggle"
            isSelected={isSettingsEnabled}
            onClick={() => {
              setIsSettingsEnabled(!isSettingsEnabled);
            }}
            iconBefore={isSettingsEnabled ? 'visibility_off' : 'visibility'}
            style={{
              marginRight: 'var(--epods--space-inset-m)',
            }}
          >
            {isSettingsEnabled ? 'Hide Settings button' : 'Show Settings button'}
          </Button>
          <Button
            theme="toggle"
            isSelected={isAppSwitcherEnabled}
            onClick={() => {
              setIsAppSwitcherEnabled(!isAppSwitcherEnabled);
            }}
            iconBefore={isAppSwitcherEnabled ? 'visibility_off' : 'visibility'}
            style={{
              marginRight: 'var(--epods--space-inset-m)',
            }}
          >
            {isAppSwitcherEnabled ? 'Hide App switcher button' : 'Show App switcher button'}
          </Button>
        </div>
      </div>
    </>
  );
};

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
import { Tooltip } from '../../Tooltip';
import { ActiveSideCanvas } from '../types';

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

export const OnlyExtraUtilitiesButtonUseCase = ({ ...args }: HeaderNeutralProps) => {
  const [isFamilyCCDOpen, setIsFamilyCCDOpen] = React.useState(false);
  const [isOCROpen, setIsOCROpen] = React.useState(false);
  const [isTOCOpen, setIsTOCOpen] = React.useState(false);
  const [css]: any = useStyletron();
  const MARGIN_RIGHT_S2 = 'var(--epods--space-inset-s2)';

  const [isSearchActive, setIsSearchActive] = React.useState(false);
  const [isEditFileActive, setIsEditFileActive] = React.useState(false);

  const onClickSearch = () => {
    console.log('Click on search active');
    setIsSearchActive(!isSearchActive);
  };

  const onClickEditFile = () => {
    console.log('Click on file edit');
    setIsEditFileActive(!isEditFileActive);
  };

  const extraButtons = [
    {
      label: 'Edit',
      icon: 'mode_edit',
      onClickCallback: onClickSearch,
      type: ActiveSideCanvas.EXTERNAL,
      dataMatomoId: 'search',
      matomoId: 'ds-header-extra-utilities-button-1',
      isActive: () => isSearchActive,
    },
    {
      label: 'Edit outline file',
      icon: 'file_document_edit_outline',
      onClickCallback: onClickEditFile,
      type: ActiveSideCanvas.EXTERNAL,
      dataMatomoId: 'file document edit outline',
      matomoId: 'ds-header-extra-utilities-button-2',
      isActive: () => isEditFileActive,
    },
  ];

  const leftLayout = (
    <div className="d-flex align-items-center">
      <ApplicationNumber
        size={args.size}
        number="EP20177698"
        procedureType="EP"
        contextMenu={
          <Tooltip content="More actions">
            <Button className="ml-s" theme="toggle" iconBefore="more_vert" aria-label="More actions" size={args.size} />
          </Tooltip>
        }
      />
      <HeaderDivider />
      <Button
        theme="toggle"
        isSelected={isTOCOpen}
        onClick={() => {
          setIsTOCOpen(!isTOCOpen);
        }}
        style={{
          marginRight: MARGIN_RIGHT_S2,
          textWrap: 'nowrap',
        }}
        size={args.size}
      >
        TOC / UA /CD
      </Button>
      <Button
        theme="toggle"
        style={{
          marginRight: MARGIN_RIGHT_S2,
        }}
        endEnhancer={<EqualizeViewers size="small" />}
        aria-label="equalise_viewers"
        onClick={() => {
          console.log('Equalise viewers');
        }}
        size={args.size}
      />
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
            marginRight: MARGIN_RIGHT_S2,
            textWrap: 'nowrap',
          }}
          size={args.size}
        >
          OCR
        </Button>
        <Button
          theme="toggle"
          style={{
            textWrap: 'nowrap',
          }}
          isSelected={isFamilyCCDOpen}
          onClick={() => {
            console.log('Family CCD panel open');
            setIsFamilyCCDOpen(!isFamilyCCDOpen);
          }}
          size={args.size}
        >
          Family CCD
        </Button>
      </div>
      <HeaderDivider />
      <FileNumberInput
        autofocus
        dossiers={dossiers}
        inputPlaceholder="Enter file number"
        actionButtonTooltip="Open"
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
        tooltipProductLogo="Digital file repository"
        productLogo
        productLogoContainer={<MIcon icon="toolbar_position_top" size="medium" />}
        productName="Digital file repository"
        leftLayoutClassname={css({ width: '50%', display: 'flex' })}
        leftLayout={leftLayout}
        rightLayoutClassname={css({
          width: '50%',
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
        })}
        rightLayout={rightLayout}
        extraUtilityActions={extraButtons}
      />
    </>
  );
};

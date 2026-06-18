import React from 'react';
import { ApplicationNumber } from '../index';
import { FormControl } from '../../Form-control';
import { Select } from '../../Select';
import { Value } from '../../Select/types';
import { useState } from 'react';
import { useStyletron } from '../../../Themes';
import { TContextMenuItems, TPhaseTypes, TProcedureTypes } from '../types';
import { PLACEMENT } from 'baseui/popover';
import { Button } from '../../Button';
import { MIcon } from '../../Icon';
import { StatefulPopover } from '../../Popover';
import { List } from '../../List';
import { MoreVert } from '@epo/epods-svg-icons/lib/Icons/MoreVert';
import { LayerTooltip } from '../../Layer';

export default {
  title: 'Information/ApplicationNumber',
  component: ApplicationNumber,
  argTypes: {
    language: { table: { category: 'Layout' } },
    phase: { table: { category: 'Layout' } },
    number: { table: { category: 'Layout' } },
    dossierNumber: { table: { category: 'Layout' } },
    contextMenu: { table: { category: 'Layout' } },
  },
  parameters: {
    epo: 'drupal-playground',
    actions: {},
    docs: {
      description: {
        component: '',
      },
    },
  },
};

type PhaseOption = { label: string; id: TPhaseTypes };
type AppNumberOption = { label: string; id: string; number: string; procedureType: TProcedureTypes };

const handleSelectChange = <T extends { id?: string | number }>(
  value: Value,
  options: readonly T[],
  setValue: (next: T[]) => void
) => {
  const selected = options.find((option) => option.id === value[0]?.id);
  if (selected) setValue([selected]);
};

const phaseOptions: PhaseOption[] = [
  { label: 'Search', id: 'search' },
  { label: 'Examination', id: 'examination' },
  { label: 'Opposition', id: 'opposition' },
  { label: 'Appeal', id: 'appeal' },
  { label: 'Post grant', id: 'post grant' },
  { label: 'Intake', id: 'intake' },
  { label: 'Receiving Section/Office', id: 'receiving section office' },
  { label: 'Default', id: 'default' },
];

const applicationNumberOptions: AppNumberOption[] = [
  { id: 'PCT', procedureType: 'PCT', label: 'PCT 1234 567 89', number: 'PCT 1234 567 89' },
  { id: 'ep', procedureType: 'EP', label: 'EP 1234 567 89', number: 'EP 1234 567 89' },
  { id: 'ns_bo', procedureType: 'NS_BO', label: 'BO 1234 567 89', number: 'BO 1234 567 89' },
  { id: 'ns_fa', procedureType: 'NS_FA', label: 'FA 1234 567 89', number: 'FA 1234 567 89' },
  { id: 'ns_fs', procedureType: 'NS_FS', label: 'FS 1234 567 89', number: 'FS 1234 567 89' },
  { id: 'ns_go', procedureType: 'NS_GO', label: 'GO 1234 567 89', number: 'GO 1234 567 89' },
  { id: 'ns_ro', procedureType: 'NS_RO', label: 'RO 1234 567 89', number: 'RO 1234 567 89' },
  { id: 'ns_co', procedureType: 'NS_CO', label: 'CO 1234 567 89', number: 'CO 1234 567 89' },
  { id: 'ns_io', procedureType: 'NS_IO', label: 'IO 1234 567 89', number: 'IO 1234 567 89' },
  { id: 'ns_mo', procedureType: 'NS_MO', label: 'MO 1234 567 89', number: 'MO 1234 567 89' },
  { id: 'ns_sn', procedureType: 'NS_SN', label: 'SN 1234 567 89', number: 'SN 1234 567 89' },
  { id: 'ns_lt', procedureType: 'NS_LT', label: 'LT 1234 567 89', number: 'LT 1234 567 89' },
  { id: 'ns_no', procedureType: 'NS_NO', label: 'NO 1234 567 89', number: 'NO 1234 567 89' },
  { id: 'ns_to', procedureType: 'NS_TO', label: 'TO 1234 567 89', number: 'TO 1234 567 89' },
  { id: 'ns_default', procedureType: 'NS_default', label: ' 1234 567 89 - default', number: ' 1234 567 89 - default' },
  { id: 'Invalid', procedureType: 'NS_default', label: ' 1234 567 89 - missing', number: ' 1234 567 89 - missing' },
];

export const Basic = () => {
  const [phaseValue, setPhaseValue] = useState<PhaseOption[]>([{ label: 'Search', id: 'search' }]);
  const [appNumberValue, setAppNumberValue] = useState<AppNumberOption[]>([
    { label: 'PCT 1234 567 89', id: 'PCT', number: 'PCT 1234 567 89', procedureType: 'PCT' },
  ]);
  const [css] = useStyletron();

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the phase" label={<>Phase</>} className="mr-s">
          <Select
            className={css({
              width: '300px',
            })}
            id="epo-dropdown-82728"
            value={phaseValue}
            onChange={(params) => handleSelectChange(params.value, phaseOptions, setPhaseValue)}
            options={phaseOptions}
            clearable={false}
          />
        </FormControl>
        <FormControl caption="Select the application number" label={<>Application number</>}>
          <Select
            className={css({ width: '300px' })}
            id="epo-dropdown-82729"
            value={appNumberValue}
            onChange={(params) => handleSelectChange(params.value, applicationNumberOptions, setAppNumberValue)}
            options={applicationNumberOptions}
            clearable={false}
          />
        </FormControl>
      </div>
      <div className="mt-l">
        <ApplicationNumber
          phase={phaseValue[0].id}
          number={appNumberValue[0].number}
          procedureType={appNumberValue[0].procedureType}
        />
      </div>
    </div>
  );
};

export const ApplicationNumberWithoutPhase = () => {
  const [appNumberValue, setAppNumberValue] = useState<AppNumberOption[]>([
    { label: 'PCT 1234 567 89', id: 'PCT', number: 'PCT 1234 567 89', procedureType: 'PCT' },
  ]);
  const [css] = useStyletron();

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the application number" label={<>Application number</>}>
          <Select
            className={css({ width: '300px' })}
            id="epo-dropdown-82729"
            value={appNumberValue}
            onChange={(params) => handleSelectChange(params.value, applicationNumberOptions, setAppNumberValue)}
            options={applicationNumberOptions}
            clearable={false}
          />
        </FormControl>
      </div>
      <div className="mt-l">
        <ApplicationNumber number={appNumberValue[0].number} procedureType={appNumberValue[0].procedureType} />
      </div>
    </div>
  );
};

export const DisplayDossierNumber = () => {
  const [phaseValue, setPhaseValue] = useState<PhaseOption[]>([{ label: 'Search', id: 'search' }]);
  const [appNumberValue, setAppNumberValue] = useState<AppNumberOption[]>([
    { label: 'PCT 1234 567 89', id: 'PCT', number: '1234 567 89', procedureType: 'PCT' },
  ]);
  const [css] = useStyletron();

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the phase" label={<>Phase</>} className="mr-s">
          <Select
            className={css({ width: '300px', marginRight: '20px' })}
            id="epo-dropdown-82728"
            value={phaseValue}
            onChange={(params) => handleSelectChange(params.value, phaseOptions, setPhaseValue)}
            options={phaseOptions}
          />
        </FormControl>
        <FormControl caption="Select the application number" label={<>Application number</>}>
          <Select
            className={css({ width: '300px' })}
            id="epo-dropdown-82729"
            value={appNumberValue}
            onChange={(params) => handleSelectChange(params.value, applicationNumberOptions, setAppNumberValue)}
            options={applicationNumberOptions}
          />
        </FormControl>
      </div>
      <div className="mt-l">
        <ApplicationNumber
          phase={phaseValue[0].id}
          number={appNumberValue[0].number}
          procedureType={appNumberValue[0].procedureType}
          dossierNumber="SA 154 38987"
          formatApplicationNumberBeforeCopyCallback={(value) => value.replace(/\s/g, '')}
          formatDossierNumberBeforeCopyCallback={(value) => value.replace(/\s/g, '')}
        />
      </div>
    </div>
  );
};

const ListItemStyle = ({ $isHighlighted, $disabled }: { $isHighlighted: boolean; $disabled: boolean }) => {
  return {
    color: $disabled ? 'var(--epods--color-grey-600)' : 'var(--epods--color-grey-950)',
    marginLeft: '4px',
    marginRight: '4px',
    backgroundColor: $isHighlighted && !$disabled ? 'var(--epods--color-blue-50)' : 'none',
    borderRadius: $disabled ? 0 : 'var(--epods--border-radius)',
    border: 'var(--epods--border-width) solid transparent',
    borderBottom: $disabled
      ? 'var(--epods--border-width) solid var(--epods--color-grey-600)'
      : 'var(--epods--border-width) solid var(--epods--color-grey-0)',
    ':hover': {
      border: $disabled ? 'var(--epods--border-width) solid transparent' : '1px solid var(--epods--color-grey-950)',
      backgroundColor: 'transparent',
    },
  };
};

const SampleMenu = (props) => {
  const [css] = useStyletron();

  return (
    <List
      styleListContainer={{
        width: '248px',
        boxShadow: '0 0 0 transparent',
      }}
      onItemSelect={(item) => {
        props.onItemSelect(item);
        props.close();
      }}
      items={props.items}
      overrides={{
        List: {
          style: {
            width: '248px',
          },
        },
        Option: {
          props: {
            getItemLabel: (item: any) => {
              const flexJustifyItems = item.iconAfter ? ' justify-content-between' : '';

              return (
                <div
                  className={`d-flex align-items-center ${flexJustifyItems} ${css({
                    color: 'var(--epods--color-text-primary)',
                  })}`}
                >
                  {item.iconBefore && (
                    <MIcon
                      icon={item.iconBefore}
                      size="var(--epods--icon-size-small)"
                      color="var(--epods--color-text-primary)"
                      title={item.icon}
                      className={css({ paddingRight: 'var(--epods--space-inset-s)' })}
                    />
                  )}
                  {item.label}
                  {item.iconAfter && (
                    <MIcon
                      icon={item.iconAfter}
                      size="var(--epods--icon-size-small)"
                      color="var(--epods--color-text-primary)"
                      title={item.icon}
                      className={css({ paddingRight: 'var(--epods--space-inset-s)' })}
                    />
                  )}
                </div>
              );
            },
            overrides: {
              ListItem: {
                style: ListItemStyle,
              },
            },
          },
        },
      }}
    />
  );
};

const SamplePopover = (props: { items: TContextMenuItems[]; applicationNumber: string; dossierNumber: string }) => {
  const onItemSelect = (parameter: any) => {
    if (parameter.item.label.toLowerCase().includes('copy')) {
      const copyValues = [
        {
          isValid: parameter.item.label.toLowerCase().includes('application number'),
          value: props.applicationNumber,
        },
        {
          isValid: parameter.item.label.toLowerCase().includes('dossier'),
          value: props.dossierNumber,
        },
      ];

      const foundItem = copyValues.find((item) => item.isValid);

      if (foundItem?.value) {
        navigator.clipboard.writeText(foundItem.value);
      }
    }
  };
  const ref = React.useRef(null);

  return (
    <StatefulPopover
      focusLock
      placement={PLACEMENT.bottomLeft}
      size="auto"
      content={({ close }) => <SampleMenu items={props.items} onItemSelect={onItemSelect} close={close} />}
      mountNode={ref.current || undefined}
    >
      <>
        <LayerTooltip
          placement="auto"
          triggerType="hover"
          mouseTooltipLifetime={1000}
          mouseTooltipDelay={500}
          content="More actions"
        >
          <Button
            aria-label="More actions"
            className="ml-s h-auto p-xs"
            theme="tertiary"
            endEnhancer={() => <MoreVert size="small" title="Open menu" />}
          />
        </LayerTooltip>
        <span ref={ref}></span>
      </>
    </StatefulPopover>
  );
};

export const ApplicationNumberSampleContextMenu = ({ applicationNumber, dossierNumber }) => {
  const menuItems = [
    { label: 'Copy application number', iconBefore: 'content_copy' },
    { label: 'Copy dossier number', iconBefore: 'content_copy' },
    { label: 'Share with...', iconBefore: 'share' },
    { label: 'Open in:', disabled: true },
    { label: 'DI+', iconAfter: 'launch', href: '//www.example.com/apple' },
    { label: 'Phoenix', iconAfter: 'launch', href: '//www.example.com/apple' },
    { label: 'Muse', iconAfter: 'launch', href: '//www.example.com/apple' },
  ];

  return <SamplePopover items={menuItems} applicationNumber={applicationNumber} dossierNumber={dossierNumber} />;
};

export const ApplicationNumberWithMenu = () => {
  const [phaseValue, setPhaseValue] = useState<PhaseOption[]>([{ label: 'Search', id: 'search' }]);
  const [appNumberValue, setAppNumberValue] = useState<AppNumberOption[]>([
    { label: 'PCT 1234 567 89', id: 'PCT', number: '1234 567 89', procedureType: 'PCT' },
  ]);
  const [css] = useStyletron();

  const menuItems = [
    { label: 'Copy application number', iconBefore: 'content_copy' },
    { label: 'Copy dossier number', iconBefore: 'content_copy' },
    { label: 'Share with...', iconBefore: 'share' },
    { label: 'Open in:', disabled: true },
    { label: 'DI+', iconAfter: 'launch', href: '//www.example.com/apple' },
    { label: 'Phoenix', iconAfter: 'launch', href: '//www.example.com/apple' },
    { label: 'Muse', iconAfter: 'launch', href: '//www.example.com/apple' },
  ];
  const dossierNumber = 'SA 154 38987';

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the phase" label={<>Phase</>} className="mr-s">
          <Select
            className={css({ width: '300px', marginRight: '20px' })}
            id="epo-dropdown-82728"
            value={phaseValue}
            onChange={(params) => handleSelectChange(params.value, phaseOptions, setPhaseValue)}
            options={phaseOptions}
            clearable={false}
          />
        </FormControl>
        <FormControl caption="Select the application number" label={<>Application number</>}>
          <Select
            className={css({ width: '300px' })}
            id="epo-dropdown-82729"
            value={appNumberValue}
            onChange={(params) => handleSelectChange(params.value, applicationNumberOptions, setAppNumberValue)}
            options={applicationNumberOptions}
            clearable={false}
          />
        </FormControl>
      </div>
      <div className="mt-l align-self-start">
        <ApplicationNumber
          phase={phaseValue[0].id}
          number={appNumberValue[0].number}
          procedureType={appNumberValue[0].procedureType}
          dossierNumber="SA 154 38987"
          formatApplicationNumberBeforeCopyCallback={(value) => value.replace(/\s/g, '')}
          formatDossierNumberBeforeCopyCallback={(value) => value.replace(/\s/g, '')}
          contextMenu={
            <ApplicationNumberSampleContextMenu
              dossierNumber="SA 154 38987"
              applicationNumber={appNumberValue[0].number}
            />
          }
        />
      </div>
    </div>
  );
};

export const ApplicationNumberCallbacks = () => {
  const [phaseValue, setPhaseValue] = useState<PhaseOption[]>([{ label: 'Search', id: 'search' }]);
  const [appNumberValue, setAppNumberValue] = useState<AppNumberOption[]>([
    { label: 'PCT 1234 567 89', id: 'PCT', number: '1234 567 89', procedureType: 'PCT' },
  ]);
  const [css] = useStyletron();

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the phase" label={<>Phase</>} className="mr-s">
          <Select
            className={css({ width: '300px', marginRight: '20px' })}
            id="epo-dropdown-82728"
            value={phaseValue}
            onChange={(params) => handleSelectChange(params.value, phaseOptions, setPhaseValue)}
            options={phaseOptions}
            clearable={false}
          />
        </FormControl>
        <FormControl caption="Select the application number" label={<>Application number</>}>
          <Select
            className={css({ width: '300px' })}
            id="epo-dropdown-82729"
            value={appNumberValue}
            onChange={(params) => handleSelectChange(params.value, applicationNumberOptions, setAppNumberValue)}
            options={applicationNumberOptions}
            clearable={false}
          />
        </FormControl>
      </div>
      <div className="mt-l">
        <ApplicationNumber
          phase={phaseValue[0].id}
          number={appNumberValue[0].number}
          procedureType={appNumberValue[0].procedureType}
          dossierNumber="SA 154 38987"
          applicationNumberCopyCallback={(value) => console.log('Application number copied value', value)}
          dossierNumberCopyCallback={(value) => console.log('Application number - Dossier number copied value', value)}
        />
      </div>
    </div>
  );
};

export const ApplyCustomFormatValueBeforeCopy = () => {
  const [phaseValue, setPhaseValue] = useState<PhaseOption[]>([{ label: 'Search', id: 'search' }]);
  const [appNumberValue, setAppNumberValue] = useState<AppNumberOption[]>([
    { label: 'PCT 1234 567 89', id: 'PCT', number: '1234 567 89', procedureType: 'PCT' },
  ]);
  const [css] = useStyletron();

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the phase" label={<>Phase</>} className="mr-s">
          <Select
            className={css({ width: '300px', marginRight: '20px' })}
            id="epo-dropdown-82728"
            value={phaseValue}
            onChange={(params) => handleSelectChange(params.value, phaseOptions, setPhaseValue)}
            options={phaseOptions}
            clearable={false}
          />
        </FormControl>
        <FormControl caption="Select the application number" label={<>Application number</>}>
          <Select
            className={css({ width: '300px' })}
            id="epo-dropdown-82729"
            value={appNumberValue}
            onChange={(params) => handleSelectChange(params.value, applicationNumberOptions, setAppNumberValue)}
            options={applicationNumberOptions}
            clearable={false}
          />
        </FormControl>
      </div>
      <div className="ml-l p-m d-flex justify-content-center align-items-center">
        <ApplicationNumber
          phase={phaseValue[0].id}
          number={appNumberValue[0].number}
          procedureType={appNumberValue[0].procedureType}
          dossierNumber="SA 154 38987"
          formatApplicationNumberBeforeCopyCallback={(value) => value.replace(/\s/g, '')}
          formatDossierNumberBeforeCopyCallback={(value) => value.replace(/\s/g, '')}
        />
      </div>
    </div>
  );
};

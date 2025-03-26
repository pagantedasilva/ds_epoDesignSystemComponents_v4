import React from 'react';
import { ApplicationNumber } from '../index';
import { FormControl } from '../../Form-control';
import { Dropdown } from '../../Dropdown';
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

const phaseOptions = [
  { label: 'Search', id: 'search' },
  { label: 'Examination', id: 'examination' },
  { label: 'Opposition', id: 'opposition' },
  { label: 'Appeal', id: 'appeal' },
  { label: 'Post grant', id: 'post grant' },
  { label: 'Intake', id: 'intake' },
  { label: 'Receiving Section/Office', id: 'receiving section office' },
  { label: 'Default', id: 'default' },
];

const getApplicationNumberOptions = () => {
  const appNumbers = [
    { number: '1234 567 89', procedureType: 'PCT', id: 'PCT' },
    { number: '1234 567 89', procedureType: 'EP', id: 'ep' },
    { number: '1234 567 89', procedureType: 'BO', id: 'ns_bo' },
    { number: '1234 567 89', procedureType: 'FA', id: 'ns_fa' },
    { number: '1234 567 89', procedureType: 'FS', id: 'ns_fs' },
    { number: '1234 567 89', procedureType: 'GO', id: 'ns_go' },
    { number: '1234 567 89', procedureType: 'RO', id: 'ns_ro' },
    { number: '1234 567 89', procedureType: 'CO', id: 'ns_co' },
    { number: '1234 567 89', procedureType: 'IO', id: 'ns_io' },
    { number: '1234 567 89', procedureType: 'MO', id: 'ns_mo' },
    { number: '1234 567 89', procedureType: 'SN', id: 'ns_sn' },
    { number: '1234 567 89', procedureType: 'LT', id: 'ns_lt' },
    { number: '1234 567 89', procedureType: 'NO', id: 'ns_no' },
    { number: '1234 567 89', procedureType: 'TO', id: 'ns_to' },
    { number: '1234 567 89 - default', procedureType: '', id: 'ns_default' },
    { number: '1234 567 89 - missing', procedureType: '', id: 'Invalid' },
  ];

  return appNumbers.map(
    ({ number, procedureType, ...rest }: { id: string; procedureType: string; number: string }) => ({
      label: `${procedureType} ${number}`,
      number: `${procedureType} ${number}`,
      ...rest,
    })
  );
};

export const Basic = () => {
  const [phaseValue, setPhaseValue] = useState<{ label: string; id: TPhaseTypes }[]>([
    { label: 'Search', id: 'search' },
  ]);
  const [appNumberValue, setAppNumberValue] = useState<
    { label: string; id: TProcedureTypes; number: string; procedureType: string }[]
  >([{ label: 'PCT 1234 567 89', id: 'PCT', number: 'PCT 1234 567 89', procedureType: 'PCT' }]);
  const [css] = useStyletron();

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the phase" label={<>Phase</>} className="mr-s">
          <Dropdown
            className={css({
              width: '300px'
            })}
            id="epo-dropdown-82728"
            value={phaseValue}
            onChange={(params) => setPhaseValue(params.value)}
            options={phaseOptions}
            clearable={false}
          />
        </FormControl>
        <FormControl caption="Select the application number" label={<>Application number</>}>
          <Dropdown
            className={css({ width: '300px' })}
            id="epo-dropdown-82729"
            value={appNumberValue}
            onChange={(params) => setAppNumberValue(params.value)}
            options={getApplicationNumberOptions()}
            clearable={false}
          />
        </FormControl>
      </div>
      <div className="mt-l">
        <ApplicationNumber
          phase={phaseValue[0].id}
          number={appNumberValue[0].number}
          procedureType={appNumberValue[0].id}
        />
      </div>
    </div>
  );
};

export const ApplicationNumberWithoutPhase = () => {
  const [appNumberValue, setAppNumberValue] = useState<
    { label: string; id: TProcedureTypes; number: string; procedureType: string }[]
  >([{ label: 'PCT 1234 567 89', id: 'PCT', number: 'PCT 1234 567 89', procedureType: 'PCT' }]);
  const [css] = useStyletron();

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the application number" label={<>Application number</>}>
          <Dropdown
            className={css({ width: '300px' })}
            id="epo-dropdown-82729"
            value={appNumberValue}
            onChange={(params) => setAppNumberValue(params.value)}
            options={getApplicationNumberOptions()}
            clearable={false}
          />
        </FormControl>
      </div>
      <div className="mt-l">
        <ApplicationNumber number={appNumberValue[0].number} procedureType={appNumberValue[0].id} />
      </div>
    </div>
  );
};

export const DisplayDossierNumber = () => {
  const [phaseValue, setPhaseValue] = useState<{ label: string; id: TPhaseTypes }[]>([
    { label: 'Search', id: 'search' },
  ]);
  const [appNumberValue, setAppNumberValue] = useState<
    { label: string; id: TProcedureTypes; number: string; procedureType: string }[]
  >([{ label: 'PCT 1234 567 89', id: 'PCT', number: '1234 567 89', procedureType: 'PCT' }]);
  const [css] = useStyletron();

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the phase" label={<>Phase</>} className="mr-s">
          <Dropdown
            className={css({ width: '300px', marginRight: '20px' })}
            id="epo-dropdown-82728"
            value={phaseValue}
            onChange={(params) => setPhaseValue(params.value)}
            options={phaseOptions}
          />
        </FormControl>
        <FormControl caption="Select the application number" label={<>Application number</>}>
          <Dropdown
            className={css({ width: '300px' })}
            id="epo-dropdown-82729"
            value={appNumberValue}
            onChange={(params) => setAppNumberValue(params.value)}
            options={getApplicationNumberOptions()}
          />
        </FormControl>
      </div>
      <div className="mt-l">
        <ApplicationNumber
          phase={phaseValue[0].id}
          number={appNumberValue[0].number}
          procedureType={appNumberValue[0].id}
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

      if (foundItem.value) {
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
  const [phaseValue, setPhaseValue] = useState<{ label: string; id: TPhaseTypes }[]>([
    { label: 'Search', id: 'search' },
  ]);
  const [appNumberValue, setAppNumberValue] = useState<
    { label: string; id: TProcedureTypes; number: string; procedureType: string }[]
  >([{ label: 'PCT 1234 567 89', id: 'PCT', number: '1234 567 89', procedureType: 'PCT' }]);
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
          <Dropdown
            className={css({ width: '300px', marginRight: '20px' })}
            id="epo-dropdown-82728"
            value={phaseValue}
            onChange={(params) => setPhaseValue(params.value)}
            options={phaseOptions}
            clearable={false}
          />
        </FormControl>
        <FormControl caption="Select the application number" label={<>Application number</>}>
          <Dropdown
            className={css({ width: '300px' })}
            id="epo-dropdown-82729"
            value={appNumberValue}
            onChange={(params) => setAppNumberValue(params.value)}
            options={getApplicationNumberOptions()}
            clearable={false}
          />
        </FormControl>
      </div>
      <div className="mt-l align-self-start">\
        <ApplicationNumber
          phase={phaseValue[0].id}
          number={appNumberValue[0].number}
          procedureType={appNumberValue[0].id}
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
  const [phaseValue, setPhaseValue] = useState<{ label: string; id: TPhaseTypes }[]>([
    { label: 'Search', id: 'search' },
  ]);
  const [appNumberValue, setAppNumberValue] = useState<
    { label: string; id: TProcedureTypes; number: string; procedureType: string }[]
  >([{ label: 'PCT 1234 567 89', id: 'PCT', number: '1234 567 89', procedureType: 'PCT' }]);
  const [css] = useStyletron();

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the phase" label={<>Phase</>} className="mr-s">
          <Dropdown
            className={css({ width: '300px', marginRight: '20px' })}
            id="epo-dropdown-82728"
            value={phaseValue}
            onChange={(params) => setPhaseValue(params.value)}
            options={phaseOptions}
            clearable={false}
          />
        </FormControl>
        <FormControl caption="Select the application number" label={<>Application number</>}>
          <Dropdown
            className={css({ width: '300px' })}
            id="epo-dropdown-82729"
            value={appNumberValue}
            onChange={(params) => setAppNumberValue(params.value)}
            options={getApplicationNumberOptions()}
            clearable={false}
          />
        </FormControl>
      </div>
      <div className="mt-l">
        <ApplicationNumber
          phase={phaseValue[0].id}
          number={appNumberValue[0].number}
          procedureType={appNumberValue[0].id}
          dossierNumber="SA 154 38987"
          applicationNumberCopyCallback={(value) => console.log('Application number copied value', value)}
          dossierNumberCopyCallback={(value) => console.log('Application number - Dossier number copied value', value)}
        />
      </div>
    </div>
  );
};

export const ApplyCustomFormatValueBeforeCopy = () => {
  const [phaseValue, setPhaseValue] = useState<{ label: string; id: TPhaseTypes }[]>([
    { label: 'Search', id: 'search' },
  ]);
  const [appNumberValue, setAppNumberValue] = useState<
    { label: string; id: TProcedureTypes; number: string; procedureType: string }[]
  >([{ label: 'PCT 1234 567 89', id: 'PCT', number: '1234 567 89', procedureType: 'PCT' }]);
  const [css] = useStyletron();

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the phase" label={<>Phase</>} className="mr-s">
          <Dropdown
            className={css({ width: '300px', marginRight: '20px' })}
            id="epo-dropdown-82728"
            value={phaseValue}
            onChange={(params) => setPhaseValue(params.value)}
            options={phaseOptions}
            clearable={false}
          />
        </FormControl>
        <FormControl caption="Select the application number" label={<>Application number</>}>
          <Dropdown
            className={css({ width: '300px' })}
            id="epo-dropdown-82729"
            value={appNumberValue}
            onChange={(params) => setAppNumberValue(params.value)}
            options={getApplicationNumberOptions()}
            clearable={false}
          />
        </FormControl>
      </div>
      <div className="ml-l p-m d-flex justify-content-center align-items-center">
        <ApplicationNumber
          phase={phaseValue[0].id}
          number={appNumberValue[0].number}
          procedureType={appNumberValue[0].id}
          dossierNumber="SA 154 38987"
          formatApplicationNumberBeforeCopyCallback={(value) => value.replace(/\s/g, '')}
          formatDossierNumberBeforeCopyCallback={(value) => value.replace(/\s/g, '')}
        />
      </div>
    </div>
  );
};

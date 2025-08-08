import React from 'react';
import { ApplicationNumber } from '../index';
import { FormControl } from '../../Form-control';
import { Dropdown } from '../../Dropdown';
import { useState } from 'react';
import { useStyletron } from '../../../Themes';
import { TContextMenuItems, TPhaseTypes, TProcedureTypes, TSize } from '../types';
import { PLACEMENT } from 'baseui/popover';
import { Button } from '../../Button';
import { MIcon } from '../../Icon';
import { StatefulPopover } from '../../Popover';
import { List } from '../../List';
import { MoreVert } from '@epo/epods-svg-icons/lib/Icons/MoreVert';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';
import { ListItemStyle } from '../../List/styles';

export default {
  title: 'EPO/ApplicationNumber/Patterns/Menu',
  component: ApplicationNumber,
  args: {
    story: 'dev', // STORYBOOK :: SEARCH AND REPLACE
  },
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

const languageOptions = [
  { shortname: 'EN', label: 'English', fullname: 'English', id: 'en' },
  { shortname: 'FR', label: 'French', fullname: 'French', id: 'fr' },
  { shortname: 'DE', label: 'German', fullname: 'German', id: 'de' },
];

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
    { number: '1234 567 89', procedureType: 'PCT', id: 'pct' },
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
  >([{ label: 'PCT 1234 567 89', id: 'pct', number: 'PCT 1234 567 89', procedureType: 'PCT' }]);
  const [css] = useStyletron();

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the phase" label={<>Phase</>} className="mr-s">
          <Dropdown
            className={css({ width: '300px' })}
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
        />
      </div>
    </div>
  );
};

export const ApplicationNumberWithoutPhase = () => {
  const [appNumberValue, setAppNumberValue] = useState<
    { label: string; id: TProcedureTypes; number: string; procedureType: string }[]
  >([{ label: 'PCT 1234 567 89', id: 'pct', number: 'PCT 1234 567 89', procedureType: 'PCT' }]);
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
      <div className="ml-l p-m d-flex justify-content-center align-items-center">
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
  >([{ label: 'PCT 1234 567 89', id: 'pct', number: '1234 567 89', procedureType: 'PCT' }]);
  const [css] = useStyletron();

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the phase" label={<>Phase</>} className="mr-s">
          <Dropdown
            className={css({ width: '300px' })}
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

const SamplePopover = (props: {
  items: TContextMenuItems[];
  appNumber: string;
  dossierNumber: string;
  publicationNumber: string;
  size?: TSize;
}) => {
  const onItemSelect = (parameter: any) => {
    if (parameter.item.label.toLowerCase().includes('copy')) {
      const copyValues = [
        {
          isValid: parameter.item.label.toLowerCase().includes('application number'),
          value: props.appNumber,
        },
        {
          isValid: parameter.item.label.toLowerCase().includes('dossier'),
          value: props.dossierNumber,
        },
        {
          isValid: parameter.item.label.toLowerCase().includes('publication'),
          value: props.publicationNumber,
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
      showArrow={false}
      size="auto"
      content={({ close }) => <SampleMenu items={props.items} onItemSelect={onItemSelect} close={close} />}
      mountNode={ref.current}
      overrides={{
        Inner: {
          style: {
            padding: '0px',
          },
        },
      }}
    >
      <Button
        className="ml-s h-auto p-xs"
        theme="tertiary"
        endEnhancer={() => <MoreVert size="small" title="Open menu" />}
        size={props.size}
      />
      <span ref={ref}></span>
    </StatefulPopover>
  );
};

export const Menu = () => {
  const [phaseValue, setPhaseValue] = useState<{ label: string; id: TPhaseTypes }[]>([
    { label: 'Search', id: 'search' },
  ]);
  const [appNumberValue, setAppNumberValue] = useState<
    { label: string; id: TProcedureTypes; number: string; procedureType: string }[]
  >([{ label: 'PCT 1234 567 89', id: 'pct' as any, number: '1234 567 89', procedureType: 'PCT' }]);
  const [css] = useStyletron();

  const menuItems = [
    { label: 'Copy application number', iconBefore: 'content_copy' },
    { label: 'Copy dossier number', iconBefore: 'content_copy' },
    { label: 'Copy publication number', iconBefore: 'content_copy' },
    { label: 'Share with...', iconBefore: 'share' },
    { label: 'Open in:', disabled: true },
    { label: 'DI+', iconAfter: 'launch', href: '//www.example.com/apple' },
    { label: 'Phoenix', iconAfter: 'launch', href: '//www.example.com/apple' },
    { label: 'Muse', iconAfter: 'launch', href: '//www.example.com/apple' },
  ];
  const dossierNumber = 'SA 154 38987';
  const publicationNumber = 'WO 2004/092 418';

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the phase" label={<>Phase</>} className="mr-s">
          <Dropdown
            className={css({ width: '300px', marginRight: '20px' })}
            id="epo-dropdown-82728"
            value={phaseValue}
            onChange={(params) => setPhaseValue(params.value as any)}
            options={phaseOptions}
            clearable={false}
          />
        </FormControl>
        <FormControl caption="Select the application number" label={<>Application number</>}>
          <Dropdown
            className={css({ width: '300px' })}
            id="epo-dropdown-82729"
            value={appNumberValue}
            onChange={(params) => setAppNumberValue(params.value as any)}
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
          dossierNumber={dossierNumber}
          publicationNumber={publicationNumber}
          formatApplicationNumberBeforeCopyCallback={(value) => value.replace(/\s/g, '')}
          formatDossierNumberBeforeCopyCallback={(value) => value.replace(/\s/g, '')}
          contextMenu={
            <SamplePopover
              items={menuItems}
              appNumber={appNumberValue[0].label}
              dossierNumber={dossierNumber}
              publicationNumber={publicationNumber}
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
  >([{ label: 'PCT 1234 567 89', id: 'pct', number: '1234 567 89', procedureType: 'PCT' }]);
  const [css] = useStyletron();

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the phase" label={<>Phase</>} className="mr-s">
          <Dropdown
            className={css({ width: '300px' })}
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
  >([{ label: 'PCT 1234 567 89', id: 'pct', number: '1234 567 89', procedureType: 'PCT' }]);
  const [css] = useStyletron();

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the phase" label={<>Phase</>} className="mr-s">
          <Dropdown
            className={css({ width: '300px' })}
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
          publicationNumber="WO 2004/092 418"
          formatApplicationNumberBeforeCopyCallback={(value) => value.replace(/\s/g, '')}
          formatDossierNumberBeforeCopyCallback={(value) => value.replace(/\s/g, '')}
          formatPublicationNumberBeforeCopyCallback={(value) => value.replace(/\s/g, '')}
        />
      </div>
    </div>
  );
};

export const DisplayDossierNumberAndPublicationNumber = () => {
  const [phaseValue, setPhaseValue] = useState<{ label: string; id: TPhaseTypes }[]>([
    { label: 'Search', id: 'search' },
  ]);
  const [appNumberValue, setAppNumberValue] = useState<
    { label: string; id: TProcedureTypes; number: string; procedureType: string }[]
  >([{ label: 'PCT 1234 567 89', id: 'pct', number: '1234 567 89', procedureType: 'PCT' }]);
  const [css] = useStyletron();

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the phase" label={<>Phase</>} className="mr-s">
          <Dropdown
            className={css({ width: '300px' })}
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
          publicationNumber="WO 2004/092 418"
          formatApplicationNumberBeforeCopyCallback={(value) => value.replace(/\s/g, '')}
          formatDossierNumberBeforeCopyCallback={(value) => value.replace(/\s/g, '')}
        />
      </div>
    </div>
  );
};

export const DisplayOnlyPublicationNumber = () => {
  const [phaseValue, setPhaseValue] = useState<{ label: string; id: TPhaseTypes }[]>([
    { label: 'Search', id: 'search' },
  ]);
  const [appNumberValue, setAppNumberValue] = useState<
    { label: string; id: TProcedureTypes; number: string; procedureType: string }[]
  >([{ label: 'PCT 1234 567 89', id: 'pct', number: '1234 567 89', procedureType: 'PCT' }]);
  const [css] = useStyletron();

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the phase" label={<>Phase</>} className="mr-s">
          <Dropdown
            className={css({ width: '300px' })}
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
          publicationNumber="WO 2004/092 418"
          formatApplicationNumberBeforeCopyCallback={(value) => value.replace(/\s/g, '')}
          formatDossierNumberBeforeCopyCallback={(value) => value.replace(/\s/g, '')}
        />
      </div>
    </div>
  );
};

export const LanguagePropsUsage = () => {
  const [phaseValue, setPhaseValue] = useState<{ label: string; id: TPhaseTypes }[]>([
    { label: 'Search', id: 'search' },
  ]);
  const [appNumberValue, setAppNumberValue] = useState<
    { label: string; id: TProcedureTypes; number: string; procedureType: string }[]
  >([{ label: 'PCT 1234 567 89', id: 'PCT', number: '1234 567 89', procedureType: 'PCT' }]);
  const [languageValue, setLanguageValue] = useState<{ shortname: string; fullname: string; label: string }[]>([
    { shortname: 'EN', label: 'English', fullname: 'English' },
  ]);
  const [css] = useStyletron();

  return (
    <div className="d-flex">
      <div className="d-flex flex-column border rounded p-m">
        <h2>Select input data</h2>
        <FormControl caption="Select the phase" label={<>Phase</>} className="mr-s">
          <Dropdown
            className={css({ width: '300px' })}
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
        <FormControl caption="Select the language" label={<>Application number</>}>
          <Dropdown
            className={css({ width: '300px' })}
            id="epo-dropdown-82730"
            value={languageValue}
            onChange={(params) => setLanguageValue(params.value)}
            options={languageOptions}
            clearable={false}
          />
        </FormControl>
      </div>
      <div className="ml-l p-m d-flex justify-content-center align-items-center">
        <ApplicationNumber
          phase={phaseValue[0].id}
          number={appNumberValue[0].number}
          procedureType={appNumberValue[0].id}
          language={languageValue[0].shortname}
          languageProps={{ fullname: languageValue[0].fullname }}
        />
      </div>
    </div>
  );
};

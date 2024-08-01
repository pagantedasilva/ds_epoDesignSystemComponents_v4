import * as React from 'react';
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
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';
import { feedbackOverrides, toaster, ToasterContainer } from '../../Feedback';

export default {
  title: 'EPO/ApplicationNumber/Events/Callbacks',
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
      source: {
        type: 'code',
      },
    },
  },
};

const phaseOptions = [
  { label: 'Search', id: 'search' },
  { label: 'Examination', id: 'examination' },
  { label: 'Opposition', id: 'opposition' },
  { label: 'Appeal', id: 'appeal' },
  { label: 'Post grand', id: 'post grand' },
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

export const Callbacks = () => {
  type INullableReactText = React.ReactText | null;
  const [toastKey, setToastKey] = React.useState<INullableReactText>(null);

  const [phaseValue, setPhaseValue] = useState<{ label: string; id: TPhaseTypes }[]>([
    { label: 'Search', id: 'search' },
  ]);
  const [appNumberValue, setAppNumberValue] = useState<
    { label: string; id: TProcedureTypes; number: string; procedureType: string }[]
  >([{ label: 'PCT 1234 567 89', id: 'pct' as any, number: '1234 567 89', procedureType: 'PCT' }]);
  const [css] = useStyletron();

  const showToast = (value: string) => {
    setToastKey(
      toaster.show(value, {
        onClose: () => {
          toaster.clear(toastKey);
          setToastKey(null);
        },
        overrides: feedbackOverrides({}, 'info', {
          Body: { style: { marginBottom: '16px', zIndex: 9999, width: '40%' } },
        }),
        autoHideDuration: 10000,
      })
    );
  };

  return (
    <div className="d-flex flex-column align-items-center">
      <ToasterContainer placement={'bottom'} />
      <div className="d-flex">
        <FormControl caption="Select the phase" label={<>Phase</>} className="mr-s">
          <Dropdown
            className={css({ width: '300px', marginRight: '20px' })}
            id="epo-dropdown-82728"
            value={phaseValue}
            onChange={(params) => setPhaseValue(params.value as any)}
            options={phaseOptions}
          />
        </FormControl>
        <FormControl caption="Select the application number" label={<>Application number</>}>
          <Dropdown
            className={css({ width: '300px' })}
            id="epo-dropdown-82729"
            value={appNumberValue}
            onChange={(params) => setAppNumberValue(params.value as any)}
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
          applicationNumberCopyCallback={(value: any) => showToast(value)}
          dossierNumberCopyCallback={(value: any) => showToast(value)}
        />
      </div>
    </div>
  );
};

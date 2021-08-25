import * as React from 'react';
import { ApplicationNumber } from "../index";
import { getStorybookBaseTableConfig } from "../../../Utilities/types/SharedProps";
import { FormControl } from "../../Form-control";
import { Dropdown } from "../../Dropdown";
import { useState } from "react";
import { Value } from "../../Dropdown/types";
import { useStyletron } from "../../../Themes";
import { TPhaseTypes } from "../types";

export default {
  title: 'Information/ApplicationNumber',
  component: ApplicationNumber,
  argTypes: {
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    actions: {
    },
    docs: {
      source: {
      },
      description: {
        component: '',
      },
    },
  },
};

export const Basic = () => {
  const [phaseValue, setPhaseValue] = useState<({ label: string, id: TPhaseTypes })[]>([{ label: 'Appeal', id: 'appeal' }]);
  const [appNumberValue, setAppNumberValue] = useState<({ label: string, id: string })[]>([{ label: 'PCT 1234 567 89', id: 'pct' },]);
  const [css] = useStyletron();

  const phaseOptions = [
    { label: 'Search', id: 'search' },
    { label: 'Examination', id: 'examination' },
    { label: 'Opposition', id: 'opposition' },
    { label: 'Appeal', id: 'appeal' },
    { label: 'Post grand', id: 'post grand' },
    { label: 'Default', id: 'default' },
  ];

  const appNumberOptions = [
    { label: 'PCT 1234 567 89', id: 'pct' },
    { label: 'EP 1234 567 89', id: 'ep' },
    { label: 'FA 1234 567 89', id: 'fa' },
    { label: 'FS 1234 567 89', id: 'fs' },
    { label: 'BO 1234 567 89', id: 'bo' },
    { label: 'GO 1234 567 89', id: 'go' },
    { label: 'RO 1234 567 89', id: 'ro' },
    { label: 'CO 1234 567 89', id: 'co' },
    { label: 'IO 1234 567 89', id: 'io' },
    { label: 'MO 1234 567 89', id: 'mo' },
    { label: 'SN 1234 567 89', id: 'sn' },
    { label: 'LT 1234 567 89', id: 'lt' },
    { label: 'NO 1234 567 89', id: 'no' },
    { label: 'TO 1234 567 89', id: 'to' },
    { label: 'Default', id: 'default' },
  ];

  return <div className="d-flex flex-column align-items-center">
    <div className="d-flex">
      <FormControl
        caption="Select phase to see the differences"
        label={
          <>
            Phase
          </>
        }
      >
        <Dropdown
          className={css({ maxWidth: '20rem' })}
          id="epo-dropdown-82728"
          value={phaseValue}
          onChange={params => setPhaseValue(params.value)}
          options={phaseOptions}
        />
      </FormControl>
      <FormControl
        caption="Select application to see the differences"
        label={
          <>
            Application number
          </>
        }
      >
        <Dropdown
          className={css({ maxWidth: '20rem' })}
          id="epo-dropdown-82729"
          value={appNumberValue}
          onChange={params => setAppNumberValue(params.value)}
          options={appNumberOptions}
        />
      </FormControl>
    </div>
    <div>
      <ApplicationNumber
        phase={phaseValue[0].id || 'default'}
        data-epo="epo-application-number"
        number={appNumberValue[0].label || 'default'}
        dossierNumber="SA 154 38987"
      />
    </div>
  </div>
}
import { DataTableValue, DataTableValueArray } from 'primereact/datatable';
import React, { useRef, useState } from 'react';
import { getAppStats } from '../..';
import { Column } from '../../../Column';
import { DataTable } from '../../../Data-table';
import { Value } from '../../../Dropdown/types';
import { FormControl } from '../../../Form-control';
import { Link } from '../../../Link';
import { Select } from '../../../Select';
import { ISharedExternalProps, AugmentedApiResponse, CustomMetadataOverrides } from '../../types';

const options = [
  { label: 'INTG', id: 'intg' },
  { label: 'OSA', id: 'osa' },
  { label: 'PROD', id: 'prod' },
  { label: 'Invalid', id: 'invalid' },
];

const getDtData = (
  response: AugmentedApiResponse,
  customMetadataOverrides?: CustomMetadataOverrides
): DataTableValueArray => {
  const { stats, error } = getAppStats(response, customMetadataOverrides);

  if (error) {
    // handle data transform error
    return [];
  }

  if (stats?.apps) {
    return Object.entries(stats?.apps).map((app) => ({
      id: app[0],
      url: app[1]?.url,
    }));
  }

  return [];
};

export const DtUrlTemplate = (value: { url?: string }) => {
  return (
    <Link href={value?.url ?? ''} target="_blank">
      {value?.url}
    </Link>
  );
};

type EnvStateType = {
  response: AugmentedApiResponse;
  dtItems: DataTableValueArray;
};

type AppSwitcherWrapperProps = { apiResponse: AugmentedApiResponse } & Pick<
  ISharedExternalProps,
  'customMetadataOverrides'
> & {
    children: (props: {
      response: AugmentedApiResponse;
      customMetadataOverrides?: CustomMetadataOverrides;
    }) => React.ReactNode;
  };

export const AppDataTable = ({ apiResponse, customMetadataOverrides, children }: AppSwitcherWrapperProps) => {
  const [envValue, setEnvValue] = useState<Value>([options[1]]);
  const [envState, setEnvState] = useState<EnvStateType>(() => ({
    response: apiResponse,
    dtItems: getDtData(apiResponse, customMetadataOverrides),
  }));
  const dt = useRef<any>(null);

  const onEnvStateChange = (params: DataTableValue) => {
    const envValue = params.value;

    setEnvValue(envValue);
    setEnvState((next) => {
      const response = {
        ...next.response,
        meta: {
          ...next.response.meta,
          env: envValue?.[0]?.id,
        },
      };

      return {
        response,
        dtItems: getDtData(response, customMetadataOverrides),
      };
    });
  };

  return (
    <div className="d-flex gap-m mt-m">
      <div>
        {children({ response: envState.response, customMetadataOverrides: customMetadataOverrides })}
        <FormControl label={<>Select environment</>} className="m-l">
          <Select
            ControlContainerStyle={{ width: '200px' }}
            id="epo-dropdown-appswitcher"
            value={envValue}
            onChange={onEnvStateChange}
            options={options}
          ></Select>
        </FormControl>
      </div>
      <div>
        <DataTable
          size="compact"
          ref={dt}
          value={envState.dtItems}
          rows={50}
          emptyMessage="No records found."
          reorderableColumns
          paginator
          paginatorTemplate="ItemsLabel"
        >
          <Column field="id" header="App ID" filterField="data.id" style={{ width: '80px' }} />
          <Column
            field="url"
            header="URL"
            body={DtUrlTemplate}
            filterField="data.url"
            sortField="data.url"
            style={{ minWidth: '800px' }}
          />
        </DataTable>
      </div>
    </div>
  );
};

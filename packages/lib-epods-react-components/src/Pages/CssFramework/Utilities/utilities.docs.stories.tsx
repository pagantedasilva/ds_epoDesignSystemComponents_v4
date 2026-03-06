import React from 'react';
import { Primary } from '@storybook/addon-docs';
import { Column } from '../../../Components/Column';
import { DataTable } from '../../../Components/Data-table';
import { Input } from '../../../Components/Input';
import { allCssClasses, CssClassDefinition } from './utility_db';
import { addStatusToClasses } from './helpers/index';
import { Select } from '../../../Components/Select';
import { OnChangeParams, Option } from '../../../Components/Select/types';
import { ColumnFilterElementTemplateOptions } from 'primereact/column';
import { Link } from '../../../Components/Link';

export default {
  title: 'CssFramework/Utilities',
  parameters: {
    docs: {
      page: () => (
        <div className="">
          <style>
            {`
              #docs-root .sbdocs.sbdocs-content {
                max-width: none !important;
              }`}
          </style>
          <Primary />
        </div>
      ),
    },
  },
};

// static data (computed once at module load)
const classList: CssClassDefinition[] = addStatusToClasses(allCssClasses);

const filterOptions: Record<string, Option[]> = (() => {
  const groups = new Set<string>();
  const types = new Set<string>();
  const statuses = new Set<string>();

  for (const cls of classList) {
    groups.add(cls.group);
    if (cls.type) types.add(cls.type);
    if (cls.status) statuses.add(cls.status);
  }

  return {
    group: Array.from(groups)
      .sort((a, b) => a.localeCompare(b))
      .map((s) => ({ id: s, label: s })),
    type: Array.from(types)
      .sort((a, b) => a.localeCompare(b))
      .map((s) => ({ id: s, label: s })),
    status: Array.from(statuses)
      .sort((a, b) => a.localeCompare(b))
      .map((s) => ({ id: s, label: s })),
  };
})();

const CodeTemplate = ({ value }: { value: CssClassDefinition }) => {
  const [openDetail, setOpenDetail] = React.useState(false);
  return (
    <>
      <span className="p-column-title">Definition</span>
      <div onMouseDown={() => setOpenDetail(true)} onMouseLeave={() => setOpenDetail(false)}>
        {openDetail ? (
          <pre className="text-break-spaces">{value.definition}</pre>
        ) : (
          <p className="text-regular w-100 text-ellipsis-1 text-wrap rounded hoverable">{value.definition}</p>
        )}
      </div>
    </>
  );
};

type TFilterField = 'type' | 'status' | 'group';

const baseTemplate = (value: string) => (
  <>
    <span className="p-column-title">Name</span>
    <p className="text-semibold text-break-spaces">{value}</p>
  </>
);

const codeTemplate = (value: CssClassDefinition) => <CodeTemplate value={value} />;

export const Example = () => {
  const [globalFilter, setGlobalFilter] = React.useState<string | null>(null);
  const [selectedType, setSelectedType] = React.useState<Option[]>([]);
  const [selectedStatus, setSelectedStatus] = React.useState<Option[]>([]);
  const [selectedGroup, setSelectedGroup] = React.useState<Option[]>([]);

  const filterSetters: Record<TFilterField, React.Dispatch<React.SetStateAction<Option[]>>> = {
    type: setSelectedType,
    status: setSelectedStatus,
    group: setSelectedGroup,
  };

  const filterValues: Record<TFilterField, Option[]> = {
    type: selectedType,
    status: selectedStatus,
    group: selectedGroup,
  };

  const onSelectionChange = (
    event: OnChangeParams,
    options: ColumnFilterElementTemplateOptions,
    field: TFilterField
  ) => {
    const setter = filterSetters[field];

    if (event.value.length === 0) {
      setter([]);
      options.filterApplyCallback([]);
    } else {
      setter([event.value[0]]);
      options.filterApplyCallback([event.value[0].label]);
    }
  };

  const utilityFilter = (options: ColumnFilterElementTemplateOptions, field: TFilterField) => (
    <Select
      placeholder={`Select a ${field}`}
      value={filterValues[field]}
      options={filterOptions[field]}
      onChange={(e) => onSelectionChange(e, options, field)}
      clearable
    />
  );

  const header = (
    <div className="d-flex justify-content-end align-items-center m-s mb-0">
      <div style={{ width: '400px' }}>
        <Input
          placeholder="Global Search"
          iconBefore="search"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setGlobalFilter((e.target as HTMLInputElement).value)}
        />
      </div>
    </div>
  );

  return (
    <main role="main" className="mx-auto">
      <h1 className="bd-title" id="content">
        CSS utilities
      </h1>
      <p>
        For comprehensive documentation and usage guidelines, visit the{' '}
        <Link
          href="https://designsystem.apps.epo.org/resources-and-support/getting-started/developers/css-framework/utilities/"
          target="_blank"
        >
          CSS utilities page
        </Link>{' '}
        on our DS website.
      </p>
      <DataTable
        value={classList}
        header={header}
        globalFilter={globalFilter}
        emptyMessage="No classnames found"
        paginatorTemplate={'ItemsLabel'}
        rows={50}
        alwaysShowPaginator
        paginator
        tableClassName="table-layout-auto"
        className="w-auto"
        filterDisplay="row"
      >
        <Column
          field="label"
          header="Class name"
          body={(value: CssClassDefinition) => baseTemplate(value.label)}
          style={{ width: '200px' }}
        />
        <Column
          field="definition"
          header="Class definition"
          body={(value: CssClassDefinition) => codeTemplate(value)}
        />
        <Column
          field="group"
          header="Utility group"
          body={(value: CssClassDefinition) => baseTemplate(value.group)}
          filter
          filterElement={(options) => utilityFilter(options, 'group')}
          showFilterMenu={false}
          showClearButton={false}
          filterMatchMode="contains"
          style={{ width: '150px' }}
        />
        <Column
          field="type"
          header="Type"
          body={(value: CssClassDefinition) => baseTemplate(value.type ?? '')}
          filter
          filterElement={(options) => utilityFilter(options, 'type')}
          showFilterMenu={false}
          showClearButton={false}
          filterMatchMode="contains"
          style={{ width: '150px' }}
        />
        <Column
          field="status"
          header="Status"
          body={(value: CssClassDefinition) => baseTemplate(value.status ?? '')}
          filter
          filterElement={(options) => utilityFilter(options, 'status')}
          showFilterMenu={false}
          showClearButton={false}
          filterMatchMode="contains"
          style={{ width: '160px' }}
        />
      </DataTable>
    </main>
  );
};

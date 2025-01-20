import { cleanup, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

import { DataTable } from '..';
import { Badge } from '../../Badge';
import { Button } from '../../Button';
import { Column } from '../../Column';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { Tag } from '../../Tag';
import { data } from '../storybook/mockData/exampleData';

const DataTableComponent = (props) => {
  const onChange = jest.fn((event: any) => event.value);
  const onSelectionChange = jest.fn((event: any) => event.value);

  const textBodyTemplate = (value: { data: { text: string } }) => {
    return <p>{value.data.text}</p>;
  };
  const descriptionBodyTemplate = (value: { data: { description: string } }) => {
    return <p>{value.data.description}</p>;
  };
  const tagBodyTemplate = (value: { data: { tag: string } }) => {
    return <Tag closeable={false}>{value.data.tag}</Tag>;
  };
  const linkBodyTemplate = (value: { data: { link: string } }) => {
    return <Link>{value.data.link}</Link>;
  };
  const badgeBodyTemplate = (value: { data: { badge: string } }) => {
    return <Badge theme="grey">{value.data.badge}</Badge>;
  };
  const buttonBodyTemplate = (value: { data: { button: string } }) => {
    return <Button theme="tertiary">{value.data.button}</Button>;
  };

  const header = (
    <>
      <div className="p-datatable-title p-datatable-divider">
        <h3>Table title</h3>
        <div className="p-datatable-search">
          <Input
            type="search"
            onChange={onChange}
            placeholder="Global Search"
            aria-label="Real label"
            iconBefore="search"
          />
        </div>
      </div>

      <div className="p-datatable-buttons p-datatable-divider flex">
        <h5 className="mr-m"> 4 Selected</h5>
        <Button theme="tertiary" className="mr-m">
          Button
        </Button>
        <Link className="mr-m">This is a link</Link>
      </div>
    </>
  );

  return (
    <DataTable
      value={data}
      header={header}
      emptyMessage="No records found."
      onSelectionChange={onSelectionChange}
      reorderableColumns
      testId
      {...props}
    >
      <Column rowReorder style={{ width: '0em' }} />
      <Column
        field="text"
        header="Subtitle"
        body={textBodyTemplate}
        filter
        filterPlaceholder="Placeholder"
        sortable
        filterMatchMode="contains"
        filterField="data.text"
        sortField="data.text"
      />
      <Column
        field="tag"
        header="Subtitle"
        body={tagBodyTemplate}
        filter
        filterPlaceholder="Placeholder"
        sortable
        filterMatchMode="contains"
        filterField="data.tag"
        sortField="data.tag"
      />
      <Column
        field="description"
        header="Subtitle"
        body={descriptionBodyTemplate}
        filter
        filterPlaceholder="Placeholder"
        sortable
        filterMatchMode="contains"
        filterField="data.description"
        sortField="data.description"
      />
      <Column
        field="link"
        header="Subtitle"
        body={linkBodyTemplate}
        filter
        filterPlaceholder="Placeholder"
        sortable
        filterMatchMode="contains"
        filterField="data.link"
        sortField="data.link"
      />
      <Column
        field="badge"
        header="Subtitle"
        body={badgeBodyTemplate}
        filter
        filterPlaceholder="Placeholder"
        sortable
        filterMatchMode="contains"
        filterField="data.badge"
        sortField="data.badge"
      />
      <Column
        field="button"
        header="Subtitle"
        body={buttonBodyTemplate}
        filter
        filterPlaceholder="Placeholder"
        sortable
        filterMatchMode="contains"
        filterField="data.button"
        sortField="data.button"
      />
    </DataTable>
  );
};

describe('Datatable component', () => {
  // https://github.com/jsdom/jsdom/issues/2177
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });
  const DatatableWithThemeDefault = wrappedWithTheme(<DataTableComponent />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<DatatableWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    render(<DatatableWithThemeDefault />);
    expect(screen.getByText('Cloud text')).toBeInTheDocument();
    expect(screen.queryAllByText('Downloads text')[0]).toBeInTheDocument();
    expect(screen.getByText('Desktop text')).toBeInTheDocument();
    expect(screen.queryAllByText('Tag 4')[0]).toBeInTheDocument();
  });

  test('should add p-datatable-sorting-icon-hide class', () => {
    const testId = 'test-id'
    const DataTableWitsortingIconHideMode = wrappedWithTheme(
      <DataTableComponent sortingIconHide={true} testId={testId} />
    );
    
    render(<DataTableWitsortingIconHideMode />);
    expect(screen.getByTestId(testId).getElementsByClassName('p-datatable-sorting-icon-hide')[0]).toBeInTheDocument();
  });
});

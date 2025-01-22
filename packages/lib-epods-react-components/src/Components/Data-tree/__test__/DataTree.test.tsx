import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { act } from 'react-dom/test-utils';
import { Badge, Button, Column, DataTree } from '../..';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { Tag } from '../../Tag';
import { data, folderStructureData } from '../storybook/exampleData';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

import meta from '../../../meta-data.json';

const DataTreeComponent = ({paginator, alwaysShowPaginator, rows, sortingIconHide, ...rest}: any) => {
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
      <div className="p-treetable-title p-treetable-divider">
        <h3>Table title</h3>
        <div className="p-treetable-search">
          <Input
            type="search"
            onChange={onChange}
            placeholder="Global Search"
            aria-label="Real label"
            iconBefore="search"
          />
        </div>
      </div>

      <div className="p-treetable-buttons p-treetable-divider flex">
        <h5 className="mr-m">3 Selected</h5>
        <Button theme="tertiary" className="mr-m">
          Button
        </Button>
        <Link className="mr-m">This is a link</Link>
      </div>
    </>
  );

  const footerBar = <h6 className="my-s">Showing {5} items</h6>;

  return (
    <DataTree
      {...rest}
      paginator={paginator}
      alwaysShowPaginator={alwaysShowPaginator}
      paginatorTemplate="Label"
      value={data}
      rows={rows}
      stripedRows={true}
      data-epo="epo-data-tree"
      header={header}
      footer={footerBar}
      emptyMessage="No records found."
      selectionMode="checkbox"
      onSelectionChange={onSelectionChange}
      sortingIconHide={sortingIconHide}
    >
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
    </DataTree>
  );
};

const SortableColumns = ({ onToggle }: any) => {
  return (
    <>
      <DataTree value={folderStructureData} defaultSortOrder={-1} onToggle={onToggle}>
        <Column field="name" header="Name" expander sortable></Column>
        <Column field="size" header="Size" sortable expander></Column>
        <Column field="type" header="Type" sortable expander></Column>
      </DataTree>
    </>
  );
};

describe('DataTree component', () => {
  // https://github.com/jsdom/jsdom/issues/2177
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });
  const testId = 'epo-data-tree';
  const DataTreeWithThemeDefault = wrappedWithTheme(<DataTreeComponent testId={testId} />);

  afterEach(() => {
    jest.clearAllMocks();
    cleanup();
  });
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<DataTreeWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    render(<DataTreeWithThemeDefault />);
    expect(screen.getByTestId('epo-data-tree')).toMatchSnapshot();
    expect(screen.getByText('Table title')).toBeInTheDocument();
    expect(screen.getByText('Cloud text')).toBeInTheDocument();
    expect(screen.getByText('Downloads text')).toBeInTheDocument();
    expect(screen.getByText('Desktop text')).toBeInTheDocument();
    expect(screen.getByText('Tag 4')).toBeInTheDocument();
  });

  xtest('filters the data', () => {
    const DataTreeWithTheme = wrappedWithTheme(<DataTreeComponent testId={`${testId}-filter`} />);
    const { container } = render(<DataTreeWithTheme />);

    const input = container.querySelector('input');

    fireEvent.change(input as HTMLInputElement, { target: { value: 'ta' } });
    expect(screen.getByTestId('epo-data-tree-filter')).toMatchSnapshot();
    expect(screen.getByText('Table title')).toBeInTheDocument();
    expect(screen.getByText('Cloud text')).toBeInTheDocument();
    expect(screen.getByText('Downloads text')).toBeInTheDocument();
    expect(screen.getByText('Desktop text')).toBeInTheDocument();
    expect(screen.getByText('Tag 4')).toBeInTheDocument();
  });

  // test('should show header when given prop', () => {
  //   const DataTreeWithTheme = wrappedWithTheme(<DataTreeComponent testId={`${testId}-header`} header />);
  //   render(<DataTreeWithTheme />);
  //   expect(
  //     screen.getByTestId('epo-data-tree-header').getElementsByClassName('p-treetable-header')[0]
  //   ).toBeInTheDocument();
  // });

  // test('should show footer when given prop', () => {
  //   const DataTreeWithTheme = wrappedWithTheme(<DataTreeComponent testId={`${testId}-footer`} footer />);
  //   render(<DataTreeWithTheme />);
  //   expect(
  //     screen.getByTestId('epo-data-tree-footer').getElementsByClassName('p-treetable-footer')[0]
  //   ).toBeInTheDocument();
  // });

  // test('should be sortable', () => {
  //   const DataTreeWithTheme = wrappedWithTheme(<DataTreeComponent testId={`${testId}-sort`} />);
  //   render(<DataTreeWithTheme />);
  //   expect(screen.getByTestId('epo-data-tree-sort').getElementsByClassName('p-sortable-column')[0]).toBeInTheDocument();
  // });

  // test('should be filterable', () => {
  //   const DataTreeWithTheme = wrappedWithTheme(<DataTreeComponent testId={`${testId}-filter`} />);
  //   render(<DataTreeWithTheme />);
  //   expect(screen.getByTestId('epo-data-tree-filter').getElementsByClassName('p-filter-column')[0]).toBeInTheDocument();
  // });

  test('should have stripped class', () => {
    const DataTreeWithTheme = wrappedWithTheme(<DataTreeComponent stripped />);
    const { container } = render(<DataTreeWithTheme />);
    expect(container.getElementsByClassName('p-treetable-striped')[0]).toBeInTheDocument();
  });

  // test('should show paginator with Label template', () => {
  //   const DataTreeWithTheme = wrappedWithTheme(
  //     <DataTreeComponent
  //       alwaysShowPaginator
  //       paginator
  //       paginatorTemplate="Label"
  //       rows={5}
  //       rootProps={{
  //         testId: testId + '-paginator',
  //       }}
  //     />
  //   );
  //   const { container } = render(<DataTreeWithTheme />);
  //   expect(container.getElementsByClassName(`epo-paginator-${meta.version}`)[0]).toBeInTheDocument();
  //   expect(container.getElementsByClassName('p-paginator-current')[0]).toBeInTheDocument();
  // });

  test('should show only number of rows defined', () => {
    const DataTreeWithTheme = wrappedWithTheme(
      <DataTreeComponent paginator alwaysShowPaginator paginatorTemplate="Label" rows={5} />
    );
    const { container } = render(<DataTreeWithTheme />);
    var numberOfRows = container.querySelectorAll('tr').length - 2; // subtract header and placeholder rows
    expect(numberOfRows).toEqual(4);
  });

  // test('should change page number when next page icon button is clicked', async () => {
  //   const DataTreeWithTheme = wrappedWithTheme(
  //     <DataTreeComponent
  //       paginator
  //       paginatorTemplate="Label"
  //       rows={2}
  //       rootProps={{
  //         testId: testId + '-paginator',
  //       }}
  //     />
  //   );
  //   render(<DataTreeWithTheme />);

  //   await act(async () => {
  //     fireEvent.click(await screen.findByLabelText('Next'));
  //   });
  //   expect(await screen.findByText('2 of 2', { selector: "span[class='p-paginator-current']" })).toBeInTheDocument();
  // });

  test('should render p-treetable-xs class when size prop is mini', () => {
    const DataTreeWithTheme = wrappedWithTheme(
      <DataTreeComponent />
    );
    const { container } = render(<DataTreeWithTheme />);
    const tableElement = container.querySelector('div[role="table"]');
    expect(tableElement).toBeInTheDocument();
    
    expect(tableElement).not.toHaveClass('p-treetable-xs');
    expect(tableElement).not.toHaveClass('p-treetable-sm');
    expect(tableElement).not.toHaveClass('p-treetable-lg');
  });

  test('should render the "mini" size class when size prop is "mini" and custom className', () => {
    const DataTreeWithTheme = wrappedWithTheme(
      <DataTreeComponent size="mini" className="nice_class_customized" />
    );
    const { container } = render(<DataTreeWithTheme />);
    const tableElement = container.querySelector('div[role="table"]');
    expect(tableElement).toBeInTheDocument();
    
    expect(tableElement).toHaveClass('p-treetable-xs');
    expect(tableElement).toHaveClass('nice_class_customized');
  });

  test('should render the "compact" size class when size prop is "compact"', () => {
    const DataTreeWithTheme = wrappedWithTheme(
      <DataTreeComponent size="compact" className="nice_class_customized" />
    );
    const { container } = render(<DataTreeWithTheme />);
    const tableElement = container.querySelector('div[role="table"]');
    expect(tableElement).toBeInTheDocument();
    
    expect(tableElement).toHaveClass('p-treetable-sm');
    expect(tableElement).toHaveClass('nice_class_customized');
  });
  
  test('should render the "large" size class when size prop is "large" and has id provided', () => {
    const DataTreeWithTheme = wrappedWithTheme(
      <DataTreeComponent size="large" className="nice_class_customized" id='nice_id_provided' />
    );
    const { container } = render(<DataTreeWithTheme />);
    const tableElement = container.querySelector('div[role="table"]');
    expect(tableElement).toBeInTheDocument();
    
    expect(tableElement).toHaveClass('p-treetable-lg');
    expect(tableElement).toHaveClass('nice_class_customized');
    expect(tableElement).toHaveAttribute('id', 'nice_id_provided');
  });

  test('should render the correct icon depend on sort action by clicks, with correct size and classname styles when is sortable', async() => {
    const DataTreeWithTheme = wrappedWithTheme(
      <SortableColumns />
    );
    const { getAllByTestId  } = render(<DataTreeWithTheme />);
    const iconElementsNone = getAllByTestId('sorting_none-icon');
    expect(iconElementsNone.length).toBeGreaterThan(0);

    const iconElementNone = iconElementsNone[0];
    expect(iconElementNone).toBeInTheDocument();
    expect(iconElementNone).toHaveClass('p-sortable-column-icon ml-s mb-n-xs');
    expect(iconElementNone).toHaveStyle(`
      font-size: var(--epods--icon-small);
      width: var(--epods--icon-small);
      height: var(--epods--icon-small);
      box-sizing: content-box;
      display: inline-block;
    `);

    fireEvent.click(iconElementNone);
    let iconElementDown: any;
    await waitFor(() => {
      const iconElementsDown = getAllByTestId('arrow_drop_down-icon');
      expect(iconElementsDown.length).toBeGreaterThan(0);  
      iconElementDown = iconElementsDown[0];
      expect(iconElementDown).toBeInTheDocument();
      expect(iconElementDown).toHaveClass('p-sortable-column-icon ml-s mb-n-xs');
      expect(iconElementDown).toHaveStyle(`
        font-size: var(--epods--icon-small);
        width: var(--epods--icon-small);
        height: var(--epods--icon-small);
        box-sizing: content-box;
        display: inline-block;
      `);
    });

    fireEvent.click(iconElementDown);
    let iconElementUp: any;
    await waitFor(() => {
      const iconElementsUp = getAllByTestId('arrow_drop_up-icon');
      expect(iconElementsUp.length).toBeGreaterThan(0);  
      iconElementUp = iconElementsUp[0];
      expect(iconElementUp).toBeInTheDocument();
      expect(iconElementUp).toHaveClass('p-sortable-column-icon ml-s mb-n-xs');
      expect(iconElementUp).toHaveStyle(`
        font-size: var(--epods--icon-small);
        width: var(--epods--icon-small);
        height: var(--epods--icon-small);
        box-sizing: content-box;
        display: inline-block;
      `);
    });
  });

  test('should render paginatorTemplate "Label" provided when paginator is actived', () => {
    const DataTreeWithTheme = wrappedWithTheme(
      <DataTreeComponent paginator={true} />
    );
    const { container } = render(<DataTreeWithTheme />);
    const firstPageLink = container.querySelector('.first-page-link');
    expect(firstPageLink).toBeInTheDocument();
  });

  test('should render aria-label and calls onToggle', async () => {
    const mockOnToggle = jest.fn();
    const DataTreeWithTheme = wrappedWithTheme(<SortableColumns onToggle={mockOnToggle} />);
    const { getAllByLabelText, getAllByTestId } = render(<DataTreeWithTheme />);
  
    const toggleButtonsToOpen = getAllByLabelText('Open data tree');
    const toggleButtonToOpen = toggleButtonsToOpen[0];
    expect(toggleButtonToOpen).toBeInTheDocument();
  
    const rightIcons = getAllByTestId('keyboard_arrow_right-icon');
    const rightIcon = rightIcons[0];
    expect(rightIcon).toBeInTheDocument();

    fireEvent.click(toggleButtonToOpen);
    expect(mockOnToggle).toHaveBeenCalled();
  });

  test('should add p-treetable-sorting-icon-hide class', () => {
    const DataTreeWithTheme = wrappedWithTheme(
      <DataTreeComponent testId={`${testId}-sortingIconHide`} sortingIconHide={true} />
    );
    render(<DataTreeWithTheme />);
    expect(
      screen.getByTestId('epo-data-tree-sortingIconHide').getElementsByClassName('p-treetable-sorting-icon-hide')[0]
    ).toBeInTheDocument();
  });
});

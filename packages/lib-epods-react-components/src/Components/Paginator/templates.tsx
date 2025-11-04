import { Dropdown, DropdownProps } from 'primereact/dropdown';
import {
  PaginatorFirstPageLinkOptions,
  PaginatorJumpToPageInputOptions,
  PaginatorLastPageLinkOptions,
  PaginatorNextPageLinkOptions,
  PaginatorPageLinksOptions,
  PaginatorPrevPageLinkOptions,
  PaginatorRowsPerPageDropdownOptions,
  PaginatorTemplateOptions,
} from 'primereact/paginator';
import { Ripple } from 'primereact/ripple';
import React from 'react';
import { marginSize } from '../../Utilities/utils/Theming';
import { Button } from '../Button';
import { Dropdown as DSDropdown } from '../Dropdown';
import { Option } from '../Dropdown/types';
import { Input } from '../Input';
import { ExtendedPaginatorTemplate, IDummyOwnProps } from './types';
import { MIcon } from '../Icon';

const layoutSimple = 'FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink';
const layoutSimpleWithInput = 'FirstPageLink PrevPageLink JumpToPageInput NextPageLink LastPageLink';
const layoutWithPageLinks =
  'FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown JumpToPageInput';
const layoutWithPageLinksCorporate = 'RowsPerPageDropdown PrevPageLink PageLinks NextPageLink ';
const layout = 'RowsPerPageDropdown CurrentPageReport PrevPageLink NextPageLink';
const layoutToolbar = 'FirstPageLink PrevPageLink JumpToPageInput NextPageLink LastPageLink';

const DEFAULT_DROPDOWN_OPTIONS = [
  { label: 5, value: 5 },
  { label: 10, value: 10 },
  { label: 20, value: 20 },
  { label: 50, value: 50 },
];

const dropdownOptions = (
  options?: PaginatorRowsPerPageDropdownOptions['options']
): PaginatorRowsPerPageDropdownOptions['options'] => (options && options.length ? options : DEFAULT_DROPDOWN_OPTIONS);

const FirstPageLink = (options: PaginatorFirstPageLinkOptions) => {
  return (
    <div className="first-page-link">
      <Button
        className="nav-button"
        aria-label="First Page"
        theme="tertiary-phantom"
        onClick={options.onClick}
        disabled={options.disabled}
      >
        <MIcon className="page-link-icon" icon="first_page" size="default" />
      </Button>
    </div>
  );
};

const PrevPageLink = (options: PaginatorPrevPageLinkOptions) => {
  return (
    <div className="prev-page-link page-link-margin">
      <Button
        className="nav-button"
        aria-label="Prev"
        theme="tertiary-phantom"
        onClick={options.onClick}
        disabled={options.disabled}
      >
        <MIcon className="page-link-icon" icon="navigate_before" size="default" />
      </Button>
    </div>
  );
};

const NextPageLink = (options: PaginatorNextPageLinkOptions) => {
  return (
    <div className="next-page-link page-link-margin">
      <Button
        className="nav-button"
        aria-label="Next"
        theme="tertiary-phantom"
        onClick={options.onClick}
        disabled={options.disabled}
      >
        <MIcon className="page-link-icon" icon="navigate_next" size="default" />
      </Button>
    </div>
  );
};

const LastPageLink = (options: PaginatorLastPageLinkOptions) => {
  return (
    <div className="last-page-link">
      <Button
        className="nav-button"
        aria-label="Last Page"
        theme="tertiary-phantom"
        onClick={options.onClick}
        disabled={options.disabled}
      >
        <MIcon className="page-link-icon" icon="last_page" size="default" />
      </Button>
    </div>
  );
};

const FirstPageLinkWithBorder = (options: PaginatorFirstPageLinkOptions) => {
  return (
    <div className="first-page-link-border">
      <Button
        className="nav-button"
        aria-label="First Page"
        theme="tertiary"
        onClick={options.onClick}
        disabled={options.disabled}
      >
        <MIcon className="page-link-icon" icon="first_page" size="default" />
      </Button>
    </div>
  );
};

const PrevPageLinkWithBorder = (options: PaginatorPrevPageLinkOptions) => {
  return (
    <div className="prev-page-link-border page-link-margin">
      <Button
        className="nav-button"
        aria-label="Prev"
        theme="tertiary"
        onClick={options.onClick}
        disabled={options.disabled}
      >
        <MIcon className="page-link-icon" icon="navigate_before" size="default" />
      </Button>
    </div>
  );
};

const NextPageLinkWithBorder = (options: PaginatorNextPageLinkOptions) => {
  return (
    <div className="next-page-link-border page-link-margin">
      <Button
        className="nav-button"
        aria-label="Next"
        theme="tertiary"
        onClick={options.onClick}
        disabled={options.disabled}
      >
        <MIcon className="page-link-icon" icon="navigate_next" size="default" />
      </Button>
    </div>
  );
};

const LastPageLinkWithBorder = (options: PaginatorLastPageLinkOptions) => {
  return (
    <div className="last-page-link-border">
      <Button
        className="nav-button"
        aria-label="Last Page"
        theme="tertiary"
        onClick={options.onClick}
        disabled={options.disabled}
      >
        <MIcon className="page-link-icon" icon="last_page" size="default" />
      </Button>
    </div>
  );
};

const RowsPerPageDropdownDropdownTemplate = (options: PaginatorRowsPerPageDropdownOptions) => {
  return (
    <span>
      <Dropdown
        value={options.value}
        options={dropdownOptions(options.options)}
        onChange={options.onChange}
        appendTo={document.body}
        style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
        dropdownIcon={<MIcon icon="keyboard_arrow_down" />}
        ariaLabel="Items per page"
      />
    </span>
  );
};

const RowsPerPageDropdownDropdownTemplateWithLabel = (options: PaginatorRowsPerPageDropdownOptions) => {
  return (
    <>
      <span style={{ userSelect: 'none', marginRight: '12px' }}>Items per page </span>
      <span>
        <Dropdown
          value={options.value}
          options={dropdownOptions(options.options)}
          onChange={options.onChange}
          appendTo={document.body}
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          dropdownIcon={<MIcon icon="keyboard_arrow_down" />}
          ariaLabel="Items per page"
        />
      </span>
    </>
  );
};

const ItemWithSelect = (
  option,
  rowsPerPageDropdownLabel: IDummyOwnProps['rowsPerPageDropdownLabel'] = 'items per page'
): React.ReactNode => {
  return (
    <span className="d-flex align-items-center">
      <MIcon
        icon="check"
        className="ml-n-xxs mr-xxs"
        color="var(--epods--paginator--dropdown-item-selected, transparent)"
      />
      <span className="display-small my-0">
        {option.value} {rowsPerPageDropdownLabel}
      </span>
    </span>
  );
};

const RowsPerPageDropdownDropdownTemplateWithLabelCorporate = (
  options: PaginatorRowsPerPageDropdownOptions & Pick<IDummyOwnProps, 'rowsPerPageDropdownLabel'>
) => {
  const rowsPerPageDropdownDefaultLabel = 'items per page';

  const { rowsPerPageDropdownLabel = rowsPerPageDropdownDefaultLabel, value, onChange, options: _options } = options;

  const pagesTemplate: DropdownProps['valueTemplate'] = (option, props) => {
    if (option) {
      return (
        <div className="flex align-items-center">
          <div>
            {option.value} {rowsPerPageDropdownLabel}
          </div>
        </div>
      );
    }

    return <span>{props.placeholder}</span>;
  };
  return (
    <>
      <span>
        <Dropdown
          panelClassName="corporate-pagination-dropdown"
          value={value}
          options={dropdownOptions(_options)}
          onChange={onChange}
          appendTo={document.body}
          valueTemplate={pagesTemplate}
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          dropdownIcon={<MIcon icon="keyboard_arrow_down" />}
          itemTemplate={(option) => ItemWithSelect(option, rowsPerPageDropdownLabel)}
          ariaLabel={
            typeof rowsPerPageDropdownLabel === 'string' ? rowsPerPageDropdownLabel : rowsPerPageDropdownDefaultLabel
          }
        />
      </span>
    </>
  );
};

const CurrentPageReportWithSimpleInput = (options: PaginatorJumpToPageInputOptions) => {
  const [value, setValue] = React.useState(options.value);
  React.useEffect(() => {
    setValue(options.value);
  }, [options.value]);
  return (
    <span>
      <Input
        style={{ width: '60px', height: '30px' }}
        value={value}
        aria-label="Page number"
        onChange={(event) => {
          // @ts-ignore (PrimeReact type seems wrong, onChange expects an 'onChange' event {value: X})
          options.onChange({ value: event.target.value });
          setValue(event.target.value);
        }}
      />
    </span>
  );
};

const CurrentPageReportWithInputAndLabel = (options: PaginatorJumpToPageInputOptions) => {
  // @ts-ignore (PrimeReact type seems wrong, totalPages is inside props)
  const totalPages = options.props.totalPages!;
  const [value, setValue] = React.useState(options.value);
  React.useEffect(() => {
    setValue(options.value);
  }, [options.value]);
  return (
    <div style={{ display: 'flex' }}>
      <Input
        style={{ width: '60px', height: '30px' }}
        value={value}
        aria-label="Page number"
        onChange={(event) => {
          // @ts-ignore (PrimeReact type seems wrong, onChange expects an 'onChange' event {value: X})
          options.onChange({ value: event.target.value });
          setValue(event.target.value);
        }}
      />
      <span
        style={{
          whiteSpace: 'nowrap',
          marginLeft: '12px',
          marginRight: '12px',
          marginBottom: 'auto',
          marginTop: 'auto',
        }}
      >
        of {totalPages}
      </span>
    </div>
  );
};

const CurrentPageReportWithInputAndGoToLabel = (options: PaginatorJumpToPageInputOptions) => {
  const [value, setValue] = React.useState(options.value);
  React.useEffect(() => {
    setValue(options.value);
  }, [options.value]);
  return (
    <div style={{ display: 'flex' }}>
      <span
        style={{
          whiteSpace: 'nowrap',
          marginLeft: '12px',
          marginRight: '12px',
          marginBottom: 'auto',
          marginTop: 'auto',
        }}
      >
        Go to
      </span>
      <Input
        style={{ width: '60px', height: '30px' }}
        value={value}
        aria-label="Page number"
        onChange={(event) => {
          // @ts-ignore (PrimeReact type seems wrong, onChange expects an 'onChange' event {value: X})
          options.onChange({ value: event.target.value });
          setValue(event.target.value);
        }}
      />
    </div>
  );
};

const CurrentPageReportWithSearch = (options: PaginatorJumpToPageInputOptions, square: boolean) => {
  let items: Option[] = [];
  // @ts-ignore (PrimeReact type seems wrong, totalPages is inside props)
  const totalPages = options.props.totalPages!;
  const [currentPage, setCurrentPage] = React.useState<string>(options.value.toString());

  React.useEffect(() => {
    setCurrentPage(options.value.toString());
  }, [options.value]);

  for (let i = 1; i < totalPages + 1; i++) {
    items.push({
      label: i,
      id: i,
    });
  }
  const onPageInputKeyDown = (event, options: PaginatorJumpToPageInputOptions) => {
    const page = parseInt(event.option.id);
    // @ts-ignore (PrimeReact type seems wrong, onChange expects an 'onChange' event {value: X})
    options.onChange({ value: page });
    setCurrentPage(page.toString());
  };

  return (
    <span>
      <DSDropdown
        clearable={false}
        preset="combo"
        value={[{ label: currentPage, id: currentPage }]}
        onChange={(e) => onPageInputKeyDown(e, options)}
        options={items}
        className={'paginator-combo-select' + (square ? ' dropdown-square' : '')}
        maxDropdownHeight="200px"
        IconsContainerStyle={{ paddingRight: '0' }}
        noResultsMsg=" "
        aria-label="paginator-dropdown"
        DropdownContainerStyle={{ maxWidth: '100px', minWidth: 'fit-content' }}
        overrides={{
          Root: {
            style: ({ $isFocused }) => {
              const isFocused = $isFocused ? { zIndex: 1 } : { zIndex: 0 };
              return {
                ...isFocused,
                position: 'relative',
                borderRadius: '0px !important',
              };
            },
          },
          InputContainer: {
            props: {
              role: undefined,
            },
          },
        }}
      />
    </span>
  );
};

export const Label: PaginatorTemplateOptions = {
  layout: layoutSimple,
  FirstPageLink: FirstPageLink,
  PrevPageLink: PrevPageLink,
  NextPageLink: NextPageLink,
  LastPageLink: LastPageLink,
};

export const LabelBorders: PaginatorTemplateOptions = {
  layout: layoutSimple,
  FirstPageLink: FirstPageLinkWithBorder,
  PrevPageLink: PrevPageLinkWithBorder,
  NextPageLink: NextPageLinkWithBorder,
  LastPageLink: LastPageLinkWithBorder,
};

export const GoTo: PaginatorTemplateOptions = {
  layout: layoutSimpleWithInput,
  FirstPageLink: FirstPageLink,
  PrevPageLink: PrevPageLink,
  NextPageLink: NextPageLink,
  LastPageLink: LastPageLink,
  JumpToPageInput: CurrentPageReportWithSimpleInput,
};

export const GoToBorder: PaginatorTemplateOptions = {
  layout: layoutSimpleWithInput,
  FirstPageLink: FirstPageLinkWithBorder,
  PrevPageLink: PrevPageLinkWithBorder,
  NextPageLink: NextPageLinkWithBorder,
  LastPageLink: LastPageLinkWithBorder,
  JumpToPageInput: CurrentPageReportWithSimpleInput,
};

export const GoToLabel: PaginatorTemplateOptions = {
  layout: layoutSimpleWithInput,
  FirstPageLink: FirstPageLink,
  PrevPageLink: PrevPageLink,
  NextPageLink: NextPageLink,
  LastPageLink: LastPageLink,
  JumpToPageInput: CurrentPageReportWithInputAndLabel,
};

export const GoToLabelBorder: PaginatorTemplateOptions = {
  layout: layoutSimpleWithInput,
  FirstPageLink: FirstPageLinkWithBorder,
  PrevPageLink: PrevPageLinkWithBorder,
  NextPageLink: NextPageLinkWithBorder,
  LastPageLink: LastPageLinkWithBorder,
  JumpToPageInput: CurrentPageReportWithInputAndLabel,
};

export const ItemsLabel: PaginatorTemplateOptions = {
  layout: layout,
  RowsPerPageDropdown: RowsPerPageDropdownDropdownTemplateWithLabel,
  CurrentPageReport: (options: any) => {
    return (
      <span
        style={{
          userSelect: 'none',
          margin: '0 var(--epods--paginator--page-link-margin)',
          textAlign: 'center',
        }}
      >
        {options.first} - {options.last} of {options.totalRecords}
      </span>
    );
  },
  PrevPageLink: PrevPageLink,
  NextPageLink: NextPageLink,
};

export const ItemsLabelBorder: PaginatorTemplateOptions = {
  layout: layout,
  RowsPerPageDropdown: RowsPerPageDropdownDropdownTemplateWithLabel,
  CurrentPageReport: (options: any) => {
    return (
      <span
        style={{
          userSelect: 'none',
          margin: '0 var(--epods--paginator--page-link-margin)',
          textAlign: 'center',
        }}
      >
        {options.first} - {options.last} of {options.totalRecords}
      </span>
    );
  },
  PrevPageLink: PrevPageLinkWithBorder,
  NextPageLink: NextPageLinkWithBorder,
};

export const ButtonsItemsGoTo: PaginatorTemplateOptions = {
  layout: layoutWithPageLinks,
  FirstPageLink: FirstPageLink,
  PrevPageLink: PrevPageLink,
  PageLinks: (options: any) => {
    const highlightClass = options.currentPage === options.page ? 'p-highlight' : '';

    return (
      <Button
        style={{ marginRight: '4px' }}
        className={`${highlightClass} p-page-btn`}
        theme="tertiary-phantom"
        onClick={options.onClick}
        aria-current={options.page === options.currentPage}
      >
        {options.page + 1}
        <Ripple />
      </Button>
    );
  },
  NextPageLink: NextPageLink,
  LastPageLink: LastPageLink,
  RowsPerPageDropdown: RowsPerPageDropdownDropdownTemplate,
  JumpToPageInput: CurrentPageReportWithInputAndGoToLabel,
};

export const ButtonsItemsGoToCorporate = (
  rowsPerPageDropdownLabel?: IDummyOwnProps['rowsPerPageDropdownLabel']
): PaginatorTemplateOptions => ({
  layout: layoutWithPageLinksCorporate,
  PrevPageLink: PrevPageLink,
  PageLinks: (options: PaginatorPageLinksOptions) => {
    const highlightClass = options.currentPage === options.page ? 'p-highlight' : '';

    return (
      <Button
        style={{ marginRight: '4px' }}
        className={`${highlightClass} p-page-btn`}
        theme="tertiary-phantom"
        onClick={options.onClick}
        aria-current={options.page === options.currentPage}
      >
        {options.page + 1}
        <Ripple />
      </Button>
    );
  },
  NextPageLink: NextPageLink,
  RowsPerPageDropdown: (props) =>
    RowsPerPageDropdownDropdownTemplateWithLabelCorporate({ ...props, rowsPerPageDropdownLabel }),
  JumpToPageInput: CurrentPageReportWithInputAndGoToLabel,
});

export const ButtonsItemsGoToBorder: PaginatorTemplateOptions = {
  layout: layoutWithPageLinks,
  FirstPageLink: FirstPageLinkWithBorder,
  PrevPageLink: (options: PaginatorPrevPageLinkOptions) => {
    return (
      <Button
        aria-label="Prev"
        iconAfter="navigate_before"
        theme="tertiary"
        style={{ ...marginSize('0px', '4px', '0px', '4px') }}
        onClick={options.onClick}
        disabled={options.disabled}
      ></Button>
    );
  },
  PageLinks: (options: PaginatorPageLinksOptions) => {
    const highlightClass = options.currentPage === options.page ? 'p-highlight' : '';

    return (
      <Button
        style={{ marginRight: '4px' }}
        className={`${highlightClass} p-page-btn`}
        theme="tertiary"
        onClick={options.onClick}
        aria-current={options.page === options.currentPage}
      >
        {options.page + 1}
        <Ripple />
      </Button>
    );
  },
  NextPageLink: (options: PaginatorNextPageLinkOptions) => {
    return (
      <Button
        aria-label="Next"
        iconAfter="navigate_next"
        theme="tertiary"
        style={{ marginRight: '4px' }}
        onClick={options.onClick}
        disabled={options.disabled}
      ></Button>
    );
  },
  LastPageLink: LastPageLinkWithBorder,
  RowsPerPageDropdown: RowsPerPageDropdownDropdownTemplate,
  JumpToPageInput: CurrentPageReportWithInputAndGoToLabel,
};

export const Toolbar: PaginatorTemplateOptions = {
  layout: layoutToolbar,
  FirstPageLink: (options: PaginatorFirstPageLinkOptions) => {
    return (
      <Button
        aria-label="First page"
        iconAfter="first_page"
        shape="square"
        theme="tertiary-phantom"
        className="first-page-toolbar"
        onClick={options.onClick}
        disabled={options.disabled}
      ></Button>
    );
  },
  PrevPageLink: (options: PaginatorPrevPageLinkOptions) => {
    return (
      <Button
        aria-label="Prev"
        iconAfter="navigate_before"
        shape="square"
        theme="tertiary-phantom"
        onClick={options.onClick}
        disabled={options.disabled}
        className="prev-page-toolbar"
      ></Button>
    );
  },
  NextPageLink: (options: PaginatorNextPageLinkOptions) => {
    return (
      <Button
        aria-label="Next"
        iconAfter="navigate_next"
        shape="square"
        theme="tertiary-phantom"
        onClick={options.onClick}
        disabled={options.disabled}
        className="next-page-toolbar"
      ></Button>
    );
  },
  LastPageLink: (options: PaginatorLastPageLinkOptions) => {
    return (
      <Button
        aria-label="Last page"
        iconAfter="last_page"
        shape="square"
        theme="tertiary-phantom"
        onClick={options.onClick}
        disabled={options.disabled}
        className="last-page-toolbar"
      ></Button>
    );
  },
  JumpToPageInput: (options: PaginatorJumpToPageInputOptions) => {
    return CurrentPageReportWithSearch(options, true);
  },
};

export const getPaginatorTemplate = (
  template?: ExtendedPaginatorTemplate,
  rowsPerPageDropdownLabel?: IDummyOwnProps['rowsPerPageDropdownLabel']
) => {
  let paginatorStyle: ExtendedPaginatorTemplate | undefined;

  switch (template) {
    case 'Label':
      paginatorStyle = Label;
      break;

    case 'LabelBorder':
      paginatorStyle = LabelBorders;
      break;

    case 'GoTo':
      paginatorStyle = GoTo;
      break;

    case 'GoToBorder':
      paginatorStyle = GoToBorder;
      break;

    case 'GoToLabel':
      paginatorStyle = GoToLabel;
      break;

    case 'GoToLabelBorder':
      paginatorStyle = GoToLabelBorder;
      break;

    case 'ButtonsItemsGoToCorporate':
      paginatorStyle = ButtonsItemsGoToCorporate(rowsPerPageDropdownLabel);
      break;

    case 'ButtonsItemsGoTo':
      paginatorStyle = ButtonsItemsGoTo;
      break;

    case 'ButtonsItemsGoToBorder':
      paginatorStyle = ButtonsItemsGoToBorder;
      break;

    case 'ItemsLabel':
      paginatorStyle = ItemsLabel;
      break;

    case 'ItemsLabelBorder':
      paginatorStyle = ItemsLabelBorder;
      break;

    case 'Toolbar':
      paginatorStyle = Toolbar;
      break;

    default:
      paginatorStyle = template;
      break;
  }

  return paginatorStyle;
};

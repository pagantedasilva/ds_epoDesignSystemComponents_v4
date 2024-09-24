import React, { useState } from 'react';
import { Paginator } from '../../index';

export default {
  title: 'Navigation/Paginator',
  component: Paginator,
  argTypes: {},
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const PaginatorLabel = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
    setCurrentPage(event.page + 1);
  };

  return (
    <Paginator
      paginatorTemplate="Label"
      first={customFirst}
      page={currentPage}
      rows={customRows}
      totalRecords={120}
      setCurrentPage={setCurrentPage}
      setCustomFirst={setCustomFirst}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorLabelWithBorder = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
    setCurrentPage(event.page + 1);
  };

  return (
    <Paginator
      paginatorTemplate="LabelBorder"
      first={customFirst}
      page={currentPage}
      rows={customRows}
      totalRecords={120}
      setCurrentPage={setCurrentPage}
      setCustomFirst={setCustomFirst}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorGoTo = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
    setCurrentPage(event.page + 1);
  };

  return (
    <Paginator
      paginatorTemplate="GoTo"
      first={customFirst}
      page={currentPage}
      rows={customRows}
      totalRecords={120}
      setCurrentPage={setCurrentPage}
      setCustomFirst={setCustomFirst}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorGoToWithBorder = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
    setCurrentPage(event.page + 1);
  };

  return (
    <Paginator
      paginatorTemplate="GoToBorder"
      first={customFirst}
      page={currentPage}
      rows={customRows}
      totalRecords={120}
      setCurrentPage={setCurrentPage}
      setCustomFirst={setCustomFirst}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorGoToLabel = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
    setCurrentPage(event.page + 1);
  };

  return (
    <Paginator
      paginatorTemplate="GoToLabel"
      first={customFirst}
      page={currentPage}
      rows={customRows}
      totalRecords={120}
      setCurrentPage={setCurrentPage}
      setCustomFirst={setCustomFirst}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorGoToLabelWithBorder = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
    setCurrentPage(event.page + 1);
  };

  return (
    <Paginator
      paginatorTemplate="GoToLabelBorder"
      first={customFirst}
      page={currentPage}
      rows={customRows}
      totalRecords={120}
      setCurrentPage={setCurrentPage}
      setCustomFirst={setCustomFirst}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorItemsLabel = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
    setCurrentPage(event.page + 1);
  };

  return (
    <Paginator
      paginatorTemplate="ItemsLabel"
      first={customFirst}
      page={currentPage}
      rows={customRows}
      totalRecords={120}
      setCurrentPage={setCurrentPage}
      setCustomFirst={setCustomFirst}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorItemsLabelWithBorder = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
    setCurrentPage(event.page + 1);
  };

  return (
    <Paginator
      paginatorTemplate="ItemsLabelBorder"
      first={customFirst}
      page={currentPage}
      rows={customRows}
      totalRecords={120}
      setCurrentPage={setCurrentPage}
      setCustomFirst={setCustomFirst}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorButtonsItemsGoToCorporate = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
    setCurrentPage(event.page + 1);
  };

  return (
    <div className="corporate-paginator">
      <style>
        {`
.corporate-paginator .p-dropdown {
	--epods--paginator--rows-dropdown-width: auto;
	border-color: var(--epods--color-bg-secondary) !important;
}

.corporate-paginator .p-dropdown:focus {
	box-shadow: 0 0 0 2px cyan !important
}

.corporate-paginator .p-dropdown.p-focus{
	outline-color: cyan !important
}
.corporate-paginator{
	--epods--paginator--rows-dropdown-width: auto;
	--epods--color-bg-input: var(--epods--color-bg-secondary);
	--epods--color-border: #404955;
	--epods--color-bg-paginator-toggle: #404955;
	--epods--paginator-background-color-hover: var(--epods--color-bluegrey-800);
}
.corporate-paginator .p-paginator-pages button:focus{
	box-shadow: 0 0 0 2.01px  cyan !important
}

.corporate-paginator .p-paginator-pages button.p-highlight,
.corporate-paginator .p-paginator-pages button.p-highlight:hover {
	color: white
}
.corporate-paginator .p-paginator-pages button:not(.p-highlight):hover {
	background-color: var(--epods--color-bg-secondary) !important;
}
.corporate-paginator .prev-page-link,
.corporate-paginator .next-page-link {
	border-width: 0px !important;
}
.p-dropdown:not(.p-disabled).p-focus {
	box-shadow: none !important;
}
`}
      </style>
      <Paginator
        paginatorTemplate="ButtonsItemsGoToCorporate"
        first={customFirst}
        page={currentPage}
        rows={customRows}
        totalRecords={120}
        setCurrentPage={setCurrentPage}
        setCustomFirst={setCustomFirst}
        onPageChange={onCustomPageChange}
      />
    </div>
  );
};

export const PaginatorButtonsItemsGoTo = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
    setCurrentPage(event.page + 1);
  };

  return (
    <Paginator
      paginatorTemplate="ButtonsItemsGoTo"
      first={customFirst}
      page={currentPage}
      rows={customRows}
      totalRecords={120}
      setCurrentPage={setCurrentPage}
      setCustomFirst={setCustomFirst}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorButtonsItemsGoToWithBorder = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
    setCurrentPage(event.page + 1);
  };

  return (
    <Paginator
      paginatorTemplate="ButtonsItemsGoToBorder"
      first={customFirst}
      page={currentPage}
      rows={customRows}
      totalRecords={120}
      setCurrentPage={setCurrentPage}
      setCustomFirst={setCustomFirst}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorToolbar = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);
  const [currentPage, setCurrentPage] = useState([{ label: 1, id: 1 }]);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
    setCurrentPage([{ label: event.page + 1, id: event.page + 1 }]);
  };

  return (
    <Paginator
      paginatorTemplate="Toolbar"
      first={customFirst}
      page={currentPage}
      rows={customRows}
      totalRecords={120}
      setCurrentPage={setCurrentPage}
      setCustomFirst={setCustomFirst}
      onPageChange={onCustomPageChange}
    />
  );
};

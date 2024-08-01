import React, { useState } from 'react';
import { Paginator } from '..';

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

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
  };

  return (
    <Paginator
      template="Label"
      first={customFirst}
      rows={customRows}
      totalRecords={120}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorLabelWithBorder = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
  };

  return (
    <Paginator
      template="LabelBorder"
      first={customFirst}
      rows={customRows}
      totalRecords={120}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorGoTo = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
  };

  return (
    <Paginator
      template="GoTo"
      first={customFirst}
      rows={customRows}
      totalRecords={120}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorGoToWithBorder = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
  };

  return (
    <Paginator
      template="GoToBorder"
      first={customFirst}
      rows={customRows}
      totalRecords={120}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorGoToLabel = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
  };

  return (
    <Paginator
      template="GoToLabel"
      first={customFirst}
      rows={customRows}
      totalRecords={120}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorGoToLabelWithBorder = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
  };

  return (
    <Paginator
      template="GoToLabelBorder"
      first={customFirst}
      rows={customRows}
      totalRecords={120}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorItemsLabel = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
  };

  return (
    <Paginator
      template="ItemsLabel"
      first={customFirst}
      rows={customRows}
      totalRecords={120}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorItemsLabelWithBorder = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
  };

  return (
    <Paginator
      template="ItemsLabelBorder"
      first={customFirst}
      rows={customRows}
      totalRecords={120}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorButtonsItemsGoToCorporate = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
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
        template="ButtonsItemsGoToCorporate"
        first={customFirst}
        rows={customRows}
        totalRecords={120}
        onPageChange={onCustomPageChange}
      />
    </div>
  );
};

export const PaginatorButtonsItemsGoTo = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
  };

  return (
    <Paginator
      template="ButtonsItemsGoTo"
      first={customFirst}
      rows={customRows}
      totalRecords={120}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorButtonsItemsGoToWithBorder = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
  };

  return (
    <Paginator
      template="ButtonsItemsGoToBorder"
      first={customFirst}
      rows={customRows}
      totalRecords={120}
      onPageChange={onCustomPageChange}
    />
  );
};

export const PaginatorToolbar = () => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(10);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
  };

  return (
    <Paginator
      template="Toolbar"
      first={customFirst}
      rows={customRows}
      totalRecords={120}
      onPageChange={onCustomPageChange}
    />
  );
};

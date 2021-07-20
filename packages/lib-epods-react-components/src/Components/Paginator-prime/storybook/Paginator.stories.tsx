import React, { useState } from 'react';
import { Paginator } from '../';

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
    }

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
    }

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
    }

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
    }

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
    }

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
    }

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
    }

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
    }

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

export const PaginatorButtonsItemsGoTo = () => {
	const [customFirst, setCustomFirst] = useState(0);
	const [customRows, setCustomRows] = useState(10);
	const [currentPage, setCurrentPage] = useState(1);

	const onCustomPageChange = (event) => {
		setCustomFirst(event.first);
        setCustomRows(event.rows);
        setCurrentPage(event.page + 1);
    }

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
    }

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
        setCurrentPage([{ label: (event.page + 1), id: (event.page + 1) }]);
    }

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
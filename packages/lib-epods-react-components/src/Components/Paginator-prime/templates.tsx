import React from 'react';
import { Button } from '../Button';
import { Dropdown } from 'primereact/dropdown';
import { Input } from '../Input';
import { Ripple } from 'primereact/ripple';
import { PaginatorTemplateOptions } from './types';

const layoutSimple = 'FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink';
const layoutWithPageLinks = 'FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown CurrentPageReport';
const layout = 'RowsPerPageDropdown CurrentPageReport PrevPageLink NextPageLink';
const layoutToolbar = 'FirstPageLink PrevPageLink RowsPerPageDropdown NextPageLink LastPageLink';

const dropdownOptions = [
    { label: 5, value: 5 },
    { label: 10, value: 10 },
    { label: 20, value: 20 },
    { label: 50, value: 50 }
];

const FirstPageLink = (options: any) => {
    return (
        <Button aria-label="First Page" iconAfter="first_page" theme="minimal" onClick={options.onClick} disabled={options.disabled}></Button>
    )
};

const PrevPageLink = (options: any) => {
    return (
        <Button aria-label="Prev" iconAfter="chevron_left" theme="minimal" style={{margin: '8px'}} onClick={options.onClick} disabled={options.disabled}></Button>
    )
};

const NextPageLink = (options: any) => {
    return (
        <Button aria-label="Next" iconAfter="chevron_right" theme="minimal" style={{margin: '8px'}} onClick={options.onClick} disabled={options.disabled}></Button>
    )
};

const LastPageLink = (options: any) => {
    return (
        <Button aria-label="Last Page" iconAfter="last_page" theme="minimal" onClick={options.onClick} disabled={options.disabled}></Button>
    )
}

const FirstPageLinkWithBorder = (options: any) => {
    return (
        <Button aria-label="First Page" iconAfter="first_page" theme="tertiary" onClick={options.onClick} disabled={options.disabled}></Button>
    )
};

const PrevPageLinkWithBorder = (options: any) => {
    return (
        <Button aria-label="Prev" iconAfter="chevron_left" theme="tertiary" style={{margin: '8px'}} onClick={options.onClick} disabled={options.disabled}></Button>
    )
};

const NextPageLinkWithBorder = (options: any) => {
    return (
        <Button aria-label="Next" iconAfter="chevron_right" theme="tertiary" style={{margin: '8px'}} onClick={options.onClick} disabled={options.disabled}></Button>
    )
};

const LastPageLinkWithBorder = (options: any) => {
    return (
        <Button aria-label="Last Page" iconAfter="last_page" theme="tertiary" onClick={options.onClick} disabled={options.disabled}></Button>
    )
}

const RowsPerPageDropdownDropdownTemplate = (options: any) => {
    return (
        <>
            <Dropdown value={options.value} options={dropdownOptions} onChange={options.onChange} appendTo={document.body}/>
        </>
    )
}

const RowsPerPageDropdownDropdownTemplateWithLabel = (options: any) => {
    return (
        <>
            <span style={{ userSelect: 'none', marginRight: '12px' }}>Items per page </span>
            <Dropdown value={options.value} options={dropdownOptions} onChange={options.onChange} appendTo={document.body}/>
        </>
    )
}

const CurrentPageReportWithSimpleInput = (props: any) => {
    return (
        <span>
            <Input style={{ width: '60px'}} value={props.page} onKeyDown={(e) => onPageInputKeyDown(e, props)} onChange={(e) => onPageInputChange(e, props)}/>
        </span>
    )
}

const CurrentPageReportWithInputAndLabel = (props: any) => {
    return  (
        <div style={{ display: 'flex'}} >
            <Input style={{ width: '60px' }} value={props.page} onKeyDown={(e) => onPageInputKeyDown(e, props)} onChange={(e) => onPageInputChange(e, props)}/>
            <span style={{ whiteSpace: 'nowrap', marginLeft: '12px', marginRight: '12px', marginBottom: 'auto', marginTop: 'auto'}}>of {props.rows}</span>
        </div>
    )
}

const CurrentPageReportWithInputAndGoToLabel = (props: any) => {
    return  (
        <div style={{ display: 'flex'}} >
            <span style={{ whiteSpace: 'nowrap', marginLeft: '12px', marginRight: '12px', marginBottom: 'auto', marginTop: 'auto'}}>Go to</span>
            <Input style={{ width: '60px' }} value={props.page} onKeyDown={(e) => onPageInputKeyDown(e, props)} onChange={(e) => onPageInputChange(e, props)}/>
        </div>
    )
}

const onPageInputKeyDown = (event: any, props: any) => {
    if (event.key === 'Enter') {
        const page = props.page;
        const first = page ? props.rows * (page - 1) : 0;
        props.setCustomFirst(first);
    }
}

const onPageInputChange = (event: any, props: any) => {
    props.setCurrentPage(event.target.value);
}

export const Label: PaginatorTemplateOptions = {
    layout: layoutSimple,
    FirstPageLink: FirstPageLink,
    PrevPageLink: PrevPageLink,
    NextPageLink: NextPageLink,
    LastPageLink: LastPageLink,
}

export const LabelBorders: PaginatorTemplateOptions = {
    layout: layoutSimple,
    FirstPageLink: FirstPageLinkWithBorder,
    PrevPageLink: PrevPageLinkWithBorder,
    NextPageLink: NextPageLinkWithBorder,
    LastPageLink: LastPageLinkWithBorder
}

export const GoTo: PaginatorTemplateOptions = {
    layout: layoutSimple,
    FirstPageLink: FirstPageLink,
    PrevPageLink: PrevPageLink,
    NextPageLink: NextPageLink,
    LastPageLink: LastPageLink
}

export const GoToBorder: PaginatorTemplateOptions = {
    layout: layoutSimple,
    FirstPageLink: FirstPageLinkWithBorder,
    PrevPageLink: PrevPageLinkWithBorder,
    NextPageLink: NextPageLinkWithBorder,
    LastPageLink: LastPageLinkWithBorder
}

export const GoToLabel: PaginatorTemplateOptions = {
    layout: layoutSimple,
    FirstPageLink: FirstPageLink,
    PrevPageLink: PrevPageLink,
    NextPageLink: NextPageLink,
    LastPageLink: LastPageLink
}

 export const GoToLabelBorder: PaginatorTemplateOptions = {
    layout: layoutSimple,
    FirstPageLink: FirstPageLinkWithBorder,
    PrevPageLink: PrevPageLinkWithBorder,
    NextPageLink: NextPageLinkWithBorder,
    LastPageLink: LastPageLinkWithBorder
}


export const ItemsLabel: PaginatorTemplateOptions = {
    layout: layout,
    RowsPerPageDropdown: RowsPerPageDropdownDropdownTemplateWithLabel,
        CurrentPageReport: (options: any) => {
            return (
                <span style={{ userSelect: 'none', width: '100px', textAlign: 'center' }}>
                    {options.first} - {options.last} of {options.totalRecords}
                </span>
            )
        },
    PrevPageLink: PrevPageLink,
    NextPageLink: NextPageLink
};

export const ItemsLabelBorder: PaginatorTemplateOptions = {
    layout: layout,
    RowsPerPageDropdown: RowsPerPageDropdownDropdownTemplateWithLabel,
    CurrentPageReport: (options: any) => {
        return (
            <span style={{ userSelect: 'none', width: '100px', textAlign: 'center' }}>
                {options.first} - {options.last} of {options.totalRecords}
            </span>
        )
    },
    PrevPageLink: PrevPageLinkWithBorder,
    NextPageLink: NextPageLinkWithBorder
};

export const ButtonsItemsGoTo: PaginatorTemplateOptions = {
    layout: layoutWithPageLinks,
    FirstPageLink: FirstPageLink,
    PrevPageLink: PrevPageLink,
    PageLinks: (options: any) => {
        return (
            <Button style={{ marginRight: '4px'}} className={options.className} theme="minimal" onClick={options.onClick}>
                {options.page + 1}
                <Ripple />
            </Button>
        )
    },
    NextPageLink: NextPageLink,
    LastPageLink: LastPageLink,
    RowsPerPageDropdown: RowsPerPageDropdownDropdownTemplate
};

export const ButtonsItemsGoToBorder: PaginatorTemplateOptions = {
    layout: layoutWithPageLinks,
    FirstPageLink: FirstPageLinkWithBorder,
    PrevPageLink: PrevPageLinkWithBorder,
    PageLinks: (options: any) => {
        console.log(options);
        return (
            <Button style={{ marginRight: '4px'}} className={options.className} theme="tertiary" onClick={options.onClick}>
                {options.page + 1}
                <Ripple />
            </Button>
        )
    },
    NextPageLink: NextPageLinkWithBorder,
    LastPageLink: LastPageLinkWithBorder,
    RowsPerPageDropdown: RowsPerPageDropdownDropdownTemplate
};

export const Toolbar: PaginatorTemplateOptions = {
    layout: layoutToolbar,
    FirstPageLink: (options: any) => {
        return (
            <Button aria-label="Prev" iconAfter="first_page" theme="tertiary" style={{ margin: 0, borderTopRightRadius: 0, borderBottomRightRadius: 0 }} onClick={options.onClick} disabled={options.disabled}></Button>
        )
    },
    PrevPageLink: (options: any) => {
        return (
            <Button aria-label="Prev" iconAfter="chevron_left" theme="tertiary" style={{ margin: 0, borderRadius: 0}} onClick={options.onClick} disabled={options.disabled}></Button>
        )
    },
    RowsPerPageDropdown: RowsPerPageDropdownDropdownTemplate,
    NextPageLink: (options: any) => {
        return (
            <Button aria-label="Next" iconAfter="chevron_right" theme="tertiary" style={{ margin: 0, borderRadius: 0}} onClick={options.onClick} disabled={options.disabled}></Button>
        )
    },
    LastPageLink: (options: any) => {
        return (
            <Button aria-label="Next" iconAfter="last_page" theme="tertiary" style={{ margin: 0, borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }} onClick={options.onClick} disabled={options.disabled}></Button>
        )
    }
}

export const getPaginatorTemplate = (props: any) => {
    let paginatorStyle: any;
	switch(props.paginatorTemplate) {
		case 'Label':
			paginatorStyle = Label;
			break;

		case 'LabelBorders':
			paginatorStyle = LabelBorders;
			break;

		case 'GoTo':
            GoTo.CurrentPageReport = CurrentPageReportWithSimpleInput(props);
			paginatorStyle = GoTo;
			break;

		case 'GoToBorder':
            GoToBorder.CurrentPageReport = CurrentPageReportWithSimpleInput(props);
			paginatorStyle = GoToBorder;
			break;

		case 'GoToLabel':
            GoToLabel.CurrentPageReport = CurrentPageReportWithInputAndLabel(props);
			paginatorStyle = GoToLabel;
			break;

		case 'GoToLabelBorder':
            GoToLabelBorder.CurrentPageReport = CurrentPageReportWithInputAndLabel(props);
			paginatorStyle = GoToLabelBorder;
			break;

        case 'ButtonsItemsGoTo':
            ButtonsItemsGoTo.CurrentPageReport = CurrentPageReportWithInputAndGoToLabel(props);
            paginatorStyle = ButtonsItemsGoTo;
            break;

        case 'ButtonsItemsGoToBorder':
            ButtonsItemsGoToBorder.CurrentPageReport = CurrentPageReportWithInputAndGoToLabel(props);
            paginatorStyle = ButtonsItemsGoToBorder;
            break;

		case 'ItemsLabel':
			paginatorStyle = ItemsLabel;
			break;

		case 'ItemsLabelBorder':
			paginatorStyle = ItemsLabelBorder;
			break;

		case 'templateToolbar':
			paginatorStyle = Toolbar;
			break;
			
		default:
			paginatorStyle = undefined;
			break;
	}

    return paginatorStyle;
}
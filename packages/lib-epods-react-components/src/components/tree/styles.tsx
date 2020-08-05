import { withStyle } from 'baseui';
import { StyledHead, StyledHeadCell, StyledBody, StyledRow, StyledCell, StyledAction } from 'baseui/table';

import { StyledTable } from 'baseui/table-grid';

export const TableTreeEpoTable = withStyle(StyledTable, () => {
	return {
		//border: $theme.borders.borderCustom
	};
});

export const TableTreeEpoCell = withStyle(StyledCell, {
	// borderBottom: "1px solid #cccccc",
	textAlign: 'left',
	paddingTop: '.5em',
	paddingRight: '.7em',
	paddingBottom: '.5em',
	paddingLeft: '.7em',
	lineHeight: '1.5',
	verticalAlign: 'middle',
	alignItems: 'center',
	fontSize: '16px',
	fontFamily: 'var(--epods--font-secondary)',
	fontWeight: 'normal',
	width: 'auto',
	//position: "var(--epods--property-position-relative)";
});

export const TableTreeEpoRow = withStyle(StyledRow, {
	borderBottomWidth: '1px',
	borderBottomStyle: 'solid',
	borderBottomColor: '#ddd',
});

export const TableTreeEpoStyledHead = withStyle(StyledHead, {
	borderTopWidth: '0px',
	borderBottomWidth: '0px',
	borderRightWidth: '0px',
	borderLeftWidth: '0px',
	boxShadow: 'none',
	display: 'none',
});
export const TableTreeEpoStyledHeadCell = withStyle(StyledHeadCell, {
	borderTopWidth: '0px',
	borderBottomWidth: '0px',
	borderRightWidth: '0px',
	borderLeftWidth: '0px',
	paddingTop: '1em',
	paddingRight: '.7em',
	paddingBottom: '1em',
	paddingLeft: '.7em',
	borderBottom: '1px solid #ddd',
	lineHeight: '1.5',
	fontWeight: 'bold',
	fontSize: '16px',
	color: '#333333',
	verticalAlign: 'middle',
	width: 'auto',
	display: 'none',
});

export const TableTreeEpoStyledBody = withStyle(StyledBody, {
	borderTopWidth: '0px',
	borderBottomWidth: '0px',
	borderRightWidth: '0px',
	borderLeftWidth: '0px',
});

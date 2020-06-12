import React from 'react';
import { ThemeProvider } from 'baseui';
import { withStyle } from 'baseui';
import { StyledTable, StyledHead, StyledHeadCell, StyledBody, StyledRow, StyledCell } from 'baseui/table';
import { Paragraph3 } from 'baseui/typography';
import { Checkbox } from 'baseui/checkbox';

import { IDummyProps, ISmartState } from './types';
import { Theme } from '../../themes/epo/index';

const StyledCheckboxCell = withStyle(StyledCell, {
	maxWidth: '80px',
	borderRight: '1px solid #ccc',
	borderBottom: '1px solid #ccc',
});

const StyledCheckboxCellHeading = withStyle(StyledCell, {
	maxWidth: '80px',
});

const StyledDefaultCell = withStyle(StyledCell, {
	borderBottom: '1px solid #ccc',
});

const StyledRowChecked = withStyle<typeof StyledRow, { $isChecked: boolean }>(StyledCell, ({ $isChecked }) => ({
	backgroundColor: $isChecked ? '#4991EA' : '',
	padding: '0px',
}));

const View = (props: IDummyProps) => {
	return (
		<ThemeProvider theme={Theme}>
			<h1>{props.title}</h1>
			<StyledTable>
				<StyledHead $width="">
					<StyledCheckboxCellHeading>Checkbox</StyledCheckboxCellHeading>
					<StyledDefaultCell>First Name</StyledDefaultCell>
					<StyledDefaultCell>Last Name</StyledDefaultCell>
					<StyledDefaultCell>Email</StyledDefaultCell>
				</StyledHead>
				<StyledBody $width="">
					{props.data.map((row, index) => (
						<StyledRowChecked key={index} $isChecked={row[0]}>
							<StyledCheckboxCell>
								<React.Fragment>
									{row[0] === true ? (
										<Checkbox checked={true} onChange={() => alert('change')} />
									) : (
										<Checkbox onChange={() => alert('change')} />
									)}
								</React.Fragment>
							</StyledCheckboxCell>
							<StyledDefaultCell>
								<Paragraph3 as="div">{row[1]}</Paragraph3>
							</StyledDefaultCell>
							<StyledDefaultCell>{row[2]}</StyledDefaultCell>
							<StyledDefaultCell>{row[3]}</StyledDefaultCell>
						</StyledRowChecked>
					))}
				</StyledBody>
			</StyledTable>
		</ThemeProvider>
	);
};

export default View;

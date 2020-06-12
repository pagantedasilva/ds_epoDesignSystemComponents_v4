import React from 'react';
import { Theme } from '../../themes/epo';
import { Button } from '../button';
import { Icon } from '../icon';
import { Tag as EpoTag } from '../tag';
import { TableTreeEpoCell, TableTreeEpoTable } from './styles';
import { useStyletron, ThemeProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { withPermissionsProps } from '../../hoc';
import { IDummyProps } from './types';

type EpoType = IDummyProps & withPermissionsProps;

function specialCells(element: string, value: any, row: any) {
	if (row.allowed === false && row.displayMode === 1) {
		return null;
	} else {
		if (value) {
			if (element == 'customTag') {
				if (value.color == 'red') {
					return (
						<EpoTag numberRed closeable={false} allowed={row.allowed} displayMode={row.displayMode}>
							{value.value}
						</EpoTag>
					);
				} else {
					return (
						<EpoTag numberGreen closeable={false} allowed={row.allowed} displayMode={row.displayMode}>
							{value.value}
						</EpoTag>
					);
				}
			}
		}
		return value;
	}
}

function NestedRow(props: { task: any; level: number; items: any[]; sizes: any[] }) {
	const [expanded, setExpanded] = React.useState(false);

	const cells: any[] = [];
	props.items.forEach((element: any, index: any) => {
		if (index > 0) {
			cells.push(
				<TableTreeEpoCell key={Date.now() + index} style={{ direction: 'rtl' }}>
					{specialCells(element, props.task[element], props.task)}
				</TableTreeEpoCell>,
			);
		}
	});

	if (props.task.allowed === false && props.task.displayMode === 1) {
		return null;
	} else {
		return (
			<React.Fragment>
				<TableTreeEpoCell>
					<div style={{ paddingLeft: 'calc(' + props.level + ' * 30px)' }}>
						{props.task.items.length > 0 && (
							<span>
								{expanded ? (
									<Icon icon="keyboard_arrow_down" for="onlyIconButton" />
								) : (
									<Icon icon="keyboard_arrow_right" for="onlyIconButton" />
								)}
								<Button
									noMargin
									noPadding
									onClick={() => setExpanded(!expanded)}
									theme="small tertiary"
									allowed={props.task.allowed}
									displayMode={props.task.displayMode}
								>
									{props.task[props.items[0]]}
								</Button>
							</span>
						)}
						{props.task.items.length == 0 && (
							<span style={{ marginLeft: '24px' }}>
								<Button
									noMargin
									noPadding
									theme="small minimal"
									onClick={(e: any) => props.task.onClick(e)}
									allowed={props.task.allowed}
									displayMode={props.task.displayMode}
								>
									{props.task[props.items[0]]}
								</Button>
							</span>
						)}
					</div>
				</TableTreeEpoCell>
				{cells}
				{expanded && props.task.items.length > 0 && (
					<NestedTable
						tasks={props.task.items}
						level={props.level + 1}
						items={props.items}
						sizes={props.sizes}
					/>
				)}
			</React.Fragment>
		);
	}
}

function NestedTable(props: { tasks: any[]; level: number; items: any[]; sizes: any[] }) {
	const [useCss] = useStyletron();
	return (
		<div
			className={useCss({
				gridColumn: 'span ' + props.items.length,
			})}
		>
			<TableTreeEpoTable
				key={Date.now()}
				$gridTemplateColumns={props.sizes + '; overflow-x: hidden; border: none'}
			>
				{props.tasks.map((task: any, index: any) => {
					return (
						<NestedRow
							key={Date.now() + index}
							task={task}
							level={props.level}
							items={props.items}
							sizes={props.sizes}
						/>
					);
				})}
			</TableTreeEpoTable>
		</div>
	);
}

function Row({ row, items, sizes }: any) {
	const [expanded, setExpanded] = React.useState(false);

	const cells: any[] = [];
	items.forEach((element: any, index: any) => {
		if (index > 0) {
			cells.push(
				<TableTreeEpoCell key={Date.now() + index} data-uniq={index} style={{ direction: 'rtl' }}>
					{specialCells(element, row[element], row)}
				</TableTreeEpoCell>,
			);
		}
	});

	if (row.allowed === false && row.displayMode === 1) {
		return null;
	} else {
		return (
			<React.Fragment>
				<TableTreeEpoCell>
					{row.items.length > 0 && (
						<span>
							{expanded ? (
								<Icon icon="keyboard_arrow_down" for="onlyIconButton" />
							) : (
								<Icon icon="keyboard_arrow_right" for="onlyIconButton" />
							)}
							<Button
								noMargin
								noPadding
								onClick={() => setExpanded(!expanded)}
								theme="small tertiary"
								allowed={row.allowed}
								displayMode={row.displayMode}
							>
								{row[items[0]]}
							</Button>
						</span>
					)}
					{row.items.length == 0 && (
						<span style={{ marginLeft: '24px' }}>
							<Button
								noMargin
								noPadding
								theme="small minimal"
								onClick={(e: any) => row.onClick(e)}
								allowed={row.allowed}
								displayMode={row.displayMode}
							>
								{row[items[0]]}
							</Button>
						</span>
					)}
				</TableTreeEpoCell>
				{cells}

				{expanded && <NestedTable tasks={row.items} level={1} items={items} sizes={sizes} />}
			</React.Fragment>
		);
	}
}

const View = (props: EpoType) => {
	const { sizes, items } = props.headers;

	const TableTreeComponent = () => (
		<ThemeProvider theme={Theme}>
			<TableTreeEpoTable $gridTemplateColumns={sizes + '; overflow-x: ' + props.overflowX + '; border: none'}>
				{props.data &&
					props.data.map((row: any, index: any) => {
						return <Row key={Date.now() + index} row={row} items={items} sizes={sizes} />;
					})}
			</TableTreeEpoTable>
		</ThemeProvider>
	);

	return (
		<>
			{props.engine ? (
				<StyletronProvider value={props.engine}>
					<TableTreeComponent />
				</StyletronProvider>
			) : (
				<TableTreeComponent />
			)}
		</>
	);
};

export default View;

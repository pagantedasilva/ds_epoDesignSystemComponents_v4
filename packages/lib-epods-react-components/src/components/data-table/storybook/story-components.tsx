import React, { useState, useEffect } from 'react';
import { DataTable, Button, Column } from '../../..';

const dataCars = [
	{
		brand: 'VW',
		year: 2012,
		color: 'Orange',
		vin: 'dsad231ff',
		img: 'https://i.picsum.photos/id/906/300/150.jpg?hmac=hYSMSbH4eRVGc-RLbokf3JokjGJqZ1Mjbl7hNRKYVJU',
	},
	{
		brand: 'Audi',
		year: 2011,
		color: 'Black',
		vin: 'gwregre345',
		img: 'https://i.picsum.photos/id/816/300/150.jpg?hmac=tuVOJVVQ_pfVW3mMoliusUptvUiss0_wk0XDbaZzyg4',
	},
	{
		brand: 'Renault',
		year: 2005,
		color: 'Gray',
		vin: 'h354htr',
		img: 'https://i.picsum.photos/id/19/300/150.jpg?hmac=5wize2DHMv0Yyqz4TBYTNvIOthZPFIMGtyjWPlHfrVE',
	},
	{
		brand: 'BMW',
		year: 2003,
		color: 'Blue',
		vin: 'j6w54qgh',
		img: 'https://i.picsum.photos/id/975/300/150.jpg?hmac=G0aJxDvQOpXLxCVfgFR67P_4W7mfw6nx_bsuRtsAzQk',
	},
	{
		brand: 'Mercedes',
		year: 1995,
		color: 'Orange',
		vin: 'hrtwy34',
		img: 'https://i.picsum.photos/id/218/300/150.jpg?hmac=7lWrWUWyIgkD62e8IyngwoVgcqwkTpPGeXtfF3JFczM',
	},
	{
		brand: 'Volvo',
		year: 2005,
		color: 'Black',
		vin: 'jejtyj',
		img: 'https://i.picsum.photos/id/487/300/150.jpg?hmac=P8hfNx5yjm1xLUM7wzccHvo0uBadbXfZq7Ow_fvkgHc',
	},
	{
		brand: 'Honda',
		year: 2012,
		color: 'Yellow',
		vin: 'g43gr',
		img: 'https://i.picsum.photos/id/662/300/150.jpg?hmac=lMQM9UY5zI4THZHBNsFVrrn14M0IBfgUdU2AHltgqYY',
	},
	{
		brand: 'Jaguar',
		year: 2013,
		color: 'Orange',
		vin: 'greg34',
		img: 'https://i.picsum.photos/id/1082/300/150.jpg?hmac=lpLlncfa6n9QM0sseZkrwf8wOZ0L_Hv_BsfqOE2z-Ww',
	},
	{
		brand: 'Ford',
		year: 2000,
		color: 'Black',
		vin: 'h54hw5',
		img: 'https://i.picsum.photos/id/554/300/150.jpg?hmac=9df4QowqKm8mWnDZhEQRIZ3xFn-_oLx0x6zcIj0N-Fs',
	},
	{
		brand: 'Fiat',
		year: 2013,
		color: 'Red',
		vin: '245t2s',
		img: 'https://i.picsum.photos/id/1020/300/150.jpg?hmac=z16NRK3ZD1X1QHqQhNm5RNfoBWdBAumSrA1Xvv1IyjA',
	},
];

export const DataTableTemplatingDemo = () => {
	const [cars, setCars] = useState([]);

	const colorTemplate = (rowData: any, _column: any) => {
		return <span style={{ color: rowData['color'] }}>{rowData['color']}</span>;
	};

	const brandTemplate = (rowData: any, _column: any) => {
		return <img src={rowData.img} alt={rowData.brand} width="48px" />;
	};

	const actionTemplate = (_rowData: any, _column: any) => {
		return (
			<div>
				<Button iconBefore="more_vert" theme="minimal"></Button>
			</div>
		);
	};

	useEffect(() => {
		setCars(dataCars as []);
	}, []); // eslint-disable-line react-hooks/exhaustive-deps

	const carCount = cars ? cars.length : 0;
	const header = (
		<div
			className="p-clearfix"
			style={{
				display: 'flex',
				flexFlow: 'row nowrap',
				justifyContent: 'space-between',
				alignContent: 'center',
				alignItems: 'center',
			}}
		>
			<div>
				<h3 style={{ fontSize: '18px', fontWeight: 'bold', margin: '0' }}>List of cars</h3>
			</div>
			<div>
				<Button iconBefore="edit"></Button>
			</div>
		</div>
	);
	const footer = (
		<b>
			{'There are '}
			{carCount}
			{' cars'}
		</b>
	);

	return (
		<div>
			<DataTable value={cars} header={header} footer={footer} greyHeader>
				<Column field="vin" header="Vin" />
				<Column field="year" header="Year" />
				<Column field="brand" header="Brand" body={brandTemplate} style={{ textAlign: 'center' }} />
				<Column field="color" header="Color" body={colorTemplate} />
				<Column
					body={actionTemplate}
					style={{ textAlign: 'center', width: '8em' }}
					header={
						<div style={{ display: 'inline-block' }}>
							<Button iconBefore="settings" theme="secondary"></Button>
						</div>
					}
				/>
			</DataTable>
		</div>
	);
};

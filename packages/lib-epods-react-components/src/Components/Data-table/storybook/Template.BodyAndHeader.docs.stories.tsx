import React, { useState } from 'react';
import { DataTable } from '..';
import { Button } from '../../Button';
import { Column } from '../../Column';
import { CarsData, dataCars } from './mockData/exampleData';
import { actionsColumnProps } from './helpers';

export default {
  title: 'Information/DataTable/Template',
  component: DataTable,
};

export const BodyAndHeader = () => {
  const [cars] = useState<CarsData[]>(dataCars);

  const colorTemplate = (data: CarsData) => <span style={{ color: data['color'] }}>{data['color']}</span>;

  const brandTemplate = (data: CarsData) => <strong>{data.brand}</strong>;

  const carCount = cars?.length ?? 0;

  const header = (
    <div className="p-datatable-title p-datatable-divider d-md-flex justify-content-md-between align-items-md-center">
      <h3>List of cars</h3>
      <div>
        <Button iconBefore="mode_edit" aria-label="edit mode toggle" />
      </div>
    </div>
  );

  const footer = <b>{`There are ${carCount} cars`}</b>;

  return (
    <DataTable value={cars} header={header} footer={footer} showGridlines>
      <Column field="vin" header="Vin" />
      <Column field="year" header="Year" />
      <Column field="brand" header="Brand" body={brandTemplate} align="center" />
      <Column field="color" header="Color" body={colorTemplate} />
      <Column {...actionsColumnProps} />
    </DataTable>
  );
};

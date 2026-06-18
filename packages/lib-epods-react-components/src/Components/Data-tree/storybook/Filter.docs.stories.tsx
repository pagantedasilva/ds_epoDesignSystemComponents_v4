import React, { useRef, useState } from 'react';
import { Column, DataTree } from '..';
import { Input } from '../../Input';
import { Select } from '../../Select';
import { carBrands, carColors, cars } from './exampleData';
import { OnChangeParams, Value } from 'baseui/select';

export default {
  title: 'Information/DataTree/Filter',
  component: DataTree,
};

export const Filter = () => {
  const [globalFilter, setGlobalFilter] = useState<any>(null);
  const [selectedBrand, setSelectedBrand] = useState<Value>([]);
  const [selectedColors, setSelectedColors] = useState<Value>([]);

  const dt = useRef<any>(null);

  const onBrandChange = (event: OnChangeParams) => {
    if (event.value.length === 0) {
      setSelectedBrand([]);
      dt.current?.filter(null, 'brand', 'contains');
    } else {
      setSelectedBrand([event.value[0]]);
      dt.current?.filter(event.value[0].label, 'brand', 'contains');
    }
  };

  const brandFilterElement = (
    <Select placeholder="Select a Brand" value={selectedBrand} options={carBrands} onChange={onBrandChange} />
  );

  const onColorChange = (event: OnChangeParams) => {
    if (event.value.length === 0) {
      setSelectedColors([]);
      dt.current?.filter(null, 'color', 'contains');
    } else {
      setSelectedColors([event.value[0]]);
      dt.current?.filter(event.value[0].label, 'color', 'contains');
    }
  };

  const colorFilterElement = (
    <Select placeholder="Select Colors" value={selectedColors} options={carColors} onChange={onColorChange} />
  );

  const header = (
    <div style={{ textAlign: 'left' }}>
      <Input
        iconBefore="search"
        placeholder="Global Search"
        type="search"
        onChange={(e: any) => setGlobalFilter(e.target.value)}
      />
    </div>
  );

  return (
    <DataTree ref={dt} value={cars} header={header} globalFilter={globalFilter} emptyMessage="No records found">
      <Column field="vin" header="Vin" filter filterPlaceholder="Vin starts with" expander filterMatchMode="contains" />
      <Column field="year" header="Year" filter filterPlaceholder="Year contains" filterMatchMode="contains" />
      <Column field="brand" filter filterElement={brandFilterElement} header="Brand" />
      <Column field="color" filter filterElement={colorFilterElement} header="Color" />
    </DataTree>
  );
};

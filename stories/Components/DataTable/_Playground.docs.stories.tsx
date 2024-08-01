import type { Meta } from '@storybook/react';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import React from 'react';

const meta = {
  title: 'Information/DataTable',
  component: DataTable,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/react/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/react/writing-docs/autodocs
  // tags: ['autodocs'],
  // More on argTypes: https://storybook.js.org/docs/react/api/argtypes
  // argTypes: {
  // 	backgroundColor: { control: 'color' },
  // },
} satisfies Meta<typeof DataTable>;

export default meta;
// type Story = StoryObj<typeof meta>;

const CarService = {
  brands: ['Vapid', 'Carson', 'Kitano', 'Dabver', 'Ibex', 'Morello', 'Akira', 'Titan', 'Dover', 'Norma'],
  colors: ['Black', 'White', 'Red', 'Blue', 'Silver', 'Green', 'Yellow'],
  generateCar(id) {
    return {
      id,
      vin: this.generateVin(),
      brand: this.generateBrand(),
      color: this.generateColor(),
      year: this.generateYear(),
    };
  },
  generateVin() {
    let text = '';
    let possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (let i = 0; i < 5; i++) {
      text += possible.charAt(Math.floor(Math.random() * possible.length));
    }
    return text;
  },
  generateBrand() {
    return this.brands[Math.floor(Math.random() * Math.floor(10))];
  },
  generateColor() {
    return this.colors[Math.floor(Math.random() * Math.floor(7))];
  },
  generateYear() {
    return 2000 + Math.floor(Math.random() * Math.floor(19));
  },
};

export const VirtualScroll = () => {
  const cars = Array.from({ length: 1000 }).map((_, i) => CarService.generateCar(i + 1));

  return (
    <DataTable
      value={cars}
      scrollable
      scrollHeight="400px"
      tableStyle={{ minWidth: '500px' }}
      virtualScrollerOptions={{ itemSize: 46 }}
      pt={{
        root: () => ({
          style: {
            // contain: 'content',
            fontSize: '16px',
          },
        }),
        virtualScroller: {
          root: () => ({
            style: {
              contain: 'content',
              fontSize: '16px',
            },
          }),
        },
      }}
    >
      <Column field="id" header="Id" style={{ width: '20%' }}></Column>
      <Column field="vin" header="Vin" style={{ width: '20%' }}></Column>
      <Column field="year" header="Year" style={{ width: '20%' }}></Column>
      <Column field="brand" header="Brand" style={{ width: '20%' }}></Column>
      <Column field="color" header="Color" style={{ width: '20%' }}></Column>
    </DataTable>
  );
};

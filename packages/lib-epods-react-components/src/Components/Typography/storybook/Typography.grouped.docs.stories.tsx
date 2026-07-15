import React, { useMemo, useState } from 'react';
import { Primary } from '@storybook/addon-docs';
import { Column } from '../../Column';
import { DataTable } from '../../Data-table';
import { Input } from '../../Input';
import { C4, C5, C6, Caption, H1, H2, H3, H4, H5, H6, Label, P, Paragraph, SizeType, SPAN, Truncated } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { getCaptionStyles, getLabelStyles, getParagraphSizeStyles, variantStyles } from '../styles';
import { CodeBlock, MbHeaderTemplate, VariantBodyTemplate } from './helpers/templates';
import { Button } from '../../Button';
import { TypographyMetricRow } from './helpers/types';
import { DataTableRowToggleEvent } from 'primereact/datatable';

type MetricMode = 'token' | 'value';

const sizeRows: SizeType[] = ['mini', 'compact', 'default', 'large'];
const previewSampleMap: Record<string, string> = {
  Paragraph: 'Paragraph sample',
  Label: 'Label sample',
  Caption: 'Caption sample',
  Truncated: 'Truncated sample',
  SPAN: 'Span sample',
};

const resolveCssTokenValue = (value: string): string => {
  if (globalThis.window === undefined || !value.includes('var(')) return value;
  const root = getComputedStyle(document.documentElement);
  return value.replace(/var\((--[^,)\s]+)(?:,[^)]+)?\)/g, (_match, variableName: string) => {
    const resolved = root.getPropertyValue(variableName)?.trim();
    return resolved || `var(${variableName})`;
  });
};

const toDisplayValue = (
  rawValue: string | number | undefined,
  mode: MetricMode,
  fallback: string = 'n/a'
): React.ReactNode => {
  if (rawValue === undefined || rawValue === null || rawValue === '') return fallback;
  const value = String(rawValue);
  return <CodeBlock value={mode === 'token' ? value : resolveCssTokenValue(value)} />;
};

const typographyComponentMap: Record<string, React.ComponentType<any>> = {
  H1,
  H2,
  H3,
  H4,
  H5,
  H6,
  P,
  C4,
  C5,
  C6,
  Paragraph,
  Label,
  Caption,
  Truncated,
  SPAN,
};

const getPreviewSampleText = (groupKey: string): string => previewSampleMap[groupKey] ?? `${groupKey} sample`;

const buildMetricRows = (): TypographyMetricRow[] => {
  const rows: TypographyMetricRow[] = [];

  (['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'C4', 'C5', 'C6'] as const).forEach((variant) => {
    const styles = variantStyles[variant];
    rows.push({
      groupKey: variant,
      sizeKey: 'default',
      fontFamily: styles.fontFamily as string,
      fontWeight: styles.fontWeight,
      fontSize: styles.fontSize,
      lineHeight: styles.lineHeight,
      marginBottom: styles.marginBottom,
    });
  });

  sizeRows.forEach((size) => {
    const styles = getParagraphSizeStyles(size);
    rows.push({
      groupKey: 'Paragraph',
      sizeKey: size,
      fontFamily: styles.fontFamily as string,
      fontWeight: styles.fontWeight,
      fontSize: styles.fontSize,
      lineHeight: styles.lineHeight,
      marginBottom: styles.marginBottom,
    });
  });

  sizeRows.forEach((size) => {
    const styles = getLabelStyles(size, false);
    rows.push({
      groupKey: 'Label',
      sizeKey: size,
      fontFamily: styles.fontFamily as string,
      fontWeight: styles.fontWeight,
      fontSize: styles.fontSize,
      lineHeight: styles.lineHeight,
      marginBottom: '0px',
    });
  });

  sizeRows.forEach((size) => {
    const styles = getCaptionStyles(size, false);
    rows.push({
      groupKey: 'Caption',
      sizeKey: size,
      fontFamily: styles.fontFamily as string,
      fontWeight: styles.fontWeight,
      fontSize: styles.fontSize,
      lineHeight: styles.lineHeight,
      marginBottom: styles.marginBottom,
    });
  });

  const truncatedStyles = variantStyles.P;
  rows.push({
    groupKey: 'Truncated',
    sizeKey: 'default',
    fontFamily: truncatedStyles.fontFamily as string,
    fontWeight: truncatedStyles.fontWeight,
    fontSize: truncatedStyles.fontSize,
    lineHeight: truncatedStyles.lineHeight,
    marginBottom: truncatedStyles.marginBottom,
  });

  const spanStyles = { ...variantStyles.P, ...variantStyles.SPAN };
  rows.push({
    groupKey: 'SPAN',
    sizeKey: 'default',
    fontFamily: spanStyles.fontFamily as string,
    fontWeight: spanStyles.fontWeight,
    fontSize: spanStyles.fontSize,
    lineHeight: spanStyles.lineHeight,
    marginBottom: spanStyles.marginBottom,
  });

  return rows;
};

export default {
  title: 'Typography/Typography Metrics',
  component: H4,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const GroupedTypographyMetrics = () => {
  const [metricMode, setMetricMode] = useState<MetricMode>('token');
  const [globalFilter, setGlobalFilter] = useState<string | null>(null);
  const [expandedRows, setExpandedRows] = useState<DataTableRowToggleEvent['data']>([]);
  const items = useMemo(() => buildMetricRows(), []);

  const header = (
    <div className="p-datatable-title p-datatable-divider d-flex justify-content-between p-m gap-m align-items-start">
      <div>
        <h3 className="m-0">Typography grouped metrics</h3>
      </div>
      <div className="d-flex flex-column gap-m align-items-end">
        <div>
          <span className="my-s mr-s text-muted">
            Toggle <strong>Token</strong> or <strong>Value</strong> to view CSS variables or computed values
          </span>
          <Button theme="toggle" onClick={() => setMetricMode(metricMode === 'token' ? 'value' : 'token')}>
            {metricMode === 'token' ? 'Token' : 'Value'}
          </Button>
        </div>
        <div className="w-80">
          <Input
            type="search"
            onChange={(e) => {
              const value = (e.target as HTMLInputElement).value;
              setGlobalFilter(value || null);
            }}
            placeholder="Search by typography component"
            aria-label="Search by typography component"
            iconBefore="search"
          />
        </div>
      </div>
    </div>
  );

  const rowGroupHeaderTemplate = (row: TypographyMetricRow) => {
    const GroupComponent = typographyComponentMap[row.groupKey];
    const sample = getPreviewSampleText(row.groupKey);
    const stylesMap = {
      SPAN: 'P',
      C4: 'C4',
      C5: 'C5',
      C5s: 'C5s',
      C6: 'C6',
    };
    return (
      <div className="d-inline-flex gap-m align-items-center">
        <span className="h5">{row.groupKey}: </span>
        {GroupComponent ? (
          <GroupComponent
            size={'default'}
            truncate={row.groupKey === 'Truncated' ? 1 : undefined}
            styles={stylesMap[row.groupKey as keyof typeof stylesMap]}
            className="m-0"
          >
            {sample}
          </GroupComponent>
        ) : null}
      </div>
    );
  };

  return (
    <main role="main" className="mx-auto">
      <DataTable
        value={items}
        header={header}
        rowGroupMode="subheader"
        groupRowsBy="groupKey"
        expandableRowGroups
        expandedRows={expandedRows}
        onRowToggle={(e) => setExpandedRows(e.data)}
        rowGroupHeaderTemplate={rowGroupHeaderTemplate}
        globalFilter={globalFilter}
        globalFilterFields={['groupKey', 'sizeKey']}
        paginator
        rows={50}
        size="compact"
        showGridlines
      >
        <Column field="sizeKey" header="Variant/Size" body={VariantBodyTemplate} style={{ width: '60px' }} />
        <Column
          field="fontFamily"
          header="Font family"
          body={(row: TypographyMetricRow) => toDisplayValue(row.fontFamily, metricMode, 'inherit')}
          style={{ minWidth: '130px', maxWidth: '170px' }}
        />
        <Column
          field="fontWeight"
          header="Font weight"
          body={(row: TypographyMetricRow) => toDisplayValue(row.fontWeight, metricMode, 'inherit')}
          style={{ maxWidth: '180px' }}
        />
        <Column
          field="fontSize"
          header="Font size"
          body={(row: TypographyMetricRow) => toDisplayValue(row.fontSize, metricMode, 'inherit')}
          style={{ maxWidth: '160px' }}
        />
        <Column
          field="lineHeight"
          header="Line height"
          body={(row: TypographyMetricRow) => toDisplayValue(row.lineHeight, metricMode, 'inherit')}
        />
        {/* <Column
          field="color"
          header="Color"
          body={(row: TypographyMetricRow) => toDisplayValue(row.color, metricMode, 'n/a')}
        /> */}
        <Column
          field="marginBottom"
          header={MbHeaderTemplate}
          body={(row: TypographyMetricRow) => toDisplayValue(row.marginBottom, metricMode, '0')}
        />
      </DataTable>
    </main>
  );
};

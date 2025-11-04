import { Paginator } from 'primereact/paginator';
import React from 'react';
import meta from '../../meta-data.json';
import { getPaginatorTemplate } from './templates';
import { ExtendedPaginatorTemplate, IDummyProps } from './types';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const { onPageChange, template, rowsPerPageDropdownLabel, ...rest } = props;

  const paginatorStyle: ExtendedPaginatorTemplate | undefined = getPaginatorTemplate(
    template,
    rowsPerPageDropdownLabel
  );

  return (
    <div
      data-epo={`epo-paginator-${meta.version}`}
      {...{ part: `epo-paginator-${meta.version}` }}
      className={`epo-paginator-${meta.version}`}
    >
      <Paginator
        template={paginatorStyle}
        onPageChange={onPageChange}
        currentPageReportTemplate={'{currentPage} of {totalPages}'}
        ref={ref}
        pt={{
          root: {
            role: 'navigation',
            'aria-label': 'Pagination',
          },
        }}
        {...rest}
      ></Paginator>
    </div>
  );
});

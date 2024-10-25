import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const FileDocumentEditOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FileDocumentEditOutline'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M341.333 512h341.333v-85.333h-341.333v85.333zM426.667 170.667h-170.667v682.667h298.667v-213.333h213.333v-132.267l85.333 85.333v89.6l-256 256h-341.333c-47.128 0-85.333-38.205-85.333-85.333v0-682.667c0-47.128 38.205-85.333 85.333-85.333v0h170.667v85.333zM341.333 256h174.933l38.4 38.4v46.933h-213.333v-85.333zM861.867 469.333c4.267 0 12.8-4.267 17.067-8.533l55.467-55.467c8.533-8.533 8.533-25.6 0-34.133l-42.667-42.667-89.6 89.6 42.667 42.667c4.267 4.267 8.533 8.533 17.067 8.533zM861.867 302.933l-260.267-260.267h-89.6v89.6l260.267 260.267 89.6-89.6z" />
      </SvgIcon>
    );
  })
);

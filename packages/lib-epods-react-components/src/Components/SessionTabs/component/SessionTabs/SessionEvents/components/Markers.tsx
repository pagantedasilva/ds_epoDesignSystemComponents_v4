/** @jsx jsx */
/** @jsxFrag React.Fragment */
import { css, jsx } from '@emotion/react';

import { TMarkerEntry } from '../SessionEvents.types';
import MarkerSignature from './MarkerSignature';

// const markerCss = css`
//   color: var(--epods--color-grey-600);
// `;

// const valueCss = css`
//   margin-left: var(--epods--space-inset-s);
//   color: var(--epods--color-grey-950);
// `;

interface MarkersProps {
  queryId?: string;
  markers: TMarkerEntry[];
}

const testId = 'inner-submenu-markers';

const Markers = (props: MarkersProps) => {
  const { queryId = '', markers } = props;
  return markers?.map((marker) => {
    const key = `submenu-item-${queryId}-${marker.name}`;
    return (
      <div key={key} style={{color: "var(--epods--color-grey-600)"}} data-testid={testId}>
        <span data-testid={`${testId}-marker-name`}>{marker.name}</span>
        <span data-testid={`${testId}-marker-version`}>
          <MarkerSignature marker={marker} isVersion={true} data-testid={testId} />
        </span>
        :
        <span 
          // css={valueCss} 
          style={{
            marginLeft: "var(--epods--space-inset-s)",
            color: "var(--epods--color-grey-950)"
          }}
          data-testid={`${testId}-marker-signature`}
        >
          <MarkerSignature marker={marker} isVersion={false} data-testid={testId} />
        </span>
      </div>
    );
  });
};

export default Markers;

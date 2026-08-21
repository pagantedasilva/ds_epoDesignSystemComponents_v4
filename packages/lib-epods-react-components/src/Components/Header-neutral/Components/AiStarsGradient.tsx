import React from 'react';
import { useId } from '@radix-ui/react-id';
import { sizes } from '../../Icon/styles';

const VIEW_BOX = '0 0 512 512';

export type AiStarsGradientSize = keyof typeof sizes;

export interface AiStarsGradientProps extends Omit<React.SVGProps<SVGSVGElement>, 'ref' | 'size'> {
  /**
   * Preset size token from the Icon size scale.
   * @default 'medium'
   */
  size?: AiStarsGradientSize;
}

const BASE_STYLE: React.CSSProperties = {
  display: 'inline-block',
  flexShrink: 0,
  userSelect: 'none',
  transform: 'rotateX(180deg)',
};
// Literal fallback colors are required while v3 consumers lack the ai-gradient CSS variables.
const GRADIENT_STOPS = (
  <>
    <stop
      offset="25%"
      stopColor="var(--epods--color-ai-gradient-start, var(--epods--color-lightblue-a-700, #0091ea))"
    />
    <stop offset="95%" stopColor="var(--epods--color-ai-gradient-end, var(--epods--color-purple-700, #7b1fa2))" />
  </>
);

const AiStarsGradientBase = React.forwardRef<SVGSVGElement, AiStarsGradientProps>((props, ref) => {
  const { size = 'medium', style, ...rest } = props;
  const sizeValue = sizes[size] ?? size;
  const uid = useId();
  const gradientBig = `stars-gradient-big-${uid}`;
  const gradientSm1 = `stars-gradient-sm1-${uid}`;
  const gradientSm2 = `stars-gradient-sm2-${uid}`;

  return (
    <svg
      ref={ref}
      viewBox={VIEW_BOX}
      width={sizeValue}
      height={sizeValue}
      focusable="false"
      aria-hidden="true"
      data-testid="AiStarsGradientIcon"
      style={{ ...BASE_STYLE, ...style }}
      {...rest}
    >
      <defs>
        <linearGradient id={gradientBig} x1="100%" y1="20%" x2="20%" y2="100%">
          {GRADIENT_STOPS}
        </linearGradient>
        <linearGradient id={gradientSm1} x1="100%" y1="20%" x2="20%" y2="100%">
          {GRADIENT_STOPS}
        </linearGradient>
        <linearGradient id={gradientSm2} x1="100%" y1="20%" x2="20%" y2="100%">
          {GRADIENT_STOPS}
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradientSm1})`}
        d="M392.32 173.76Q394.45 172.26 395.30 170.13L404.48 145.38Q411.09 130.45 426.88 125.76Q437.54 122.13 448.21 117.86Q449.92 117.22 452.05 115.30Q449.70 113.38 448 112.74L421.76 102.71Q408.10 96.95 403.84 82.87Q399.57 70.71 394.88 58.98C394.66 58.13 392.96 56.85 392.53 56.85A4.26 4.26 0 0 0 389.54 59.62Q384.85 71.14 381.01 82.87C377.17 94.82 368.42 101.22 356.90 105.06Q346.88 108.47 336.64 112.74Q334.93 113.59 333.65 115.30Q335.14 117.22 337.06 118.07L361.81 127.46Q374.82 132.37 380.16 145.81Q384.42 158.39 389.33 170.55Q390.61 172.26 392.32 173.75"
      />
      <path
        fill={`url(#${gradientBig})`}
        d="M208.42 403.52C211.41 400.10 215.68 397.12 217.17 392.85L243.84 321.81A96 96 0 0 1 307.84 265.28Q339.41 254.61 369.92 242.24C373.12 241.17 375.68 238.40 380.58 234.98C375.25 231.57 372.48 228.58 368.85 227.30L293.12 198.93C266.66 188.26 250.45 168.42 241.49 141.76Q229.54 106.77 215.89 72.64C215.04 70.08 210.34 66.66 208.85 67.09A14.93 14.93 0 0 0 200.74 74.77C192 96.74 182.82 118.71 175.78 141.33C164.69 176.32 139.73 194.66 106.66 205.54Q76.8 215.36 48.21 227.30C44.8 228.8 42.24 232.42 39.46 234.98C42.66 237.76 45.22 241.81 49.06 243.09C72.53 252.26 96.85 260.58 120.32 269.97A85.33 85.33 0 0 1 173.22 322.88Q186.02 358.72 200.10 394.13C201.6 397.76 205.65 400.53 208.64 403.52"
      />
      <path
        fill={`url(#${gradientSm2})`}
        d="M392.10 455.14C393.38 453.65 395.52 452.16 396.37 450.24L408.53 416.96C414.08 403.09 424.74 395.20 438.61 390.50L467.62 379.84Q469.54 378.98 472.53 376.42Q469.12 373.86 466.98 372.80L431.57 359.57A40.53 40.53 0 0 1 407.46 332.90Q401.70 316.48 395.52 300.48C395.09 299.41 392.96 297.70 392.32 297.92A6.4 6.4 0 0 0 388.48 301.54Q381.86 316.69 376.74 332.69C371.62 348.90 360.10 357.65 344.53 362.56Q330.66 367.46 317.22 372.80Q315.09 374.08 312.96 376.42C314.66 377.70 315.94 379.62 317.65 380.26L350.93 392.64Q368.85 399.46 375.68 417.60Q381.44 434.24 388.26 450.88C388.90 452.58 390.82 453.65 392.10 455.14"
      />
    </svg>
  );
});

AiStarsGradientBase.displayName = 'AiStarsGradient';

export const AiStarsGradient = React.memo(AiStarsGradientBase);

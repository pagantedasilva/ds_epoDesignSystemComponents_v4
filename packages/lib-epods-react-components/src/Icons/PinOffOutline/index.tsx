import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
	React.forwardRef((props: any, ref: any) => {
		return (
			<SvgIcon data-testid={`${'PinOffOutline'}Icon`} ref={ref} {...props}>
				<path style={{ color: 'inherit' }} transform="scale(1,1)" d="M362.668 759.468v93.869h-42.668v85.333h426.671v-85.333h-42.668v-341.333l85.333-85.333v-85.333h-8.532l-162.133 162.133v349.869h-170.669v-179.201l-85.333 85.333zM874.671 140.798l-55.468-55.468-251.733 251.733v-251.733h-68.268v256.002h-221.869v85.333l85.333 85.333v29.868l-256.002 256 55.468 55.468 712.536-712.535zM396.8 426.668h76.8l-38.4 38.4-38.4-38.4z" />
			</SvgIcon>
		);
	}),
);

export const PinOffOutline = React.memo(
	React.forwardRef((props: any, ref: any) => {
		return (
			<SvgIcon data-testid={`${'PinOffOutline'}Icon`} ref={ref} {...props}>
				<path style={{ color: 'inherit' }} transform="scale(1,1)" d="M362.668 759.468v93.869h-42.668v85.333h426.671v-85.333h-42.668v-341.333l85.333-85.333v-85.333h-8.532l-162.133 162.133v349.869h-170.669v-179.201l-85.333 85.333zM874.671 140.798l-55.468-55.468-251.733 251.733v-251.733h-68.268v256.002h-221.869v85.333l85.333 85.333v29.868l-256.002 256 55.468 55.468 712.536-712.535zM396.8 426.668h76.8l-38.4 38.4-38.4-38.4z" />
			</SvgIcon>
		);
	}),
);

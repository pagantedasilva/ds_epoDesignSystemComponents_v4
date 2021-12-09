import * as React from 'react';
import { useStyletron } from '../../Themes';
import {
	applicationPhaseStyle,
	applicationLanguageStyle,
	applicationProcedureStyle,
	applicationNumberDossierLines,
	applicationNumberDossierNumber,
	getPhaseDetails,
	cssApplicationNumberContainer,
} from './styles';
import { IDummyProps } from './types';
import { StatefulTooltip as Tooltip } from '../Tooltip';

const validPhases = [
	'search',
	'examination',
	'opposition',
	'appeal',
	'post grand',
	'intake',
	'receiving section office',
];

const validProcedureTypes = [
	'pct',
	'ep',
	'ns_bo',
	'ns_fa',
	'ns_fs',
	'ns_go',
	'ns_ro',
	'ns_co',
	'ns_io',
	'ns_mo',
	'ns_sn',
	'ns_lt',
	'ns_no',
	'ns_to',
];

const procedureTypes: { [key: string]: { label: string; code: string } } = {
	PCT: { label: 'PCT', code: 'PCT' },
	EP: { label: 'EP', code: 'EP' },
	NS_BO: { label: 'BO', code: 'BO' },
	NS_FA: { label: 'FA', code: 'FA' },
	NS_FS: { label: 'FS', code: 'FS' },
	NS_GO: { label: 'GO', code: 'GO' },
	NS_RO: { label: 'RO', code: 'RO' },
	NS_CO: { label: 'CO', code: 'CO' },
	NS_IO: { label: 'IO', code: 'IO' },
	NS_MO: { label: 'MO', code: 'NO' },
	NS_SN: { label: 'SN', code: 'SN' },
	NS_LT: { label: 'LT', code: 'LT' },
	NS_NO: { label: 'NO', code: 'NO' },
	NS_TO: { label: 'TO', code: 'TO' },
	NS_DEFAULT: { label: 'BO', code: 'DEFAULT' },
};

function ViewLocal(props: IDummyProps) {
	const { phase = '', language = 'EN', contextMenu, number, dossierNumber, procedureType = 'ns_default' } = props;
	const ref = React.useRef<HTMLDivElement | null>(null);
	const [css, theme]: any = useStyletron();

	const writeToClipboard = (value: string) => {
		if (value) {
			navigator.clipboard.writeText(value);
		}
	};

	const handleOnKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, value: string) => {
		console.log('copy value', value);

		if ([' ', 'Enter'].includes(event.key)) {
			writeToClipboard(value);
		}
	};

	/**
	 * - we don't display the phase when it is not defined (e.g. phase is empty)
	 * - phase !== 'undefined' is for batavia documentation
	 */
	const isPhaseDisplayed = phase.length === 0 ? false : phase.length > 0 && phase !== 'undefined';
	let phaseLabel = '';
	let phaseCssRules;

	const isPhaseValid = validPhases.includes(phase);
	const codePhase = phase && phase.length > 0 ? (isPhaseValid ? phase[0].toUpperCase() : 'D') : '';

	// Phase might be defined with an unexpected phase
	if (phase.length > 0 && phase !== 'undefined' && !isPhaseValid) {
		console.warn(
			"The phase value has an unexpected value. It accepts any value of 'search', 'examination', 'opposition', 'appeal', 'post grand'",
		);
	}

	if (isPhaseDisplayed) {
		phaseLabel = validPhases.includes(phase) ? getPhaseDetails(phase.toLowerCase(), theme).label : '';
		const validPhase = validPhases.includes(phase) ? phase : 'default';
		phaseCssRules = css(applicationPhaseStyle(validPhase, theme));
	}

	const validatedProcedure = validProcedureTypes.includes(procedureType) ? procedureType : 'ns_default';
	const phaseTooltip = `${phaseLabel} phase`;
	const procedureCode = procedureTypes[validatedProcedure.toUpperCase()].code || '';
	const procedureLabel = procedureTypes[validatedProcedure.toUpperCase()].label || '';
	const limitedAppNumber = typeof number === 'string' ? number.substring(0, 24) : '';
	const labelApplicationNumber = `${procedureLabel} ${limitedAppNumber}`;

	return (
		<div data-epo="epo-application-number" className={css({ display: 'inline-flex', flexDirection: 'column' })}>
			<div className={css({ display: 'flex' })} onClick={() => writeToClipboard(labelApplicationNumber)}>
				<div className={css(cssApplicationNumberContainer(theme))}>
					{isPhaseDisplayed && (
						<Tooltip content={phaseTooltip} placement="top">
							<button className={phaseCssRules}>{codePhase}</button>
						</Tooltip>
					)}
					<Tooltip content="Click to copy the number" placement="top">
						<button
							className={css(applicationProcedureStyle(procedureCode, theme, phase))}
							onKeyDown={event => handleOnKeyDown(event, labelApplicationNumber)}
						>
							{labelApplicationNumber}
						</button>
					</Tooltip>
					<Tooltip content="Procedural language" placement="top">
						{language && (
							<button className={css(applicationLanguageStyle(procedureCode, theme))}>{language}</button>
						)}
					</Tooltip>
				</div>
				<span ref={ref}></span>
				{contextMenu}
			</div>
			<Tooltip content="Click to copy the dossier number" placement="bottom">
				{dossierNumber && (
					<div
						className={css({ display: 'flex', position: 'relative' })}
						onClick={() => writeToClipboard(dossierNumber)}
					>
						<div className={css(applicationNumberDossierLines(procedureCode, theme))}></div>
						<button
							className={css(applicationNumberDossierNumber(theme))}
							onKeyDown={event => handleOnKeyDown(event, dossierNumber)}
						>
							{dossierNumber}
						</button>
					</div>
				)}
			</Tooltip>
		</div>
	);
}

export const View = React.memo(ViewLocal);

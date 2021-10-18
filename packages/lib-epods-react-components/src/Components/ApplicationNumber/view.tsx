import * as React from 'react';
import { useStyletron } from '../../Themes';
import {
	applicationPhaseStyle,
	applicationLanguageStyle,
	applicationProcedureStyle,
	applicationNumberDossierLines,
	applicationNumberDossierNumber,
	getPhaseDetails,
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

function ViewLocal(props: IDummyProps) {
	const { phase = '', language = 'EN', contextMenu, number, dossierNumber } = props;
	const ref = React.useRef<HTMLDivElement | null>(null);

	const codePhase = phase && phase.length > 0 ? phase[0].toUpperCase() : 'S';
	const [css, theme]: any = useStyletron();

	const writeToClipboard = (value: string) => {
		if (value) {
			navigator.clipboard.writeText(value);
		}
	};

	const handleOnKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, value: string) => {
		if ([' ', 'Enter'].includes(event.key)) {
			writeToClipboard(value);
		}
	};

	// phase !== 'undefined' is for batavia documentation
	const isPhaseDisplayed = phase.length > 0 && phase !== 'undefined' && validPhases.includes(phase);
	let phaseLabel = '';
	let phaseCssRules;

	// Phase might be defined with an unexpected phase
	if (phase.length > 0 && phase !== 'undefined' && !validPhases.includes(phase)) {
		console.warn(
			"The phase value has an unexpected value. It accepts any value of 'search', 'examination', 'opposition', 'appeal', 'post grand'",
		);
	}

	if (isPhaseDisplayed) {
		phaseLabel = getPhaseDetails(phase.toLowerCase(), theme).label;
		phaseCssRules = css(applicationPhaseStyle(phase, theme));
	}

	const phaseTooltip = `${phaseLabel} phase`;

	return (
		<div data-epo="epo-application-number" className={css({ display: 'inline-flex', flexDirection: 'column' })}>
			<div className={css({ display: 'flex' })} onClick={() => writeToClipboard(number)}>
				{isPhaseDisplayed && (
					<Tooltip content={phaseTooltip} placement="bottom">
						<button className={phaseCssRules}>{codePhase}</button>
					</Tooltip>
				)}
				<Tooltip
					content="Click to copy the number"
					placement="right"
					mountNode={ref.current ? ref.current : undefined}
				>
					<button
						className={css(applicationProcedureStyle(number, theme, phase))}
						onKeyDown={event => handleOnKeyDown(event, number)}
					>
						{number}
					</button>
				</Tooltip>
				<Tooltip content="Procedural language" placement="bottom">
					{language && <button className={css(applicationLanguageStyle(number, theme))}>{language}</button>}
				</Tooltip>
				<span ref={ref}></span>
				{contextMenu}
			</div>
			<Tooltip content="Click to copy the dossier number" placement="bottom">
				{dossierNumber && (
					<div
						className={css({ display: 'flex', position: 'relative' })}
						onClick={() => writeToClipboard(dossierNumber)}
					>
						<div className={css(applicationNumberDossierLines(number, theme))}></div>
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

const View = React.memo(ViewLocal);

export default View;

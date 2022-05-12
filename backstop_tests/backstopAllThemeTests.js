const myDarkThemeApplicationnumber = require('./dark_theme/backstopApplicationnumber');
const myDarkThemeAvatar = require('./dark_theme/backstopAvatar');
const myDarkThemeBadge = require('./dark_theme/backstopBadge');
const myDarkThemeBreadcrumbs = require('./dark_theme/backstopBreadcrumbs');
const myDarkThemeButton = require('./dark_theme/backstopButton');
const myDarkThemeButtongroup = require('./dark_theme/backstopButtongroup');
const myDarkThemeCard = require('./dark_theme/backstopCard');
const myDarkThemeCheckbox = require('./dark_theme/backstopCheckbox');
const myDarkThemeContextmenu = require('./dark_theme/backstopContextmenu');
const myDarkThemeDataTable = require('./dark_theme/backstopDatatable');
const myDarkThemeDataTree = require('./dark_theme/backstopDatatree');
const myDarkThemeDatepicker = require('./dark_theme/backstopDatepicker');
const myDarkThemeDialog = require('./dark_theme/backstopDialog');
const myDarkThemeDossierinput = require('./dark_theme/backstopDossierinput');
const myDarkThemeDrawer = require('./dark_theme/backstopDrawer');
const myDarkThemeDropdown = require('./dark_theme/backstopDropdown');
const myDarkThemeDropdownButton = require('./dark_theme/backstopDropdownbutton');
const myDarkThemeFeedback = require('./dark_theme/backstopFeedback');
const myDarkThemeHeader = require('./dark_theme/backstopHeader');
const myDarkThemeIcon = require('./dark_theme/backstopIcon');
const myDarkThemeInput = require('./dark_theme/backstopInput');
const myDarkThemeLink = require('./dark_theme/backstopLink');
const myDarkThemeList = require('./dark_theme/backstopList');
const myDarkThemeNotification = require('./dark_theme/backstopNotification');
const myDarkThemePaginator = require('./dark_theme/backstopPaginator');
const myDarkThemePanel = require('./dark_theme/backstopPanel');
const myDarkThemePopover = require('./dark_theme/backstopPopover');
const myDarkThemeProgressBar = require('./dark_theme/backstopProgressbar');
const myDarkThemeRadio = require('./dark_theme/backstopRadio');
const myDarkThemeRadioGroup = require('./dark_theme/backstopRadiogroup');
const myDarkThemeSidebar = require('./dark_theme/backstopSidebar');
const myDarkThemeSidebarLegacy = require('./dark_theme/backstopSidebarLegacy');
const myDarkThemeSkeleton = require('./dark_theme/backstopSkeleton');
const myDarkThemeSlider = require('./dark_theme/backstopSlider');
const myDarkThemeSpinner = require('./dark_theme/backstopSpinner');
const myDarkThemeSplitbutton = require('./dark_theme/backstopSplitbutton');
const myDarkThemeTabs = require('./dark_theme/backstopTabs');
const myDarkThemeTag = require('./dark_theme/backstopTag');
const myDarkThemeTextarea = require('./dark_theme/backstopTextarea');
const myDarkThemeToggle = require('./dark_theme/backstopToggle');
const myDarkThemeTooltip = require('./dark_theme/backstopTooltip');
const myDarkThemeTreeview = require('./dark_theme/backstopTreeview');
const myDarkThemeUpload = require('./dark_theme/backstopUpload');
const myLightThemeApplicationnumber = require('./light_theme/backstopApplicationnumber');
const myLightThemeAvatar = require('./light_theme/backstopAvatar');
const myLightThemeBadge = require('./light_theme/backstopBadge');
const myLightThemeBreadcrumbs = require('./light_theme/backstopBreadcrumbs');
const myLightThemeButton = require('./light_theme/backstopButton');
const myLightThemeButtongroup = require('./light_theme/backstopButtongroup');
const myLightThemeCard = require('./light_theme/backstopCard');
const myLightThemeCheckbox = require('./light_theme/backstopCheckbox');
const myLightThemeContextmenu = require('./light_theme/backstopContextmenu');
const myLightThemeDataTable = require('./light_theme/backstopDatatable');
const myLightThemeDataTree = require('./light_theme/backstopDatatree');
const myLightThemeDatepicker = require('./light_theme/backstopDatepicker');
const myLightThemeDialog = require('./light_theme/backstopDialog');
const myLightThemeDossierinput = require('./light_theme/backstopDossierinput');
const myLightThemeDrawer = require('./light_theme/backstopDrawer');
const myLightThemeDropdown = require('./light_theme/backstopDropdown');
const myLightThemeDropdownButton = require('./light_theme/backstopDropdownbutton');
const myLightThemeFeedback = require('./light_theme/backstopFeedback');
const myLightThemeHeader = require('./light_theme/backstopHeader');
const myLightThemeIcon = require('./light_theme/backstopIcon');
const myLightThemeInput = require('./light_theme/backstopInput');
const myLightThemeLink = require('./light_theme/backstopLink');
const myLightThemeList = require('./light_theme/backstopList');
const myLightThemeNotification = require('./light_theme/backstopNotification');
const myLightThemePaginator = require('./light_theme/backstopPaginator');
const myLightThemePanel = require('./light_theme/backstopPanel');
const myLightThemePopover = require('./light_theme/backstopPopover');
const myLightThemeProgressBar = require('./light_theme/backstopProgressbar');
const myLightThemeRadio = require('./light_theme/backstopRadio');
const myLightThemeRadioGroup = require('./light_theme/backstopRadiogroup');
const myLightThemeSidebar = require('./light_theme/backstopSidebar');
const myLightThemeSidebarLegacy = require('./light_theme/backstopSidebarLegacy');
const myLightThemeSkeleton = require('./light_theme/backstopSkeleton');
const myLightThemeSlider = require('./light_theme/backstopSlider');
const myLightThemeSpinner = require('./light_theme/backstopSpinner');
const myLightThemeSplitbutton = require('./light_theme/backstopSplitbutton');
const myLightThemeTabs = require('./light_theme/backstopTabs');
const myLightThemeTag = require('./light_theme/backstopTag');
const myLightThemeTextarea = require('./light_theme/backstopTextarea');
const myLightThemeToggle = require('./light_theme/backstopToggle');
const myLightThemeTooltip = require('./light_theme/backstopTooltip');
const myLightThemeTreeview = require('./light_theme/backstopTreeview');
const myLightThemeUpload = require('./light_theme/backstopUpload');

const allID = 'All';

function getLabel(scenarios, compID) {
	return scenarios.map(scenario => {
		return {
			...scenario,
			label: compID + scenario.label,
		};
	});
}

var allScenarios = [].concat(
	getLabel(myDarkThemeApplicationnumber.scenarios, myDarkThemeApplicationnumber.id),
	getLabel(myDarkThemeAvatar.scenarios, myDarkThemeAvatar.id),
	getLabel(myDarkThemeBadge.scenarios, myDarkThemeBadge.id),
	getLabel(myDarkThemeBreadcrumbs.scenarios, myDarkThemeBreadcrumbs.id),
	getLabel(myDarkThemeButton.scenarios, myDarkThemeButton.id),
	getLabel(myDarkThemeButtongroup.scenarios, myDarkThemeButtongroup.id),
	getLabel(myDarkThemeCard.scenarios, myDarkThemeCard.id),
	getLabel(myDarkThemeCheckbox.scenarios, myDarkThemeCheckbox.id),
	getLabel(myDarkThemeContextmenu.scenarios, myDarkThemeContextmenu.id),
	getLabel(myDarkThemeDataTable.scenarios, myDarkThemeDataTable.id),
	getLabel(myDarkThemeDataTree.scenarios, myDarkThemeDataTree.id),
	getLabel(myDarkThemeDatepicker.scenarios, myDarkThemeDatepicker.id),
	getLabel(myDarkThemeDialog.scenarios, myDarkThemeDialog.id),
	getLabel(myDarkThemeDossierinput.scenarios, myDarkThemeDossierinput.id),
	getLabel(myDarkThemeDrawer.scenarios, myDarkThemeDrawer.id),
	getLabel(myDarkThemeDropdown.scenarios, myDarkThemeDropdown.id),
	getLabel(myDarkThemeDropdownButton.scenarios, myDarkThemeDropdownButton.id),
	getLabel(myDarkThemeFeedback.scenarios, myDarkThemeFeedback.id),
	getLabel(myDarkThemeHeader.scenarios, myDarkThemeHeader.id),
	getLabel(myDarkThemeIcon.scenarios, myDarkThemeIcon.id),
	getLabel(myDarkThemeInput.scenarios, myDarkThemeInput.id),
	getLabel(myDarkThemeLink.scenarios, myDarkThemeLink.id),
	getLabel(myDarkThemeList.scenarios, myDarkThemeList.id),
	getLabel(myDarkThemeNotification.scenarios, myDarkThemeNotification.id),
	getLabel(myDarkThemePaginator.scenarios, myDarkThemePaginator.id),
	getLabel(myDarkThemePanel.scenarios, myDarkThemePanel.id),
	getLabel(myDarkThemePopover.scenarios, myDarkThemePopover.id),
	getLabel(myDarkThemeProgressBar.scenarios, myDarkThemeProgressBar.id),
	getLabel(myDarkThemeRadio.scenarios, myDarkThemeRadio.id),
	getLabel(myDarkThemeRadioGroup.scenarios, myDarkThemeRadioGroup.id),
	getLabel(myDarkThemeSidebar.scenarios, myDarkThemeSidebar.id),
	getLabel(myDarkThemeSidebarLegacy.scenarios, myDarkThemeSidebarLegacy.id),
	getLabel(myDarkThemeSkeleton.scenarios, myDarkThemeSkeleton.id),
	getLabel(myDarkThemeSlider.scenarios, myDarkThemeSlider.id),
	getLabel(myDarkThemeSpinner.scenarios, myDarkThemeSpinner.id),
	getLabel(myDarkThemeSplitbutton.scenarios, myDarkThemeSplitbutton.id),
	getLabel(myDarkThemeTabs.scenarios, myDarkThemeTabs.id),
	getLabel(myDarkThemeTag.scenarios, myDarkThemeTag.id),
	getLabel(myDarkThemeTextarea.scenarios, myDarkThemeTextarea.id),
	getLabel(myDarkThemeToggle.scenarios, myDarkThemeToggle.id),
	getLabel(myDarkThemeTooltip.scenarios, myDarkThemeTooltip.id),
	getLabel(myDarkThemeTreeview.scenarios, myDarkThemeTreeview.id),
	getLabel(myDarkThemeUpload.scenarios, myDarkThemeUpload.id),
	getLabel(myLightThemeApplicationnumber.scenarios, myLightThemeApplicationnumber.id),
	getLabel(myLightThemeAvatar.scenarios, myLightThemeAvatar.id),
	getLabel(myLightThemeBadge.scenarios, myLightThemeBadge.id),
	getLabel(myLightThemeBreadcrumbs.scenarios, myLightThemeBreadcrumbs.id),
	getLabel(myLightThemeButton.scenarios, myLightThemeButton.id),
	getLabel(myLightThemeButtongroup.scenarios, myLightThemeButtongroup.id),
	getLabel(myLightThemeCard.scenarios, myLightThemeCard.id),
	getLabel(myLightThemeCheckbox.scenarios, myLightThemeCheckbox.id),
	getLabel(myLightThemeContextmenu.scenarios, myLightThemeContextmenu.id),
	getLabel(myLightThemeDataTable.scenarios, myLightThemeDataTable.id),
	getLabel(myLightThemeDataTree.scenarios, myLightThemeDataTree.id),
	getLabel(myLightThemeDatepicker.scenarios, myLightThemeDatepicker.id),
	getLabel(myLightThemeDialog.scenarios, myLightThemeDialog.id),
	getLabel(myLightThemeDossierinput.scenarios, myLightThemeDossierinput.id),
	getLabel(myLightThemeDrawer.scenarios, myLightThemeDrawer.id),
	getLabel(myLightThemeDropdown.scenarios, myLightThemeDropdown.id),
	getLabel(myLightThemeDropdownButton.scenarios, myLightThemeDropdownButton.id),
	getLabel(myLightThemeFeedback.scenarios, myLightThemeFeedback.id),
	getLabel(myLightThemeHeader.scenarios, myLightThemeHeader.id),
	getLabel(myLightThemeIcon.scenarios, myLightThemeIcon.id),
	getLabel(myLightThemeInput.scenarios, myLightThemeInput.id),
	getLabel(myLightThemeLink.scenarios, myLightThemeLink.id),
	getLabel(myLightThemeList.scenarios, myLightThemeList.id),
	getLabel(myLightThemeNotification.scenarios, myLightThemeNotification.id),
	getLabel(myLightThemePaginator.scenarios, myLightThemePaginator.id),
	getLabel(myLightThemePanel.scenarios, myLightThemePanel.id),
	getLabel(myLightThemePopover.scenarios, myLightThemePopover.id),
	getLabel(myLightThemeProgressBar.scenarios, myLightThemeProgressBar.id),
	getLabel(myLightThemeRadio.scenarios, myLightThemeRadio.id),
	getLabel(myLightThemeRadioGroup.scenarios, myLightThemeRadioGroup.id),
	getLabel(myLightThemeSidebar.scenarios, myLightThemeSidebar.id),
	getLabel(myLightThemeSidebarLegacy.scenarios, myLightThemeSidebarLegacy.id),
	getLabel(myLightThemeSkeleton.scenarios, myLightThemeSkeleton.id),
	getLabel(myLightThemeSlider.scenarios, myLightThemeSlider.id),
	getLabel(myLightThemeSpinner.scenarios, myLightThemeSpinner.id),
	getLabel(myLightThemeSplitbutton.scenarios, myLightThemeSplitbutton.id),
	getLabel(myLightThemeTabs.scenarios, myLightThemeTabs.id),
	getLabel(myLightThemeTag.scenarios, myLightThemeTag.id),
	getLabel(myLightThemeTextarea.scenarios, myLightThemeTextarea.id),
	getLabel(myLightThemeToggle.scenarios, myLightThemeToggle.id),
	getLabel(myLightThemeTooltip.scenarios, myLightThemeTooltip.id),
	getLabel(myLightThemeTreeview.scenarios, myLightThemeTreeview.id),
	getLabel(myLightThemeUpload.scenarios, myLightThemeUpload.id),
);

const getComponentFilename = require('./allTestsFilename');

const allBackstopTests = {
	id: allID,
	viewports: [
		{
			label: 'XS',
			width: 320,
			height: 480,
		},
		{
			label: 'SM',
			width: 576,
			height: 667,
			deviceScaleFactor: 2.0,
			pageScaleFactor: 1.0,
			mobile: true,
			userAgent:
				'Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1',
		},
		{
			label: 'MD',
			width: 768,
			height: 1024,
		},
		{
			label: 'LG',
			width: 960,
			height: 1280,
			deviceScaleFactor: 1.0,
			pageScaleFactor: 1.0,
			mobile: true,
			userAgent:
				'Mozilla/5.0 (iPad; CPU iPad OS 11_0 like Mac OS X) AppleWebKit/604.1.34 (KHTML, like Gecko) Version/11.0 Mobile/15A5341f Safari/604.1',
		},
		{
			label: 'XL2',
			width: 1920,
			height: 1080,
		},
	],
	onBeforeScript: 'puppet/onBefore.js',
	onReadyScript: 'puppet/onReady.js',
	scenarios: allScenarios,
	paths: {
		bitmaps_reference: 'backstop_data/allThemeTests/bitmaps_reference',
		bitmaps_test: 'backstop_data/allThemeTests/bitmaps_test',
		engine_scripts: 'backstop_data/engine_scripts',
		html_report: 'backstop_data/allThemeTests/html_report',
		ci_report: 'backstop_data/allThemeTests/ci_report',
		compare_data: 'backstop_data/allThemeTests/bitmaps_test/compare.json',
	},
	report: ['browser'],
	engine: 'puppeteer',
	engineOptions: {
		args: ['--no-sandbox'],
	},
	asyncCaptureLimit: 20,
	asyncCompareLimit: 200,
	debug: false,
	debugWindow: false,
};

module.exports = allBackstopTests;

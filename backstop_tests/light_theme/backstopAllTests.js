var myApplicationnumberScenarios = require('./backstopApplicationnumber').scenarios;
var myAvatarScenarios = require('./backstopAvatar').scenarios;
var myBadgeScenarios = require('./backstopBadge').scenarios;
var myBreadcrumbsScenarios = require('./backstopBreadcrumbs').scenarios;
var myButtonScenarios = require('./backstopButton').scenarios;
var myButtongroupScenarios = require('./backstopButtongroup').scenarios;
var myCardScenarios = require('./backstopCard').scenarios;
var myCheckboxScenarios = require('./backstopCheckbox').scenarios;
var myContextmenuScenarios = require('./backstopContextmenu').scenarios;
var myDataTableScenarios = require('./backstopDatatable').scenarios;
var myDataTreeScenarios = require('./backstopDataTree').scenarios;
var myDatepickerScenarios = require('./backstopDatepicker').scenarios;
var myDialogScenarios = require('./backstopDialog').scenarios;
var myDossierinputScenarios = require('./backstopDossierinput').scenarios;
var myDossiernumberScenarios = require('./backstopDossiernumber').scenarios;
var myDrawerScenarios = require('./backstopDrawer').scenarios;
var myDropdownScenarios = require('./backstopDropdown').scenarios;
var myDropdownButtonScenarios = require('./backstopDropdownButton').scenarios;
var myFeedbackScenarios = require('./backstopFeedback').scenarios;
var myFormControlScenarios = require('./backstopFormControl').scenarios;
var myHeaderScenarios = require('./backstopHeader').scenarios;
var myIconScenarios = require('./backstopIcon').scenarios;
var myInputScenarios = require('./backstopInput').scenarios;
var myLinkScenarios = require('./backstopLink').scenarios;
var myListScenarios = require('./backstopList').scenarios;
var myNotificationScenarios = require('./backstopNotification').scenarios;
var myPaginatorScenarios = require('./backstopPaginator').scenarios;
var myPanelScenarios = require('./backstopPanel').scenarios;
var myPhoneInputScenarios = require('./backstopPhoneInput').scenarios;
var myPopoverScenarios = require('./backstopPopover').scenarios;
var myPriorityContainerScenarios = require('./backstopPriorityContainer').scenarios;
var myProgressBarScenarios = require('./backstopProgressBar').scenarios;
var myRadioGroupScenarios = require('./backstopRadiogroup').scenarios;
var myRoleIndicatorScenarios = require('./backstopRoleIndicator').scenarios;
var mySidebarScenarios = require('./backstopSidebar').scenarios;
var mySkeletonScenarios = require('./backstopSkeleton').scenarios;
var mySliderScenarios = require('./backstopSlider').scenarios;
var mySpinnerScenarios = require('./backstopSpinner').scenarios;
var mySplitbuttonScenarios = require('./backstopSplitbutton').scenarios;
var myTabsScenarios = require('./backstopTabs').scenarios;
var myTagScenarios = require('./backstopTag').scenarios;
var myTextareaScenarios = require('./backstopTextarea').scenarios;
var myHistoryScenarios = require('./backstopHistory').scenarios;
var myToggleScenarios = require('./backstopToggle').scenarios;
var myTooltipScenarios = require('./backstopTooltip').scenarios;
var myTreeviewScenarios = require('./backstopTreeview').scenarios;
var myUploadScenarios = require('./backstopUpload').scenarios;

var allScenarios = [].concat(
  myApplicationnumberScenarios,
  myAvatarScenarios,
  myBadgeScenarios,
  myBreadcrumbsScenarios,
  myButtonScenarios,
  myButtongroupScenarios,
  myCardScenarios,
  myCheckboxScenarios,
  myContextmenuScenarios,
  myDataTableScenarios,
  myDataTreeScenarios,
  myDatepickerScenarios,
  myDialogScenarios,
  myDossierinputScenarios,
  myDossiernumberScenarios,
  myDrawerScenarios,
  myDropdownScenarios,
  myDropdownButtonScenarios,
  myFeedbackScenarios,
  myFormControlScenarios,
  myHeaderScenarios,
  myIconScenarios,
  myInputScenarios,
  myLinkScenarios,
  myListScenarios,
  myNotificationScenarios,
  myPaginatorScenarios,
  myPanelScenarios,
  myPhoneInputScenarios,
  myPopoverScenarios,
  myProgressBarScenarios,
  myPriorityContainerScenarios,
  myRadioGroupScenarios,
  myRoleIndicatorScenarios,
  mySidebarScenarios,
  mySkeletonScenarios,
  mySliderScenarios,
  mySpinnerScenarios,
  mySplitbuttonScenarios,
  myTabsScenarios,
  myTagScenarios,
  myTextareaScenarios,
  myHistoryScenarios,
  myToggleScenarios,
  myTooltipScenarios,
  myTreeviewScenarios,
  myUploadScenarios
);

module.exports = {
  id: 'All light visual tests_',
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
  onReadyScript: 'puppet/onReadyWithLightFrameSetup.js',
  scenarios: allScenarios,
  paths: {
    bitmaps_reference: 'backstop_data/light_theme/allTests/bitmaps_reference',
    bitmaps_test: 'backstop_data/light_theme/allTests/bitmaps_test',
    engine_scripts: 'backstop_data/engine_scripts',
    html_report: 'backstop_data/light_theme/allTests/html_report',
    ci_report: 'backstop_data/light_theme/allTests/ci_report',
    compare_data: 'backstop_data/light_theme/allTests/bitmaps_test/compare.json',
  },
  report: ['browser'],
  engine: 'puppeteer',
  engineOptions: {
    args: ['--no-sandbox'],
  },
  asyncCaptureLimit: 5,
  asyncCompareLimit: 50,
  debug: false,
  debugWindow: false,
};

/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["be/hogent/hellofioro/test/integration/AllJourneys"
], function () {
	QUnit.start();
});

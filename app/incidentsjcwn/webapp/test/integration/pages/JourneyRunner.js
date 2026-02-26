sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ns/incidentsjcwn/test/integration/pages/IncidentsList",
	"ns/incidentsjcwn/test/integration/pages/IncidentsObjectPage"
], function (JourneyRunner, IncidentsList, IncidentsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ns/incidentsjcwn') + '/test/flpSandbox.html#nsincidentsjcwn-tile',
        pages: {
			onTheIncidentsList: IncidentsList,
			onTheIncidentsObjectPage: IncidentsObjectPage
        },
        async: true
    });

    return runner;
});


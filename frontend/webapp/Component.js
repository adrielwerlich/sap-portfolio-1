sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/odata/v4/ODataModel"
], function (UIComponent, JSONModel, ODataModel) {
    "use strict";

    return UIComponent.extend("sap.portfolio.frontend.Component", {
        metadata: {
            manifest: "json"
        },

        init: function () {
            // Call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // Create device model
            var oDeviceModel = new JSONModel(sap.ui.Device);
            oDeviceModel.setDefaultBindingMode("OneWay");
            this.setModel(oDeviceModel, "device");

            // Create mock data for now
            var oMockModel = new JSONModel({
                Projects: [
                    {
                        title: "Sample Project 1",
                        technology: "SAP UI5",
                        status: "Completed",
                        startDate: "2023-01-01"
                    },
                    {
                        title: "Sample Project 2", 
                        technology: "Node.js",
                        status: "Active",
                        startDate: "2023-06-01"
                    }
                ]
            });
            this.setModel(oMockModel);
        }
    });
});
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/ValueState"
], function (Controller, ValueState) {
    "use strict";

    return Controller.extend("sap.portfolio.frontend.controller.Main", {
        
        onInit: function () {
            // Controller initialization
        },

        formatStatus: function (sStatus) {
            switch (sStatus) {
                case "Draft":
                    return ValueState.Warning;
                case "Active":
                    return ValueState.Success;
                case "Completed":
                    return ValueState.Information;
                default:
                    return ValueState.None;
            }
        },

        formatProficiency: function (sProficiency) {
            switch (sProficiency) {
                case "Beginner":
                    return ValueState.Error;
                case "Intermediate":
                    return ValueState.Warning;
                case "Advanced":
                    return ValueState.Success;
                case "Expert":
                    return ValueState.Information;
                default:
                    return ValueState.None;
            }
        }
    });
});
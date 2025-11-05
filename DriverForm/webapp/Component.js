sap.ui.define([
  "sap/ui/core/UIComponent",
  "sap/ui/model/json/JSONModel"
], function (UIComponent, JSONModel) {
  "use strict";

  return UIComponent.extend("driver.app.Component", {
    metadata: {
      manifest: "json"
    },

    init: function () {
      // Call the base component's init function
      UIComponent.prototype.init.apply(this, arguments);

      // Create a model for the dashboard data
      var oDashboardModel = new JSONModel({
        addDriverCount: 0,
        allDriversCount: 8,
        activeDriversCount: 3,
        inactiveDriversCount: 2,
        pendingApprovalsCount: 2,
        rejectedApprovalsCount: 1
      });
      this.setModel(oDashboardModel, "dashboard");

      this._createDriverModel();

      this.getRouter().initialize();
    },
    _createDriverModel: function() {
      var oDriverModel = new JSONModel();
      oDriverModel.loadData("model/drivers.json", null, false);
      this.setModel(oDriverModel, "driverModel");
      
      // Log when data is loaded
      oDriverModel.attachRequestCompleted(function() {
        console.log("Driver model loaded at component level:", oDriverModel.getData());
      });
      
      oDriverModel.attachRequestFailed(function() {
        console.error("Failed to load driver model at component level");
      });
    }
  });
});


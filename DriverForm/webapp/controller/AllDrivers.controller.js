sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageBox"
], function (Controller, JSONModel, MessageBox) {
  "use strict";

  return Controller.extend("driver.app.controller.AllDrivers", {
    onInit: function () {
      var oModel = new JSONModel();
      oModel.loadData("model/drivers.json", null, false);
      oModel.attachRequestCompleted(function() {
        this.getView().setModel(oModel, "driverModel");
        console.log("Data loaded:", oModel.getData());
      }.bind(this));

      oModel.attachRequestFailed(function() {
        console.error("Failed to load drivers data");
        MessageBox.error("Failed to load drivers data");
      });
    },

    onNavBack: function() {

      var oHistory = sap.ui.core.routing.History.getInstance();
      var sPreviousHash = oHistory.getPreviousHash();

      if (sPreviousHash !== undefined) {
        window.history.go(-1);
      } else {
        this.getOwnerComponent().getRouter().navTo("RouteIndex", {}, true);
      }
    },

    onSearch: function(oEvent) {
      var sQuery = oEvent.getSource().getValue();
      console.log("Search query:", sQuery);
    },

    onAddDriver: function() {
    var oRouter = this.getOwnerComponent().getRouter();
    oRouter.navTo("Form");
},
    onEditDriver: function(oEvent) {
      var oDriver = oEvent.getSource().getBindingContext("driverModel").getObject();
      MessageBox.information(`Edit functionality for ${oDriver.firstName} ${oDriver.lastName} would open here`);
    },

    onViewDetails: function(oEvent) {
  var oDriver = oEvent.getSource().getBindingContext("driverModel").getObject();
  var oRouter = this.getOwnerComponent().getRouter();
  oRouter.navTo("AllDriversDetails", {
    driverId: oDriver.driverId
  });
}
  });
});
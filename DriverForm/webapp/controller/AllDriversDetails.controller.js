sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageBox"
], function (Controller, MessageBox) {
  "use strict";

  return Controller.extend("driver.app.controller.AllDriversDetails", {
    onInit: function () {
      // Set up routing
      var oRouter = this.getOwnerComponent().getRouter();
      oRouter.getRoute("AllDriversDetails").attachPatternMatched(this._onObjectMatched, this);
    },

    _onObjectMatched: function (oEvent) {
      var sDriverId = oEvent.getParameter("arguments").driverId;
      var oView = this.getView();
      
      console.log("Loading driver details for:", sDriverId);
      
      // Get the model from the component
      var oModel = this.getOwnerComponent().getModel("driverModel");
      
      if (oModel && oModel.getData()) {
        var aDrivers = oModel.getProperty("/drivers");
        console.log("Total drivers found:", aDrivers ? aDrivers.length : 0);
        
        if (aDrivers && aDrivers.length > 0) {
          var iIndex = aDrivers.findIndex(function(driver) {
            return driver.driverId === sDriverId;
          });
          
          console.log("Driver found at index:", iIndex);
          
          if (iIndex !== -1) {
            oView.bindElement({
              model: "driverModel",
              path: "/drivers/" + iIndex
            });
            
            console.log("Successfully bound to driver:", aDrivers[iIndex].firstName);
          } else {
            console.error("Driver not found with ID:", sDriverId);
            MessageBox.error("Driver not found with ID: " + sDriverId);
          }
        } else {
          console.error("No drivers array found in model");
          MessageBox.error("No driver data available");
        }
      } else {
        console.error("Driver model not available or empty");
        MessageBox.error("Driver data not loaded yet");
      }
    },

    onNavBack: function () {
      var oRouter = this.getOwnerComponent().getRouter();
      oRouter.navTo("AllDrivers");
    },

    onAddDriver: function() {
      var oRouter = this.getOwnerComponent().getRouter();
      oRouter.navTo("Form");
    },

    onEditDriver: function () {
      var oContext = this.getView().getBindingContext("driverModel");
      if (oContext) {
        var oDriver = oContext.getObject();
        var oRouter = this.getOwnerComponent().getRouter();
        oRouter.navTo("Form", {
          driverId: oDriver.driverId
        });
      } else {
        MessageBox.error("Please wait for driver data to load");
      }
    }
  });
});
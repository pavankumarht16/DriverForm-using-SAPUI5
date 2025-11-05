sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast",
  "sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {
  "use strict";

  return Controller.extend("driver.app.controller.Index", {
    
    onInit: function () {
      MessageToast.show("Driver Management Dashboard loaded!");
      console.log("Index Controller initialized");
    },
    
    onNavigateToForm: function (oEvent) {
      console.log("onNavigateToForm called", oEvent);
      MessageToast.show("Opening Driver Form...");
      
      var oRouter = this.getOwnerComponent().getRouter();
      console.log("Router:", oRouter);
      
      if (oRouter) {
        console.log("Navigating to Form...");
        oRouter.navTo("Form");
      } else {
        console.error("Router not available!");
        MessageToast.show("Router not available!");
      }
    },

   onViewAllDrivers: function () {
  console.log("Opening All Drivers list...");
  var oRouter = this.getOwnerComponent().getRouter();
  if (oRouter) {
    oRouter.navTo("AllDrivers");
  } else {
    MessageToast.show("Router not available!");
  }
},
  });
});
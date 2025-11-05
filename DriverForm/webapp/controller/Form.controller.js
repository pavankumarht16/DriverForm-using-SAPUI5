sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast",
  "sap/ui/model/json/JSONModel"
], function (Controller, MessageToast, JSONModel) {
  "use strict";

  return Controller.extend("driver.app.controller.Form", {
    onInit: function () {
      // Default form model
      var oData = {
        licenseNo: "",
        dob: "",
        firstName: "",
        lastName: "",
        issuedOn: "",
        validUpto: "",
        mobile: "",
        email: "",
        gender: "",
        bloodGroup: "",
        companyName: "",
        insurance: "",
        dateOfJoining: "",
        dateOfRelieving: "",
        driverImage: "",
        street: "",
        houseNo: "",
        country: "India",
        state: "",
        city: "",
        postalCode: "",
        timeZone: "(GMT +05:30) Indian Standard Time"
      };
      this.getView().setModel(new JSONModel(oData));
    },

    onNavBack: function () {
      var oRouter = this.getOwnerComponent().getRouter();
      oRouter.navTo("Index");
    },

    onSubmit: function () {
      var oData = this.getView().getModel().getData();

      // Simple validation
      if (!oData.firstName || !oData.licenseNo || !oData.mobile) {
        MessageToast.show("Please fill all required fields!");
        return;
      }

      MessageToast.show("Form Submitted Successfully!");
      console.log("Submitted Driver Data:", oData);
      
      this.onNavBack();
    },

    onClear: function () {
      // Reset model data
      var oData = {
        licenseNo: "",
        dob: "",
        firstName: "",
        lastName: "",
        issuedOn: "",
        validUpto: "",
        mobile: "",
        email: "",
        gender: "",
        bloodGroup: "",
        companyName: "",
        insurance: "",
        dateOfJoining: "",
        dateOfRelieving: "",
        driverImage: "",
        street: "",
        houseNo: "",
        country: "India",
        state: "",
        city: "",
        postalCode: "",
        timeZone: "(GMT +05:30) Indian Standard Time"
      };
      this.getView().getModel().setData(oData);
      MessageToast.show("Form cleared successfully!");
    }
  });
});
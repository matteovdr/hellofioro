sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller,MessageToast) => {
    "use strict";

    return Controller.extend("be.hogent.hellofioro.controller.App", {
        onInit() { console.log("Controller Loaded");

            let obj = {
                buttonText: "this is",
            };

        let customModel = new JSONModel(obj)
        this.getView().setModel(customModel,"custom");
        },
    

        
    onPress: function (evt){
        MessageToast.show(evt.getSource().getid() + " pressed")
    }
    });
    
});
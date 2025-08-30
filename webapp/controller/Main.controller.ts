import BaseController from "./BaseController";
import JSONModel from "sap/ui/model/json/JSONModel";
import View from "sap/ui/core/mvc/View";
import Text from "sap/m/Text";
import Integer from "sap/ui/model/type/Integer";


/**
 * @namespace mrg.strada.controller
 */
export default class Main extends BaseController {
	public onInit(): void | undefined {
		const oData = {
			"employee": {
				"firstName": "Max",
				"lastName": "Maximum",
				"age": 40
			}
		};

		let oModel: JSONModel = new JSONModel(oData);
		(this.getView() as View).setModel(oModel, "employeeModel");

		// Programatically binding elements
		let oText = this.byId("jsBinding") as Text;
		oText.bindText({
			parts: [
				{ path: 'employeeModel>/employee/firstName' },
				{ path: 'employeeModel>/employee/lastName' },
				{ path: 'employeeModel>/employee/age', type: new Integer() }
			],
			formatter: this.formatInformation
		});

	}

	private formatInformation(firstName: string, lastName: string, age: number): string {
		return `Age: ${age} - ${lastName}, ${firstName}`;
	}
}

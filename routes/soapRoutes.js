// routes/soapRoutes.js
import express from "express";
import soap from "soap";
import { addNumbers, subtractNumbers } from "../controllers/soapController.js";

const router = express.Router();

const service = {
  CalculatorService: {
    CalculatorPort: {
      Add: addNumbers,
      Subtract: subtractNumbers,
    },
  }, 
}; 

const xml = `
<definitions name="CalculatorService"
  targetNamespace="http://www.examples.com/calculator.wsdl"
  xmlns="http://schemas.xmlsoap.org/wsdl/"
  xmlns:soap="http://schemas.xmlsoap.org/wsdl/soap/"
  xmlns:tns="http://www.examples.com/calculator.wsdl"
  xmlns:xsd="http://www.w3.org/2001/XMLSchema">

  <message name="AddRequest">
    <part name="a" type="xsd:int"/>
    <part name="b" type="xsd:int"/>
  </message>
  <message name="AddResponse">
    <part name="result" type="xsd:int"/>
  </message>

  <message name="SubtractRequest">
    <part name="a" type="xsd:int"/>
    <part name="b" type="xsd:int"/>
  </message>
  <message name="SubtractResponse">
    <part name="result" type="xsd:int"/>
  </message>
</definitions>`;

// Mount the SOAP service
router.use("/wsdl", (req, res) => { 
  const app = express();
  soap.listen(app, "/wsdl", service, xml);
  res.send("SOAP service running at /wsdl");
});

export default router;

import http from "http";
import soap from "soap";
import { addNumbers, subtractNumbers } from "./controllers/soapController.js";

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

  <message name="AddRequest"><part name="a" type="xsd:int"/><part name="b" type="xsd:int"/></message>
  <message name="AddResponse"><part name="result" type="xsd:int"/></message>
  <message name="SubtractRequest"><part name="a" type="xsd:int"/><part name="b" type="xsd:int"/></message>
  <message name="SubtractResponse"><part name="result" type="xsd:int"/></message>

  <portType name="CalculatorPortType">
    <operation name="Add">
      <input message="tns:AddRequest"/>
      <output message="tns:AddResponse"/>
    </operation>
    <operation name="Subtract">
      <input message="tns:SubtractRequest"/>
      <output message="tns:SubtractResponse"/>
    </operation>
  </portType>

  <binding name="CalculatorBinding" type="tns:CalculatorPortType">
    <soap:binding style="document" transport="http://schemas.xmlsoap.org/soap/http"/>
    <operation name="Add">
      <soap:operation soapAction="Add"/>
      <input><soap:body use="literal"/></input>
      <output><soap:body use="literal"/></output>
    </operation>
    <operation name="Subtract">
      <soap:operation soapAction="Subtract"/>
      <input><soap:body use="literal"/></input>
      <output><soap:body use="literal"/></output>
    </operation>
  </binding>

  <service name="CalculatorService">
    <port name="CalculatorPort" binding="tns:CalculatorBinding">
      <soap:address location="http://localhost:8000/wsdl"/>
    </port>
  </service>
</definitions>
`;

const server = http.createServer();
soap.listen(server, "/wsdl", service, xml);

const PORT = 8000;
server.listen(PORT, () =>
  console.log(`🧼 SOAP Service running on http://localhost:${PORT}/wsdl`)
);

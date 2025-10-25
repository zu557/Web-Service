# Report on Web Service Development Exercises

**Group Members:**  
1. Seid Hussein  
2. Zuber Mohammed  
3. Ezedin Ebrahim  
4. Abdusemed Abdushukur  
5. Amina Ali  


---

## 1. Introduction

This repository contains implementations and documentation of three web service exercises aimed at gaining practical experience in building, designing, and testing web services using **Node.js**, **RESTful APIs**, and **SOAP protocols**.

### 1.1 Node.js Web Service Development
- RESTful API using **Node.js** and **Express.js** with CRUD operations.  
- Connected to **MongoDB** for data persistence.  
- Proper request/response handling.

### 1.2 Web API Design and Testing Tools (Postman)
- Designed APIs following REST principles.  
- Tested endpoints in **Postman** for status codes, response formats, and error handling.  
- Exported Postman collection for documentation.

### 1.3 SOAP-Based Web Services
- Implemented a SOAP web service using **Node.js** and `soap` library.  
- Handled XML-based request/response messages.  
- Tested SOAP endpoints using **Postman** or **SoapUI**.

---

## 2. Implementation Overview

### RESTful Web Service
- Node.js + Express.js backend.  
- CRUD operations for users.  
- Connected to MongoDB using Mongoose.  
- Tested endpoints using Postman.

### Web API Testing
- REST API endpoints designed for products and users.  
- Tested with Postman for valid/invalid requests, response time, and status codes.  
- Postman collection exported for documentation.

### SOAP Service
- SOAP service implemented with Node.js `soap` library.  
- Defined WSDL for service contract.  
- Tested XML requests/responses with Postman or SoapUI.

---

## 3. Tools and Technologies Used

| Category | Tools / Frameworks | Purpose |
|-----------|------------------|---------|
| Programming Language | Node.js (JavaScript) | Server-side development |
| Framework | Express.js | REST API development |
| Database | MongoDB (Mongoose ORM) | Data persistence |
| API Testing | Postman | REST API testing |
| SOAP Library | soap (npm package) | SOAP service implementation |
| Version Control | Git & GitHub | Source code management |
| Environment Config | dotenv | Manage environment variables |

---

## 4. Results and Observations

### REST API Output
- REST service returned JSON responses correctly.  
- Efficient handling of GET, POST, PUT, DELETE requests.  
- Response time averaged under 120ms.  

- POST /users request and response  
- GET /users request  

### Web API Testing (Postman)
- All endpoints returned expected status codes (200, 404, 500).  
- Error handling worked correctly for invalid routes or payloads.  

- Postman Test Results  
- Invalid Request Handling Example  

### SOAP Service Results
- SOAP service returned correct XML responses.  
- WSDL defined service contract clearly for enterprise integrations.  

- SOAP request/response test in Postman 

---




## 5. Live Demo (Optional)

You can run the services locally using:

```bash
# REST API
npm install
npm start

# SOAP Service
node soapService.js

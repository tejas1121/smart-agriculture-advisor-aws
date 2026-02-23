# 🌾 Smart Agriculture Advisor – Serverless AI on AWS

An AI-powered agriculture advisory chatbot built using a fully serverless AWS architecture.

Farmers can ask crop-related questions and receive practical AI-generated farming advice powered by Amazon Bedrock.

---

## 🚀 Live Demo

Frontend Hosted on Amazon S3 Static Website Hosting

(Insert S3 Website URL here)

---

## 🏗️ Architecture

![Architecture](architecture/architecture-diagram.png)

---

## ⚙️ Tech Stack

### Frontend
- React (Vite)
- Axios
- Chatbot UI

### Backend
- AWS Lambda (Node.js)
- Amazon API Gateway (REST API)

### AI Layer
- Amazon Bedrock
- Claude 3 Haiku Model

### Database
- Amazon RDS MySQL
- Stores farmer queries and AI responses

### Hosting
- Amazon S3 Static Website Hosting

### Monitoring
- Amazon CloudWatch Logs

---

## 🔄 System Flow

1. Farmer enters question in chatbot UI.
2. Request sent to API Gateway.
3. API Gateway invokes AWS Lambda.
4. Lambda:
   - Sends prompt to Amazon Bedrock
   - Receives AI response
   - Stores query in RDS MySQL
5. Response returned to frontend.

---

## 📸 Project Screenshots

### Chatbot UI
![UI](screenshots/ui-chat.png)

### Lambda Logs
![Logs](screenshots/cloudwatch-logs.png)

### Database Records
![RDS](screenshots/rds-table.png)

---

## 📂 Documentation

Full implementation documentation available in:

---

## 🧠 Key Cloud Concepts Demonstrated

- Serverless Architecture
- API-driven backend
- AI integration using Bedrock
- Cloud-native monitoring
- Managed database integration
- Static web hosting

---

## 👨‍💻 Author

Tejas Burkul  
Cloud & Full Stack Developer
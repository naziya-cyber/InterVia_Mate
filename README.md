InterVia Mate

An AI-powered interview preparation platform that analyzes a
candidate's resume, self-description, and target job description to
generate a personalized interview report and ATS-friendly resume.

Table of Contents

What is InterVia Mate?

Why I Built It

Core Features

How It Works

Project Architecture

Tech Stack

Project Structure

API Overview

AI Pipeline

Database

Environment Variables

Run Locally

Typical User Flow

Future Improvements

Learning Outcomes

What is InterVia Mate?

InterVia Mate is a full-stack AI interview preparation application.

A user provides:

Their resume

A self-description

A target job description

The backend processes these inputs and uses Google's Gemini API to
generate a structured interview preparation report containing:

Match score

Technical interview questions

Behavioral interview questions

Skill gaps

Preparation plan

Job title

The application also generates a tailored PDF resume based on the
candidate's information and target role.

Why I Built It

The goal was to build a practical application rather than only
experiment with an AI API.

The project combines:

Full-stack development

REST APIs

Authentication

MongoDB

File handling

AI structured output

Schema validation with Zod

PDF generation

React state management

Frontend and backend integration

The project helped me understand how an AI feature fits into a real
software system instead of existing as an isolated API call.

Core Features

1. User Authentication

Users can:

Register

Log in

Access protected interview functionality

Authentication is handled by the backend and protected routes use
authentication middleware.

2. Resume Upload

The user can upload a PDF resume.

The backend receives and parses the uploaded file before sending the
relevant information to the AI service.

3. AI Interview Report

Gemini analyzes:

Resume
   +
Self Description
   +
Job Description
   ↓
AI Analysis
   ↓
Structured Interview Report

The generated report contains:

Match score

Technical questions

Behavioral questions

Skill gaps

Preparation plan

Job title

4. Personalized Questions

Questions are generated using the candidate's actual background and the
requirements of the target role instead of using only generic interview
questions.

5. Skill Gap Analysis

The AI compares the candidate's demonstrated skills against the job
requirements and identifies areas that need improvement.

Each skill gap has a severity:

low
medium
high

6. Preparation Plan

The AI generates a day-wise preparation plan.

Each plan item contains:

Day
Focus
Tasks

7. AI-Generated Resume PDF

The application also generates an ATS-friendly resume tailored to the
target job description.

The AI generates HTML and Puppeteer converts that HTML into a PDF.

How It Works

flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Backend REST API]
    C --> D[Authentication Middleware]
    C --> E[Resume Parser]
    E --> F[AI Service]
    F --> G[Google Gemini API]
    G --> F
    F --> H[Zod Validation]
    H --> I[MongoDB]
    I --> J[Interview Report]
    B --> J
    F --> K[Generated HTML]
    K --> L[Puppeteer]
    L --> M[Resume PDF]

Project Architecture

The application is divided into two major parts:

InterVia_Mate
│
├── backend
│   ├── API
│   ├── Controllers
│   ├── Models
│   ├── Middleware
│   ├── Routes
│   └── AI Services
│
└── frontend
    ├── Pages
    ├── Components
    ├── Context
    ├── Hooks
    ├── API Services
    └── Styles

Request Flow

For an interview report:

Frontend
   ↓
POST request
   ↓
Interview Controller
   ↓
Resume parsing
   ↓
AI Service
   ↓
Gemini API
   ↓
JSON response
   ↓
Zod validation
   ↓
MongoDB
   ↓
GET report
   ↓
Frontend UI

Tech Stack

Frontend

React.js

Vite

JavaScript

SCSS

React Context API

Backend

Node.js

Express.js

JavaScript

REST API

Database

MongoDB

Mongoose

AI

Google Gemini API

@google/genai

Zod for response validation

PDF

Puppeteer

Development Tools

Git

GitHub

VS Code

npm

Project Structure

InterVia_Mate/
│
├── backend/
│   │
│   ├── package.json
│   ├── package-lock.json
│   ├── server.js
│   │
│   └── src/
│       ├── app.js
│       │
│       ├── config/
│       │   └── database.js
│       │
│       ├── controllers/
│       │   ├── auth.controller.js
│       │   └── interview.controller.js
│       │
│       ├── middlewares/
│       │   ├── auth.middleware.js
│       │   └── file.middleware.js
│       │
│       ├── models/
│       │   ├── user.model.js
│       │   ├── blacklist.model.js
│       │   └── interviewReport.model.js
│       │
│       ├── routes/
│       │   ├── auth.routes.js
│       │   └── interview.routes.js
│       │
│       └── services/
│           ├── ai.service.js
│           ├── temp.js
│           └── test-ai.js
│
├── frontend/
│   │
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── app.routes.jsx
│       ├── main.jsx
│       │
│       ├── features/
│       │   ├── auth/
│       │   └── interview/
│       │
│       └── style.scss
│
└── .gitignore

API Overview

The backend follows a REST API architecture.

Authentication

Typical authentication flow:

POST /auth/register
POST /auth/login

The exact route prefix depends on the route configuration in
auth.routes.js.

Interview Report

The interview feature uses requests that follow the REST pattern:

POST → Generate interview report
GET  → Fetch an interview report

The report is associated with the authenticated user.

Why POST for generation?

Generating a report requires sending data such as:

resume
selfDescription
jobDescription

That data belongs in the request body, so POST is appropriate.

Why GET for fetching?

Once the report exists in MongoDB, GET is used to retrieve it.

AI Pipeline

The AI logic is centralized in:

backend/src/services/ai.service.js

The service receives:

{
  resume,
  selfDescription,
  jobDescription
}

and asks Gemini to produce structured JSON.

The expected structure is approximately:

{
  "title": "Computer Science Engineer Intern",
  "matchScore": 85,
  "technicalQuestions": [
    {
      "question": "How would you design a scalable API?",
      "intention": "Evaluate system design knowledge.",
      "answer": "Discuss caching, load balancing and database design."
    }
  ],
  "behavioralQuestions": [
    {
      "question": "Tell me about a difficult technical problem you solved.",
      "intention": "Evaluate problem-solving ability.",
      "answer": "Explain the situation, action and result."
    }
  ],
  "skillGaps": [
    {
      "skill": "System Design",
      "severity": "high"
    }
  ],
  "preparationPlan": [
    {
      "day": 1,
      "focus": "System Design Fundamentals",
      "tasks": [
        "Study scalability",
        "Learn caching",
        "Practice a system design problem"
      ]
    }
  ]
}

Why Zod?

Zod is a JavaScript/TypeScript schema validation library.

In this project it acts as a contract: it checks whether the JSON
returned by the AI has the structure the backend expects before the data
is stored in MongoDB.

Database

The interview report is stored in MongoDB.

The main report model is:

backend/src/models/interviewReport.model.js

The stored report contains fields such as:

jobDescription
resume
selfDescription
user
title
technicalQuestions
behavioralQuestions
skillGaps
preparationPlan
createdAt
updatedAt

This creates a persistent connection between:

User
  ↓
Interview Report
  ↓
Generated AI Analysis

Environment Variables

Sensitive values should never be committed to GitHub.

Create a .env file inside the backend directory:

backend/
└── .env

Example:

PORT=3000
MONGODB_URI=your_mongodb_connection_string
GOOGLE_GENAI_API_KEY=your_gemini_api_key
JWT_SECRET=your_jwt_secret

Use your actual project variable names if they differ.

Important

Never commit:

.env
.env.local
.env.*.local

The repository should contain an example configuration instead:

.env.example

For example:

PORT=
MONGODB_URI=
GOOGLE_GENAI_API_KEY=
JWT_SECRET=

Run Locally

1. Clone the repository

git clone https://github.com/naziya-cyber/InterVia_Mate.git
cd InterVia_Mate

2. Install backend dependencies

cd backend
npm install

3. Configure environment variables

Create:

backend/.env

and add the required values.

4. Start the backend

Use the script defined in backend/package.json.

For example:

npm run dev

or:

npm start

5. Install frontend dependencies

Open another terminal:

cd frontend
npm install

6. Start the frontend

npm run dev

Vite will provide the local frontend URL.

Typical User Flow

<details>

<summary>

<strong>{=html}Step 1: Create an account</strong>{=html}

</summary>

The user registers through the frontend.

The request is sent to the backend authentication API and the user is
stored in MongoDB.

</details>

<details>

<summary>

<strong>{=html}Step 2: Log in</strong>{=html}

</summary>

The user authenticates and receives the credentials/token required to
access protected resources.

</details>

<details>

<summary>

<strong>{=html}Step 3: Submit interview information</strong>{=html}

</summary>

The user provides:

Resume PDF

Self-description

Job description

</details>

<details>

<summary>

<strong>{=html}Step 4: AI analysis</strong>{=html}

</summary>

The backend sends the candidate information to Gemini.

Gemini generates the interview report.

</details>

<details>

<summary>

<strong>{=html}Step 5: Validate and store</strong>{=html}

</summary>

The backend validates the AI response using Zod and stores the report in
MongoDB.

</details>

<details>

<summary>

<strong>{=html}Step 6: Display the report</strong>{=html}

</summary>

The frontend fetches the stored report through the backend API and
displays:

Technical questions

Behavioral questions

Match score

Skill gaps

Preparation plan

</details>

<details>

<summary>

<strong>{=html}Step 7: Generate resume</strong>{=html}

</summary>

The AI generates resume HTML.

Puppeteer converts the HTML into a PDF.

The user can then download the generated resume.

</details>

Important Engineering Decisions

AI output is validated before database storage

The application does not blindly trust AI-generated JSON.

The flow is:

Gemini
  ↓
JSON
  ↓
Zod validation
  ↓
Valid?
 ├── Yes → Store in MongoDB
 └── No  → Return error

This prevents malformed AI responses from silently entering the
database.

AI logic is separated from controllers

The controller handles the HTTP request/response.

The AI service handles Gemini communication.

This separation makes the code easier to debug and maintain.

Controller
    ↓
Service
    ↓
Gemini

Troubleshooting

Gemini API returns an error

Check:

API key

Model name

API availability

Request schema

Request payload

Zod validation error

Look at the error path.

For example:

technicalQuestions[0]

means the first technical question does not match the expected schema.

MongoDB authentication error

Check:

MongoDB connection string

Username

Password

Network access

Database configuration

Frontend shows empty report

Check the complete flow:

Gemini generated data?
        ↓
Zod validation passed?
        ↓
MongoDB contains data?
        ↓
GET API returns data?
        ↓
React receives data?
        ↓
React renders the correct fields?

Do not immediately change the frontend. Find the first point where the
data disappears.

Future Improvements

Possible improvements include:

Deploy frontend and backend

Add loading states during AI generation

Add better error handling and retry logic

Add interview report history

Add report deletion

Add mock interview mode

Add question-by-question practice

Add AI feedback on user answers

Add progress tracking

Add more detailed analytics

Add automated testing

Add CI/CD

Improve security and rate limiting

Learning Outcomes

This project was built to gain practical experience with:

Building a full-stack MERN-style application

Designing REST APIs

Working with POST and GET requests

Authentication middleware

MongoDB and Mongoose

File uploads and PDF processing

Calling an external AI API

Structured AI responses

Zod schema validation

Debugging API and database issues

Generating PDFs with Puppeteer

Connecting React to backend APIs

Git and GitHub workflow

Author

Nazia

BCA Student | Full-Stack Developer | AI & Software Engineering Learner

GitHub: naziya-cyber

Project Status

Current status: Working prototype / portfolio project

The core workflow is implemented:

Resume
   +
Self Description
   +
Job Description
   ↓
AI Analysis
   ↓
Interview Report
   ↓
MongoDB
   ↓
React UI

The project is designed as a learning-focused full-stack AI application
and can be extended into a more complete interview preparation platform.

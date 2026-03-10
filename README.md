A MERN Stack based AI-powered system that provides intelligent product categorization and sustainability impact reporting for e-commerce platforms.

The platform uses AI-assisted logic to automatically classify eco-friendly products and generate sustainability insights based on purchase amounts.

Project Overview

Rayeva AI Systems helps sustainable marketplaces organize products and show the environmental impact of purchases.

The system has two main modules:

AI Category Generator
Impact Report Generator

These modules help businesses improve product classification, SEO discoverability, and sustainability transparency.

Features
AI Category Generator
Automatically categorizes a product using its name and description.

Generates:

Primary Category
Sub Category
SEO Tags
Sustainability Filters

Impact Report Generator

Generates a sustainability impact report based on the order amount.
Metrics generated:

Carbon Saved
Trees Equivalent
Plastic Reduction
Sustainability Score

            USER
             |
             |
        React Frontend
             |
             |  (Axios API Requests)
             |
        Node.js + Express API
             |
             |
        Controllers / Business Logic
             |
             |
           MongoDB


Frontend (React)

Responsible for:

User input forms
API requests
Displaying AI results

Components used:

ProductForm
ImpactForm
Dashboard

Backend (Node.js + Express)

Handles:

REST API routes
Business logic
AI prompt handling
Data processing

Database (MongoDB)

Used for:

Storing generated reports
Logging AI responses
Future analytics

AI Prompt Design

The system uses structured prompts to generate consistent AI outputs.

Product Categorization Prompt
The AI is guided using structured instructions to classify eco-friendly products.

Sustainability Impact Prompt
The impact report generator uses purchase value to calculate sustainability metrics.

Tech Stack

Frontend:
React.js
Axios
JavaScript
CSS

Backend:
Node.js
Express.js

Database:
MongoDB
Mongoose

Tools:
Git
GitHub
Postman

Future Improvements:

Real OpenAI API integration
Advanced sustainability calculations
Admin analytics dashboard
Product recommendation engine
AI-powered eco rating system

Conclusion:

Rayeva AI Systems demonstrates how AI and MERN stack technologies can be used to build intelligent systems that support sustainable commerce and eco-conscious decision making.
The project showcases AI prompt engineering, full-stack development, and sustainability-focused analytics in a single platform.
# Project-CalcPro-Dockerized-React-Node-Calculator

## Overview

CalcPro is a premium full-stack smart calculator web application built using React for the frontend and Node.js with Express for the backend. It is designed as a modern developer tool with a strong focus on user experience, clean architecture, and real-world deployment practices.

The application supports full mathematical expression evaluation, provides a high-quality dark-themed user interface, and is packaged inside a single Docker container for portability and consistency.

This project demonstrates full-stack development, API integration, UI design principles, and containerization using Docker.

---

## Problem Statement

Traditional calculator applications are limited in functionality, lack modern UI/UX design, and often rely on unsafe client-side evaluation methods. They are also not structured for scalable or consistent deployment across environments.

This project addresses these limitations by building a secure, responsive, and Dockerized calculator application that follows modern development practices.

---

## Key Features

* Expression-based calculation support
* Secure backend evaluation using mathjs
* Clean and modern dark UI with purple branding
* Responsive design for all screen sizes
* Smooth animations and micro-interactions
* Error handling with user feedback
* History panel for recent calculations
* Keyboard input support
* Copy-to-clipboard functionality
* Single-container Docker deployment

---

## Core Functionality

The application allows users to:

* Enter full mathematical expressions such as:

  * (2+3)*5
  * 10/2+7
* Send the expression to a backend API
* Receive computed results instantly
* Handle invalid expressions gracefully
* Avoid unsafe computation methods like eval()

All calculations are processed securely on the backend using mathjs.

---

## Tech Stack

### Frontend

* React (functional components)
* Tailwind CSS
* Optional: Framer Motion for animations

### Backend

* Node.js
* Express.js
* mathjs (safe evaluation)

### DevOps

* Docker (single-container setup)

---

## System Architecture

The application follows a simple client-server model:

React Frontend → HTTP API → Node.js Backend → mathjs Evaluation → Response → UI

The frontend handles user interaction and UI rendering, while the backend processes calculations securely.

---

## UI/UX Design System

### Theme

* Background gradient:

  * #0b0b14 → #111827 → #0f172a
* Primary gradient:

  * #7c3aed → #9333ea → #a855f7
* Accent:

  * Soft neon purple glow
* Text:

  * Primary: #ffffff
  * Secondary: #9ca3af

---

## UI Structure

### Navbar

* Glassmorphism effect with blur and transparency
* Gradient logo: "CalcPro"
* Navigation links: Home, Features, About
* GitHub button on the right
* Sticky behavior with shadow

---

### Hero Section

* Title: Next-Gen Smart Calculator
* Subtitle: Fast. Secure. Beautifully Designed.
* CTA button with gradient and animation
* Background with gradient blobs and grid

---

### Calculator Component

#### Container

* Glass card design
* Rounded corners
* Shadow and glow effects

#### Display

* Large, bold text
* Right-aligned
* Smooth transitions

#### Button Grid

* Numbers (0–9)
* Operators (+, −, ×, ÷)
* Clear (C)
* Equals (=)
* Decimal support

#### Interactions

* Hover scale effect
* Glow animation
* Click shrink effect
* Ripple feedback

---

### Result and Error Handling

* Smooth result animation
* Green color for success
* Red color for errors
* Shake animation for invalid input

---

### History Panel

* Slide-in panel from right
* Glassmorphism styling
* Displays past expressions and results
* Click to reuse expressions
* Scrollable

---

### Footer

* Minimal design
* Text: Built by Ayush Rao Chaudhary
* GitHub and LinkedIn icons
* Hover glow effects

---

## Project Structure

```
calculator-app/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── server.js
│   └── package.json
│
├── Dockerfile
└── README.md
```

---

## API Specification

### POST /calculate

Request:

```
{
  "expression": "2*(3+4)"
}
```

Response:

```
{
  "result": 14
}
```

Error:

```
{
  "error": "Invalid expression"
}
```

---

## Backend Logic

* Accepts expression input
* Uses mathjs for evaluation
* Validates input
* Returns structured JSON response
* Handles exceptions safely

---

## Frontend Behavior

* Captures user input
* Sends API request using fetch or axios
* Displays result dynamically
* Handles loading and error states
* Updates UI with smooth transitions

---

## Docker Implementation

This project is designed to run inside a single Docker container.

### Responsibilities of Docker

* Install dependencies
* Build React frontend
* Serve frontend via backend
* Run Node server

---

## Dockerfile Responsibilities

* Use Node base image
* Install backend dependencies
* Build frontend
* Copy all files
* Start server

---

## Running the Application

### Build Image

```
docker build -t calculator-app .
```

### Run Container

```
docker run -p 5000:5000 calculator-app
```

### Access Application

```
http://localhost:5000
```

---

## Expected Output

* Fully functional calculator web app
* Modern UI with smooth animations
* Backend API working correctly
* Frontend integrated with backend
* Dockerized application
* Runs in browser

---

## Learning Outcomes

By building this project, you will understand:

* React component-based architecture
* API communication between frontend and backend
* Backend development using Express
* Secure expression evaluation
* Docker containerization
* Real-world application structure

---

## Constraints

* Do not use eval()
* Use mathjs for evaluation
* Keep UI clean and responsive
* Avoid unnecessary dependencies
* Follow proper folder structure

---

## Code Quality Expectations

* Clean and readable code
* Proper naming conventions
* Modular component structure
* Separation of concerns
* Maintainable architecture

---

## Future Improvements

* Add database for persistent history
* Add authentication system
* Add graph plotting functionality
* Convert to microservices architecture
* Deploy on cloud platforms (AWS, etc.)
* Add theme switching
* Add advanced scientific calculations

---

## Project Goals

The goal of this project is not just to build a calculator, but to:

* Understand full-stack development
* Learn how frontend and backend interact
* Apply modern UI/UX design principles
* Learn Docker basics
* Build a portfolio-ready application

---

# Setup and Run Instructions

Follow these steps to run the AI Resume Shot Lister.

## Prerequisites
- Java JDK 17+
- Node.js & npm
- Maven 3.6+

## 1. Backend (Spring Boot)
1. Open a terminal and navigate to the `backend/` folder.
2. Run the application using Maven:
   ```bash
   mvn spring-boot:run
   ```
3. The server will start on `http://localhost:8080`.

## 2. Frontend (React + Vite)
1. Open a new terminal and navigate to the `frontend/` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`.

## 3. Usage
1. Use the "Choose File" button to upload a PDF or DOCX resume.
2. Click "Generate Shot List".
3. Watch the AI (currently using a Mock service) parse your resume and generate a structured 6-shot cinematic video script.

## 4. Notes on AI Integration
The project uses an `AiGenerationService` that currently returns mock data based on the extracted text. To use a real AI like OpenAI:
- Add a dependency for an OpenAI client (like `spring-ai` or `retrofit`).
- Update `AiGenerationService.java` to make HTTP calls to the OpenAI API using your API Key.



## Routes

- `/` — Google sign-in
- `/dashboard` — interview topics
- `/topics/:topicId/questions` — paginated practice questions
- `/topics/:topicId/questions/new` — create a question and answer
- `/topics/:topicId/notes` — view topic notes
- `/topics/:topicId/notes/edit` — create or update topic notes
=======

# Interview Preparation Platform
A full-stack platform for organizing interview topics, questions, answers, and study notes.
## Backend Architecture
- Built with Java 17, Spring Boot, and Spring Cloud Gateway.
- API Gateway provides a single entry point for frontend and service requests.
- Gateway routes user APIs to the User Service.
- Gateway routes topic, question, and note APIs to the Content Service.
- Bookmark Service is separated into its own microservice.
- PostgreSQL stores user and interview-preparation data.
- Spring Security protects backend APIs.
- Google OAuth2 provides user authentication.
- The gateway issues a JWT after successful authentication.
- Protected API requests use the `Authorization: Bearer <token>` header.
## Frontend
- Built with React 18, Vite, and functional components.
- React Router provides protected dashboard, question, and notes routes.
- Axios attaches the stored JWT to API requests.
- Tailwind CSS provides a responsive, modern interface.
- Dashboard displays available interview topics.
- Each topic links to its questions and study notes.
- Users can browse questions, review answers, and add questions.
- Users can view and update notes for each topic.
- Loading indicators, form validation, and API error messages improve usability.

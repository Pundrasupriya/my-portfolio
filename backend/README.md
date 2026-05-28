# Portfolio Backend API

Node.js/Express backend API for personal portfolio website.

## Features
- RESTful API for projects, skills, about, and contact information
- MongoDB database integration
- Email notifications for contact form
- CORS enabled
- Environment variable configuration

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Configure your `.env` file with:
   - MongoDB URI
   - Email credentials (for contact form)
   - Port and other settings

4. Start development server:
```bash
npm run dev
```

## API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Skills
- `GET /api/skills` - Get all skills
- `GET /api/skills/:id` - Get single skill
- `POST /api/skills` - Create skill
- `PUT /api/skills/:id` - Update skill
- `DELETE /api/skills/:id` - Delete skill

### About
- `GET /api/about` - Get about information
- `PUT /api/about` - Update about information

### Contact
- `GET /api/contact` - Get all contact messages (admin)
- `POST /api/contact` - Submit contact form
- `PUT /api/contact/:id` - Update contact status

## Database Schema

MongoDB collections for:
- Projects: title, description, technologies, image, liveUrl, githubUrl, category, featured
- Skills: name, category, proficiency, yearsOfExperience, description
- About: bio, education, experience, social links, profile image
- Contact: name, email, phone, subject, message, status

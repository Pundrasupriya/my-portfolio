# Personal Portfolio Website

A full-stack personal portfolio website built with modern web technologies.

## 🚀 Features

- **Frontend**: React.js with responsive design
- **Backend**: Node.js/Express.js REST API
- **Database**: MongoDB for data persistence
- **Dark/Light Mode**: Theme toggle functionality
- **Mobile Responsive**: Works on all devices
- **Contact Form**: Send messages directly from the site
- **Project Showcase**: Display your projects with filters
- **Skills Section**: Show your technical skills with proficiency levels
- **About Section**: Education, experience, and bio
- **Deployment Ready**: Docker, CI/CD, and cloud deployment configs

## 📁 Project Structure

```
portfolio/
├── frontend/              # React.js frontend
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── utils/        # Utility functions
│   │   └── App.js
│   ├── public/
│   └── package.json
├── backend/               # Node.js/Express backend
│   ├── src/
│   │   ├── routes/       # API routes
│   │   ├── models/       # MongoDB schemas
│   │   ├── middleware/   # Custom middleware
│   │   └── server.js
│   └── package.json
├── docker-compose.yml     # Docker configuration
└── README.md
```

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router DOM
- Axios (HTTP client)
- React Icons
- CSS3 with Variables

### Backend
- Node.js
- Express.js
- MongoDB/Mongoose
- Nodemailer (email)
- CORS
- Body Parser

### Database
- MongoDB (local or Atlas)

### DevOps & Deployment
- Docker
- Docker Compose
- GitHub Actions (CI/CD ready)

## 📋 Prerequisites

- Node.js 14+ and npm
- MongoDB (local or MongoDB Atlas)
- Git
- Docker & Docker Compose (optional)

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repo-url>
cd portfolio
```

### 2. Setup Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your configuration
npm install
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Setup Frontend

```bash
cd frontend
npm install
npm start
```

The frontend will run on `http://localhost:3000`

### 4. Setup MongoDB

For local MongoDB:
```bash
# Make sure MongoDB is running locally
mongod
```

For MongoDB Atlas:
1. Create a cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get your connection string
3. Add it to `.env` in the backend folder

## 🐳 Docker Setup

Run the entire stack with Docker Compose:

```bash
docker-compose up --build
```

This will start:
- Frontend (http://localhost:3000)
- Backend (http://localhost:5000)
- MongoDB (mongodb://localhost:27017)

## 📚 API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects?category=web` - Get projects by category
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Skills
- `GET /api/skills` - Get all skills
- `GET /api/skills?category=frontend` - Get skills by category
- `POST /api/skills` - Create skill
- `PUT /api/skills/:id` - Update skill
- `DELETE /api/skills/:id` - Delete skill

### About
- `GET /api/about` - Get about information
- `PUT /api/about` - Update about information

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages (admin)
- `PUT /api/contact/:id` - Update message status

## 🔐 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/portfolio
CORS_ORIGIN=http://localhost:3000
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
ADMIN_EMAIL=your-email@gmail.com
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
```

## 📝 Customization

1. **Update Personal Info**: Edit `frontend/src/pages/Home.js` and `frontend/src/components/Footer.js`
2. **Add Projects**: Use the API to add projects or edit the database directly
3. **Add Skills**: Add skills via the API
4. **Modify Colors**: Edit CSS variables in `frontend/src/index.css`
5. **Update About Section**: Edit the About page or database

## 🚢 Deployment

### Deploy to Heroku

#### Backend:
```bash
cd backend
heroku create your-portfolio-api
git push heroku main
```

#### Frontend:
```bash
cd frontend
npm run build
vercel --prod
```

### Deploy to Netlify

```bash
cd frontend
npm run build
netlify deploy --prod --dir=build
```

### Deploy to Vercel

```bash
cd frontend
vercel --prod
```

## 📦 Building for Production

### Frontend
```bash
cd frontend
npm run build
```

### Backend
```bash
cd backend
npm install --production
NODE_ENV=production node src/server.js
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change port in .env (backend)
PORT=5001

# Or kill existing process
# On Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in .env
- Verify network access for MongoDB Atlas

### CORS Error
- Update CORS_ORIGIN in backend .env
- Ensure frontend URL matches

## 📚 Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Node.js Documentation](https://nodejs.org/docs)

## 🤝 Contributing

Feel free to customize and extend this portfolio!

## 📄 License

MIT License - feel free to use this project for your portfolio

## 👤 Author

Pundra Supriya

## 📞 Contact

For questions or support, reach out through the contact form on the website or via email.

---

**Happy Coding! 🎉**

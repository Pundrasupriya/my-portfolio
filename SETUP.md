# Portfolio Setup and Deployment Guide

## 🎯 Getting Started

### Step 1: Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### Step 2: Configure Environment Variables

**Backend** - Create `backend/.env`:
```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` and set:
- `MONGODB_URI` - Your MongoDB connection string
- `EMAIL_USER` and `EMAIL_PASS` - For contact form emails
- Other configuration as needed

**Frontend** - Create `frontend/.env`:
```
REACT_APP_API_URL=http://localhost:5000
```

### Step 3: Start MongoDB

**Local MongoDB:**
```bash
mongod
```

**Or use MongoDB Atlas:**
1. Create account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster and get connection string
3. Update `MONGODB_URI` in `backend/.env`

### Step 4: Run Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

Visit `http://localhost:3000` in your browser.

## 🐳 Docker Deployment

### Quick Start with Docker Compose

```bash
docker-compose up --build
```

Services will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- MongoDB: mongodb://localhost:27017

## ☁️ Cloud Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Deploy Frontend to Vercel:**
```bash
npm install -g vercel
cd frontend
vercel
```

3. **Deploy Backend:**
   - Option A: Vercel Serverless Functions
   - Option B: Use your `vercel.json` configuration

### Deploy to Heroku

**Backend:**
```bash
heroku create your-portfolio-api
cd backend
git push heroku main
```

**Frontend:**
```bash
cd frontend
npm run build
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

### Deploy to Netlify

**Frontend Only:**
```bash
cd frontend
npm run build
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

For backend on Netlify, use serverless functions or external services.

## 📊 Customization

### Add Your Information

1. **Edit Home Page:**
   - File: `frontend/src/pages/Home.js`
   - Update title, subtitle, and description

2. **Edit Footer/Social Links:**
   - File: `frontend/src/components/Footer.js`
   - Update email, phone, social media URLs

3. **Add Projects via API:**
```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Project",
    "description": "Project description",
    "technologies": ["React", "Node.js"],
    "liveUrl": "https://project-link.com",
    "githubUrl": "https://github.com/username/repo",
    "featured": true
  }'
```

4. **Add Skills via API:**
```bash
curl -X POST http://localhost:5000/api/skills \
  -H "Content-Type: application/json" \
  -d '{
    "name": "React",
    "category": "frontend",
    "proficiency": "expert",
    "yearsOfExperience": 3
  }'
```

## 🔧 Troubleshooting

### Issue: Port Already in Use
```bash
# Windows - Find and kill process using port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### Issue: MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string format
- Verify firewall allows MongoDB port

### Issue: CORS Errors
- Update `CORS_ORIGIN` in backend `.env`
- Ensure frontend URL is correct

### Issue: Frontend Can't Connect to Backend
- Verify backend is running on correct port
- Check `REACT_APP_API_URL` in frontend `.env`
- Check browser console for specific errors

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Vercel Deployment](https://vercel.com/docs)
- [Heroku Deployment](https://devcenter.heroku.com)

## 🔐 Security Best Practices

1. Never commit `.env` files with real credentials
2. Use environment variables for sensitive data
3. Keep dependencies updated: `npm audit fix`
4. Use HTTPS in production
5. Implement proper authentication for admin routes
6. Validate all user inputs on backend

## 📈 Performance Tips

1. Use compression: `npm install compression`
2. Enable caching headers
3. Optimize images and assets
4. Use CDN for static files
5. Monitor API response times

## 🚀 Next Steps

1. [ ] Update resume/about information
2. [ ] Add your projects with images
3. [ ] Configure email for contact form
4. [ ] Add social media links
5. [ ] Deploy to production
6. [ ] Set up custom domain
7. [ ] Enable HTTPS
8. [ ] Monitor analytics

---

For more help, check the README.md in root directory or individual component READMEs.

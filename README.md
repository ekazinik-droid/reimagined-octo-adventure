# 📊 Analytics Pro - SaaS Platform

An interactive, modern SaaS dashboard built to impress with clean code architecture and real-time analytics capabilities.

## 🚀 Features

### Dashboard
- **Real-time Metrics**: KPI cards with live data updates
- **Interactive Charts**: Trends visualization and conversion funnels
- **Event Tracking**: Track user events in real-time
- **Auto-refresh**: Automatic data updates every 30 seconds

### Tech Stack
- **Backend**: Node.js + Express.js
- **Frontend**: Vanilla JavaScript + Chart.js
- **Styling**: Modern CSS with gradients and animations
- **Architecture**: RESTful API with clean separation of concerns

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Open browser to http://localhost:3000
```

## 🏗️ Project Structure

```
├── server.js           # Express backend with API routes
├── public/
│   ├── index.html     # Dashboard UI
│   ├── styles.css     # Modern styling with animations
│   └── app.js         # Frontend logic and interactions
├── package.json       # Dependencies
└── README.md          # Documentation
```

## 🎯 API Endpoints

### GET `/api/dashboard`
Retrieve current analytics data
```json
{
  "metrics": [...],
  "chartData": [...]
}
```

### POST `/api/events`
Track user events
```json
{
  "event": "button_click",
  "data": { "value": 42 }
}
```

### GET `/api/health`
Health check endpoint

## 💡 Key Highlights

✅ **Modern UI/UX**: Glassmorphism design with smooth animations  
✅ **Responsive Design**: Works perfectly on desktop and mobile  
✅ **Real-time Updates**: Auto-refreshing data and live event tracking  
✅ **Clean Code**: Well-structured, maintainable codebase  
✅ **Performance**: Optimized rendering and efficient data flow  

## 🎨 Design Features

- Dark theme with gradient accents
- Smooth hover animations and transitions
- Responsive grid layouts
- Professional color palette
- Accessibility-friendly design

## 🔧 Customization

Easily customize:
- API endpoints in `server.js`
- Colors in `styles.css` (CSS variables at top)
- Chart types in `app.js`
- Data sources and metrics

## 📈 Perfect For

- Portfolio demonstrations
- Freelance projects
- SaaS product MVPs
- Client presentations
- Learning full-stack development

---

**Built with passion for Wadi Digital** 🎯

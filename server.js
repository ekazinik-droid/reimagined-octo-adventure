import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Analytics Data Store
const analyticsData = {
  metrics: [
    { id: 1, name: 'Total Users', value: 12450, growth: 23.5, trend: 'up' },
    { id: 2, name: 'Active Sessions', value: 3284, growth: 12.3, trend: 'up' },
    { id: 3, name: 'Revenue', value: '$48.5K', growth: 5.2, trend: 'up' },
    { id: 4, name: 'Conversion Rate', value: '3.24%', growth: -1.2, trend: 'down' }
  ],
  chartData: [
    { month: 'Jan', users: 4000, revenue: 24000 },
    { month: 'Feb', users: 3000, revenue: 21221 },
    { month: 'Mar', users: 2000, revenue: 22928 },
    { month: 'Apr', users: 2780, revenue: 23907 },
    { month: 'May', users: 1890, revenue: 23880 },
    { month: 'Jun', users: 2390, revenue: 26800 }
  ]
};

// API Routes
app.get('/api/dashboard', (req, res) => {
  res.json(analyticsData);
});

app.post('/api/events', (req, res) => {
  const { event, data } = req.body;
  console.log(`Event tracked: ${event}`, data);
  res.json({ success: true, message: 'Event tracked' });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 SaaS Analytics Platform running on http://localhost:${PORT}`);
  console.log(`📊 Dashboard: http://localhost:${PORT}`);
});

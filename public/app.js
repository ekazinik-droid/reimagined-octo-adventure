// Analytics Dashboard App

let trendsChart = null;
let funnelChart = null;

// Initialize Dashboard
async function initDashboard() {
  console.log('🚀 Initializing Analytics Dashboard...');
  await fetchAndRenderMetrics();
  initializeCharts();
  setupEventListeners();
}

// Fetch metrics from API
async function fetchAndRenderMetrics() {
  try {
    const response = await fetch('/api/dashboard');
    const data = await response.json();
    renderMetrics(data.metrics);
    renderCharts(data.chartData);
    updateLastRefreshTime();
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    showNotificationMessage('Failed to load dashboard data', 'error');
  }
}

// Render metrics cards
function renderMetrics(metrics) {
  const grid = document.getElementById('metricsGrid');
  grid.innerHTML = '';

  metrics.forEach((metric, index) => {
    const card = document.createElement('div');
    card.className = 'metric-card';
    card.style.animationDelay = `${index * 0.1}s`;
    
    const trend = metric.trend === 'up' ? '↑' : '↓';
    const trendClass = metric.trend === 'up' ? 'up' : 'down';
    
    card.innerHTML = `
      <div class="metric-label">${metric.name}</div>
      <div class="metric-value">${metric.value}</div>
      <div class="metric-growth ${trendClass}">
        <span>${trend}</span>
        <span>${Math.abs(metric.growth)}% vs last month</span>
      </div>
    `;
    
    grid.appendChild(card);
  });
}

// Initialize Chart.js charts
function initializeCharts() {
  const trendsCtx = document.getElementById('trendsChart')?.getContext('2d');
  const funnelCtx = document.getElementById('funnelChart')?.getContext('2d');

  if (trendsCtx) {
    trendsChart = new Chart(trendsCtx, {
      type: 'line',
      data: {
        labels: [],
        datasets: [
          {
            label: 'Users',
            borderColor: '#6366f1',
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            fill: true,
            data: []
          },
          {
            label: 'Revenue',
            borderColor: '#ec4899',
            backgroundColor: 'rgba(236, 72, 153, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            fill: true,
            data: []
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            labels: {
              color: '#cbd5e1',
              font: { size: 12 }
            }
          }
        },
        scales: {
          y: {
            ticks: { color: '#cbd5e1' },
            grid: { color: 'rgba(51, 65, 85, 0.3)' }
          },
          x: {
            ticks: { color: '#cbd5e1' },
            grid: { color: 'rgba(51, 65, 85, 0.3)' }
          }
        }
      }
    });
  }

  if (funnelCtx) {
    funnelChart = new Chart(funnelCtx, {
      type: 'doughnut',
      data: {
        labels: ['Visits', 'Signups', 'Paid', 'Retained'],
        datasets: [{
          data: [100, 68, 35, 24],
          backgroundColor: [
            '#6366f1',
            '#ec4899',
            '#10b981',
            '#f59e0b'
          ],
          borderColor: '#1e293b',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            labels: {
              color: '#cbd5e1',
              font: { size: 12 }
            },
            position: 'bottom'
          }
        }
      }
    });
  }
}

// Render chart data
function renderCharts(data) {
  if (trendsChart) {
    trendsChart.data.labels = data.map(d => d.month);
    trendsChart.data.datasets[0].data = data.map(d => d.users);
    trendsChart.data.datasets[1].data = data.map(d => d.revenue / 1000);
    trendsChart.update();
  }
}

// Track event
async function trackEvent() {
  const events = [
    { name: 'button_click', value: Math.floor(Math.random() * 100) },
    { name: 'page_view', value: Math.floor(Math.random() * 1000) },
    { name: 'user_signup', value: Math.floor(Math.random() * 50) }
  ];
  
  const randomEvent = events[Math.floor(Math.random() * events.length)];
  
  try {
    const response = await fetch('/api/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: randomEvent.name, data: { value: randomEvent.value } })
    });
    
    const result = await response.json();
    if (result.success) {
      showNotificationMessage(`✓ Tracked: ${randomEvent.name}`, 'success');
    }
  } catch (error) {
    console.error('Error tracking event:', error);
    showNotificationMessage('Failed to track event', 'error');
  }
}

// Refresh data
async function refreshData() {
  console.log('🔄 Refreshing data...');
  await fetchAndRenderMetrics();
  showNotificationMessage('✓ Data refreshed successfully', 'success');
}

// Show notification
function showNotification() {
  const notifications = [
    '🎉 New user registered!',
    '💰 Payment received: $499',
    '📈 Revenue spike detected!',
    '⚠️ API latency warning'
  ];
  
  const randomMsg = notifications[Math.floor(Math.random() * notifications.length)];
  showNotificationMessage(randomMsg, 'info');
}

// Show notification message
function showNotificationMessage(message, type = 'info') {
  const msgElements = {
    'event': document.getElementById('eventStatus'),
    'notification': document.getElementById('notificationMsg')
  };
  
  const msgEl = msgElements['notification'];
  if (msgEl) {
    msgEl.textContent = message;
    msgEl.style.color = type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#f59e0b';
    msgEl.style.animation = 'slideUp 0.3s ease-out';
    
    setTimeout(() => {
      msgEl.style.animation = '';
    }, 3000);
  }
}

// Update last refresh time
function updateLastRefreshTime() {
  const lastUpdate = document.getElementById('lastUpdate');
  if (lastUpdate) {
    lastUpdate.textContent = `Last updated: ${new Date().toLocaleTimeString()}`;
  }
}

// Setup event listeners
function setupEventListeners() {
  // Auto-refresh every 30 seconds
  setInterval(() => {
    console.log('⏰ Auto-refreshing...');
    fetchAndRenderMetrics();
  }, 30000);
}

// Initialize on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDashboard);
} else {
  initDashboard();
}

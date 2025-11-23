# LogiCRM Dashboard

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
![React](https://img.shields.io/badge/React-19.1.0-%2361DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-%233178C6)
![Vite](https://img.shields.io/badge/Vite-6.3.5-%23646CFF)

A modern, world-class logistics CRM dashboard with **local storage persistence**. Manage leads, shipments, and customers entirely offline with no external database required.

## ✨ Features

### 🚀 Core Capabilities
- **Full CRUD Operations** - Create, read, update, and delete leads, customers, and shipments
- **Local Storage Database** - All data persists in your browser's local storage
- **No Login Required** - Direct access to your dashboard without authentication
- **Real-Time Metrics** - Dynamic KPI dashboard with live calculations
- **Dark/Light Theme** - Seamless theme switching with preference persistence
- **Data Export/Import** - Backup and restore your data as JSON files
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices

### 📊 Key Modules

#### Lead Management
- Track leads through your sales pipeline
- Status management (New, Contacted, Qualified, Lost)
- Add, edit, and delete leads
- View lead history and timestamps
- Pagination support for large datasets

#### Shipment Tracking
- Monitor shipment status (Processing, In Transit, Delivered, Delayed)
- Real-time tracking history
- Filter by status
- Detailed shipment information
- Customer association

#### Customer Management
- Comprehensive customer profiles
- Company and contact information
- Customer activity tracking
- Full CRUD operations
- Search and filter capabilities

#### Analytics Dashboard
- Active leads count
- Active shipments tracking
- Monthly revenue calculations
- Conversion rate metrics
- All metrics calculated from actual data

### 🎨 User Interface
- Clean, modern design with Tailwind CSS
- Intuitive navigation with sidebar
- Loading states and error handling
- Toast notifications for user actions
- Card-based information architecture

## 🛠️ Tech Stack

**Frontend**
- React 19.1.0 with TypeScript
- Vite 6.3.5 for ultra-fast builds
- Tailwind CSS 3.4.17 for styling
- React Query 5.76.1 for state management
- React Router 7.6.0 for navigation
- Lucide React for icons

**Data Management**
- Browser Local Storage API
- Custom database abstraction layer
- Automatic data persistence
- JSON export/import functionality

**Developer Tools**
- TypeScript for type safety
- ESLint for code quality
- Jest for unit testing
- Vite for development server

## 📦 Installation

### Prerequisites
- Node.js v16 or higher
- npm v8 or higher

### Quick Start

1. **Clone the repository**
```bash
git clone https://github.com/KiriManii/logicrm-dashboard.git
cd logicrm-dashboard
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The application will open at `http://localhost:5173`

4. **Build for production**
```bash
npm run build
```

5. **Preview production build**
```bash
npm run preview
```

## 📁 Project Structure

```
logicrm-dashboard/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── core/           # Base components (Button, Card, Modal, etc.)
│   │   ├── layout/         # Layout components (Header, Sidebar, Footer)
│   │   ├── leads/          # Lead-specific components
│   │   ├── shipments/      # Shipment-specific components
│   │   ├── customers/      # Customer-specific components
│   │   └── metrics/        # Dashboard metrics components
│   ├── contexts/           # React Context providers
│   │   ├── ThemeContext.tsx       # Dark/Light theme management
│   │   └── NotificationContext.tsx # Toast notifications
│   ├── hooks/              # Custom React hooks
│   │   ├── useLeads.ts            # Lead management hooks
│   │   ├── useShipments.ts        # Shipment management hooks
│   │   ├── useCustomers.ts        # Customer management hooks
│   │   ├── useMetrics.ts          # Dynamic metrics calculations
│   │   └── useDataManagement.ts   # Export/Import functionality
│   ├── pages/              # Route-based page components
│   │   ├── DashboardPage.tsx      # Main dashboard
│   │   ├── LeadsPage.tsx          # Leads management
│   │   ├── ShipmentsPage.tsx      # Shipments tracking
│   │   ├── CustomersPage.tsx      # Customer management
│   │   └── SettingsPage.tsx       # Settings and data management
│   ├── services/           # Business logic and data services
│   │   ├── localStorage.ts        # Local storage database layer
│   │   ├── hubspot.ts            # Lead service
│   │   ├── shipengine.ts         # Shipment service
│   │   └── customers.ts          # Customer service
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts              # Shared types
│   ├── utils/              # Utility functions
│   ├── App.tsx             # Main application component
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── dist/                   # Production build output
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── README.md              # This file
```

## 💾 Local Storage Database

### How It Works

LogiCRM uses the browser's Local Storage API to persist data. All information is stored locally on your device.

**Database Structure:**
- `logicrm_leads` - Lead records
- `logicrm_shipments` - Shipment records
- `logicrm_customers` - Customer records
- `logicrm_notifications` - Notification history
- `logicrm_settings` - Application settings

### Data Management

**Export Data:**
1. Navigate to Settings page
2. Click "Export All Data"
3. A JSON file will be downloaded with all your data

**Import Data:**
1. Navigate to Settings page
2. Click "Import Data"
3. Select a previously exported JSON file
4. Your data will be restored

**Clear Data:**
- Use the "Clear All Data" button in Settings to reset everything

### Data Persistence

- Data persists across browser sessions
- Data is stored per domain
- Maximum storage: ~5-10MB (varies by browser)
- Data survives page refreshes
- Clearing browser data will remove all stored information

## 🎯 Usage Guide

### Managing Leads

1. **Add a Lead**
   - Go to Leads page
   - Click "Add Lead" button
   - Fill in the form (First Name, Last Name, Email, Phone, Status)
   - Click "Create Lead"

2. **View Leads**
   - All leads are displayed in a table format
   - Use pagination to navigate through leads
   - Click on a lead to view details

3. **Update/Delete Leads**
   - Click on a lead row
   - Edit information as needed
   - Save changes or delete the lead

### Tracking Shipments

1. **View Shipments**
   - Navigate to Shipments page
   - See all shipments in card view
   - Filter by status using the dropdown

2. **View Tracking Details**
   - Click on any shipment card
   - View complete tracking history
   - See customer and shipment information

3. **Manage Shipments**
   - Create new shipments
   - Update shipment status
   - Track delivery progress

### Managing Customers

1. **Add Customers**
   - Go to Customers page
   - Add customer information
   - Link to shipments and leads

2. **Customer Profiles**
   - View complete customer history
   - See associated shipments
   - Update contact information

### Dashboard Metrics

The dashboard automatically calculates:
- **Active Leads** - Leads in New, Contacted, or Qualified status
- **Active Shipments** - Shipments that are Processing or In Transit
- **Monthly Revenue** - Based on delivered shipments ($3,500 average per shipment)
- **Conversion Rate** - Percentage of qualified leads vs. total leads

## 🎨 Customization

### Theme Colors

Edit `tailwind.config.js` to customize your brand colors:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          // ... add your colors
          900: '#1E3A8A',
        },
      },
    },
  },
};
```

### Adding New Features

1. Create service functions in `/src/services/`
2. Create custom hooks in `/src/hooks/`
3. Build UI components in `/src/components/`
4. Add pages in `/src/pages/`
5. Update routing in `/src/App.tsx`

## 🧪 Testing

Run the test suite:

```bash
# Unit tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

## 🚀 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Deploy to Netlify

```bash
# Build the project
npm run build

# The dist/ folder contains your production build
# Upload to Netlify or use Netlify CLI
```

### Environment Configuration

No environment variables are required since the app uses local storage!

## 🔒 Data Privacy

- **All data stays on your device** - Nothing is sent to external servers
- **No tracking** - No analytics or tracking scripts
- **No account required** - Use immediately without signing up
- **Your data, your control** - Export, import, or delete anytime

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Coding Standards

- Use TypeScript for all new files
- Follow ESLint configuration
- Write tests for new features
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI Framework
- [Vite](https://vitejs.dev/) - Build tool
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [React Query](https://tanstack.com/query) - Data fetching
- [Lucide Icons](https://lucide.dev/) - Icon library

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/KiriManii/logicrm-dashboard/issues)
- **Email**: [info@lewiskimani.dev](mailto:info@lewiskimani.dev)

## 🗺️ Roadmap

- [ ] Advanced analytics and reporting
- [ ] CSV export functionality
- [ ] Batch operations
- [ ] Advanced filtering and search
- [ ] Custom fields support
- [ ] Multi-language support
- [ ] Mobile app version

---

**Made with ❤️ by Lewis Kimani**

[⬆ back to top](#logicrm-dashboard)

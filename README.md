# Agency Dashboard

A modern React dashboard for managing agency projects, clients, finances, and communications. Built with React, Vite, and Tailwind CSS.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC?logo=tailwind-css)

## ✨ Features

### 📊 Overview Dashboard
- Real-time revenue and project statistics
- Interactive revenue growth charts
- Recent activity feed
- Quick access to active projects

### 💼 Project Management
- Comprehensive project tracking with status indicators
- Progress visualization with progress bars
- Team member assignment
- Budget and deadline management
- Filterable and sortable project tables

### 👥 Client Management
- Complete client database with contact information
- Industry categorization
- Active project tracking per client
- Revenue tracking by client
- Client status management (Active, Inactive, Onboarding)

### 💰 Financial Management
- Revenue and expense tracking
- Cash flow visualization
- Expense breakdown by category
- Invoice management system
- Payment status tracking (Paid, Pending, Overdue)
- Financial reports and analytics

### 💬 Messaging System
- Real-time chat interface
- Client and team communication
- Message history
- Online status indicators
- Unread message notifications

### ⚙️ Settings
- Profile management
- Notification preferences
- Billing and subscription management
- Security settings including password change and 2FA

## 🚀 Tech Stack

- **React 19.2.0** - Modern UI library
- **Vite 7.2.4** - Fast build tool and dev server
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **ESLint** - Code linting and quality

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/agency-dashboard.git
cd agency-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint to check code quality

## 📁 Project Structure

```
agency-dashboard/
├── public/          # Static assets
├── src/
│   ├── assets/     # Images and other assets
│   ├── App.jsx     # Main application component
│   ├── App.css     # Application styles
│   ├── index.css   # Global styles
│   └── main.jsx    # Application entry point
├── index.html      # HTML template
├── package.json    # Dependencies and scripts
├── tailwind.config.js  # Tailwind configuration
└── vite.config.js  # Vite configuration
```

## 🎨 Features in Detail

### Responsive Design
- Fully responsive layout that works on desktop, tablet, and mobile devices
- Collapsible sidebar for better space utilization
- Mobile-friendly navigation menu

### Modern UI/UX
- Clean and intuitive interface
- Smooth animations and transitions
- Consistent color scheme and typography
- Accessible components with proper focus states

### Data Visualization
- Interactive charts for revenue tracking
- Progress bars for project completion
- Visual expense breakdowns
- Status badges with color coding

## 🔮 Future Enhancements

- [ ] Backend integration with REST API
- [ ] User authentication and authorization
- [ ] Real-time notifications
- [ ] File upload and management
- [ ] Advanced reporting and analytics
- [ ] Export functionality (PDF, CSV)
- [ ] Dark mode support
- [ ] Multi-language support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

Created with ❤️ for agencies looking to streamline their workflow management.

---

**Note**: This is a frontend application with mock data. For production use, integrate with a backend API to handle data persistence and business logic.

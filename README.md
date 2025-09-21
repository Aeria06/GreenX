# GreenX - Gamified Campus Carbon Tracker 🌱

A modern, interactive web application that gamifies carbon footprint tracking for students on campus. Built with React.js and featuring beautiful animations, interactive charts, and a comprehensive dashboard.

## ✨ Features

### 🔐 Login System
- **Beautiful Login Page**: Clean, modern design with animated GreenX logo
- **Simple Authentication**: Name and phone number based login
- **Smooth Transitions**: Framer Motion animations for seamless user experience

### 📊 Interactive Dashboard
- **Carbon Tracker**: Real-time CO₂ savings visualization with interactive charts
- **Progress Tracking**: Weekly goals with circular progress indicators
- **Activity Logging**: Easy-to-use modal for logging eco-friendly activities
- **Achievement System**: Badge collection and level progression

### 🏆 Gamification Elements
- **Leaderboard**: Compete with fellow students across different timeframes
- **Badge System**: Earn badges for various eco-friendly activities
- **Level Progression**: Level up by saving carbon emissions
- **Confetti Celebrations**: Animated celebrations for achievements

### 💡 AI-Powered Suggestions
- **Personalized Tips**: AI-generated suggestions based on user activity patterns
- **Category-Based Recommendations**: Transport, food, and energy suggestions
- **Impact Tracking**: Clear CO₂ savings potential for each suggestion
- **Quick Tips**: Actionable advice for each recommendation

### 👤 User Profile
- **Profile Management**: Edit personal information
- **Statistics Overview**: Comprehensive stats dashboard
- **Activity History**: Recent activities with impact tracking
- **Badge Showcase**: Display earned achievements

## 🎨 Design Features

### Color Scheme
- **Primary Green**: `#22c55e` - Eco-friendly theme
- **Accent Orange**: `#f97316` - Energy and action
- **Dark Background**: `#0f172a` - Modern, sleek appearance
- **Gold Accents**: `#fbbf24` - Achievements and rewards

### Animations & Interactions
- **Hover Effects**: Smooth scaling and color transitions
- **Loading States**: Elegant spinners and progress indicators
- **Micro-interactions**: Button presses, card hovers, and form interactions
- **Confetti Effects**: Celebration animations for achievements
- **Smooth Transitions**: Page transitions and component animations

## 🛠️ Technical Stack

- **React 18**: Modern React with hooks and functional components
- **Framer Motion**: Smooth animations and transitions
- **Recharts**: Interactive data visualization
- **Lucide React**: Beautiful, consistent icons
- **CSS3**: Custom styling with modern features (backdrop-filter, gradients)

## 📱 Responsive Design

- **Mobile-First**: Optimized for all screen sizes
- **Flexible Grid**: CSS Grid and Flexbox for responsive layouts
- **Touch-Friendly**: Large touch targets and smooth scrolling
- **Adaptive Navigation**: Collapsible navigation for mobile devices

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd greenx-carbon-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production
```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/
│   ├── LoginPage.js          # Login form with animations
│   ├── Dashboard.js           # Main dashboard container
│   ├── CarbonTracker.js      # Charts and progress tracking
│   ├── ActivityLogger.js     # Activity logging modal
│   ├── Leaderboard.js        # Competition and rankings
│   ├── Suggestions.js        # AI-powered recommendations
│   ├── Profile.js            # User profile management
│   └── ConfettiEffect.js     # Celebration animations
├── App.js                    # Main application component
├── App.css                   # Global styles and utilities
├── index.js                  # Application entry point
└── index.css                 # Base styles and animations
```

## 🎯 Key Components

### CarbonTracker
- Interactive pie charts showing carbon savings by category
- Weekly trend line charts
- Circular progress indicators for goals
- Real-time data updates

### ActivityLogger
- Modal-based activity logging
- Category selection (Transport, Food, Energy)
- Dynamic form fields based on activity type
- Carbon impact calculation

### Leaderboard
- Timeframe-based rankings (week, month, all-time)
- User position tracking
- Badge showcase
- Achievement progress

### Suggestions
- AI-powered personalized recommendations
- Category-based filtering
- Impact potential display
- Quick tips and actionable advice

## 🎮 Gamification Features

### Level System
- Users level up based on total carbon saved
- Visual level indicators throughout the app
- Progressive difficulty and rewards

### Badge System
- **First Steps**: Save your first 10kg CO₂
- **Eco Warrior**: Save 50kg CO₂
- **Carbon Crusher**: Save 100kg CO₂
- **Green Commuter**: Log 5+ transport activities
- **Eco Foodie**: Log 10+ food activities
- **Green Legend**: Reach level 5

### Competition Elements
- Real-time leaderboard updates
- Weekly/monthly challenges
- Achievement celebrations
- Progress sharing

## 🔧 Customization

### Theming
The app uses CSS custom properties for easy theming:
```css
:root {
  --primary-green: #22c55e;
  --accent-orange: #f97316;
  --background-dark: #0f172a;
  --gold-accent: #fbbf24;
}
```

### Adding New Activity Types
1. Update the `categories` array in `ActivityLogger.js`
2. Add carbon calculation logic in `Dashboard.js`
3. Update suggestion categories in `Suggestions.js`

## 📊 Data Visualization

The app uses Recharts for interactive data visualization:
- **Pie Charts**: Category breakdown of carbon savings
- **Line Charts**: Weekly trend analysis
- **Progress Circles**: Goal completion tracking
- **Bar Charts**: Comparative data display

## 🎨 Animation System

Built with Framer Motion for smooth, performant animations:
- **Page Transitions**: Smooth navigation between sections
- **Component Animations**: Staggered loading animations
- **Micro-interactions**: Button presses, hover effects
- **Celebration Effects**: Confetti and achievement animations

## 📱 Mobile Optimization

- Responsive grid layouts
- Touch-friendly interface
- Optimized animations for mobile
- Progressive Web App ready

## 🚀 Future Enhancements

- **Real-time Data**: Connect to actual carbon tracking APIs
- **Social Features**: Share achievements and compete with friends
- **Campus Integration**: Connect with university sustainability programs
- **Offline Support**: PWA capabilities for offline activity logging
- **Advanced Analytics**: Detailed carbon footprint analysis
- **Team Challenges**: Group competitions and challenges

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Icons**: Lucide React for beautiful, consistent icons
- **Charts**: Recharts for interactive data visualization
- **Animations**: Framer Motion for smooth, performant animations
- **Design Inspiration**: Modern eco-friendly and gamification design patterns

---

**GreenX** - Making sustainability fun and engaging for the next generation! 🌱✨


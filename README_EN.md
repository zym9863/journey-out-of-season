**🌐 Language Versions / 语言版本**
- [English](README_EN.md) | [中文](README.md)

---

# Journey Out of Season - Intelligent Tourism Recommendation Platform

An intelligent off-season travel recommendation platform built with Next.js, helping users discover cost-effective off-season travel destinations.

## 🌟 Core Features

### 1. Intelligent Off-Season Destination Recommendation Engine
- **Smart Recommendation Algorithm**: Intelligently recommends optimal off-season destinations based on user-input travel months, budget range, and travel preferences
- **Comprehensive Evaluation System**: Combines multi-dimensional data including historical climate data, tourism popularity, and price trends
- **Off-Season Index**: Intuitively displays the off-season value of each destination, including price advantages and reduced crowd percentages
- **Personalized Filtering**: Supports multiple travel preference selections such as natural scenery, historical culture, culinary experiences, etc.

### 2. Travel Value Visualization Analyzer
- **Price Comparison Charts**: Intuitively compare flight, hotel, and ticket price differences between peak and off-season
- **Experience Comparison Analysis**: Display experience indicators comparison such as crowding levels and weather comfort
- **Savings Statistics**: Detailed calculation and display of specific amounts and percentages that can be saved during off-season travel
- **Interactive Charts**: Rich data visualization experience using Recharts library

## 🚀 Technology Stack

- **Frontend Framework**: Next.js 15.3.3
- **UI Styling**: Tailwind CSS 4
- **Icon Library**: Lucide React
- **Data Visualization**: Recharts
- **Development Language**: TypeScript
- **Package Manager**: npm

## 📦 Installation & Setup

### Requirements
- Node.js 18+
- npm or yarn

### Installation Steps

1. Clone the project
```bash
git clone https://github.com/zym9863/journey-out-of-season.git
cd journey-out-of-season
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Open browser and visit `http://localhost:3000`

### Build for Production
```bash
npm run build
npm start
```

## 🎯 Usage Guide

### Smart Recommendation Feature
1. Select departure city
2. Set travel month
3. Choose budget range
4. Select travel preferences (multiple selection allowed)
5. Click "Smart Recommendation" to get results

### Value Analysis Feature
1. Switch to "Value Analysis" tab
2. Select destination of interest
3. View detailed price comparison charts
4. Analyze experience differences between peak and off-season

## 🎨 Interface Highlights

- **Gradient Design**: Blue-green gradient color scheme creating a fresh visual experience
- **Responsive Layout**: Perfect adaptation for desktop and mobile devices
- **Interactive Animations**: Smooth transition animations and hover effects
- **Data Visualization**: Rich chart displays making data clear at a glance

## 📊 Data Description

Current version uses mock data for demonstration, including:
- Popular off-season travel destinations
- Price comparison data
- Weather and experience indicators
- Real travel data APIs can be integrated in actual applications

## 🔧 Project Structure

```
journey-out-of-season/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── RecommendationEngine.tsx  # Recommendation engine
│   └── ValueVisualizer.tsx       # Value analyzer
├── public/               # Static assets
└── package.json          # Project configuration
```

## 🌍 Feature Highlights

### Smart Recommendation Algorithm
- Multi-dimensional data analysis-based recommendation engine
- Personalized preference matching
- Real-time price and popularity assessment

### Data Visualization
- Bar Charts: Price comparison analysis
- Pie Charts: Cost breakdown display
- Indicator Cards: Key data highlighting

### User Experience
- Intuitive off-season index display
- Detailed savings amount calculation
- Rich destination information display

## 🚧 Future Development Plans

- [ ] Integrate real travel data APIs
- [ ] Add user accounts and preference saving
- [ ] Increase destination data coverage
- [ ] Support multi-language internationalization
- [ ] Add mobile native applications
- [ ] Integrate online booking functionality

## 🤝 Contributing

Welcome to submit Issues and Pull Requests to improve the project!

## 📄 License

MIT License

---

**Journey Out of Season** - Discover travel value opportunities and enjoy cost-effective travel experiences!

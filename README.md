# Sales Dashboard

A comprehensive sales analytics dashboard built with Next.js 15, TypeScript, and Tailwind CSS. This application displays sales data for 2022, 2023, and 2024 with interactive charts and filtering capabilities.

## 🚀 Features

### Core Features
- **Multi-Year Sales Visualization**: View sales data for 2022, 2023, and 2024
- **Multiple Chart Types**: Switch between Bar, Line, and Pie charts using Recharts
- **Custom Filter Input**: Filter sales data by setting a minimum sales threshold
- **Responsive Design**: Fully responsive layout that works on all device sizes
- **Real-time Updates**: Charts and statistics update dynamically based on filters

### Technical Features
- **Atomic Design Structure**: Organized components using atomic design principles
- **TypeScript**: Full type safety throughout the application
- **Next.js 15**: Built with the latest Next.js features including App Router
- **Tailwind CSS**: Modern, utility-first CSS framework for styling
- **Recharts**: Powerful charting library for data visualization

## 📁 Project Structure

This project follows the **Atomic Design Principle** for component organization:

```
├── app/
│   ├── dashboard/          # Dashboard page
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page (redirects to dashboard)
│   └── globals.css         # Global styles
├── components/
│   ├── atoms/              # Basic building blocks
│   │   ├── Button/         # Reusable button component
│   │   ├── Input/          # Input field component
│   │   └── Card/           # Card container component
│   ├── molecules/          # Simple component groups
│   │   ├── FilterInput/    # Sales threshold filter
│   │   └── ChartTypeSelector/  # Chart type switcher
│   └── organisms/          # Complex component groups
│       ├── BarChart/       # Bar chart component
│       ├── LineChart/      # Line chart component
│       ├── PieChart/       # Pie chart component
│       └── SalesChart/     # Main chart wrapper
├── lib/
│   └── data/
│       └── salesData.ts    # Mock sales data and utilities
└── public/                 # Static assets
```

### Atomic Design Explanation

- **Atoms**: Basic, indivisible components (Button, Input, Card)
- **Molecules**: Simple combinations of atoms (FilterInput, ChartTypeSelector)
- **Organisms**: Complex components combining molecules and atoms (Charts)
- **Templates/Pages**: Full page layouts (Dashboard)

## 🛠️ Technologies Used

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Recharts**: Composable charting library built on React components
- **React 19**: Latest React version

## 📦 Installation

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd sales-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)
   The app will automatically redirect to `/dashboard`

## 🚀 Deploying to GitHub

### Initial Setup

1. **Create a new repository on GitHub**
   - Go to [GitHub](https://github.com) and create a new repository
   - Don't initialize it with a README, .gitignore, or license (we already have these)
   - Copy the repository URL

2. **Connect your local repository to GitHub**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

3. **Verify the push**
   - Check your GitHub repository to confirm all files are uploaded

### Subsequent Updates

After making changes to your code:
```bash
git add .
git commit -m "Your descriptive commit message"
git push
```

**Note**: The repository has already been initialized with Git and an initial commit has been made. You just need to add the remote and push.

## 🎯 Usage

### Viewing Sales Data

1. The dashboard displays sales statistics for 2022, 2023, and 2024
2. Use the chart type selector to switch between:
   - **Bar Chart**: Compare monthly sales across years
   - **Line Chart**: View sales trends over time
   - **Pie Chart**: See yearly sales distribution

### Filtering Data

1. Enter a minimum sales amount in the "Sales Threshold Filter" input
2. The charts and statistics will update to show only sales above the threshold
3. Clear the filter (set to 0) to see all data

### Understanding the Charts

- **Bar Chart**: Shows monthly sales grouped by year
- **Line Chart**: Displays sales trends with lines for each year
- **Pie Chart**: Visualizes the proportion of total sales per year

## 📊 Data Source

The application uses mock sales data inspired by typical Kaggle sales datasets. The data includes:
- Monthly sales figures for 2022, 2023, and 2024
- Realistic sales patterns with seasonal variations
- Total sales: $2.45M (2022), $2.78M (2023), $3.12M (2024)

## 🔮 Future Enhancements

The following enhancements are planned or can be implemented:

1. **API Integration**: Replace mock data with real API endpoints
   - Create API routes in Next.js
   - Fetch data from external APIs
   - Implement data caching and error handling

2. **Additional Chart Types**: Add more visualization options
   - Area charts
   - Scatter plots
   - Heatmaps

3. **Advanced Filtering**: 
   - Date range picker
   - Multi-year selection
   - Category-based filtering

4. **Data Export**: 
   - Export charts as images
   - Download data as CSV/JSON

5. **User Preferences**:
   - Save chart preferences
   - Customizable color schemes
   - Dark mode support

## 🧪 Development

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint

### Code Style

- TypeScript strict mode enabled
- ESLint configured with Next.js rules
- Components follow atomic design principles
- Consistent naming conventions

## 📝 What Was Built

### Components Created

1. **Atomic Components**:
   - `Button`: Reusable button with variants (primary, secondary, outline)
   - `Input`: Form input with label support
   - `Card`: Container component for content sections

2. **Molecular Components**:
   - `FilterInput`: Sales threshold filter with number input
   - `ChartTypeSelector`: Toggle buttons for chart type selection

3. **Organism Components**:
   - `BarChart`: Multi-year bar chart visualization
   - `LineChart`: Trend line chart across years
   - `PieChart`: Yearly sales distribution pie chart
   - `SalesChart`: Wrapper component that renders selected chart type

### Pages Created

- **Dashboard Page** (`/dashboard`): Main application page with:
  - Statistics cards showing yearly totals
  - Interactive chart visualization
  - Filter controls
  - Responsive layout

### Data Layer

- Mock sales data for 2022-2024
- Utility functions for data filtering and aggregation
- Type-safe data structures

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Built as part of an internship project demonstrating modern web development practices.

---

**Note**: This is a demonstration project. For production use, consider implementing proper error handling, loading states, and API integration.


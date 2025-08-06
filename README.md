# 🏨 Hoa Lu City Hotel Website

A modern, full-stack hotel booking website built with Next.js 14, TypeScript, and Turso database.

## ✨ Features

- 🎨 **Modern UI/UX** - Responsive design with Tailwind CSS
- 🏨 **Room Management** - Multiple room types with real-time availability
- 📅 **Booking System** - Complete booking flow with date validation
- 💰 **Dynamic Pricing** - Automatic discounts and promotions
- 🌐 **Vietnamese Support** - Optimized fonts and content
- 📱 **Mobile Responsive** - Works perfectly on all devices
- ⚡ **Fast Performance** - Next.js 14 with App Router
- 🗄️ **Turso Database** - Edge database with real-time sync

## 🚀 Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Database**: Turso (LibSQL/SQLite)
- **UI Components**: Radix UI, Lucide Icons
- **Fonts**: Google Fonts (Inter, Playfair Display)
- **Deployment**: Vercel

## 📦 Installation

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/yourusername/hoa-lu-city-hotel.git
   cd hoa-lu-city-hotel
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`
   
   Update `.env.local` with your Turso database credentials:
   \`\`\`env
   TURSO_DATABASE_URL="your-turso-database-url"
   TURSO_AUTH_TOKEN="your-turso-auth-token"
   \`\`\`

4. **Set up the database**
   \`\`\`bash
   npm run db:setup
   \`\`\`

5. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗄️ Database Setup

The project uses Turso (LibSQL) as the database. Run these scripts in order:

1. **Create database structure**
   \`\`\`bash
   turso db shell your-database < scripts/turso-01-create-database.sql
   \`\`\`

2. **Insert sample data**
   \`\`\`bash
   turso db shell your-database < scripts/turso-02-insert-sample-data.sql
   \`\`\`

3. **Create sample bookings**
   \`\`\`bash
   turso db shell your-database < scripts/turso-03-create-sample-bookings.sql
   \`\`\`

4. **Create views**
   \`\`\`bash
   turso db shell your-database < scripts/turso-04-create-views.sql
   \`\`\`

## 📊 Database Schema

- **room_types** - Hotel room categories
- **rooms** - Individual room inventory
- **customers** - Customer information
- **bookings** - Reservation records
- **payments** - Payment transactions
- **promotions** - Discount codes and offers
- **services** - Additional hotel services
- **staff** - Employee records
- **reviews** - Customer feedback

## 🌐 API Endpoints

### Rooms
- `GET /api/rooms` - Get all room types
- `GET /api/rooms?checkIn=...&checkOut=...` - Check availability

### Bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings?reference=...` - Get booking details

## 🎨 Pages

- **/** - Homepage with hero slideshow
- **/about** - Hotel information and team
- **/rooms** - Room types and amenities
- **/booking** - Multi-step booking process
- **/contact** - Contact form and information

## 🚀 Deployment

### Deploy to Vercel

1. **Push to GitHub**
   \`\`\`bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   \`\`\`

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables in Vercel dashboard

3. **Set Environment Variables in Vercel**
   \`\`\`
   TURSO_DATABASE_URL=your-database-url
   TURSO_AUTH_TOKEN=your-auth-token
   NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
   \`\`\`

## 🔧 Development

### Project Structure
\`\`\`
├── app/                 # Next.js App Router
│   ├── api/            # API routes
│   ├── booking/        # Booking pages
│   └── ...
├── components/         # Reusable components
├── lib/               # Utilities and database
├── public/            # Static assets
├── scripts/           # Database scripts
└── styles/            # Global styles
\`\`\`

### Key Components
- **HotelDatabase** - Database utility class
- **Booking Flow** - Multi-step booking process
- **Room Management** - Availability checking
- **Responsive Design** - Mobile-first approach

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email info@hoalucityhotel.com or create an issue on GitHub.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Turso for the edge database
- Vercel for hosting and deployment
- Tailwind CSS for the utility-first CSS framework

---

**Made with ❤️ for Hoa Lu City Hotel**

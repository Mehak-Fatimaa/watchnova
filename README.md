# ⌚ WatchNova | Luxury Horology Experience

WatchWebsite is a luxury watch e-commerce web application built with a modern JavaScript stack. The site showcases high-end timepieces with cinematic animations, interactive scroll sequences, and a premium visual experience designed for luxury watch consumers.

## ✨ Features

- **Immersive Animations**: Smooth, high-performance animations using GSAP and Framer Motion.
- **Responsive Design**: Meticulously crafted for all screen sizes, from mobile to ultra-wide displays.
- **Dynamic Content**: Integrated with MongoDB for contact form submissions and future collection management.
- **Luxury Aesthetics**: A dark, premium UI with golden accents and high-quality imagery.
- **Locomotive Scroll**: Enhanced scrolling experience for a smooth, editorial feel.

## 🚀 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [GSAP](https://greensock.com/gsap/), [Framer Motion](https://www.framer.com/motion/)
- **Database**: [MongoDB](https://www.mongodb.com/) (via Mongoose)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## 🛠️ Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn
- A MongoDB cluster (Atlas)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/watchnova.git
   cd watchnova
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root directory and add your MongoDB URI:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   ```
   *Refer to `.env.example` for the format.*

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

- `src/app/`: Next.js pages and API routes.
- `src/components/`: Reusable React components.
- `src/models/`: Mongoose schemas and models.
- `public/`: Static assets (images, videos).

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

*Crafted with precision by WatchNova Team.*

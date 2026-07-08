# ChaiSpot ☕
ChaiSpot is a simple web application that helps users discover nearby chai shops, leave reviews, earn reward points, and get directions using Google Maps.
## Features
- User authentication
- Add new chai shops
- View chai shops on Google Maps
- Get directions to a selected shop
- Leave ratings and reviews
- One review per user per shop
- Earn reward points for each review
- Redeem points for coupon codes
## Tech Stack
**Frontend**
- React.js
- Tailwind CSS
- Google Maps API
**Backend**
- Node.js
- Express.js
- MongoDB
- JWT Authentication
## Installation
Clone the repository:
```bash
git clone https://github.com/your-username/chaispot.git
cd chaispot
```
Install dependencies:
```bash
npm install
```
Create a `.env` file:
```env
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
PORT=5000
```
Run the project:
```bash
# Backend
npm run dev
# Frontend
npm start
```
## Project Structure
```
client/
server/
README.md
```
## Future Improvements
- Search and filter shops
- Favorites
- Image uploads
- Admin dashboard
- Mobile optimization

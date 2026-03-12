# Demo Data Documentation

The frontend now includes demo data that automatically loads when the backend API is not available. This allows you to see and test the UI without running the backend.

## 📊 Demo Data Included

### Dashboard Stats
- **Total Rakes**: 45
- **Available Rakes**: 28
- **Allocated Rakes**: 17
- **Total Trains**: 12

### Rakes (12 items)
Sample rakes with different types and statuses:
- RAKE001 - Freight (50 tons) - Available
- RAKE002 - Passenger (72 tons) - Allocated
- RAKE003 - Express (80 tons) - Available
- RAKE004 - Goods (45 tons) - Available
- RAKE005 - Freight (55 tons) - Allocated
- RAKE006 - Passenger (70 tons) - Available
- RAKE007 - Express (85 tons) - Allocated
- RAKE008 - Goods (48 tons) - Available
- RAKE009 - Freight (52 tons) - Available
- RAKE010 - Passenger (75 tons) - Allocated
- RAKE011 - Express (82 tons) - Available
- RAKE012 - Goods (46 tons) - Available

### Trains (12 famous Indian trains)
Connecting major Indian cities:
1. **Rajdhani Express** - Delhi → Mumbai (8 rakes)
2. **Shatabdi Express** - Delhi → Jaipur (6 rakes)
3. **Duronto Express** - Mumbai → Kolkata (10 rakes)
4. **Garib Rath** - Chennai → Bangalore (5 rakes)
5. **Humsafar Express** - Hyderabad → Pune (7 rakes)
6. **Tejas Express** - Lucknow → Varanasi (4 rakes)
7. **Vande Bharat** - Delhi → Varanasi (8 rakes)
8. **Golden Temple Mail** - Amritsar → Mumbai (9 rakes)
9. **Chennai Express** - Chennai → Mumbai (7 rakes)
10. **Deccan Queen** - Mumbai → Pune (5 rakes)
11. **Pink City Express** - Jaipur → Ahmedabad (6 rakes)
12. **Howrah Express** - Kolkata → Delhi (8 rakes)

### Indian States/Cities (12 locations)
Each with unique cultural identity:
- 🏛️ **Delhi** - Heritage (Red)
- 🌊 **Mumbai** - Coastal (Turquoise)
- 🎭 **Kolkata** - Cultural (Yellow)
- 🏖️ **Chennai** - Southern (Mint)
- 🌳 **Bangalore** - Garden City (Coral)
- 💎 **Hyderabad** - Pearl City (Purple)
- 🏰 **Jaipur** - Pink City (Pink)
- 🕌 **Lucknow** - Nawabi (Sky Blue)
- 🎨 **Ahmedabad** - Textile (Peach)
- 📚 **Pune** - Education (Lavender)
- 🛕 **Varanasi** - Spiritual (Rose)
- ⛩️ **Amritsar** - Golden (Light Pink)

## 🔄 How It Works

The demo data automatically loads when:
1. Backend is not running
2. API request fails
3. Network error occurs

The app will try to fetch real data from the backend first, and only use demo data as a fallback.

## 🚀 Testing

### With Backend (Real Data)
```bash
# Terminal 1 - Start Backend
cd backend
python -m uvicorn app.main:app --reload

# Terminal 2 - Start Frontend
cd frontend
npm run dev
```

### Without Backend (Demo Data)
```bash
# Just start Frontend
cd frontend
npm run dev
```

The UI will work perfectly in both cases! 🎉

## 📝 Notes

- Demo data is read-only in the UI
- Adding new items will work in the UI but won't persist
- To persist data, connect to the real backend
- Demo data showcases all UI features and animations

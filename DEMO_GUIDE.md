# 📱 How to Demo Your App with Expo Go

## First-Time Expo Go Demo - Step by Step

Never used Expo Go before? No problem! Follow these simple steps.

---

## 🎯 Before You Start

**CRITICAL**: Your app needs the GraphQL server running to show products!

### Start the GraphQL Server:
```bash
cd /Users/petergits/dev/expo/graphql-server
npm start
```

Wait until you see:
```
🚀 GraphQL Server ready at http://localhost:4000/
```

**Keep this terminal running!**

---

## 📱 Part 1: Install Expo Go

### On iPhone:
1. Open **App Store**
2. Search for **"Expo Go"**
3. Tap **Get** to install
4. Open the app

### On Android:
1. Open **Google Play Store**
2. Search for **"Expo Go"**
3. Tap **Install**
4. Open the app

---

## 🚀 Part 2: Open Your App

You have **3 options** to open your app:

### **Option 1: Search by Name** (Easiest)
1. Open **Expo Go** app
2. Tap on the **search icon** or "Projects"
3. Search for: `@pgits/expo-project`
4. Tap to open!

### **Option 2: Use Direct Link**
1. On your phone, open this link in Safari/Chrome:
   ```
   https://expo.dev/@pgits/expo-project
   ```
2. Tap **"Open in Expo Go"** button
3. App will launch automatically

### **Option 3: QR Code** (Great for Demos)
1. On computer, visit: https://expo.dev/@pgits/expo-project
2. You'll see a QR code
3. On phone:
   - **iPhone**: Open Camera app, point at QR code, tap notification
   - **Android**: Open Expo Go, tap "Scan QR Code", scan it

---

## 🎬 Part 3: Demo the App

Once the app opens, here's what to show:

### **1. Home & Explore Tabs (Skip These)**
These are default Expo screens - not your work.

### **2. Products Tab** ⭐ **THIS IS YOUR WORK!**

**Tap the "Products" tab** at the bottom (cart icon).

#### What They'll See:
```
COLLECTION NO. 01

Featured
Products
─── Curated Excellence

[Product Cards with Images]
```

#### **Demo Flow:**

**Step 1: Show the Catalog**
- "This is a GraphQL-powered product catalog"
- "Notice the Editorial Luxe design - serif fonts, warm colors"
- "Each card has a floating price tag with glassmorphism"

**Step 2: Demonstrate Interactivity**
- **TAP ANY PRODUCT CARD**
- Modal slides up smoothly with blur backdrop
- "Watch the smooth spring animation"

**Step 3: Show the Detail Modal**
Point out the premium design:
- ✨ "Hero image at top"
- ✨ "Category badge with blur effect"
- ✨ "Product name in elegant serif"
- ✨ "Price in ornamental frame with corner brackets"
- ✨ "Full description below"
- ✨ "All data comes from GraphQL in real-time"

**Step 4: Show Interactions**
- Scroll down to read description
- Tap **X button** or backdrop to close
- "Notice the smooth exit animation"
- Open another product to show consistency

**Step 5: Dark Mode** (If Available)
- Enable dark mode on your phone
- Show how colors adapt to warm bronze theme
- "Notice the warm earth tones in both themes"

**Step 6: Pull to Refresh**
- Pull down on the list
- "Refreshes data from GraphQL server"

---

## 🎤 Demo Script (30 seconds)

Use this quick script:

> "This is a React Native app with GraphQL integration. The catalog fetches products in real-time from a GraphQL server. Notice the Editorial Luxe design inspired by fashion magazines - serif typography, warm earth tones, and bronze accents.
>
> Let me tap a product... See the smooth animation? The modal shows all product details with glassmorphism effects and ornamental design elements. The price frame with corner brackets is the signature design element. All of this adapts beautifully to dark mode with warm golden tones."

---

## ⚠️ Troubleshooting

### **Problem: "Network request failed" or "Error loading products"**

This means the GraphQL server isn't accessible from your phone.

**Solutions:**

#### **Solution 1: Use Simulator/Emulator Instead**
Works perfectly on iOS Simulator or Android Emulator:

```bash
# Start the app locally
cd /Users/petergits/dev/expo/expo-project
npx expo start

# Then press:
# i - for iOS Simulator
# a - for Android Emulator
```

#### **Solution 2: Use Your Local Network (Physical Device)**

If you want to demo on a physical device:

1. **Find your computer's IP address:**
   ```bash
   ipconfig getifaddr en0
   ```
   Example output: `192.168.1.100`

2. **Update the GraphQL URL:**

   Edit `components/graphql-provider.tsx`:
   ```typescript
   const getGraphQLUri = () => {
     // Replace with your actual IP
     return 'http://192.168.1.100:4000';
   };
   ```

3. **Publish update:**
   ```bash
   npx eas-cli update --branch production --message "Use local network IP"
   ```

4. **Restart the app** in Expo Go

**Important**: Your phone and computer must be on the **same WiFi network**!

---

## 🎯 Best Demo Setup

### **Recommended Approach:**

**For Quick Demo:**
1. Use **iOS Simulator** or **Android Emulator**
2. Server runs on localhost - no network issues
3. Faster for quick presentations

**For Mobile Demo:**
1. Use your **local network IP** method above
2. Shows it working on real device
3. Better for in-person demos

---

## 📸 Demo Checklist

Before you demo, verify:

- [ ] GraphQL server is running (`npm start` in graphql-server)
- [ ] Server shows "GraphQL Server ready at http://localhost:4000/"
- [ ] Expo Go is installed on your phone
- [ ] You can find the app by searching `@pgits/expo-project`
- [ ] Products tab shows data (not error message)
- [ ] You can tap a product and see the modal
- [ ] You know which features to highlight

---

## 🎨 Key Features to Highlight

When demoing, mention these impressive features:

1. **GraphQL Integration** - Real-time data fetching
2. **Editorial Luxe Design** - Magazine-inspired aesthetic
3. **Interactive Modals** - Smooth animations with spring physics
4. **Glassmorphism** - Modern blur effects
5. **Dark Mode** - Warm color adaptation
6. **Typography** - Elegant serif fonts
7. **Ornamental Details** - Corner brackets, dividers, badges
8. **Responsive** - Works on any screen size
9. **Pull-to-Refresh** - Standard mobile pattern
10. **Production Ready** - TypeScript, linting, semantic versioning

---

## 💡 Pro Tips

### **Make it Impressive:**

1. **Start with dark mode enabled** - Looks premium
2. **Demo the animations** - Tap products slowly to show smoothness
3. **Mention the tech stack** - React Native, GraphQL, Expo
4. **Show the price frame** - Point out the ornamental corner brackets
5. **Toggle dark mode** - Show the theme adaptation live

### **Common Questions & Answers:**

**Q: "Did you design this?"**
A: "Yes, it's an Editorial Luxe design inspired by fashion magazines - notice the serif typography and warm bronze accents."

**Q: "Where does the data come from?"**
A: "It's fetched in real-time from a GraphQL server I built with Apollo Server."

**Q: "What happens when you tap a product?"**
A: "Watch..." [tap product] "...a modal slides up with all product details, glassmorphism effects, and smooth animations."

**Q: "Can it do dark mode?"**
A: "Yes, and it adapts the warm color palette beautifully" [toggle dark mode]

---

## 🎬 Advanced: Record a Demo Video

Want to record a demo to share?

### On iPhone:
1. Open **Control Center**
2. Tap **Screen Recording** button
3. Open Expo Go and demo
4. Stop recording from Control Center
5. Video saves to Photos

### On Android:
1. Swipe down **Quick Settings**
2. Tap **Screen Recorder**
3. Open Expo Go and demo
4. Stop recording
5. Video saves to Gallery

---

## 📱 Quick Start Commands

```bash
# Terminal 1: Start GraphQL Server
cd /Users/petergits/dev/expo/graphql-server
npm start

# Terminal 2: Start Expo (for simulator)
cd /Users/petergits/dev/expo/expo-project
npx expo start

# Then press 'i' for iOS or 'a' for Android
```

---

## 🎯 30-Second Quick Demo

If you only have 30 seconds:

1. Open app → **Products tab**
2. "GraphQL product catalog with Editorial Luxe design"
3. **Tap a product** → Modal appears
4. "Notice the glassmorphism and ornamental frame"
5. **Close modal** → "Smooth animations"
6. **Toggle dark mode** → "Adaptive warm color theme"
7. Done! 🎉

---

## ✅ You're Ready!

Now you know:
- ✅ How to install Expo Go
- ✅ How to open your app
- ✅ What to show and say
- ✅ How to handle issues
- ✅ How to make it impressive

**Go demo your app!** 🚀

---

**App Name:** Brillio - Product Catalog
**Expo Project:** @pgits/expo-project
**Version:** 54.4.0
**Your Work:** Products tab with interactive modals

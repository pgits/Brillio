# 📱 Demo Cheat Sheet - Quick Reference

Print this or keep it on screen while demoing!

---

## ⚡ Quick Start (2 steps)

### 1. Start GraphQL Server
```bash
cd graphql-server
npm start
```
Wait for: `🚀 GraphQL Server ready at http://localhost:4000/`

### 2. Open App on Phone
- Open **Expo Go** app
- Search: `@pgits/expo-project`
- Or visit: https://expo.dev/@pgits/expo-project

---

## 🎬 Demo in 5 Steps

### 1. Open Products Tab
Tap the **cart icon** at bottom

### 2. Show the Catalog
"Editorial Luxe design with GraphQL data"

### 3. Tap Any Product
Modal slides up with blur backdrop

### 4. Point Out Features
- Hero image
- Category badge
- Ornamental price frame ⭐
- Full description

### 5. Close & Repeat
Tap X or backdrop to close

**Bonus**: Toggle dark mode!

---

## 🎤 30-Second Script

> "React Native app with GraphQL. Editorial Luxe design—serif fonts, warm colors. Watch the animation when I tap... See the glassmorphism and ornamental price frame? Works beautifully in dark mode too."

---

## ✨ Key Features to Mention

- ✅ GraphQL integration (real-time data)
- ✅ Interactive modals (spring animations)
- ✅ Glassmorphism effects
- ✅ Editorial design (magazine-inspired)
- ✅ Dark mode (warm color adaptation)
- ✅ Ornamental details (corner brackets)

---

## ⚠️ If Products Don't Load

**Quick Fix Options:**

**Option 1**: Use simulator instead
```bash
npx expo start
# Press 'i' for iOS or 'a' for Android
```

**Option 2**: Use local network
```bash
# Get your IP
ipconfig getifaddr en0

# Update components/graphql-provider.tsx
# Change to: http://YOUR_IP:4000

# Publish
npx eas-cli update --branch production --message "Fix network"
```

---

## 📱 Three Ways to Open

1. **Search**: `@pgits/expo-project` in Expo Go
2. **Link**: https://expo.dev/@pgits/expo-project
3. **QR Code**: Visit link on computer, scan with phone

---

## 🎯 What to Show

### ❌ Skip These:
- Home tab (default Expo screen)
- Explore tab (default Expo screen)

### ✅ Show This:
- **Products tab** ← Your work!
- Tap cards to open modals
- Scroll descriptions
- Toggle dark mode
- Pull to refresh

---

## 💡 Pro Tips

1. **Start in dark mode** - Looks premium
2. **Tap slowly** - Shows smooth animation
3. **Point at price frame** - Signature element
4. **Mention GraphQL** - Real-time data
5. **Show pull-to-refresh** - Standard pattern

---

## 🔥 Impress Factor

### Signature Elements:
- Ornamental price frame with corner brackets
- Diagonal price tags on catalog cards
- Magazine-style serif typography
- Warm bronze accent colors
- Glassmorphic blur effects

---

## 📝 Tech Stack to Mention

- React Native
- Expo
- GraphQL + Apollo Server
- URQL client
- TypeScript
- Editorial Luxe design

---

## ⏱️ Demo Timing

- **30 seconds**: Open → Tap product → Show features
- **1 minute**: Add dark mode toggle + pull-to-refresh
- **2 minutes**: Explain design + GraphQL + animations

---

## 🎯 Remember

✅ Server must be running
✅ Tap Products tab (not Home/Explore)
✅ The modal is your showcase feature
✅ Ornamental price frame = signature element
✅ Dark mode shows warm color adaptation

---

**Your App**: @pgits/expo-project
**Version**: 54.4.0
**Signature**: Ornamental price frames + Glassmorphism

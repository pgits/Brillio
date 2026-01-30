# 📱 How to Demo on Expo Go with GraphQL Server

## The Problem

Your app on **Expo Go** (physical phone) can't access `localhost:4000` because:
- `localhost` = your computer
- Expo Go = separate device (your phone)
- They can't talk to each other (yet!)

---

## ✅ Solution Options

You have **3 options** - pick the best one for your situation:

### **Option 1: Use Simulator/Emulator** (EASIEST)
**Best for**: Quick demos, development, presentations

### **Option 2: Use Local Network** (GOOD FOR PHYSICAL DEVICE)
**Best for**: In-person demos, showing on real phone

### **Option 3: Deploy Server** (PRODUCTION READY)
**Best for**: Sharing with others, permanent demo

---

## 📱 Option 1: Use Simulator/Emulator (RECOMMENDED)

**This is the EASIEST option** - works perfectly with your current setup!

### Step 1: Start GraphQL Server
```bash
cd /Users/petergits/dev/expo/graphql-server
npm start
```

### Step 2: Start Expo
```bash
cd /Users/petergits/dev/expo/expo-project
npx expo start
```

### Step 3: Choose Platform
```
? Choose platform:
› iOS Simulator      ← Press 'i'
  Android Emulator   ← Press 'a'
  Web browser        ← Press 'w'
```

### Result:
✅ Simulator opens with your app
✅ GraphQL works perfectly with `localhost:4000`
✅ No network configuration needed
✅ Fast and reliable

**This is what I recommend for your first demo!**

---

## 🌐 Option 2: Use Local Network (Physical Device)

**Use this when you want to demo on your actual phone.**

### Requirements:
- Your phone and computer on **same WiFi network**
- Know your computer's IP address

### Step 1: Find Your Computer's IP Address

**On Mac:**
```bash
ipconfig getifaddr en0
```

**Example output:**
```
192.168.1.100  ← This is your IP
```

### Step 2: Update GraphQL Provider

Edit `components/graphql-provider.tsx`:

**Current code:**
```typescript
const getGraphQLUri = () => {
  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:4000';
  }
  return 'http://localhost:4000';
};
```

**New code (replace with YOUR IP):**
```typescript
const getGraphQLUri = () => {
  // Replace with your actual IP address from Step 1
  return 'http://192.168.1.100:4000';
};
```

### Step 3: Start GraphQL Server

**IMPORTANT**: Bind to all network interfaces:

Edit `graphql-server/index.js` line 87:
```javascript
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000, host: '0.0.0.0' },  // ← Add host
  context: async ({ req }) => ({ req }),
});
```

Then start:
```bash
cd graphql-server
npm start
```

### Step 4: Publish Update
```bash
cd expo-project
npx eas-cli update --branch production --message "Use local network IP"
```

### Step 5: Test Connection

From your phone's browser, visit:
```
http://192.168.1.100:4000
```

✅ If you see GraphQL response → Server is accessible!
❌ If you get error → Check firewall or WiFi

### Step 6: Open in Expo Go
- Open Expo Go
- Search `@pgits/expo-project`
- Tap Products tab
- Should load data!

### Troubleshooting:

**Still not working?** Check your Mac firewall:
```bash
# Allow incoming connections
System Settings → Network → Firewall → Allow Node
```

---

## 🚀 Option 3: Deploy Server to Production (BEST FOR SHARING)

**Deploy your GraphQL server to a public URL** so anyone can use your app!

### Free Hosting Options:

#### **A. Render (RECOMMENDED)**

1. **Create Render account**: https://render.com
2. **Create New Web Service**
3. **Connect GitHub**: Select `pgits/Brillio` repo
4. **Configure**:
   - Name: `brillio-graphql`
   - Root Directory: `graphql-server`
   - Build Command: `npm install`
   - Start Command: `npm start`
5. **Deploy** (takes 2-3 minutes)
6. **Copy URL**: e.g., `https://brillio-graphql.onrender.com`

#### **B. Railway**

1. **Create account**: https://railway.app
2. **New Project** → Deploy from GitHub
3. **Select**: `pgits/Brillio`
4. **Settings**:
   - Root: `/graphql-server`
   - Start: `npm start`
5. **Get URL**: Copy generated URL

#### **C. Heroku**

```bash
# Install Heroku CLI
brew tap heroku/brew && brew install heroku

# Login
heroku login

# Create app
cd graphql-server
heroku create brillio-graphql

# Deploy
git push heroku master

# Get URL
heroku open
```

### After Deploying:

1. **Test your deployed server**:
   ```bash
   curl https://your-server.onrender.com -X POST \
     -H "Content-Type: application/json" \
     -d '{"query":"{ products { id name } }"}'
   ```

2. **Update your app**:

   Edit `components/graphql-provider.tsx`:
   ```typescript
   const getGraphQLUri = () => {
     // Use your deployed server URL
     return 'https://brillio-graphql.onrender.com';
   };
   ```

3. **Publish update**:
   ```bash
   npx eas-cli update --branch production --message "Use production server"
   ```

4. **Now anyone can use your app!** 🎉

---

## 📊 Comparison Table

| Option | Pros | Cons | Best For |
|--------|------|------|----------|
| **Simulator** | ✅ Easy<br>✅ Fast<br>✅ No setup | ❌ Not real device | Quick demos, dev |
| **Local Network** | ✅ Real device<br>✅ No deployment | ❌ Same WiFi needed<br>❌ Setup required | In-person demos |
| **Deploy Server** | ✅ Works anywhere<br>✅ Shareable | ❌ Deployment time | Sharing, production |

---

## 🎯 My Recommendation

### **For Your First Demo:**
→ Use **Option 1: Simulator**

Why?
- Works immediately with current setup
- No configuration needed
- Shows your work perfectly
- Professional for presentations

### **For Showing on Real Phone:**
→ Use **Option 2: Local Network**

Why?
- Shows it works on real device
- No deployment needed
- Quick setup (10 minutes)
- Good for in-person demos

### **For Sharing with Others:**
→ Use **Option 3: Deploy Server**

Why?
- Anyone can access your app
- Professional production setup
- Works from anywhere
- Shareable via link

---

## 🚀 Quick Start: Option 1 (Simulator)

The **fastest way to demo right now**:

```bash
# Terminal 1
cd graphql-server
npm start

# Terminal 2
cd expo-project
npx expo start

# Press 'i' for iOS Simulator
```

**Done!** Your app opens in simulator with working GraphQL! ⚡

---

## 🎬 Demo Script for Simulator

1. "Let me show you on the iOS Simulator"
2. [Expo starts, simulator opens]
3. "Here's the app running - tap Products tab"
4. [Show catalog, tap product, show modal]
5. "All data is coming from the GraphQL server"
6. [Toggle dark mode]
7. "Works beautifully across platforms"

**Total time: 30 seconds**

---

## ❓ FAQ

**Q: Can I use Expo Go without deploying the server?**
A: Yes! Use the simulator (Option 1) or local network (Option 2).

**Q: Which option do you recommend?**
A: Simulator for quick demos, deploy for sharing with others.

**Q: How long does deployment take?**
A: 5-10 minutes on Render/Railway.

**Q: Will my app work without the server?**
A: No - the Products tab needs the GraphQL server running.

**Q: Can I switch between options?**
A: Yes! Just update the URL and publish a new update.

---

## ✅ Next Steps

### **Right Now:**
```bash
# Use the simulator!
cd expo-project
npx expo start
# Press 'i'
```

### **Later (Optional):**
1. Deploy GraphQL server to Render
2. Update app with production URL
3. Share with everyone!

---

**Current Setup**: localhost:4000 (simulator only)
**To unlock Expo Go on phone**: Use Option 2 or 3
**Recommended for first demo**: Option 1 (Simulator)

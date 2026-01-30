#!/bin/bash

# Quick Demo Starter Script
# This script helps you start a demo quickly

BLUE='\033[0;34m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔═══════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║           Brillio Product Catalog - Demo Starter             ║${NC}"
echo -e "${BLUE}╚═══════════════════════════════════════════════════════════════╝${NC}"
echo ""

echo -e "${YELLOW}How do you want to demo?${NC}"
echo ""
echo "1. 📱 iOS Simulator (EASIEST - Recommended for first demo)"
echo "2. 🤖 Android Emulator"
echo "3. 🌐 Web Browser"
echo "4. 📲 Expo Go on Phone (requires setup - see EXPO_GO_SERVER_SETUP.md)"
echo ""
read -p "Choose option (1-4): " choice
echo ""

case $choice in
  1)
    echo -e "${GREEN}✓ Starting iOS Simulator demo...${NC}"
    echo ""
    echo -e "${YELLOW}Step 1: Starting GraphQL Server...${NC}"

    # Check if server is already running
    if lsof -Pi :4000 -sTCP:LISTEN -t >/dev/null ; then
        echo -e "${GREEN}✓ GraphQL server already running on port 4000${NC}"
    else
        echo "Starting GraphQL server in background..."
        cd ../graphql-server 2>/dev/null || cd graphql-server
        npm start > /tmp/graphql-server.log 2>&1 &
        GRAPHQL_PID=$!
        echo -e "${GREEN}✓ GraphQL server started (PID: $GRAPHQL_PID)${NC}"
        sleep 3
    fi

    echo ""
    echo -e "${YELLOW}Step 2: Starting Expo with iOS Simulator...${NC}"
    cd /Users/petergits/dev/expo/expo-project
    echo ""
    echo -e "${GREEN}═══════════════════════════════════════════════════════${NC}"
    echo -e "${GREEN}  Instructions:${NC}"
    echo -e "${GREEN}  1. Wait for Expo to start${NC}"
    echo -e "${GREEN}  2. Press 'i' to open iOS Simulator${NC}"
    echo -e "${GREEN}  3. Tap 'Products' tab (cart icon) in the app${NC}"
    echo -e "${GREEN}  4. Tap any product to see the modal!${NC}"
    echo -e "${GREEN}═══════════════════════════════════════════════════════${NC}"
    echo ""
    npx expo start --ios
    ;;

  2)
    echo -e "${GREEN}✓ Starting Android Emulator demo...${NC}"
    echo ""
    echo -e "${YELLOW}Step 1: Starting GraphQL Server...${NC}"

    if lsof -Pi :4000 -sTCP:LISTEN -t >/dev/null ; then
        echo -e "${GREEN}✓ GraphQL server already running on port 4000${NC}"
    else
        echo "Starting GraphQL server in background..."
        cd ../graphql-server 2>/dev/null || cd graphql-server
        npm start > /tmp/graphql-server.log 2>&1 &
        GRAPHQL_PID=$!
        echo -e "${GREEN}✓ GraphQL server started (PID: $GRAPHQL_PID)${NC}"
        sleep 3
    fi

    echo ""
    echo -e "${YELLOW}Step 2: Starting Expo with Android Emulator...${NC}"
    cd /Users/petergits/dev/expo/expo-project
    echo ""
    echo -e "${GREEN}═══════════════════════════════════════════════════════${NC}"
    echo -e "${GREEN}  Instructions:${NC}"
    echo -e "${GREEN}  1. Wait for Expo to start${NC}"
    echo -e "${GREEN}  2. Press 'a' to open Android Emulator${NC}"
    echo -e "${GREEN}  3. Tap 'Products' tab in the app${NC}"
    echo -e "${GREEN}  4. Tap any product to see the modal!${NC}"
    echo -e "${GREEN}═══════════════════════════════════════════════════════${NC}"
    echo ""
    npx expo start --android
    ;;

  3)
    echo -e "${GREEN}✓ Starting Web Browser demo...${NC}"
    echo ""
    echo -e "${YELLOW}Step 1: Starting GraphQL Server...${NC}"

    if lsof -Pi :4000 -sTCP:LISTEN -t >/dev/null ; then
        echo -e "${GREEN}✓ GraphQL server already running on port 4000${NC}"
    else
        echo "Starting GraphQL server in background..."
        cd ../graphql-server 2>/dev/null || cd graphql-server
        npm start > /tmp/graphql-server.log 2>&1 &
        GRAPHQL_PID=$!
        echo -e "${GREEN}✓ GraphQL server started (PID: $GRAPHQL_PID)${NC}"
        sleep 3
    fi

    echo ""
    echo -e "${YELLOW}Step 2: Starting Expo in Web mode...${NC}"
    cd /Users/petergits/dev/expo/expo-project
    echo ""
    echo -e "${GREEN}═══════════════════════════════════════════════════════${NC}"
    echo -e "${GREEN}  Instructions:${NC}"
    echo -e "${GREEN}  1. Browser will open automatically${NC}"
    echo -e "${GREEN}  2. Click 'Products' tab at the bottom${NC}"
    echo -e "${GREEN}  3. Click any product to see the modal!${NC}"
    echo -e "${GREEN}═══════════════════════════════════════════════════════${NC}"
    echo ""
    npx expo start --web
    ;;

  4)
    echo -e "${YELLOW}📲 Expo Go on Physical Device${NC}"
    echo ""
    echo -e "${RED}⚠️  IMPORTANT: Physical devices can't access localhost!${NC}"
    echo ""
    echo "You need to either:"
    echo "  1. Use local network IP (both devices on same WiFi)"
    echo "  2. Deploy GraphQL server to the cloud"
    echo ""
    echo -e "${BLUE}📖 See detailed instructions in:${NC}"
    echo "   → EXPO_GO_SERVER_SETUP.md"
    echo ""
    echo -e "${YELLOW}Quick options:${NC}"
    echo "  - Use iOS Simulator instead (Option 1)"
    echo "  - Follow local network setup in EXPO_GO_SERVER_SETUP.md"
    echo ""
    ;;

  *)
    echo -e "${RED}Invalid option. Please run again and choose 1-4.${NC}"
    exit 1
    ;;
esac

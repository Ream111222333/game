# 🔧 TROUBLESHOOTING GUIDE - Highway Race Pro

## ❌ "Click START but game doesn't run" - SOLUTIONS

### **STEP 1: Check Browser Console (IMPORTANT!)**
1. Open the game in your browser
2. Press **F12** or Right-click → **Inspect**
3. Click the **Console** tab at the top
4. You should see messages starting with "🎮 HIGHWAY RACE PRO - STARTUP CHECK"

---

### **STEP 2: Check Startup Messages**
Look for these messages in the Console:

✅ **Good - You should see:**
```
═══════════════════════════════════
🎮 HIGHWAY RACE PRO - STARTUP CHECK
═══════════════════════════════════
✅ Canvas: [WIDTH] x [HEIGHT]
✅ Game State: start
✅ Player: [X] [Y]
✅ Start Button: FOUND
✅ Restart Button: FOUND
═══════════════════════════════════
🚀 Starting game loop...
```

❌ **Bad - If you see errors:**
- Look for any RED text (errors)
- Copy the error message
- The error will tell you what's wrong

---

### **COMMON ISSUES & FIXES**

#### **Issue 1: "Canvas not visible"**
**Solution:**
1. Press F12 to open Developer Tools
2. Click **Elements** tab
3. Look for `<canvas id="game-canvas">`
4. Check if it has a size (should show width and height)

**If canvas is 0 x 0:**
- Refresh the page (Ctrl+R)
- Wait 2 seconds for page to load completely
- Try again

---

#### **Issue 2: "Button click doesn't work"**
**Solution:**
1. Open Console (F12)
2. Type: `console.log(startBtn)`
3. Press Enter
4. If it shows `null` - button wasn't found
5. **Fix:** Check HTML button has `id="start-button"` ✅

---

#### **Issue 3: "Game crashes or is slow"**
**Solution:**
1. Open Console (F12)
2. Look for RED error messages
3. Common errors:
   - `TypeError: Cannot read property 'x' of undefined`
   - `Cannot read property 'width' of null`

**Quick Fix:**
- Clear browser cache (Ctrl+Shift+Delete)
- Refresh page (Ctrl+R)
- Try again

---

#### **Issue 4: "Overlay won't hide when I click START"**
**Solution:**
The overlay might have CSS blocking it. Check:

1. Open Console (F12)
2. Type: `startScreen.style.display = 'none'`
3. Press Enter
4. Does the overlay disappear? 
   - **YES** → CSS issue, fix style.css
   - **NO** → JavaScript issue, restart game

---

### **STEP 3: Manual Test Commands**
Copy-paste these into the **Console** to test:

```javascript
// Test 1: Check canvas size
console.log('Canvas:', canvas.width, 'x', canvas.height)

// Test 2: Start game manually
startGame()

// Test 3: Check game state
console.log('Game state:', gameState)

// Test 4: Move player
player.x = 100; player.y = 200

// Test 5: Create an enemy
spawnEnemy()
```

---

### **STEP 4: Reset & Restart**
If nothing works:

1. **Hard Refresh** (Ctrl+Shift+R) - clears cache
2. **Close browser tab** and open again
3. **Restart browser** completely
4. **Check file is saved** - make sure HTML/CSS/JS are updated

---

### **STEP 5: Check File Integrity**

The files should exist:
- ✅ `index.html` - Game HTML
- ✅ `script.js` - Game JavaScript
- ✅ `style.css` - Game Styling
- ✅ `README.md` - Documentation

All 3 files should be in: `c:\Users\ream.khorn\Desktop\Car js\`

---

## 🎮 EXPECTED BEHAVIOR

### **On Page Load:**
1. Start screen appears with "HIGHWAY RACE PRO" title
2. You see the "START RACE" button
3. Console shows startup messages

### **When You Click START RACE:**
1. Overlay disappears
2. Canvas shows the game
3. You can see the road with lanes
4. Your car appears at the bottom
5. Traffic cars start appearing from top
6. HUD at top shows: DISTANCE, SCORE, SPEED, LEVEL

### **During Gameplay:**
- Press ← → Arrow Keys to move between lanes
- Or press A/D keys
- Or swipe left/right on mobile
- Avoid traffic cars
- Score increases as you survive

### **On Collision:**
1. Game stops
2. "RACE ENDED" screen appears
3. Shows Distance, Score, Max Speed
4. Click "PLAY AGAIN" to restart

---

## 📞 STILL STUCK?

1. **Check Console for errors** (F12 → Console)
2. **Copy any RED error messages**
3. **Check the error makes sense** - read it carefully
4. **Try the Manual Test Commands** above
5. **If all else fails** - refresh (Ctrl+R) and try again

---

## ✅ QUICK CHECKLIST

- [ ] Page loads without errors
- [ ] "START RACE" button is visible
- [ ] Console shows startup messages
- [ ] Clicking START RACE hides the overlay
- [ ] Game canvas is visible
- [ ] You can see the player car
- [ ] Arrow keys or A/D keys work
- [ ] Game is playable

If you checked all these ✅, **the game is working!**

---

**Good luck and happy racing! 🏁**
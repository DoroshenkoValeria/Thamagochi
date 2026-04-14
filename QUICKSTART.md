# 🎮 Quick Start Guide - Tamagotchi Game

## Installation & Setup (Windows)

### Prerequisites
- Ruby must be installed on your system
- You can download Ruby from: https://rubyinstaller.org/

### Step 1: Install Gems
Open PowerShell in the project directory and run:
```powershell
bundle install
```

### Step 2: Start the Server
```powershell
ruby app.rb
```

Or simply double-click: `start.bat`

### Step 3: Open in Browser
Open your web browser and go to:
```
http://localhost:4567
```

---

## Installation & Setup (Mac/Linux)

### Prerequisites
- Ruby (usually pre-installed on Mac/Linux)
- Verify with: `ruby --version`

### Step 1: Install Gems
```bash
bundle install
```

### Step 2: Start the Server
```bash
ruby app.rb
```

Or run the shell script:
```bash
bash start.sh
```

### Step 3: Open in Browser
Open your web browser and go to:
```
http://localhost:4567
```

---

## Game Features

### 📊 Three Main Stats
1. **🍖 Hunger** (0-100)
   - Increases over time
   - Feed your pet when hungry

2. **⚡ Energy** (0-100)
   - Decreases during play
   - Restore with sleep

3. **😊 Mood** (0-100)
   - Increases from playing
   - Decreases with hunger

### 🎮 Three Main Actions
1. **🍖 Feed** - Reduces hunger, costs energy
2. **🎮 Play** - Increases mood, costs energy
3. **😴 Sleep** - Restores energy, reduces hunger

### 📈 Track Progress
- Fed Counter: How many times you've fed
- Played Counter: How many times you've played
- Slept Counter: How many times your pet slept

---

## Game Mechanics

### Energy Balance
- Playing costs 25 energy points
- Sleeping restores 40 energy points
- Feeding costs 5 energy points

### Hunger Management
- Hunger increases ~1 point every 5 seconds
- Feeding reduces hunger by 30 points
- Playing increases hunger by 15 points

### Mood Control
- Mood decreases ~1 point every 8 seconds
- Playing increases mood by 20 points
- Feeding increases mood by 5 points

---

## Troubleshooting

### Port Already in Use
If port 4567 is already in use, you can specify a different port:
```powershell
ruby app.rb -p 3000
```

### Invalid gemfile
Make sure you're in the correct directory:
```powershell
cd d:\backend\1\thamagochi
bundle install
```

### Browser can't connect
Make sure the server is running and try refreshing the page (Ctrl+R)

---

## Tips & Tricks

### Optimal Pet Care Routine
1. Monitor the health status indicator
2. Feed when "Hungry" (hunger > 60)
3. Play frequently to keep mood high
4. Sleep when exhausted (energy < 30)

### Pet Health Status Descriptions
- **Very Hungry**: Feed immediately (hunger > 80)
- **Hungry**: Feed soon (hunger > 60)
- **Exhausted**: Put to sleep (energy < 20)
- **Sad**: Play to cheer up (mood < 30)
- **Happy**: Everything is great! (mood > 80)
- **Normal**: Keep up good care

---

## Stopping the Server

### Windows
- Press `Ctrl+C` in the PowerShell window
- Or close the command window

### Mac/Linux
- Press `Ctrl+C` in the terminal
- Or close the terminal window

---

## Want to Customize?

### Change Game Mechanics
Edit `tamagotchi.rb` to adjust:
- MAX_HUNGER, MAX_ENERGY, MAX_MOOD values
- How fast stats change

### Change UI Design
Edit `public/styles.css` to customize colors and layouts

### Change Pet Behavior
Edit `public/script.js` to change how the pet reacts

---

## Enjoy Your New Pet! 🎮✨

Have fun taking care of your digital Tamagotchi! Remember to keep checking in on it regularly to keep it happy and healthy!

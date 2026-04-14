# 🎮 Tamagotchi Game - Ruby Web Application

A beautiful web-based Tamagotchi game built with Ruby and Sinatra. Take care of your digital pet by feeding it, playing with it, and letting it sleep!

## Features

✨ **Core Functionality:**
- **Hunger System**: Your pet gets hungry over time and needs to be fed
- **Energy System**: Your pet gets tired from playing and needs sleep
- **Mood System**: Your pet's happiness changes based on your actions
- **Health Status**: Real-time health status indicator
- **Action Counters**: Track how many times you've fed, played, and put your pet to sleep

🎨 **Beautiful UI:**
- Responsive web interface
- Animated pet character with expressions
- Real-time stat bars with color gradients
- Interactive buttons with animations
- Works on desktop and mobile devices

## Requirements

- Ruby (2.7 or higher)
- Bundler (for gem management)

## Installation

1. Clone or download this project
2. Navigate to the project directory:
   ```bash
   cd thamagochi
   ```

3. Install dependencies:
   ```bash
   bundle install
   ```

## Running the Application

Start the Sinatra server:

```bash
ruby app.rb
```

Or with custom port:
```bash
ruby app.rb -p 3000
```

Then open your browser and navigate to:
```
http://localhost:4567
```

## How to Play

1. **Create Your Pet**: Enter a name for your pet and click "Create Pet"

2. **Take Care of Your Pet**:
   - 🍖 **Feed**: Click when your pet is hungry (reduces hunger, costs energy)
   - 🎮 **Play**: Click to increase mood and keep your pet happy (costs energy, increases hunger)
   - 😴 **Sleep**: Click when your pet is tired (restores energy, reduces hunger a bit)

3. **Monitor Stats**:
   - **Hunger**: Increases over time. Feed your pet when it's hungry
   - **Energy**: Decreases when playing, restores when sleeping
   - **Mood**: Affected by playing and hunger level

4. **Health Indicators**:
   - Pet's health status changes based on current stats
   - Pet's expression changes (happy/sad) based on mood

## Game Mechanics

- **Hunger increases** by 1 point every 5 seconds
- **Energy decreases** by 1 point every 10 seconds
- **Mood decreases** by 1 point every 8 seconds
- **Feeding** reduces hunger by 30 points, increases mood by 5, costs 5 energy
- **Playing** increases mood by 20, reduces energy by 25, increases hunger by 15
- **Sleeping** increases energy by 40, reduces hunger by 10, increases mood by 5

## Project Structure

```
thamagochi/
├── app.rb              # Main Sinatra application
├── tamagotchi.rb       # Game logic and pet class
├── Gemfile             # Ruby dependencies
├── views/
│   └── index.erb       # HTML template
└── public/
    ├── styles.css      # Styling
    └── script.js       # Frontend logic
```

## API Endpoints

- `GET /` - Main game page
- `POST /api/pet/create` - Create a new pet (body: `{name: "petname"}`)
- `GET /api/pet/status` - Get current pet status
- `POST /api/pet/feed` - Feed the pet
- `POST /api/pet/play` - Play with the pet
- `POST /api/pet/sleep` - Put pet to sleep
- `POST /api/pet/reset` - Reset the game

## Response Format

All API responses return JSON with the following format:
```json
{
  "success": true/false,
  "message": "Action result message",
  "status": {
    "name": "Pet name",
    "hunger": 50,
    "energy": 75,
    "mood": 70,
    "health_status": "Normal",
    "fed_count": 2,
    "played_count": 1,
    "slept_count": 0
  }
}
```

## Tips for Playing

- Balance feeding, playing, and sleeping for optimal pet health
- Don't let hunger get too high (over 80) or your pet will be unhappy
- Make sure your pet sleeps regularly to maintain energy
- Play frequently to keep your pet happy, but don't overdo it
- Watch the health status indicator for guidance on what your pet needs

## Future Enhancements

- Persistent storage (save pet to database)
- Multiple pet management
- Experience and leveling system
- Pet customization (colors, accessories)
- Sound effects and background music
- Multiplayer functionality
- Mini-games

## License

MIT License - Feel free to use and modify!

## Author

Created as a fun Ruby learning project!

Enjoy your Tamagotchi! 🎮✨

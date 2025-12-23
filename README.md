# Traffic Dodge Game

A simple HTML5 canvas-based game where you control a green car to dodge red obstacles coming down the road.

## How to Play

- Use the left and right arrow keys to move your car.
- Avoid the red obstacles.
- Score points by letting obstacles pass without collision.
- The game ends when you hit an obstacle.

## Files

- `index.html`: The main HTML file.
- `styles.css`: Styles for the game interface.
- `script.js`: Game logic and rendering.

## Running the Game

Open `index.html` in a web browser to start playing. For better experience, run a local server:

```bash
python -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Features

- Simple controls
- Increasing difficulty (more obstacles over time)
- Score tracking
- Restart functionality
- Levels: Speed increases every 10 points
- Power-ups: Collect yellow (extra points) or cyan (temporary speed boost) items
- High score persistence using localStorage
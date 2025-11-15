# Know Your Basics

An interactive JavaScript learning platform where users solve coding challenges by writing code that manipulates DOM elements in real-time. Built with React, TypeScript, and a dark cyberpunk aesthetic.

## Features

- 🎮 **Interactive Coding Challenges** - Solve JavaScript challenges with live preview
- 🎯 **Three Difficulty Levels** - Basic, Intermediate, and Advanced challenges
- ⏱️ **Timer System** - Race against the clock to complete challenges
- ❤️ **Lives System** - You have 3 lives - use them wisely!
- 🏆 **Scoring System** - Earn points based on completion time and difficulty
- 🎨 **Cyberpunk Theme** - Beautiful dark theme with neon cyan accents
- 🔒 **Safe Code Execution** - Sandboxed iframe environment for secure code execution
- 📝 **Monaco Editor** - Professional code editor with syntax highlighting

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Framer Motion** - Animation library
- **Monaco Editor** - Code editor component
- **Tailwind CSS** - Styling with custom cyberpunk theme
- **React Router** - Navigation
- **Zustand** - State management

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd know-your-basics
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
know-your-basics/
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   ├── game/            # Game-specific components
│   │   └── layout/          # Layout components
│   ├── pages/               # Page components
│   ├── data/
│   │   └── challenges/      # Challenge data files
│   ├── lib/                 # Core utilities (sandbox, validator)
│   ├── hooks/               # Custom React hooks
│   ├── store/               # Zustand store
│   ├── styles/              # Global styles
│   ├── types/               # TypeScript type definitions
│   └── utils/               # Helper functions
├── public/                  # Static assets
└── package.json
```

## How to Play

1. **Start Game** - Click "Start Game" on the home page
2. **Choose Level** - Select Basic, Intermediate, or Advanced
3. **Read Challenge** - Understand what you need to accomplish
4. **Write Code** - Use the code editor to write your solution
5. **Preview** - See your code in action in the preview panel
6. **Submit** - Click "Run Code" to validate your solution
7. **Progress** - Complete all challenges to win!

## Challenge Structure

Each challenge includes:
- **Title & Description** - What you need to accomplish
- **Initial HTML/CSS** - Starting point for the challenge
- **Starter Code** - Template to get you started
- **Validation Function** - Checks if your solution is correct
- **Hints** - Helpful tips if you get stuck

## Development

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## Security

- Code execution is sandboxed using iframes with restricted permissions
- Dangerous APIs (fetch, XMLHttpRequest) are disabled
- Code length is limited to prevent abuse
- Execution timeout of 5 seconds

## Future Enhancements

- [ ] User accounts and progress saving
- [ ] Leaderboard system
- [ ] Daily challenges
- [ ] Achievement system
- [ ] Hint system with progressive disclosure
- [ ] Community-submitted challenges
- [ ] Multiplayer mode

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

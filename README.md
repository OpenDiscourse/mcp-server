# MCP Server - Cloudflare Workers Implementation

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-orange.svg)](https://workers.cloudflare.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org)

A modern MCP (Minecraft Classic Protocol) server implementation using Cloudflare Workers for opendiscourse.net.

## Features

- **Cloudflare Workers Integration**: Serverless architecture with global CDN distribution
- **TypeScript Implementation**: Modern, type-safe codebase
- **Comprehensive API**: Authentication, game management, and chat functionality
- **Scalable Design**: Built to handle high traffic loads
- **Complete Testing**: 80%+ code coverage with Jest

## Project Structure

```
mcp-server/
├── src/                  # Source code
│   ├── index.ts          # Main entry point
│   ├── mcp-server.ts     # Core server logic
│   ├── router.ts         # Request routing
│   ├── auth.ts           # Authentication handler
│   ├── game.ts           # Game management handler
│   └── chat.ts           # Chat functionality handler
├── tests/                # Test suite
│   ├── auth.test.ts      # Authentication tests
│   ├── game.test.ts      # Game handler tests
│   ├── chat.test.ts      # Chat handler tests
│   └── server.test.ts    # Core server tests
├── docs/                 # Documentation
├── package.json          # Project configuration
├── wrangler.toml         # Cloudflare Workers config
├── tsconfig.json         # TypeScript configuration
├── jest.config.js        # Testing configuration
└── README.md             # Project documentation
```

## Getting Started

### Prerequisites

- Node.js v18+
- npm or yarn
- Cloudflare Workers CLI (`wrangler`)
- Cloudflare account with Workers access

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/mcp-server.git
cd mcp-server

# Install dependencies
npm install

# Set up Cloudflare Workers
npm install -g wrangler
wrangler login
```

### Configuration

1. Copy `wrangler.toml.example` to `wrangler.toml` (if example exists)
2. Update the configuration with your Cloudflare account details
3. Set up environment variables in your Cloudflare Workers dashboard

### Development

```bash
# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build

# Deploy to Cloudflare
npm run deploy
```

## API Documentation

### Authentication

**POST /auth**
- Authenticate users and receive JWT tokens
- Requires: `username`, `password`
- Returns: `token`, `expiresIn`, `userId`

### Game Management

**GET /game/status**
- Get current server status
- Requires: `Authorization: Bearer <token>`
- Returns: `status`, `players`, `maxPlayers`, `version`, `uptime`

**POST /game/join**
- Join the game server
- Requires: `Authorization: Bearer <token>`
- Returns: `success`, `message`, `playerId`

**POST /game/leave**
- Leave the game server
- Requires: `Authorization: Bearer <token>`
- Returns: `success`, `message`

### Chat Functionality

**GET /chat/messages**
- Get current chat messages
- Requires: `Authorization: Bearer <token>`
- Returns: `messages` array

**POST /chat/send**
- Send a chat message
- Requires: `Authorization: Bearer <token>`, `message`
- Returns: `success`, `messageId`, `timestamp`

**GET /chat/history**
- Get chat history
- Requires: `Authorization: Bearer <token>`
- Returns: `history` array

## Testing

The project includes comprehensive tests with 80%+ code coverage:

```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test -- auth.test.ts
```

## Deployment

### Cloudflare Workers Deployment

1. Configure your `wrangler.toml` with the correct routes
2. Set up environment variables in Cloudflare dashboard
3. Run `npm run deploy`

### Environment Variables

- `MCP_DB`: Cloudflare D1 database binding
- `MCP_CACHE`: Cloudflare KV namespace binding
- `MCP_SECRET`: Secret key for JWT signing

## Architecture

### Server Components

- **MCPServer**: Core server logic and state management
- **Router**: Request routing and handler management
- **AuthHandler**: Authentication and authorization
- **GameHandler**: Game state and player management
- **ChatHandler**: Real-time chat functionality

### Data Flow

```
Client Request → Cloudflare Worker → Router → Handler → Response
```

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch
3. Write tests for new functionality
4. Implement the feature
5. Ensure all tests pass
6. Submit a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

## Roadmap

- [x] Core server implementation
- [x] Authentication system
- [x] Game management
- [x] Chat functionality
- [x] Comprehensive testing
- [ ] Database integration
- [ ] WebSocket support for real-time updates
- [ ] Admin dashboard
- [ ] Player statistics and analytics

## Contact

For more information about this project, visit [opendiscourse.net](https://opendiscourse.net).

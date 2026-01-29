import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

// Tools
import { registerForgeAuth } from './tools/forge-auth.js';
import { registerForgeCredits } from './tools/forge-credits.js';
import { registerForgeOptimize } from './tools/forge-optimize.js';
import { registerForgeGenerate } from './tools/forge-generate.js';
import { registerForgeStatus } from './tools/forge-status.js';
import { registerForgeCancel } from './tools/forge-cancel.js';
import { registerForgeSessions } from './tools/forge-sessions.js';

// Resources
import { registerAuthStatusResource } from './resources/auth-status.js';
import { registerCreditsResource } from './resources/credits.js';

// Prompts
import { registerForgeOptimizePrompt } from './prompts/forge-optimize.js';
import { registerForgeAnalyzePrompt } from './prompts/forge-analyze.js';

export function createServer(): McpServer {
  const server = new McpServer({
    name: 'forge',
    version: '1.0.0',
  });

  // Register tools
  registerForgeAuth(server);
  registerForgeCredits(server);
  registerForgeOptimize(server);
  registerForgeGenerate(server);
  registerForgeStatus(server);
  registerForgeCancel(server);
  registerForgeSessions(server);

  // Register resources
  registerAuthStatusResource(server);
  registerCreditsResource(server);

  // Register prompts
  registerForgeOptimizePrompt(server);
  registerForgeAnalyzePrompt(server);

  return server;
}

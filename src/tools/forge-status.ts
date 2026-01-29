import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { getJobStatus } from '../api/forge-client.js';
import { sanitizeError } from '../types.js';

export function registerForgeStatus(server: McpServer): void {
  server.registerTool(
    'forge_status',
    {
      title: 'Check Optimization Status',
      description:
        'Check the current status of a running or completed Forge optimization job.',
      inputSchema: {
        session_id: z
          .string()
          .describe('The session ID returned from forge_optimize or forge_generate'),
      },
    },
    async ({ session_id }) => {
      try {
        const status = await getJobStatus(session_id);

        const lines = [
          `## Job Status: ${status.status.toUpperCase()}`,
          '',
          `| Field | Value |`,
          `|-------|-------|`,
          `| **Session** | ${status.session_id} |`,
          `| **Status** | ${status.status} |`,
          `| **Iteration** | ${status.current_iteration}/${status.max_iterations} |`,
          `| **Best Speedup** | ${status.best_speedup.toFixed(2)}x |`,
          `| **Best Iteration** | ${status.best_iteration} |`,
        ];

        if (status.error) {
          lines.push(`| **Error** | ${status.error} |`);
        }

        return { content: [{ type: 'text', text: lines.join('\n') }] };
      } catch (err) {
        return {
          content: [{ type: 'text', text: `Failed to get status: ${sanitizeError(err)}` }],
          isError: true,
        };
      }
    }
  );
}

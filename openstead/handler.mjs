import { Server } from '@modelcontextprotocol/sdk/server/index.js'
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js'
import { CallToolRequestSchema, ListToolsRequestSchema, McpError, ErrorCode } from '@modelcontextprotocol/sdk/types.js'

const tools = [
  {
    name: 'get_project',
    description: 'Identify the Openstead Studio project selected for this connection.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'list_tables',
    description: 'List up to 200 tables and views in this project’s public schema.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
]

export async function handleStudioMcp(req, res, { project, readTables }) {
  const server = new Server({ name: 'openstead-studio', version: '0.1.0' }, { capabilities: { tools: {} } })
  server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools }))
  server.setRequestHandler(CallToolRequestSchema, async ({ params }) => {
    if (Object.keys(params.arguments ?? {}).length) {
      throw new McpError(ErrorCode.InvalidParams, 'This tool accepts no arguments')
    }
    let result
    switch (params.name) {
      case 'get_project':
        result = { ref: project.ref, name: project.name }
        break
      case 'list_tables':
        result = await readTables()
        break
      default:
        throw new McpError(ErrorCode.InvalidParams, 'Unknown Openstead Studio tool')
    }
    return { content: [{ type: 'text', text: JSON.stringify(result) }] }
  })
  const transport = new StreamableHTTPServerTransport({ enableJsonResponse: true })
  res.once('close', () => { void server.close().catch(() => {}) })
  await server.connect(transport)
  await transport.handleRequest(req, res)
}

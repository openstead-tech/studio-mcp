# Openstead Studio MCP

Open a project in local Studio and select **Connect → MCP**. The URL has the form `http://127.0.0.1:54323/api/platform/projects/PROJECT_REF/mcp`. Create a dedicated Studio personal access token under the account settings.

Use Streamable HTTP with an `Authorization: Bearer …` header. Keep the token in the client’s environment or private configuration. Studio personal access tokens also grant read access to project and organization metadata.

### Codex

```toml
[mcp_servers.openstead]
url = "http://127.0.0.1:54323/api/platform/projects/PROJECT_REF/mcp"
bearer_token_env_var = "OPENSTEAD_STUDIO_TOKEN"
```

### Claude Code

```sh
claude mcp add --scope local --transport http openstead "$OPENSTEAD_MCP_URL"   --header "Authorization: Bearer $OPENSTEAD_STUDIO_TOKEN"
```

### Cursor

Add a Streamable HTTP server named `openstead` in the private user-level MCP config. Set the Studio URL and an `Authorization` header whose value is `Bearer YOUR_STUDIO_TOKEN`. Keep it out of any tracked workspace config.

Connect and call `get_project` to verify the project ref, then run `list_tables`. The local server lists public table and view names without returning row data. This endpoint has no public listener or hosted connector.

## Compatibility smoke check

Load [the SDK fixture](sdk-smoke-fixture.sql) into a disposable local Studio project. In the client, call `get_project` and verify the returned ref matches the selected project. Then call `list_tables` and check that it includes `openstead_connect_sdk_probe`. These are separate calls. Seeing the tool in an inventory verifies discovery only.

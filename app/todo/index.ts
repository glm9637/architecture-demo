import { todoService } from "../../lib/todo";
import { ToDoService } from "../../lib/shared/sdk/todo/v1/todo_handler_pb";
import { authInterceptor } from "../../lib/shared/auth";
import { createConnectRouter } from "@connectrpc/connect";

const router = createConnectRouter();

router.service(ToDoService, todoService, {
  interceptors: [authInterceptor],
});

const server = Bun.serve({
  port: 8080,

  async fetch(req) {
    const url = new URL(req.url);

    const handler = router.handlers.find((h) => h.requestPath === url.pathname);

    if (!handler) {
      return new Response("Not Found", { status: 404 });
    }

    const uRes = await handler({
      httpVersion: "2.0",
      method: req.method,
      url: req.url,
      header: req.headers,
      body: req.body,
      signal: req.signal,
    });

    return new Response(uRes.body, {
      status: uRes.status,
      headers: uRes.header,
    });
  },
});

console.log(`Server running at ${server.url}`);

import {
  createContextKey,
  type HandlerContext,
  type Interceptor,
} from "@connectrpc/connect";

export const authInterceptor: Interceptor = (next) => async (req) => {
  // 1. Extract the token from the headers
  const token = req.header.get("Authorization");

  if (!token?.startsWith("Bearer ")) {
    throw new Error("Unauthenticated: Missing or invalid token");
  }

  const userId = "user_123_from_token";

  req.contextValues.set(USER_ID_KEY, userId);

  return await next(req);
};

const USER_ID_KEY = createContextKey("user-id");

export function getUserId(context: HandlerContext) {
  return context.values.get(USER_ID_KEY);
}

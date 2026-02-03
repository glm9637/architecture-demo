import type {
  GetLeaderboardRequest,
  LeaderboardService,
} from "../../sdk/leaderboard/v1/leaderboard_handler_pb";
import type { ServiceImpl, HandlerContext } from "@connectrpc/connect";

export const todoService: ServiceImpl<typeof LeaderboardService> = {
  async getLeaderboard(req: GetLeaderboardRequest, context: HandlerContext) {
    throw new Error("err");
  },
};

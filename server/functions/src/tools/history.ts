import { z, Genkit } from "genkit";

import Chat from "../model/ChatData";

// The function to fetch data is fine
const getAllHistory = async (user_id: string) => {
  try {
    const history = await Chat.find({ user_id: user_id })
      .sort({ timestamp: -1 })
      .limit(10);
    console.log(history);
    return history;
  } catch (err) {
    console.error("Error fetching menu data:", err);
    throw err;
  }
};

// Define the Zod schema for a single menu item
export const historySchema = z.object({
  user_id: z.string().describe("User ID to find the user"),
  user_msg: z.string().describe("Message user send for the LLM"),
  ai_response: z.string().describe("Ai response for the User Request"),
});

export const historyTool = (ai: Genkit) =>
  ai.defineTool(
    {
      name: "history",
      description: "use this tool to retrieve all chat user made",
      inputSchema: z.object({
        user_id: z
          .string()
          .nonempty()
          .describe("The ID of the user whose chat history to retrieve."),
      }),
      outputSchema: z.object({
        historyData: z
          .array(historySchema)
          .describe("A list of all chats user and AI made"),
      }),
    },
    async ({ user_id }) => {
      const historyDataArray = await getAllHistory(user_id);
      return { historyData: historyDataArray };
    }
  );

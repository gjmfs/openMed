import { openMedFlow } from "../ai";
import Chat from "../model/ChatData";

export const OpenController = async (req: any, res: any) => {
  const u_msg = req.body.content;
  console.log(`user_msg:${u_msg}`);
  const id = req.body.id;
  console.log(`user id: ${id}`);
  const ai_res = await openMedFlow({ content: u_msg, user_id: id });
  console.log(`ai response: ${ai_res}`);
  Chat.create({
    user_id: id,
    user_msg: u_msg,
    ai_response: ai_res,
  }).then((data) => res.json(data.ai_response));
};

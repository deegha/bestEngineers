import type {NextApiRequest, NextApiResponse} from "next";
import type {IEngineer} from "@/types/users";

export default function profileHandler(
  req: NextApiRequest,
  res: NextApiResponse<Array<IEngineer>>,
) {
  const {query, method} = req;

  switch (method) {
    case "GET":
      res.status(200).json([]);
      break;
    default:
      res.setHeader("Allow", ["GET", "PUT"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}

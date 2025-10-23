import type {NextApiRequest, NextApiResponse} from "next";
import type {IUser, APIResponseWithData} from "@/types";
import {fetchProfileInformation} from "@/apiFunctions/";
import {getAuth} from "@clerk/nextjs/server";

export default async function profileHandler(
  req: NextApiRequest,
  res: NextApiResponse<APIResponseWithData<IUser | null>>,
) {
  const {userId} = getAuth(req);

  if (!userId) {
    return res.status(401).json({message: "Unauthorized", error: true, data: null});
  }

  const {method} = req;

  switch (method) {
    case "GET":
      try {
        const user = await fetchProfileInformation(userId);

        if (user !== null) {
          res.status(200).json({
            message: "User found",
            error: false,
            data: user,
          });
        }

        res.status(200).json({
          message: "No data found",
          error: false,
          data: null,
        });
      } catch (e) {
        console.log(e);
        res.status(400).json({
          message: "No data found",
          error: true,
          data: null,
        });
      }

      break;
    case "POST":
      res.status(200).json({
        message: "",
        error: true,
        data: null,
      });
      break;
    default:
      res.setHeader("Allow", ["GET", "PUT"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}

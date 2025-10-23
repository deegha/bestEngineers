import {IUser} from "@/types/users";
import clientPromise from "@/utils/mongodb";

export async function fetchProfileInformation(id: string) {
  const client = await clientPromise;

  const db = client.db("bestEngineers");
  const collection = db.collection("users");

  const user = await collection.findOne<IUser>({userid: id});

  return user;
}

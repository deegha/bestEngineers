import {APIResponseWithData, IUser} from "@/types";
import {serviceHandler} from "@/utils/serviceHandler";
import useSWR from "swr";

export function useProfileDetail() {
  const {data, error, isLoading} = useSWR(
    "fetching-user",
    async () => {
      const response = await serviceHandler<APIResponseWithData<IUser>>({
        method: "GET",
        baseURL: "/api/profile/",
        resource: "getProfile",
      });

      return response;
    },

    {revalidateOnFocus: false},
  );

  return {
    profileDetails: data?.data,
    error,
    isLoading,
  };
}

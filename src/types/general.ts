export type APIResponseWithData<T> = {
  message: string;
  error: boolean;
  data: T;
};

export type APIResponseWithoutData = {
  message: string;
  error: boolean;
};

import type { ApiResponse } from "~/models/ApiResponse";
import type { FetchConfig } from "~/models/fetchConfig";
import type { FetchError } from "~/models/FetchError";


export function FetchApi<TData>(
  url: string,
  config: FetchConfig | undefined = {},
): Promise<ApiResponse<TData>> {
  const runTime = useRuntimeConfig();
  const newConfig: FetchConfig = {
    baseURL: `${runTime.public.API_URL}`,
    ...config,
    retry: 0,
  };
  //@ts-ignore
  return $fetch<ApiResponse<TData>>(url, newConfig)
    .then((response) => {
      return response;
    })
    .catch((e: FetchError) => {
      let CustomResponse = {
        data: undefined as TData,
        statusCode: e.response._data?.statusCode ?? 500,
        message: e.response._data?.message ?? "خطای سمت سرور",
      } as ApiResponse<TData>;
      switch (e.response.status) {
        case 400: {
          CustomResponse.message =
            e.response._data?.message ?? "اطلاعات نامتعبر است";
          break;
        }
        case 401: {
          CustomResponse.message =
            e.response._data?.message ?? "دسترسی غیر مجاز";
          break;
        }
        case 403: {
          CustomResponse.message =
            e.response._data?.message ?? "دسترسی به منبع درخواست شده ممنوع است";
          break;
        }
        case 404: {
          CustomResponse.message =
            e.response._data?.message ?? "اطلاعات یافت نشد";
          break;
        }
        case 406: {
          CustomResponse.message =
            e.response._data?.message ?? "درخواست قابل قبول نیست";
          break;
        }
      }
      showError(CustomResponse);
      return CustomResponse;
    });
}

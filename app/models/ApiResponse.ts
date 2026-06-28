export interface ApiResponse<TData> {
  code?: number;
  statusCode?: number;
  isSuccess?: boolean;
  message: string;
  customMessage?: string;
  errors?: unknown;
  traceId?: string | null;
  data: TData;
}

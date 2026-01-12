export interface SendHttpRequestProps {
  url: string;
  method: string;
  payload?: any;
  action: (data: any, key?: string | null) => void;
  accessToken?: string | null;
  key?: string | null;
}
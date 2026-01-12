"use client";

import { useState } from "react";
import { ENUM_USER } from "../constants/user.constants";
import { useDispatch } from "react-redux";
import { ApiResponse } from "../types/dashboard/ApiResponse";
import { ApiConstant } from "../types/dashboard/ApiConstant";

// Define generic types for the hook
type ApiAction<T> = (data: T, key?: string) => void;
type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

function useApiFetch<T = ApiResponse>(): [
  string | null,
  <P = unknown>(
    url: string,
    method: HttpMethod,
    payload: P,
    action: ApiAction<T>,
    accessToken?: string | null,
    key?: string
  ) => void
] {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function sendHttpRequest<P = unknown>(
    url: string,
    method: HttpMethod,
    payload: P,
    action: ApiAction<T>,
    accessToken?: string | null,
    key?: string
  ): void {
    if (!url) {
      setErrorMessage("URL is required");
      return;
    }

    fetch(url, {
      method,
      body: payload ? JSON.stringify(payload) : null,
      headers: {
        "Content-Type": "application/json",
        ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
      },
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json() as Promise<T>;
      })
      .then((data) => {
        action(data, key);
      })
      .catch((error: Error) => {
        setErrorMessage(error.message || "An unknown error occurred");
      });
  }

  return [errorMessage, sendHttpRequest];
}

// Enhanced hook with proper typing
export const useFetchHook = () => {
  const dispatch = useDispatch();

  const getCallRequest = async <T = ApiResponse>(
    apiConstant: ApiConstant,
    callback?: (data: T) => any,
    headerToken: boolean = true
  ): Promise<T> => {
    if (!apiConstant?.ENDPOINT) {
      throw new Error("Endpoint is required");
    }

    const url = endpointPrefix(apiConstant.ENDPOINT);
    if (!url) {
      throw new Error("Invalid URL configuration");
    }

    const requestHeader: RequestInit = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(headerToken && ENUM_USER?.token
          ? { Authorization: `Bearer ${ENUM_USER.token}` }
          : {}),
      },
    };

    try {
      const response = await fetch(url, requestHeader);
      const data = await handleResponse<T>(response);

      if (callback) {
        dispatch(callback(data));
      }
      return data;
    } catch (error) {
      throw new Error(`GET request failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  };

  const postCallRequest = async <T = ApiResponse>(
    apiConstant: ApiConstant,
    callback?: (data: T) => any,
    headerToken: boolean = true
  ): Promise<T> => {
    if (!apiConstant?.ENDPOINT) {
      throw new Error("Endpoint is required");
    }
    if (!apiConstant?.PAYLOAD) {
      throw new Error("Payload is required for POST requests");
    }

    const url = endpointPrefix(apiConstant.ENDPOINT);
    if (!url) {
      throw new Error("Invalid URL configuration");
    }

    const payload = { ...apiConstant.PAYLOAD, tid: "144", type: "rpc" };

    const requestHeader: RequestInit = {
      method: "POST",
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
        ...(headerToken && ENUM_USER?.token
          ? { Authorization: `Bearer ${ENUM_USER.token}` }
          : {}),
      },
    };

    try {
      const response = await fetch(url, requestHeader);
      const data = await handleResponse<T>(response);

      if (callback) {
        dispatch(callback(data));
      }
      return data;
    } catch (error) {
      throw new Error(`POST request failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  };

  return { 
    apiCall: { 
      get: getCallRequest, 
      post: postCallRequest 
    } 
  };
};

// Helper function with proper typing
export const endpointPrefix = (endpoint: string): string => {
  const serverLink = process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL;

  if (!serverLink || !endpoint) {
    console.error("Missing server link or endpoint", { serverLink, endpoint });
    return "";
  }

  const trimmedServer = serverLink.trim();
  const trimmedEndpoint = endpoint.trim();

  if (trimmedServer.endsWith("/") && trimmedEndpoint.startsWith("/")) {
    return trimmedServer + trimmedEndpoint.slice(1);
  }
  if (!trimmedServer.endsWith("/") && !trimmedEndpoint.startsWith("/")) {
    return trimmedServer + "/" + trimmedEndpoint;
  }
  return trimmedServer + trimmedEndpoint;
};

// Strongly typed response handler
const handleResponse = async <T = ApiResponse>(response: Response): Promise<T> => {
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const text = await response.text();
  if (!text) {
    throw new Error("Empty response from server");
  }

  try {
    const data = JSON.parse(text) as T;
    
    // Add any specific response validation here
    if (typeof data === 'object' && data !== null && 'CODE' in data) {
      const apiResponse = data as unknown as ApiResponse;
      
      if (apiResponse.CODE === "SESSION_EXPIRED") {
        alert("Your session has expired. You will be redirected to the login screen.");
        throw new Error("Session expired");
      }
    }

    return data;
  } catch (error) {
    throw new Error(`Failed to parse JSON: ${error instanceof Error ? error.message : String(error)}`);
  }
};

export default useApiFetch;


// "use client";

// import { useState } from "react";
// import { ENUM_USER } from "../constants/user.constants";
// import { checkNull } from "../utils/utils";
// import { useDispatch } from "react-redux";

// function useApiFetch() {
//   const [errorMessage, setErrorMessage] = useState();
//   function sendHttpRequest(
//     url,
//     method,
//     payload = null,
//     action,
//     accessToken = null,
//     key = null
//   ) {
//     fetch(url, {
//       method: method,
//       body: JSON.stringify(payload),

//       headers: {
//         "Content-Type": "application/json",
//         ...(accessToken && { Authorization: `Bearer ${accessToken}` }), 
//       },
//     })
//       .then((response) => {
//         if (!response.ok) {
//           throw new Error("Something went wrong");
//         }
//         return response.json();
//       })
//       .then((data) => {
//         action(data, key);
//       })
//       .catch((error) => {
//         setErrorMessage(error.message);
//       });
//   }

//   return [errorMessage, sendHttpRequest];
// }

// export const useFetchHook = () => {
//   const dispatch = useDispatch();

//   const getCallRequest = async (
//     apiConstant = {},
//     callback,
//     headerToken = true
//   ) => {
//     if (checkNull(apiConstant?.ENDPOINT)) return;
//     let requestHeader = {
//       method: "GET",
//       headers: {
//         "Content-Type": "application/json",
//         ...(headerToken && { Authorization: `Bearer ${ENUM_USER?.token}` }),
//       },
//     };

//     try {
//       const response = await fetch(
//         endpointPrefix(apiConstant?.ENDPOINT),
//         requestHeader
//       ).then((resp) => handleResponse(resp));
//       const json = await response;
//       if (checkNull(callback)) {
//         return json;
//       } else {
//         return dispatch(callback(json));
//       }
//     } catch (error) {
//       throw new Error("Something went wrong " + error);
//     }
//   };

//   const postCallRequest = async (
//     apiConstant = {},
//     callback,
//     headerToken = true
//   ) => {
//     if (checkNull(apiConstant?.ENDPOINT) || checkNull(apiConstant?.PAYLOAD)) {
//       return;
//     }
//     console.log("postCallRequest", ENUM_USER?.token, ENUM_USER);
//     const payload = { ...apiConstant?.PAYLOAD, tid: "144", type: "rpc" };
//     let requestHeader = {
//       method: "POST",
//       body: JSON.stringify(payload),
//       headers: {
//         "Content-Type": "application/json",
//         ...(headerToken && { Authorization: `Bearer ${ENUM_USER?.token}` }),
//       },
//     };

//     try {
//       const response = await fetch(
//         endpointPrefix(apiConstant?.ENDPOINT),
//         requestHeader
//       ).then((resp) => handleResponse(resp));
//       const json = await response;
//       if (checkNull(callback)) {
//         return json;
//       } else {
//         return dispatch(callback(json));
//       }
//     } catch (error) {
//       throw new Error("Something went wrong " + error);
//     }
//   };

//   const apiCall = { get: getCallRequest, post: postCallRequest };

//   return { apiCall };
// };

// export const endpointPrefix = (endpoint) => {
//   const serverLink = process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL;

//   if (checkNull(serverLink) || checkNull(endpoint)) return "";

//   if (serverLink.trim().endsWith("/") && endpoint.trim().startsWith("/")) {
//     return serverLink.trim() + endpoint.trim().slice(1);
//   } else if (serverLink.trim().endsWith("/")) {
//     return serverLink.trim() + endpoint.trim();
//   } else if (endpoint.trim().startsWith("/")) {
//     return serverLink.trim() + endpoint.trim();
//   } else {
//     return serverLink.trim() + "/" + endpoint.trim();
//   }
// };

// const handleResponse = (response) => {
//   return response
//     .text()
//     .then((text) => {
//       const data = text && JSON.parse(text);
//       console.log("handleResponse", data, response);
//       if (data?.CODE === "SUCCESS" || data?.CODE === "FAIL") {
//         return data;
//       } else {
//         alert(
//           "Your session has been expired. You will redirect on login screen"
//         );
//         // window.location.href = "/";
//       }
//     })
//     .catch((e) => {
//       throw new Error("Something went wrong " + error);
//     });
// };

// export default useApiFetch;

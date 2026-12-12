
import { apiRequest, ApiError } from "@/lib/api";

export interface RetailerProfile {
  id: string;
  user_id: string;
  owner_name: string;
  store_name: string;
  email: string;
  phone: string;
  city: string;
  pincode: string;
  created_at: string;
}

export interface RetailerCreate {
  owner_name: string;
  store_name: string;
  phone: string;
  city: string;
  pincode: string;
}

export type RetailerUpdate = Partial<RetailerCreate>;

function authHeaders(accessToken: string) {
  return {
    Authorization: `Bearer ${accessToken}`,
  };
}

export async function getRetailerProfile(
  accessToken: string
): Promise<RetailerProfile | null> {
  try {
    const response = await apiRequest<RetailerProfile>(
      "/api/v1/retailers/me",
      {
        method: "GET",
        headers: authHeaders(accessToken),
      }
    );

    return response.data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }

    throw error;
  }
}

export async function createRetailerProfile(
  accessToken: string,
  payload: RetailerCreate
): Promise<RetailerProfile> {
  const response = await apiRequest<RetailerProfile>(
    "/api/v1/retailers",
    {
      method: "POST",
      headers: authHeaders(accessToken),
      body: JSON.stringify(payload),
    }
  );

  return response.data;
}

export async function updateRetailerProfile(
  accessToken: string,
  payload: RetailerUpdate
): Promise<RetailerProfile> {
  const response = await apiRequest<RetailerProfile>(
    "/api/v1/retailers/me",
    {
      method: "PATCH",
      headers: authHeaders(accessToken),
      body: JSON.stringify(payload),
    }
  );

  return response.data;
}

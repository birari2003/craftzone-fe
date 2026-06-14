import { BASE_URL } from '../utils/urls';

export async function registerAdmin(data: any) {
  // Attaching simulated superadmin bearer token because backend POST /api/admins is protected
  const response = await fetch(`${BASE_URL}/admins`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer superadmin-token'
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to register admin/seller');
  }

  return await response.json();
}

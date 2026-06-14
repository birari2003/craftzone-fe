import { BASE_URL } from '../utils/urls';

export async function registerCustomer(data: any) {
  const response = await fetch(`${BASE_URL}/customers`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to register customer');
  }

  return await response.json();
}

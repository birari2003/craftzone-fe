const ENV: 'local' | 'production' = 'local';

export const BASE_URL = ENV === 'local'
  ? 'http://localhost:3000/api'
  : 'https://api.ecraft.com/api';

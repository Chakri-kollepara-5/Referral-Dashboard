import Cookies from 'js-cookie';

const BASE_URL = 'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api';

export async function login(email, password) {
  const response = await fetch(`${BASE_URL}/auth/signin`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  });

  const responseJson = await response.json();

  if (!response.ok) {
    throw new Error(responseJson.message || 'Invalid email or password');
  }

  const token = responseJson.data?.token || responseJson.token;
  if (!token) {
    throw new Error('Authentication token not found in response');
  }

  return token;
}

export async function fetchReferrals({ search, sort } = {}) {
  const token = Cookies.get('jwt_token');
  if (!token) {
    throw new Error('No JWT token found');
  }

  const queryParams = new URLSearchParams();
  if (search) {
    queryParams.append('search', search);
  }
  if (sort) {
    queryParams.append('sort', sort);
  }

  const queryString = queryParams.toString();
  const url = `${BASE_URL}/referrals${queryString ? `?${queryString}` : ''}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });

  const responseJson = await response.json();

  if (!response.ok) {
    throw new Error(responseJson.message || `Error fetching referrals (${response.status})`);
  }

  const parsedData = responseJson.data || responseJson;
  
  return {
    success: responseJson.success ?? true,
    metrics: parsedData.metrics || responseJson.metrics || [],
    serviceSummary: parsedData.serviceSummary || responseJson.serviceSummary || {},
    referral: parsedData.referral || responseJson.referral || {},
    referrals: parsedData.referrals || responseJson.referrals || []
  };
}

export async function fetchReferralDetail(id) {
  const token = Cookies.get('jwt_token');
  if (!token) {
    throw new Error('No JWT token found');
  }

  const url = `${BASE_URL}/referrals?id=${id}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });

  const responseJson = await response.json();

  if (!response.ok) {
    throw new Error(responseJson.message || `Error fetching referral details (${response.status})`);
  }

  const data = responseJson.data || responseJson;
  if (data && String(data.id) === String(id)) {
    return data;
  }

  if (responseJson && String(responseJson.id) === String(id)) {
    return responseJson;
  }

  const referrals = data.referrals || responseJson.referrals;
  if (Array.isArray(referrals)) {
    const found = referrals.find(r => String(r.id) === String(id));
    if (found) return found;
  }

  if (data && typeof data === 'object' && !Array.isArray(data)) {
    return data;
  }

  throw new Error('Referral not found');
}

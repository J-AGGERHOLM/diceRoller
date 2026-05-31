import { BASE_URL } from '../stores/storesConfig';
import toastr from 'toastr';

export async function fetchGet(endpoint) {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      credentials: 'include',
    });
    const result = await response.json();

    if (result.ok) {
      toastr.info(result.message, 'succes');
    } else {
      toastr.warning(result.message, 'warning');
    }

    return result;
  } catch (error) {
    toastr.error(error, 'error');
  }
}

export async function fetchPost(endpoint, body) {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    const result = await response.json();

    if (result.ok) {
      toastr.info(result.message, 'succes');
    } else {
      toastr.warning(result.message, 'warning');
    }

    return result;
  } catch (error) {
    toastr.error(error, 'error');
  }
}

export async function fetchPut(endpoint, body) {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'PUT',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    const result = await response.json();

    if (result.ok) {
      toastr.info(result.message, 'succes');
    } else {
      toastr.warning(result.message, 'warning');
    }

    return result;
  } catch (error) {
    toastr.error(error, 'error');
  }
}

export async function fetchDelete(endpoint) {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'DELETE',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const result = await response.json();

    if (result.ok) {
      toastr.info(result.message, 'succes');
    } else {
      toastr.warning(result.message, 'warning');
    }

    return result;
  } catch (error) {
    toastr.error(error, 'error');
  }
}

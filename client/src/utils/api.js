import { BASE_URL } from "./constants";

function checkResponse(res) {
  if (res.ok) {
    return res.json();
  }
  return res.json().then((data) => Promise.reject(data));
}

function getHeaders() {
  const token = localStorage.getItem("jwt");
  const headers = {};
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

// Tracks
export function getTracks() {
  return fetch(`${BASE_URL}/tracks`, {
    headers: getHeaders(),
  }).then(checkResponse);
}

export function createTrack(formData) {
  return fetch(`${BASE_URL}/tracks`, {
    method: "POST",
    headers: { Authorization: getHeaders().Authorization },
    body: formData,
  }).then(checkResponse);
}

export function deleteTrack(id) {
  return fetch(`${BASE_URL}/tracks/${id}`, {
    method: "DELETE",
    headers: getHeaders(),
  }).then(checkResponse);
}

export function checkoutTrack(id) {
  return fetch(`${BASE_URL}/tracks/${id}/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getHeaders() },
  }).then(checkResponse);
}

// Events
export function getEvents() {
  return fetch(`${BASE_URL}/events`, {
    headers: getHeaders(),
  }).then(checkResponse);
}

export function createEvent(formData) {
  return fetch(`${BASE_URL}/events`, {
    method: "POST",
    headers: { Authorization: getHeaders().Authorization },
    body: formData,
  }).then(checkResponse);
}

export function updateEvent(id, formData) {
  return fetch(`${BASE_URL}/events/${id}`, {
    method: "PUT",
    headers: { Authorization: getHeaders().Authorization },
    body: formData,
  }).then(checkResponse);
}

export function deleteEvent(id) {
  return fetch(`${BASE_URL}/events/${id}`, {
    method: "DELETE",
    headers: getHeaders(),
  }).then(checkResponse);
}

// Artists
export function getArtists() {
  return fetch(`${BASE_URL}/artists`, {
    headers: getHeaders(),
  }).then(checkResponse);
}

export function createArtist(formData) {
  return fetch(`${BASE_URL}/artists`, {
    method: "POST",
    headers: { Authorization: getHeaders().Authorization },
    body: formData,
  }).then(checkResponse);
}

export function updateArtist(id, formData) {
  return fetch(`${BASE_URL}/artists/${id}`, {
    method: "PUT",
    headers: { Authorization: getHeaders().Authorization },
    body: formData,
  }).then(checkResponse);
}

export function deleteArtist(id) {
  return fetch(`${BASE_URL}/artists/${id}`, {
    method: "DELETE",
    headers: getHeaders(),
  }).then(checkResponse);
}

// Bookings
export function getBookings() {
  return fetch(`${BASE_URL}/bookings`, {
    headers: getHeaders(),
  }).then(checkResponse);
}

export function createBooking(data) {
  return fetch(`${BASE_URL}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getHeaders() },
    body: JSON.stringify(data),
  }).then(checkResponse);
}

export function updateBookingStatus(id, status) {
  return fetch(`${BASE_URL}/bookings/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", ...getHeaders() },
    body: JSON.stringify({ status }),
  }).then(checkResponse);
}

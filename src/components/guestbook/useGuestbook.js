import { useEffect, useState } from 'react';

const API = '/api/guestbook';

export async function request(options = {}, query = '') {
  const response = await fetch(API + query, options);
  const body = await response.json().catch(() => null);
  if (!response.ok || !body) {
    throw new Error(body?.error ?? "The guestbook isn't answering. Try again in a bit.");
  }
  return body;
}

// Fetched once per visit, since every page's footer shows it
let loading;
function loadNotes() {
  loading ??= request().catch((error) => {
    loading = undefined;
    throw error;
  });
  return loading;
}

// `isOpen` stays false when the guestbook can't be reached, so no one writes a note that's lost
export default function useGuestbook() {
  const [state, setState] = useState({ notes: [], isOpen: false });

  useEffect(() => {
    let isCurrent = true;
    loadNotes()
      .then(({ notes }) => isCurrent && setState({ notes, isOpen: true }))
      .catch(() => {});
    return () => {
      isCurrent = false;
    };
  }, []);

  return state;
}

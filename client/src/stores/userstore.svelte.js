import { writable } from 'svelte/store';

export const users = writable([]);

export const currentUser = writable({ id: 0, username: '', password: '', role: '' });

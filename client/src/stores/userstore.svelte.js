import { fetchGet } from '../util/fetchUtil';

let users = $state([]);

let currentUser = $state({ id: 0, username: '', password: '', role: '' });

export function getUsers() {
  return users;
}

export function setUsers(newUsers) {
  users = [];
  users.push(...newUsers);
}

export function addUser(user) {
  users.push(user);
}

export function removeUser(userID) {
  users = users.filter((user) => user.id !== userID);
}

export function updateUser(userID, updatedUser) {
  const index = users.findIndex((u) => u.id === userID);
  let user = users[index];
  user.username = updatedUser.username;
  user.password = updatedUser.password;
  user.role = updatedUser.role;
}

export function getUser() {
  return currentUser;
}

export function setUser(newUser) {
  currentUser.id = newUser.id;
  currentUser.username = newUser.username;
  currentUser.password = newUser.password;
  currentUser.role = newUser.role;
}

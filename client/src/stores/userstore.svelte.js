let users = $state([]);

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

export function updateUser(user, updatedUser) {
  const index = users.findIndex((u) => u.id === user.id);
  Object.assign(users[index], updatedUser);
}

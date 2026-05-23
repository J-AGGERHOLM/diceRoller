<script>
  import { onMount } from 'svelte';
  import { fetchGet, fetchDelete } from '../../util/fetchUtil';
  import { getUsers, updateUser, removeUser, setUsers } from '../../stores/userstore.svelte';
  import UserModal from '../UserModal/UserModal.svelte';
  import EditUserModal from '../EditUserModal/EditUserModal.svelte';
  import { setUser } from '../../stores/userstore.svelte';

  let showModal = $state(false);
  let showEditModal = $state(false);

  onMount(async () => {
    const data = await fetchGet('/users');
    setUsers(data);
  });

  async function deleteUser(userID) {
    await fetchDelete(`/users/${userID}`);
    removeUser(userID);
  }

  async function openEditModal(userID) {
    console.log('opening model');
    const newUser = await fetchGet(`/users/${userID}`);
    console.log('setting new user', newUser);
    setUser(newUser[0]);
    console.log('the user was set');
    showEditModal = true;
  }
</script>

<UserModal bind:showModal></UserModal>
<EditUserModal bind:showEditModal></EditUserModal>
<div>
  <div class="btn-row">
    <button class="create-btn" onclick={() => (showModal = true)}>New User</button>
  </div>
  <table class="table-container">
    <thead>
      <tr>
        <th>ID</th>
        <th>Username</th>
        <th>Password</th>
        <th>Role</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      {#each getUsers() as user}
        <tr class="table-users">
          <td>{user.id}</td>
          <td>{user.username}</td>
          <td>{user.password}</td>
          <td>{user.role}</td>
          <td>
            <div class="user-btns">
              <button onclick={() => deleteUser(user.id)} class="delete-btn"
                ><i class="fa-regular fa-trash-can"></i></button
              >
              <button class="edit-btn" onclick={() => openEditModal(user.id)}
                ><i class="fa-solid fa-pen"></i></button
              >
            </div>
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<style>
  .table-container {
    width: 100%;
    padding: 2rem;
    padding-top: 1rem;
  }

  .table-users:nth-child(odd) {
    background-color: #1f1f38;
  }
  .delete-btn {
    background-color: rgba(0, 0, 0, 0);
    border: none;
    color: #ef4444;
    font-size: larger;
  }

  .user-btns {
    row-gap: 10px;
  }

  .edit-btn {
    background-color: rgba(0, 0, 0, 0);
    border: none;
    color: #335380;
    font-size: larger;
  }
  .create-btn {
    background-color: #22c55e;
    padding: 8px 16px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: bold;
    color: white;
  }

  .btn-row {
    display: flex;
    justify-content: end;
    padding-right: 2rem;
  }
</style>

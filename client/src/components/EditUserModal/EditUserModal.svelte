<script>
  import { fetchPut, fetchGet } from '../../util/fetchUtil';
  import { updateUser } from '../../stores/userstore.svelte';
  import { setUser, getUser } from '../../stores/userstore.svelte';

  let { showEditModal = $bindable(), user = null } = $props();

  //because i have dependencies of the user being intantiated, we conditionally render the modal
  $effect(() => {
    if (showEditModal) {
      user = getUser();
    }
  });

  let dialog = $state();

  //only render the dialog if it both user and dialog exists
  $effect(() => {
    if (user && dialog) {
      dialog.showModal();
    }
  });

  async function SaveUpdate(event) {
    event.preventDefault();
    await fetchPut(`/users/${user.id}`, user);
    updateUser(user.id, user);
    dialog.close();
  }
</script>

{#if user}
  <dialog
    class="modal-container"
    bind:this={dialog}
    onclose={() => (showEditModal = false)}
    onclick={(e) => {
      if (e.target === dialog) dialog.close();
    }}
  >
    <button class="close-btn" onclick={() => dialog.close()}
      ><i class="fa-solid fa-xmark"></i></button
    >

    <h4>Edit User</h4>
    <form class="content">
      <label>Username</label>
      <input type="text" bind:value={user.username} />
      <label>Password</label>
      <input type="password" bind:value={user.password} />
      <label>Role</label>
      <select bind:value={user.role}>
        <option value="" disabled> Select a Role</option>
        <option value="User"> User</option>
        <option value="Admin"> Admin</option>
      </select>
      <div class="options-row">
        <button type="submit" class="save-btn" onclick={SaveUpdate}>Save</button>
      </div>
    </form>
  </dialog>
{/if}

<style>
  .content {
    display: flex;
    flex-direction: column;
    padding: 5%;
    justify-self: center;
    align-self: center;
  }

  .modal-container {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    margin: 0;
    width: 25vw;
    height: 36h;
    background-color: rgba(15, 15, 34, 0.747);
    border-radius: 6px;
    border: 1px solid rgba(79, 93, 122, 0.35);
  }

  .close-btn {
    background-color: rgba(240, 248, 255, 0);
    color: rgb(179, 179, 179);
    font-size: larger;
    border: none;
    position: relative;
    display: flex;
    align-self: flex-start;
    padding: 10px 20px;
  }

  .options-row {
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
  }

  .save-btn {
    background-color: #22c55e;
    padding: 4px 8px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: bold;
    color: white;
  }

  input,
  select {
    width: 100%;
    background-color: #1e1e3a;
    border: 1px solid #2a2a4a;
    border-radius: 4px;
    color: white;
    padding: 4px 8px;
    box-sizing: border-box;
    font-size: 0.8rem;
    margin-bottom: 10px;
  }

  label {
    display: flex;
    font-size: 0.65rem;
    color: #c9c9c9;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 2px;
  }
</style>

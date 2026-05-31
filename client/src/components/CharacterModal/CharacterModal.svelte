<script>
  import { raceList, classList } from '../../data/characterData.js';
  import { fetchGet, fetchPost } from '../../util/fetchUtil.js';
  import { characters } from '../../stores/characterStore.js';
  import toastr from 'toastr';

  let { showModal = $bindable(), name = '', class_name = '', race = '', level = 1 } = $props();

  let dialog = $state();

  $effect(() => {
    if (showModal) dialog.showModal();
  });

  async function Save(event) {
    event.preventDefault();
    const result = await fetchPost('/characters', { name, race, class_name, level });

    if (result.ok) {
      toastr.info(result.message, 'success');
    } else {
      toastr.warning(result.message, 'error');
    }

    const newCharacters = await fetchGet('/characters');
    characters.set(newCharacters);
    dialog.close();
  }
</script>

<dialog
  class="modal-container"
  bind:this={dialog}
  onclose={() => (showModal = false)}
  onclick={(e) => {
    if (e.target === dialog) dialog.close();
  }}
>
  <button title="close" class="close-btn" onclick={() => dialog.close()}
    ><i class="fa-solid fa-xmark"></i></button
  >
  <h4>New Character</h4>
  <form class="content">
    <label for="nameInput">Name</label>
    <input id="nameInput" type="text" bind:value={name} placeholder="Character Name" />
    <label for="raceInput">Race</label>
    <select id="raceInput" bind:value={race}>
      <option value="" disabled>Select a race</option>
      {#each raceList as race}
        <option value={race.name}>{race.name}</option>
      {/each}
    </select>
    <label for="classInput">Class</label>
    <select id="classInput" bind:value={class_name}>
      <option value="" disabled>Select a class</option>
      {#each classList as class_name}
        <option value={class_name.name}>{class_name.name}</option>
      {/each}
    </select>
    <label for="levelInput">level</label>
    <input id="levelInput" placeholder="Level" bind:value={level} />
    <div class="options-row">
      <button type="submit" class="save-btn" onclick={Save}>Save</button>
    </div>
  </form>
</dialog>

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

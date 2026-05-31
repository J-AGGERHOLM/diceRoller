<script>
  import { fetchDelete, fetchGet } from '../../util/fetchUtil';
  import { character as chosenCharacter, characters } from '../../stores/characterStore';
  import { navigate } from 'svelte-routing';
  import toastr from 'toastr';

  let { character } = $props();

  async function getCharacter(characterId) {
    const result = await fetchGet(`/characters/${characterId}`);
    chosenCharacter.set(result);
  }

  async function deleteCharacter(characterId) {
    const result = await fetchDelete(`/characters/${characterId}`);

    if (result.ok) {
      toastr.info(result.message, 'success');
    } else {
      toastr.warning(result.message, 'error');
    }

    const updatedCharacters = $characters.filter((character) => character.id !== characterId);
    characters.set(updatedCharacters);
  }

  async function chooseCharacter() {
    await getCharacter(character.id);
    navigate('/dicePage');
  }
</script>

<div class="character-card">
  <div class="options-row">
    <span class="character-class">{character.class_name}</span>
    <button title="delete" class="delete-btn" onclick={() => deleteCharacter(character.id)}
      ><i class="fa-regular fa-trash-can"></i></button
    >
  </div>
  <h4 class="character-name">{character.name}</h4>
  <div class="character-details">
    <span
      >Level <span class="character-level"
        >{character.level} <span class="character-race">{character.race}</span>
      </span>
    </span>
  </div>
  <button class="play-btn" onclick={chooseCharacter}>Play</button>
</div>

<style>
  .character-card {
    width: 100%;
    height: 20vh;
    background-color: rgba(12, 4, 19, 0.192);
    color: aliceblue;
    border-radius: 6px;
    padding: 6px;
    border: 1px solid var(--class-color);
    position: relative;
  }

  .character-class {
    display: flex;
    justify-self: flex-start;
    background-color: var(--class-color);
    padding: 4px 8px;
    border-radius: 6px;
    font-size: small;
  }

  h4 {
    margin: 0;
    color: #ffffff;
    letter-spacing: 2px;
    text-transform: uppercase;
    padding-bottom: 3px;
  }

  .delete-btn {
    background-color: rgba(0, 0, 0, 0);
    border: none;
    color: #ef4444;
    font-size: larger;
  }

  .play-btn {
    display: block;
    justify-self: center;
    background-color: var(--class-color);
    border: none;
    color: white;
    font-size: larger;
    padding: 8px 16px;
    border-radius: 6px;
    width: calc(100% - 12px);
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    margin-bottom: 6px;
  }

  .options-row {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
  }

  .character-details {
    display: flex;
    flex-direction: column;
    gap: 10px;
    color: #adadad;
  }
</style>

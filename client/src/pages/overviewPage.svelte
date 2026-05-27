<script>
  import CharacterCard from '../components/CharacterCard/CharacterCard.svelte';
  import CharacterModal from '../components/CharacterModal/CharacterModal.svelte';
  import { classList } from '../data/characterData';
  import { fetchGet } from '../util/fetchUtil';
  import { onMount } from 'svelte';
  import { characters } from '../stores/characterStore';

  let showModal = $state(false);

  onMount(async () => {
    const data = await fetchGet('/characters/');
    characters.set(data);
  });

  function getClassColor(className) {
    const characterClass = classList.find((listedClass) => listedClass.name === className);
    return characterClass.color;
  }
</script>

<CharacterModal bind:showModal></CharacterModal>
<div class="overview-page">
  <div class="content">
    <div class="header-row">
      <h4 class="page-header">Your characters</h4>
      <button class="create-character-btn" onclick={() => (showModal = true)}>New Character</button>
    </div>
    <div class="divider"></div>
    <div class="cards-container">
      {#each $characters as character}
        <div style="--class-color: {getClassColor(character.class_name)}">
          <CharacterCard {character}></CharacterCard>
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .overview-page {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  .content {
    display: flex;
    flex-direction: column;
    padding: 5%;
    gap: 10px;
    max-width: 80%;
  }

  .cards-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    width: 100%;
  }

  .page-header {
    display: flex;
    align-self: flex-start;
    font-size: x-large;
    padding-bottom: 10px;
  }

  .create-character-btn {
    background-color: #22c55e;
    padding: 8px 16px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: bold;
    color: white;
  }

  .header-row {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
  }

  .divider {
    border-top: 1px solid rgba(79, 93, 122, 0.35);
    width: 100%;
  }
</style>

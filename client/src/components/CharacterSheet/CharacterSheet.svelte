<script>
  import { character } from '../../stores/characterStore';
  import { calculateModifier, calculateHitpoints } from '../../util/dndCalculations.js';
  import { fetchPut } from '../../util/fetchUtil';
  import { classList, raceList, abilityList } from '../../data/characterData';
  import toastr from 'toastr';

  // ============== is edit mode ============== //
  let editMode = $state(false);

  // ============== edits holder ============== //
  let characterEdits = $state({ ...$character });

  // ============== calculated values ============== //
  let selectedRace = $derived(
    raceList.find(
      (race) => race.name.toLocaleLowerCase() === ($character.race ?? '').toLocaleLowerCase(),
    ),
  );
  let conModifier = $derived(
    calculateModifier($character.con_score, selectedRace?.bonuses?.con ?? 0),
  );
  let maxHitpoints = $derived(
    calculateHitpoints(characterEdits.class_name, characterEdits.level, conModifier, classList),
  );

  // ============== functions ============== //
  async function saveEdits() {
    character.set(characterEdits);
    const result = await fetchPut(`/characters/${$character.id}`, characterEdits);
    if (result.ok) {
      toastr.info(result.message, 'success');
    } else {
      toastr.warning(result.message, 'error');
    }
    editMode = false;
  }
</script>

<div class="sheet">
  <!-- Header with edit toggle -->
  <div class="sheet-header">
    <span class="sheet-title">Character Sheet</span>
    <button
      class="edit-btn"
      onclick={() => {
        if (editMode) {
          saveEdits();
        } else {
          editMode = true;
        }
      }}
    >
      {editMode ? 'Save' : 'Edit'}
    </button>
  </div>

  <!-- Character info fields -->
  <div class="info-grid">
    <div class="display">
      <label for="nameInput">Name</label>
      {#if editMode}
        <input
          id="nameInput"
          type="text"
          bind:value={characterEdits.name}
          placeholder="Character name"
        />
      {:else}
        <span class="display-value">{$character?.name || '—'}</span>
      {/if}
    </div>

    <div class="display">
      <label for="classInput">Class</label>
      {#if editMode}
        <select id="classInput" bind:value={characterEdits.class_name}>
          <option value="" disabled>Select a class</option>
          {#each classList as classOption}
            <option value={classOption.name}>{classOption.name}</option>
          {/each}
        </select>
      {:else}
        <span class="display-value">{$character?.class_name || '—'}</span>
      {/if}
    </div>

    <div class="display">
      <label for="raceInput">Race</label>
      {#if editMode}
        <select id="raceInput" bind:value={characterEdits.race}>
          <option value="" disabled>Select a race</option>
          {#each raceList as race}
            <option value={race.name}>{race.name}</option>
          {/each}
        </select>
      {:else}
        <span class="display-value">{$character?.race || '—'}</span>
      {/if}
    </div>

    <div class="display">
      <label for="levelInput">Level</label>
      {#if editMode}
        <input id="levelInput" placeholder="level" bind:value={characterEdits.level} />
      {:else}
        <span class="display-value">{$character?.level || '—'}</span>
      {/if}
    </div>
  </div>

  <!-- HP and AC display -->
  <div class="stat-bar">
    <div class="stat hp">
      <span class="stat-label">HP</span>
      <span class="stat-value">{maxHitpoints}</span>
    </div>
  </div>

  <!-- Ability scoers -->
  <div class="ability-score-overview">
    <h4>ABILITY SCORES</h4>
    {#each abilityList as ability}
      <div class="ability-row">
        <span class="ability-name">{ability.name}</span>

        {#if editMode}
          <input class="ability-input-display" bind:value={characterEdits[ability.key]} />
        {:else}
          <span class="ability-input-display">
            {$character[ability.key] ?? '---'}
          </span>
        {/if}
        <span class="racial-bonus">{selectedRace?.bonuses?.[ability.key] ?? 0}</span>
        <span class="modifier"
          >{calculateModifier(
            $character[ability.key],
            selectedRace?.bonuses?.[ability.key] ?? 0,
          )}</span
        >
      </div>
    {/each}
  </div>
</div>

<style>
  /* ---- Sheet container ---- */
  .sheet {
    background-color: #12122a;
    border-radius: 12px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    height: 100%;
    overflow-y: auto;
    box-sizing: border-box;
    font-size: 0.8rem;
  }

  /* ---- Header ---- */
  .sheet-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .sheet-title {
    font-weight: bold;
    font-size: 0.75rem;
    color: #aaa;
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  .edit-btn {
    background-color: #2a2a4a;
    color: white;
    border: none;
    border-radius: 6px;
    padding: 3px 10px;
    font-size: 0.75rem;
    cursor: pointer;
  }

  .edit-btn:hover {
    background-color: #3a3a6a;
  }

  /* ---- Character info grid ---- */
  .info-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
  }

  .display label {
    display: block;
    color: #666;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 2px;
  }

  .display input,
  .display select {
    width: 100%;
    background-color: #1e1e3a;
    border: 1px solid #2a2a4a;
    border-radius: 4px;
    color: white;
    padding: 4px 8px;
    box-sizing: border-box;
    font-size: 0.8rem;
  }

  .display-value {
    font-size: large;
    font-weight: 600;
    color: white;
    display: block;
    padding: 2px 0;
  }

  /* ---- HP ---- */
  .stat-bar {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 6px 12px;
  }

  .stat {
    border-radius: 6px;
    padding: 6px;
    text-align: center;
    width: 100px;
    height: 100px;
    border-radius: 50%;
    background-color: #8f1e1e;
  }

  .stat-label {
    display: block;
    font-size: large;
    color: #ccc;
    text-transform: uppercase;
    padding-bottom: 12px;
  }

  .stat-value {
    font-size: x-large;
    font-weight: bold;
  }

  /* ---- Section headers ---- */
  h4 {
    margin: 0;
    color: #555;
    letter-spacing: 2px;
    text-transform: uppercase;
    border-bottom: 1px solid #2a2a4a;
    padding-bottom: 3px;
  }

  /* ---- Ability rows ---- */

  .ability-score-overview {
    padding: 6px 12px;
  }
  .ability-row {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 3px 8px;
    margin-top: 18px;
    background-color: #1e1e3a;
    border-radius: 4px;
  }

  .ability-name {
    flex: 1;
    font-size: large;
    color: #aaa;
  }

  .ability-input-display {
    width: 33%;
    text-align: center;
    font-size: large;
    font-weight: bold;
    background-color: #2c2c3f;
    border: 1px solid #2a2a4a;
    border-radius: 4px;
    color: white;
    padding: 2px 0;
  }

  .racial-bonus {
    text-align: center;
    font-size: x-large;
    color: #a855f7;
    font-weight: 600;
    padding-left: 6px;
    padding-right: 6px;
  }

  .modifier {
    text-align: center;
    font-size: x-large;
    font-weight: bold;
    padding: 6px 12px;
    border-radius: 4px;
    background-color: #0f0f1e;
    border: 1px solid #2a2a4a;
    color: white;
  }
</style>

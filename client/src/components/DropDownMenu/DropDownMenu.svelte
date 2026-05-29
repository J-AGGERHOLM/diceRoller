<script>
  import { diceOptions, diceColor, diceTheme } from '../../stores/diceStore';

  let dropDownOpen = $state(false);

  let { updateDiceApperance } = $props();

  const handleDropdownClick = () => {
    dropDownOpen = !dropDownOpen;
  };
</script>

<div class="dropdownContainer">
  {#if !dropDownOpen}
    <button class="dropDownBtn" title="dropDownBtn" onclick={handleDropdownClick}>
      <i class="fa-solid fa-angle-down"></i><span> Customize</span>
    </button>
  {:else}
    <button class="dropDownBtn" title="dropDownBtn" onclick={handleDropdownClick}>
      <i class="fa-solid fa-angle-up"></i><span> Customize</span>
    </button>
    <div class="optionsContainer">
      <div class="field-options">
        <label for="diceThemeSelector">Theme</label>
        <select id="diceThemeSelector" bind:value={$diceTheme} onchange={updateDiceApperance}>
          {#each diceOptions as option}
            <option value={option}>{option}</option>
          {/each}
        </select>
        <label for="diceColorSelector">Color</label>
        <input
          class="colorPicker"
          id="diceColorSelector"
          type="color"
          bind:value={$diceColor}
          onchange={updateDiceApperance}
        />
      </div>
    </div>
  {/if}
</div>

<style>
  .dropdownContainer {
    position: absolute;
    top: 0;
    left: 0;
    padding-left: 35px;
  }

  .optionsContainer {
    padding: 1rem;
    background-color: rgba(11, 9, 22, 0.795);
  }

  .dropDownBtn {
    width: 42px;
    height: 42px;
    background-color: #35354200;
    border: none;
    color: #ffffffcc;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: x-large;
  }

  .dropDownBtn span {
    font-size: medium;
  }

  .field-options {
    gap: 6px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .field-options label {
    font-size: 0.6rem;
    color: #ffffff90;
  }

  .field-options select {
    background-color: #181827;
    color: white;
    border: 1px solid #ffffff20;
    border-radius: 6px;
    padding: 8px;
  }

  .colorPicker {
    width: 100%;
    height: 50px;
    border: 1px solid #ffffff20;
    background: none;
    padding: 2px;
    overflow: hidden;
  }
</style>

<script>
  import DiceBox from '@3d-dice/dice-box';
  import { onMount } from 'svelte';
  import { selectedDice, clearDice } from '../../stores/selectedDieStore';
  import { socket } from '../../stores/socketStore';
  import { character } from '../../stores/characterStore';
  import { diceColor, diceTheme, diceOptions } from '../../stores/diceStore';
  import diceRainbow from '../../assets/dice_rainbow.png';

  let diceBox;
  let resultDisplay = $state('');

  let messageInput = $derived(`Rolled a ${resultDisplay}`);

  onMount(async () => {
    diceBox = new DiceBox({
      container: '#dice-box',
      assetPath: '/assets/dice-box/',
      scale: 10,
      offscreen: false,
      theme: $diceTheme,
      themeColor: $diceColor,
    });
    await diceBox.init();
  });

  function openDiceOptions() {}

  function setDiceColor() {
    diceBox.updateConfig({
      theme: $diceTheme,
      themeColor: $diceColor,
    });
  }

  function countDice() {
    const diceStringArray = [];

    let d4Count = $selectedDice.filter((die) => die.label === 'd4').length;
    let d6Count = $selectedDice.filter((die) => die.label === 'd6').length;
    let d8Count = $selectedDice.filter((die) => die.label === 'd8').length;
    let d10Count = $selectedDice.filter((die) => die.label === 'd10').length;
    let d12Count = $selectedDice.filter((die) => die.label === 'd12').length;
    let d20Count = $selectedDice.filter((die) => die.label === 'd20').length;
    let d100Count = $selectedDice.filter((die) => die.label === 'd100').length;

    if (d4Count > 0) {
      diceStringArray.push(`${d4Count}d4`);
    }

    if (d6Count > 0) {
      diceStringArray.push(`${d6Count}d6`);
    }

    if (d8Count > 0) {
      diceStringArray.push(`${d8Count}d8`);
    }

    if (d10Count > 0) {
      diceStringArray.push(`${d10Count}d10`);
    }

    if (d12Count > 0) {
      diceStringArray.push(`${d12Count}d12`);
    }

    if (d20Count > 0) {
      diceStringArray.push(`${d20Count}d20`);
    }

    if (d100Count > 0) {
      diceStringArray.push(`${d100Count}d100`);
    }
    return diceStringArray;
  }

  function calculateResult(results) {
    let total = 0;
    results.forEach((result) => {
      total += result.value;
    });

    return total;
  }

  function rollResultToChat() {
    socket.emit('client-sends-message', { message: messageInput, characterName: $character.name });
  }

  async function rollDce() {
    resultDisplay = '';
    if ($selectedDice.length === 0) return;

    const results = await diceBox.roll(countDice());
    resultDisplay = calculateResult(results).toString();
    rollResultToChat();
  }
</script>

<div class="viewer">
  <button title="customDiceBtn" class="customDiceBtn" onclick={openDiceOptions}
    ><i class="fa-solid fa-angle-down"></i></button
  >
  <h4 class="result-display">{resultDisplay}</h4>
  <div id="dice-box" class="dice-box"></div>
  <div class="button-row">
    <input type="color" bind:value={$diceColor} onchange={setDiceColor} />
    <button class="roll-btn" onclick={rollDce}>ROLL</button>
    <button class="clear-dice" onclick={clearDice}>Clear Dice</button>
  </div>
</div>

<style>
  .viewer {
    background-color: #0f0f1a28;
    border: 1px solid #dc26269c;
    border-radius: 12px;
    height: 50vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    padding-bottom: 24px;
    position: relative;
  }

  .dice-box {
    width: 100%;
    flex: 1;
    min-height: 0;
  }

  :global(#dice-box canvas) {
    width: 100% !important;
    height: 100% !important;
  }

  .button-row {
    display: flex;
    flex-direction: row;
    gap: 1vw;
  }

  .roll-btn {
    background-color: #ef4444;
    color: white;
    border: none;
    border-radius: 8px;
    padding: 12px 32px;
    font-size: 1rem;
    font-weight: bold;
    cursor: pointer;
    letter-spacing: 1px;
  }

  .roll-btn:hover {
    background-color: #dc2626;
  }

  .clear-dice {
    max-width: 5vw;
    background: none;
    border: 1px solid #ffffff20;
    color: #ffffff60;
    border-radius: 6px;
    padding: 4px 12px;
    font-size: 0.75rem;
    letter-spacing: 1px;
    cursor: pointer;
    transition:
      border-color 0.2s,
      color 0.2s;
  }

  .clear-dice:hover {
    border-color: #ffffff50;
    color: #ffffff90;
  }

  .result-display {
    position: absolute;
    top: 200px;
    font-family: Cinzel;
    font-size: 4rem;
    text-shadow:
      2px 2px 8px rgba(0, 0, 0, 0.9),
      0 0 20px rgba(168, 85, 247, 0.6);
  }

  .btnImage {
    height: 50px;
  }

  .customDiceBtn {
    background: #0f0f1a00;
    border: none;
  }

  .customDiceBtn:hover {
    scale: 1.2;
  }
</style>

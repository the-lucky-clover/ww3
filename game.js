// Update saveGame function to include all relevant game state
function saveGame() {
  // Create a game state object
  const gameState = {
    gameTime: gameTime,
    turnCount: turnCount,
    currentPlayer: currentPlayer,
    gamePaused: gamePaused,
    deploymentMode: deploymentMode,
    warDeclarationMode: warDeclarationMode,
    targetingMode: targetingMode,
    activeWars: activeWars,
    nuclearStrikes: nuclearStrikes,
    hexGrid: hexGrid,
    turnTimeRemaining: turnTimeRemaining,
    zoomLevel: zoomLevel,
    mapTranslate: mapTranslate,
    selectedHex: selectedHex,
    selectedUnit: selectedUnit,
    selectedUnitType: selectedUnitType,
    selectedUnitQuantity: selectedUnitQuantity,
    version: GAME_VERSION
  };
  
  // Convert to JSON string
  const gameStateJson = JSON.stringify(gameState);
  
  // Create file for download
  const blob = new Blob([gameStateJson], {type: 'application/json'});
  const url = URL.createObjectURL(blob);
  
  // Create download link
  const downloadLink = document.createElement('a');
  downloadLink.href = url;
  downloadLink.download = `coldwar_save_${gameTime.day}_${MONTHS[gameTime.month]}_${gameTime.year}.json`;
  
  // Trigger download
  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);
  
  // Cleanup
  URL.revokeObjectURL(url);
  
  // Notify user
  showBattleAlert("Game saved successfully!");
}
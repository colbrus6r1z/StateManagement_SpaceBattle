import { useState } from 'react'
import './App.css'


function App({minDamage = 0, maxDamage = 50}) 
{
  const INITIAL_HEALTH = 100
  const INITIAL_GAME_STATUS = 'Playing';

  const [playerHealth, setPlayerHealth] = useState(INITIAL_HEALTH);
  const [enemyHealth, setEnemyHealth] = useState(INITIAL_HEALTH);

  const [gameStatus, setGameStatus] = useState(INITIAL_GAME_STATUS);
  //Game Status options are playing, won, lost, tie

  function handleAttack() 
  {
    const playerAttack = Math.floor(Math.random()*(maxDamage - minDamage +1)) + minDamage;
    const enemyAttack = Math.floor(Math.random()*(maxDamage - minDamage +1)) + minDamage;

    const newPlayerHealth = Math.max(playerHealth - enemyAttack, 0);
    const newEnemyHealth = Math.max(enemyHealth - playerAttack, 0);
    
    setPlayerHealth(newPlayerHealth);
    setEnemyHealth(newEnemyHealth);
    
    if (newPlayerHealth === 0) {
      setGameStatus('Lost');
    } else if (newEnemyHealth === 0) {
      setGameStatus('Won');
    } else if (newPlayerHealth === 0 && newEnemyHealth === 0) {
      setGameStatus('Tie');
    }
  }

  function handleRestart() 
  {
    setPlayerHealth(INITIAL_HEALTH);
    setEnemyHealth(INITIAL_HEALTH);
    setGameStatus(INITIAL_GAME_STATUS);
  }

  function renderGameStatusMessage () 
  {
    switch (gameStatus) {
      case 'Won':
        return 'Enemy Destroyed! You Win!';
      case 'Lost':
        return 'Game Over! You Lose!';
      case 'Tie':
        return 'Mutual Destruction! Want to try again?';
      default:
        return 'Enemy spotted on the radar and closing in fast! Engage!';
    }
  }

  function renderHealth (health) 
  {
    let emoji;
    if (health === INITIAL_HEALTH || health > 50) {
      emoji = '🤍';
    } else if (health === 0) {
      emoji = '💀';
    } else {
      emoji = '🗯️'
    }
    return `${health} ${emoji}`;
  }

  return (
    <div className={"main-container"}>
      <div className={"title-container"}>
        <h1>Space Battle Simulator</h1>
      </div>
      <div className={"game-container"}>
        <div className={"player"}>
          <p>Player Health: <span className={"score"}>{renderHealth (playerHealth) }</span></p>
        </div>

        {
          gameStatus === 'Playing' 
          && 
          <div className={'attack'}>
            <button onClick={handleAttack}>Aim & Fire!📡🚀</button>
          </div>
        }

        {
          gameStatus !== 'Playing' && 
          <div className={'restart'}>
            <button onClick={handleRestart}>Restart?</button>
          </div>
        }

        <div className={"enemy"}>
          <p>Enemy Health: <span 
          className={"score"}>{renderHealth (enemyHealth) }</span></p>
        </div>
      </div>

      <div className="message-container">
        <p>{renderGameStatusMessage()}</p>
      </div>
    </div>
  );
}
export default App

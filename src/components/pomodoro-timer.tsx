import React, { useEffect } from 'react';
import { useInterval } from '../hoocks/use-interval';
import { secondstoMinutes } from './utils/seconds-to-time';
import { Button } from './buttons';
import { Timer } from './timer';

const playSound = (audioName: string): void => {
  const audio = new Audio(audioName);
  audio.play();
};

const bellFinish = '/sounds/src_sounds_bell-finish.mp3';
const bellStart = '/sounds/src_sounds_bell-start.mp3';

interface Props {
  pomodoroTime: number;
  shortRestTime: number;
  LongRestTime: number;
  cycles: number;
}

export function PomodoroTimer(props: Props): JSX.Element {
  const [mainTime, setMainTime] = React.useState(props.pomodoroTime);
  const [timeCounting, setTimeCounting] = React.useState(false);
  const [working, setWorking] = React.useState(false);
  const [resting, setResting] = React.useState(false);

  useEffect(() => {
    if (working) document.body.classList.add('working');
    if (resting) document.body.classList.remove('working');
  }, [working]);

  useInterval(
    () => {
      setMainTime((prev) => (prev > 0 ? prev - 1 : 0));
    },
    timeCounting ? 1000 : null,
  );

  const pause = (): void => {
    setTimeCounting(!timeCounting);
  };

  const configWork = (): void => {
    setTimeCounting(true);
    setWorking(true);
    setResting(false);
    setMainTime(props.pomodoroTime);
    playSound(bellStart);
  };

  const configRest = (Long: boolean): void => {
    setTimeCounting(true);
    setWorking(false);
    setResting(true);

    if (Long) {
      setMainTime(props.LongRestTime);
    } else {
      setMainTime(props.shortRestTime);
    }

    playSound(bellStart);
  };

  return (
    <div className="pomodoro">
      <h2> You are: working</h2>
      <Timer mainTime={mainTime}></Timer>

      <div className="controls">
        <Button text="Work" onClick={() => configWork()}></Button>
        <Button text="Rest" onClick={() => configRest(false)}></Button>
        <Button
          className={!working && !resting ? 'hidden' : ''}
          text={timeCounting ? 'Pause' : 'Play'}
          onClick={pause}
        ></Button>
      </div>

      <div className="details">
        <p>Testando: asasassas asasasas asasas assasasa</p>
        <p>Testando: asasassas asasasas asasas assasasa</p>
        <p>Testando: asasassas asasasas asasas assasasa</p>
      </div>
    </div>
  );
}

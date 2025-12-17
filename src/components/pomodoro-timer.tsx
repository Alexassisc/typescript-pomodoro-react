import React, { useCallback, useEffect, useState } from 'react';
import { useInterval } from '../hoocks/use-interval';
import { Button } from './buttons';
import { Timer } from './timer';
import { secondsToTime } from './utils/seconds-to-time';

const playSound = (audioName: string): void => {
  const audio = new Audio(audioName);
  audio.play();
};

const bellStart = '/sounds/src_sounds_bell-start.mp3';
const bellFinish = '/sounds/src_sounds_bell-finish.mp3';

interface Props {
  pomodoroTime: number;
  shortRestTime: number;
  LongRestTime: number;
  cyclesQtdManager: number;
}

export function PomodoroTimer(props: Props): JSX.Element {
  const [mainTime, setMainTime] = useState(props.pomodoroTime);
  const [timeCounting, setTimeCounting] = useState(false);

  const [working, setWorking] = useState(false);
  const [resting, setResting] = useState(false);

  const [pomodorosLeftInCycle, setPomodorosLeftInCycle] = useState(
    props.cyclesQtdManager,
  );

  const [completedCycles, setCompletedCycles] = useState(0);
  const [numberOfPomodoros, setNumberOfPomodoros] = useState(0);
  const [fullWorkingTime, setFullWorkingTime] = useState(0);

  const [hasFinished, setHasFinished] = useState(false);

  /* =======================
     CORES (CSS)
     ======================= */
  useEffect(() => {
    if (working) {
      document.body.classList.add('working');
    } else {
      document.body.classList.remove('working');
    }

    return (): void => {
      document.body.classList.remove('working');
    };
  }, [working]);

  /* =======================
     FINALIZAÇÃO DO TEMPO
     ======================= */
  useEffect(() => {
    if (mainTime > 0) {
      setHasFinished(false);
      return;
    }

    if (hasFinished) return;
    setHasFinished(true);

    // 🔔 som de finalização
    playSound(bellFinish);

    if (working) {
      setNumberOfPomodoros((prev) => prev + 1);

      if (pomodorosLeftInCycle > 1) {
        setPomodorosLeftInCycle((prev) => prev - 1);
        startRest(false);
      } else {
        setCompletedCycles((prev) => prev + 1);
        setPomodorosLeftInCycle(props.cyclesQtdManager);
        startRest(true);
      }
    }

    if (resting) {
      startWork();
    }
  }, [mainTime, working, resting, hasFinished]);

  /* =======================
     INTERVALO
     ======================= */
  useInterval(
    () => {
      if (timeCounting && working) {
        setFullWorkingTime((prev) => prev + 1);
      }

      setMainTime((prev) => (prev > 0 ? prev - 1 : 0));
    },
    timeCounting ? 1000 : null,
  );

  /* =======================
     CONTROLES
     ======================= */
  const pause = (): void => {
    setTimeCounting((prev) => !prev);
  };

  const startWork = useCallback((): void => {
    playSound(bellStart); // 🔊 início
    setTimeCounting(true);
    setWorking(true);
    setResting(false);
    setMainTime(props.pomodoroTime);
  }, [props.pomodoroTime]);

  const startRest = useCallback(
    (isLong: boolean): void => {
      playSound(bellFinish); // 🔊 início
      setTimeCounting(true);
      setWorking(false);
      setResting(true);
      setMainTime(isLong ? props.LongRestTime : props.shortRestTime);
    },
    [props.LongRestTime, props.shortRestTime],
  );

  /* =======================
     RENDER
     ======================= */
  return (
    <div className="pomodoro">
      <h2>
        Você está:{' '}
        {working ? 'Trabalhando' : resting ? 'Descansando' : 'Aguardando'}
      </h2>

      <Timer mainTime={mainTime} />

      <div className="controls">
        <Button text="Work" onClick={startWork} />
        <Button text="Rest" onClick={() => startRest(false)} />
        <Button
          className={!working && !resting ? 'hidden' : ''}
          text={timeCounting ? 'Pause' : 'Play'}
          onClick={pause}
        />
      </div>

      <div className="details">
        <p>Ciclos concluídos: {completedCycles}</p>
        <p>Horas trabalhadas: {secondsToTime(fullWorkingTime)}</p>
        <p>Pomodoros concluídos: {numberOfPomodoros}</p>
      </div>
    </div>
  );
}

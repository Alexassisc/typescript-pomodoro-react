import React from 'react';
import { useInterval } from '../hoocks/use-interval';
import { secondstoMinutes } from './utils/seconds-to-time';
import { Button } from './buttons';
import { Timer } from './timer';

interface Props {
  defaultPomodotoTime: number;
}

export function PomodoroTimer(props: Props): JSX.Element {
  const [mainTime, setMainTime] = React.useState(props.defaultPomodotoTime);

  useInterval(() => {
    setMainTime(mainTime - 1);
  }, 1000);

  return (
    <div className="pomodoro">
      <h2> You are: working</h2>
      <Timer mainTime={mainTime}></Timer>
      <Button text="teste"></Button>
    </div>
  );
}

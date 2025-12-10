import React from 'react';
import { secondstoMinutes } from './utils/seconds-to-time';

interface Props {
  mainTime: number;
}

export function Timer(props: Props): JSX.Element {
  return <div className="timer">{secondstoMinutes(props.mainTime)}</div>;
}

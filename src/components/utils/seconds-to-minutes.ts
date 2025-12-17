import { zeroLeft } from './zero-left';

export function secondsToMinutes(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return `${zeroLeft(minutes)}:${zeroLeft(secs)}`;
}

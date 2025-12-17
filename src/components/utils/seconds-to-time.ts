import { zeroLeft } from './zero-left';

export function secondsToTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  return `${zeroLeft(hours)}:${zeroLeft(minutes)}:${zeroLeft(secs)}`;
}

import dayjs from 'dayjs';
import relativeTimePlugin from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTimePlugin);

export function relativeTime(iso: string) {
  return dayjs(iso).fromNow();
}

export function absoluteTime(iso: string) {
  return dayjs(iso).format('DD.MM.YYYY HH:mm:ss');
}
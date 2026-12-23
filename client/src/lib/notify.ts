import { notifications } from '@mantine/notifications';

export const notify = {
  success: (message: string) => notifications.show({ color: 'green', title: 'Success', message }),
  failure: (message: string) => notifications.show({ color: 'red', title: 'Error', message }),
  info: (message: string) => notifications.show({ color: 'blue', title: 'Notice', message }),
};
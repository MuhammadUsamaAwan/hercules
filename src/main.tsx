import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { createRoot } from 'react-dom/client';

import { theme } from '~/lib/theme';

import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/notifications/styles.css';
import 'mantine-react-table/styles.css';
import '~/styles/index.css';

createRoot(document.getElementById('root')!).render(
  <MantineProvider theme={theme}>
    <div>Hello</div>
    <Notifications position='top-right' />
  </MantineProvider>
);

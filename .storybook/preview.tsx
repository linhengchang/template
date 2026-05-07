import type { Preview } from '@storybook/react';
import { App as AntdApp, ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import '../src/styles/index.less';

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    layout: 'centered'
  },
  decorators: [
    (Story) => (
      <ConfigProvider
        locale={zhCN}
        theme={{
          token: {
            colorPrimary: '#0f766e',
            borderRadius: 10,
            fontSize: 14
          }
        }}
      >
        <AntdApp>
          <div className="min-h-screen w-full min-w-[360px] p-6">
            <Story />
          </div>
        </AntdApp>
      </ConfigProvider>
    )
  ]
};

export default preview;

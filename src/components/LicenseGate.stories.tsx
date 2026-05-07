import type { Meta, StoryObj } from '@storybook/react';
import { Card, Typography } from 'antd';
import { MemoryRouter } from 'react-router-dom';
import { LicenseGate } from '@/components/LicenseGate';
import { rootStore } from '@/stores/rootStore';

function setStoreState({
  licenseGateEnabled,
  licenseValidated
}: {
  licenseGateEnabled: boolean;
  licenseValidated: boolean;
}) {
  rootStore.appStore.licenseGateEnabled = licenseGateEnabled;
  rootStore.appStore.setLicenseValidated(licenseValidated);
}

const meta = {
  title: 'Components/LicenseGate',
  component: LicenseGate,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div className="w-[960px] max-w-full">
          <Story />
        </div>
      </MemoryRouter>
    )
  ]
} satisfies Meta<typeof LicenseGate>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Passed: Story = {
  beforeEach: () => {
    setStoreState({
      licenseGateEnabled: true,
      licenseValidated: true
    });
  },
  render: () => (
    <LicenseGate>
      <Card className="rounded-3xl">
        <Typography.Title level={4}>业务内容</Typography.Title>
        <Typography.Paragraph className="!mb-0">
          License 已通过时，子内容会正常渲染。
        </Typography.Paragraph>
      </Card>
    </LicenseGate>
  )
};

export const Blocked: Story = {
  beforeEach: () => {
    setStoreState({
      licenseGateEnabled: true,
      licenseValidated: false
    });
  },
  render: () => (
    <LicenseGate>
      <div>这段内容不会显示。</div>
    </LicenseGate>
  )
};

export const Disabled: Story = {
  beforeEach: () => {
    setStoreState({
      licenseGateEnabled: false,
      licenseValidated: false
    });
  },
  render: () => (
    <LicenseGate>
      <Card className="rounded-3xl">
        <Typography.Title level={4}>网关已关闭</Typography.Title>
        <Typography.Paragraph className="!mb-0">
          即使未校验 license，也会直接放行渲染内容。
        </Typography.Paragraph>
      </Card>
    </LicenseGate>
  )
};

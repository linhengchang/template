import { useState } from 'react';
import {
  Alert,
  Button,
  DatePicker,
  Form,
  Input,
  Modal,
  Space,
  Typography,
  Upload,
  message,
  type UploadFile
} from 'antd';
import { InboxOutlined } from '@ant-design/icons';

interface HeavyAntdPanelProps {
  onClose?: () => void;
}

interface FormValues {
  keyword: string;
  range?: unknown;
}

export default function HeavyAntdPanel({ onClose }: HeavyAntdPanelProps) {
  const [form] = Form.useForm<FormValues>();
  const [open, setOpen] = useState(false);
  const [files, setFiles] = useState<UploadFile[]>([]);

  const closeModal = () => {
    setOpen(false);
    onClose?.();
  };

  return (
    <div className="space-y-4">
      <Alert
        type="success"
        showIcon
        message="这个面板是异步加载的"
        description="DatePicker、Form、Upload、Modal 等重组件只会在你点击后进入当前页面依赖。"
      />

      <Form<FormValues>
        form={form}
        layout="vertical"
        initialValues={{
          keyword: 'mobx + antd'
        }}
        onFinish={(values) => {
          message.success(`已提交：${values.keyword}`);
          setOpen(true);
        }}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Form.Item name="keyword" label="关键字" rules={[{ required: true, message: '请输入关键字' }]}>
            <Input placeholder="请输入搜索关键字" />
          </Form.Item>
          <Form.Item name="range" label="日期范围">
            <DatePicker.RangePicker className="w-full" />
          </Form.Item>
        </div>

        <Form.Item label="附件上传">
          <Upload.Dragger
            multiple
            beforeUpload={() => false}
            fileList={files}
            onChange={({ fileList }) => setFiles(fileList)}
          >
            <p className="ant-upload-drag-icon">
              <InboxOutlined />
            </p>
            <p className="ant-upload-text">点击或拖拽文件到这里</p>
            <p className="ant-upload-hint">这里只做延迟加载示例，不会实际上传。</p>
          </Upload.Dragger>
        </Form.Item>

        <Space>
          <Button type="primary" htmlType="submit">
            打开弹窗
          </Button>
          <Button
            onClick={() => {
              form.resetFields();
              setFiles([]);
            }}
          >
            重置
          </Button>
        </Space>
      </Form>

      <Modal
        title="重组件交互已加载"
        open={open}
        onOk={closeModal}
        onCancel={closeModal}
        destroyOnClose
      >
        <Typography.Paragraph className="!mb-0">
          这类组件适合交互后再加载，而不是跟着默认首页一起进入首屏。
        </Typography.Paragraph>
      </Modal>
    </div>
  );
}

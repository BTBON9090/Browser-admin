// src/pages/AppManage/CreateAppModal.jsx
import React, { useState } from 'react';
import { Modal, Form, Input, Select, Switch, Radio, Tabs, Button, Divider, Space } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';

const CreateAppModal = ({ open, onCreate, onCancel }) => {
  const [form] = Form.useForm();
  const [activeTab, setActiveTab] = useState('1');
  const [loading, setLoading] = useState(false);

  // 引入翻译函数
  const { t } = useTranslation();

  // 模拟连接器组数据
  const [connectorGroups, setConnectorGroups] = useState([
    { label: t('createAppModal.defaultGroup'), value: 'aws' },
    { label: t('createAppModal.intranetGroup'), value: 'local' },
  ]);

  const handleOk = () => {
    setLoading(true);
    form
      .validateFields()
      .then((values) => {
        form.resetFields();
        onCreate(values);
        setLoading(false);
      })
      .catch((info) => {
        console.log('Validate Failed:', info);
        setLoading(false);
      });
  };

  // 基础信息表单内容
  const BasicInfoForm = () => (
    <Form
      form={form}
      layout="vertical"
      initialValues={{
        status: true,
        workbenchVisible: true,
        logging: true,
        authType: 'all'
      }}
    >
      <Form.Item name="name" label={t('createAppModal.appName')} rules={[{ required: true, message: t('createAppModal.enterAppName') }]}>
        <Input placeholder={t('createAppModal.appNamePlaceholder')} />
      </Form.Item>

      <Form.Item name="url" label={t('createAppModal.appUrl')} rules={[{ required: true, message: t('createAppModal.enterAppUrl') }]}>
        <Input placeholder={t('createAppModal.appUrlPlaceholder')} />
      </Form.Item>

      <Form.Item name="domains" label={t('createAppModal.associatedDomains')}>
        <Select mode="tags" placeholder={t('createAppModal.enterDomain')} tokenSeparators={[',']} />
      </Form.Item>

      <Form.Item name="connectorGroup" label={t('createAppModal.connectorGroup')}>
        <Select
          placeholder={t('createAppModal.selectConnectorGroup')}
          dropdownRender={(menu) => (
            <>
              {menu}
              <Divider style={{ margin: '8px 0' }} />
              <Space style={{ padding: '0 8px 4px' }}>
                <Button type="text" icon={<PlusOutlined />} onClick={() => console.log(t('createAppModal.createConnectorGroup'))}>
                  {t('createAppModal.createConnectorGroup')}
                </Button>
              </Space>
            </>
          )}
          options={connectorGroups}
        />
      </Form.Item>

      <Form.Item name="workbenchVisible" label={t('createAppModal.workbenchVisible')}>
        <Switch checkedChildren={t('createAppModal.visible')} unCheckedChildren={t('createAppModal.hidden')} defaultChecked />
      </Form.Item>

      <Form.Item name="authType" label={t('createAppModal.authType')}>
        <Radio.Group>
          <Radio value="all">{t('createAppModal.allUsers')}</Radio>
          <Radio value="partial">{t('createAppModal.partialUsers')}</Radio>
        </Radio.Group>
      </Form.Item>
      {/* 如果选择部分用户，通常这里会显示一个用户选择器组件，此处省略 */}

      <Form.Item name="status" label={t('createAppModal.status')} valuePropName="checked">
        <Switch checkedChildren={t('createAppModal.enabled')} unCheckedChildren={t('createAppModal.disabled')} />
      </Form.Item>

      <Form.Item name="logging" label={t('createAppModal.logging')} valuePropName="checked">
        <Switch checkedChildren={t('createAppModal.enabled')} unCheckedChildren={t('createAppModal.disabled')} />
      </Form.Item>
    </Form>
  );

  const items = [
    { key: '1', label: t('createAppModal.basicInfo'), children: <BasicInfoForm /> },
    { key: '2', label: t('createAppModal.behaviorControl'), children: <div style={{padding: 20, textAlign: 'center', color: '#999'}}>{t('createAppModal.underDevelopment')}</div> },
    { key: '3', label: t('createAppModal.dataSecurity'), children: <div style={{padding: 20, textAlign: 'center', color: '#999'}}>{t('createAppModal.underDevelopment')}</div> },
  ];

  return (
    <Modal
      open={open}
      title={t('createAppModal.createApp')}
      onCancel={onCancel}
      onOk={handleOk}
      width={700}
      confirmLoading={loading}
      okText={t('common.ok')}
      cancelText={t('common.cancel')}
    >
      <Tabs defaultActiveKey="1" items={items} onChange={setActiveTab} />
    </Modal>
  );
};

export default CreateAppModal;
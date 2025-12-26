import React, { useState, useEffect } from 'react';
import { 
  Layout, Menu, Button, Input, Collapse, Switch, Select, 
  Space, theme, Checkbox, Row, Col, Dropdown, message, 
  Radio, Slider, InputNumber, Divider, ColorPicker, Modal, Watermark
} from 'antd';
// 修复点：添加 CaretRightFilled
import { 
  PlusOutlined, AppstoreOutlined, EditOutlined, 
  DeleteOutlined, CopyOutlined, ReloadOutlined, 
  HolderOutlined, MoreOutlined, DownOutlined,
  EyeOutlined, SettingOutlined, CaretRightFilled 
} from '@ant-design/icons';
// 1. 引入钩子
import { useTranslation } from 'react-i18next';

const { Sider, Content } = Layout;
const { Panel } = Collapse;


const BehaviorControl = () => {
  const { token } = theme.useToken();
  const [selectedPolicy, setSelectedPolicy] = useState('policy-01');
  // 2. 获取 t 方法
  const { t } = useTranslation();
  
  // 响应式
  const [isVertical, setIsVertical] = useState(false);
  const [isCompactToolbar, setIsCompactToolbar] = useState(false);

  // 表单状态
  const [logEnabled, setLogEnabled] = useState(true);
  const [watermarkEnabled, setWatermarkEnabled] = useState(true);
  const [showWatermarkStyle, setShowWatermarkStyle] = useState(false); // 控制水印样式编辑区展开
  
  // 水印样式状态
  const [wmConfig, setWmConfig] = useState({rotate: 50, fontSize: 50, opacity: 30, });

  const [previewOpen, setPreviewOpen] = useState(false); // 控制预览弹窗
  const [wmColor, setWmColor] = useState('rgba(0,0,0,0.15)'); // 水印颜色

  // 监听
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsVertical(width < 1025);
      setIsCompactToolbar(width < 1350);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 样式辅助
  const labelColProps = isVertical ? { span: 24 } : { span: 6 };
  const wrapperColProps = isVertical ? { span: 24 } : { span: 18 };

  const labelStyle = { 
    textAlign: isVertical ? 'left' : 'right', 
    paddingRight: isVertical ? 0 : 16, 
    color: '#666',
    marginBottom: isVertical ? 8 : 0, 
    fontWeight: 500,
    lineHeight: '32px'
  };

  const rowStyle = { marginBottom: 24 };

  // 左侧菜单
  const renderSidebar = () => (
    <div style={{ height: '100%', background: '#fff', borderRight: '1px solid #f0f0f0', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px 12px' }}>
        <Button type="dashed" block icon={<PlusOutlined />} style={{ color: '#1890ff', borderColor: '#1890ff', background: '#e6f7ff' }}>{t('security.newPolicy')}</Button>
      </div>
      <Menu
        mode="inline"
        selectedKeys={[selectedPolicy]}
        onClick={(e) => setSelectedPolicy(e.key)}
        style={{ borderRight: 0, flex: 1 }}
        items={[
            { key: 'policy-01', label: t('security.generalPolicy') },
        ]}
      />
    </div>
  );

  // 右上角按钮组
  const genExtra = () => (
    <Space onClick={(e) => e.stopPropagation()}>
      <Button size="small" icon={<ReloadOutlined />}>{t('common.restoreDefault')}</Button>
      <Button size="small" icon={<CopyOutlined />}>{t('common.saveAsTemplate')}</Button>
      <Button size="small" icon={<AppstoreOutlined />}>{t('common.templateLibrary')}</Button>
    </Space>
  );

  return (
    <Layout style={{ background: '#fff', height: '100%', minHeight: 600 }}>
      <Sider width={240} theme="light" style={{ borderRight: '1px solid #f0f0f0' }}>{renderSidebar()}</Sider>

      <Content style={{ padding: 24, overflowY: 'auto', overflowX: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20, minWidth: 400 }}>
           <div style={{ display: 'flex', alignItems: 'center', fontSize: 18, fontWeight: 500 }}>
              {t('security.generalPolicy')} <EditOutlined style={{ fontSize: 14, marginLeft: 8, color: '#999', cursor: 'pointer' }} />
           </div>
        </div>

        <Collapse defaultActiveKey={['1']} expandIconPosition="start" style={{ background: 'transparent', border: 'none', minWidth: 400 }}>
          <Panel header={<span style={{ fontWeight: 500 }}>{t('security.policyConfig')}</span>} key="1" extra={genExtra()} style={{ background: '#fff', marginBottom: 16, border: '1px solid #d9d9d9', borderRadius: 4 }}>
             <div style={{ maxWidth: 800, minWidth: 400, margin: '0 auto' }}>
                
                {/* 1. 匹配路径 */}
                <Row style={rowStyle} align={isVertical ? 'top' : 'middle'}>
                    <Col {...labelColProps} style={labelStyle}>{t('security.matchingPath')}</Col>
                    <Col {...wrapperColProps}>
                        <div style={{ color: '#999', marginBottom: 4 }}>https://snowtech.com.cn/443/</div>
                        <Input placeholder='/*' style={{ background: '#f5f7fa' }} />
                    </Col>
                </Row>

                {/* 2. 访问日志 */}
                <Row style={rowStyle}>
                    <Col {...labelColProps} style={{ ...labelStyle, paddingTop: isVertical ? 0 : 5 }}>{t('security.accessLog')}</Col>
                    <Col {...wrapperColProps}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                            <Switch checked={logEnabled} onChange={setLogEnabled} />
                            <span style={{ marginLeft: 8, color: '#999', fontSize: 12 }}>{t('behaviorControl.logDescription')}</span>
                        </div>
                        {logEnabled && (
                            <div style={{ border: '1px solid #eee', padding: '16px 24px', borderRadius: 4, background: '#fff' }}>
                                <Space direction="vertical">
                                    <Checkbox>{t('behaviorControl.recordHttpPackets')}</Checkbox>
                                    <Checkbox>{t('behaviorControl.screenshotOnClick')}</Checkbox>
                                </Space>
                            </div>
                        )}
                    </Col>
                </Row>

                {/* 3. 功能限制 */}
                <Row style={rowStyle} align={isVertical ? 'top' : 'middle'}>
                    <Col {...labelColProps} style={labelStyle}>{t('security.functionRestriction')}</Col>
                    <Col {...wrapperColProps}>
                        <Checkbox.Group options={[t('security.disableDevTools'), t('security.disableSaveAs'), t('security.disablePrint'), t('security.disableScreenshot')]} />
                    </Col>
                </Row>

                {/* 4. 数字水印 */}
                <Row style={rowStyle}>
                    <Col {...labelColProps} style={{ ...labelStyle, paddingTop: isVertical ? 0 : 5 }}>{t('security.digitalWatermark')}</Col>
                    <Col {...wrapperColProps}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                            <div>
                                <Switch checked={watermarkEnabled} onChange={setWatermarkEnabled} />
                                <span style={{ marginLeft: 8, color: '#999', fontSize: 12 }}>{t('behaviorControl.watermarkDescription')}</span>
                            </div>
                            <Button 
                                icon={<EyeOutlined />} 
                                style={{ color: '#1677ff', borderColor: '#1677ff' }} 
                                onClick={() => setPreviewOpen(true)}
                                >{t('behaviorControl.previewWatermark')}</Button>
                        </div>

                        {watermarkEnabled && (
                            <>
                                {/* 水印内容配置 */}
                                <div style={{ border: '1px solid #eee', padding: 16, borderRadius: 4, background: '#fff', marginBottom: 16 }}>
                                    <Row style={{ marginBottom: 12 }}>
                                        <Col span={3} style={{ color: '#666' }}>{t('security.content')}</Col>
                                        <Col span={21}>
                                            <Space size="large">
                                                <Checkbox checked>{t('security.userInfo')}</Checkbox>
                                                <Checkbox>{t('security.last4Digits')}</Checkbox>
                                                <Checkbox>{t('security.deviceName')}</Checkbox>
                                            </Space>
                                            <div style={{ marginTop: 12, display: 'flex', alignItems: 'center' }}>
                                                <Checkbox checked /> 
                                                <Select defaultValue="datetime" style={{ width: 200, marginLeft: 8 }} bordered={false} options={[
                                                    { value: 'YYYY/MM/DD HH:mm:ss', label: t('security.fullDateTime') },
                                                    { value: 'YYYY-MM-DD', label: t('security.date') },
                                                    { value: 'HH:mm:ss', label: t('security.time') },
                                                    { value: 'YYYY/MM/DD', label: t('security.slashDate') }
                                                    ]} className="bg-gray-input" />
                                            </div>
                                            <div style={{ marginTop: 12, display: 'flex', alignItems: 'center' }}>
                                                <Checkbox checked />
                                                <Input placeholder={t('security.customContent')} style={{ width: 300, marginLeft: 8, background: '#f5f5f5', border: 'none' }} />
                                            </div>
                                        </Col>
                                    </Row>
                                </div>

                                {/* 水印样式编辑 (折叠部分) */}
                                <div>
                                    <div 
                                        style={{ color: '#1677ff', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', marginBottom: 12 }}
                                        onClick={() => setShowWatermarkStyle(!showWatermarkStyle)}
                                    >
                                        <SettingOutlined style={{ marginRight: 4 }} /> {t('security.editWatermarkStyle')} 
                                        {showWatermarkStyle ? <DownOutlined style={{ marginLeft: 4, fontSize: 10 }} /> : <CaretRightFilled style={{ marginLeft: 4, fontSize: 10 }} />}
                                    </div>
                                    
                                    {showWatermarkStyle && (
                                        <div style={{ border: '1px solid #eee', padding: 24, borderRadius: 4, background: '#fff' }}>
                                            {/* 1. 位置 (原有的开关 Row 已删除) */}
                                            <Row style={{ marginBottom: 20 }} align={isVertical ? 'top' : 'middle'}>
                                                <Col {...labelColProps} style={labelStyle}>{t('security.position')}</Col>
                                                <Col {...wrapperColProps}>
                                                    <Radio.Group defaultValue="full">
                                                        <Radio value="full">{t('security.fullScreen')}</Radio>
                                                        <Radio value="corners">{t('security.screenCorners')}</Radio>
                                                        <Radio value="center">{t('security.screenCenter')}</Radio>
                                                        <Radio value="center_corners">{t('security.centerAndCorners')}</Radio>
                                                    </Radio.Group>
                                                </Col>
                                            </Row>

                                            {/* 2. 颜色 (改为 ColorPicker) */}
                                            <Row style={{ marginBottom: 20 }} align="middle">
                                                <Col {...labelColProps} style={labelStyle}>{t('security.color')}</Col>
                                                <Col {...wrapperColProps}>
                                                    <ColorPicker 
                                                        showText 
                                                        value={wmColor} 
                                                        onChange={(color) => setWmColor(color.toRgbString())} 
                                                    />
                                                </Col>
                                            </Row>

                                            {/* 3. 旋转 (保持不变) */}
                                            <Row style={{ marginBottom: 20 }} align="middle">
                                                <Col {...labelColProps} style={labelStyle}>{t('security.rotation')}</Col>
                                                <Col {...wrapperColProps}>
                                                    {/* 在 Wrapper 内部再分栏，确保 Slider 和 输入框 在垂直模式下也正常显示 */}
                                                    <Row>
                                                        <Col flex="auto">
                                                            <Slider min={0} max={360} value={wmConfig.rotate} onChange={(v) => setWmConfig({ ...wmConfig, rotate: v })} />
                                                        </Col>
                                                        <Col flex="80px" style={{ paddingLeft: 16 }}>
                                                            <div style={{ background: '#f5f5f5', borderRadius: 4, display: 'flex', alignItems: 'center' }}>
                                                                {/* ... 按钮和输入框 ... */}
                                                            </div>
                                                        </Col>
                                                    </Row>
                                                </Col>
                                                <Col span={6} style={{ paddingLeft: 16 }}>
                                                    <div style={{ background: '#f5f5f5', borderRadius: 4, display: 'flex', alignItems: 'center' }}>
                                                        <Button type="text" size="small" onClick={() => setWmConfig({...wmConfig, rotate: wmConfig.rotate - 1})}>-</Button>
                                                        <InputNumber min={0} max={360} value={wmConfig.rotate} bordered={false} style={{ width: 50, textAlign: 'center' }} controls={false} />
                                                        <Button type="text" size="small" onClick={() => setWmConfig({...wmConfig, rotate: wmConfig.rotate + 1})}>+</Button>
                                                    </div>
                                                </Col>
                                            </Row>

                                            {/* 4. 字号 (保持不变) */}
                                            <Row style={{ marginBottom: 20 }} align="middle">
                                                <Col {...labelColProps} style={labelStyle}>{t('security.fontSize')}</Col>
                                                <Col {...wrapperColProps}>
                                                    <Slider min={12} max={100} value={wmConfig.fontSize} onChange={(v) => setWmConfig({ ...wmConfig, fontSize: v })} />
                                                </Col>
                                                <Col span={6} style={{ paddingLeft: 16 }}>
                                                    <div style={{ background: '#f5f5f5', borderRadius: 4, display: 'flex', alignItems: 'center' }}>
                                                        <Button type="text" size="small" onClick={() => setWmConfig({...wmConfig, fontSize: wmConfig.fontSize - 1})}>-</Button>
                                                        <InputNumber min={12} max={100} value={wmConfig.fontSize} bordered={false} style={{ width: 50, textAlign: 'center' }} controls={false} />
                                                        <Button type="text" size="small" onClick={() => setWmConfig({...wmConfig, fontSize: wmConfig.fontSize + 1})}>+</Button>
                                                    </div>
                                                </Col>
                                            </Row>

                                            {/* 5. 水印间距 (移除底部 Slider) */}
                                            <Row style={{ marginBottom: 0 }} align="middle">
                                                <Col {...labelColProps} style={labelStyle}>{t('security.watermarkSpacing')}</Col>
                                                <Col {...wrapperColProps}>
                                                    <Radio.Group defaultValue="sparse">
                                                        <Radio value="sparse">{t('security.sparse')}</Radio>
                                                        <Radio value="normal">{t('security.comfortable')}</Radio>
                                                        <Radio value="compact">{t('security.compact')}</Radio>
                                                    </Radio.Group>
                                                </Col>
                                            </Row>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
                    </Col>
                </Row>

             </div>
          </Panel>
        </Collapse>
      </Content>
      {/* 放置在 </Layout> 之前 */}
      <Modal 
        title={t('security.watermarkPreview')} 
        open={previewOpen} 
        onCancel={() => setPreviewOpen(false)} 
        footer={[<Button key="ok" type="primary" onClick={() => setPreviewOpen(false)}>{t('common.close')}</Button>]}
        width={800}
        bodyStyle={{ padding: 0 }}
      >
        <div style={{ height: 500, overflow: 'hidden', position: 'relative', background: '#f5f5f5' }}>
           <Watermark 
              content={['Admin User', '2024-12-25']} 
              rotate={-wmConfig.rotate} // Antd Watermark 旋转方向可能相反
              gap={[100, 100]} 
              font={{ color: wmColor, fontSize: wmConfig.fontSize }}
              zIndex={10}
           >
              <div style={{ height: 500, padding: 40, background: '#fff' }}>
                 <h3>{t('security.simulationBusinessPage')}</h3>
                 <p>{t('security.previewArea')}</p>
                 <div style={{ height: 20, background: '#eee', marginBottom: 10, width: '60%' }} />
                 <div style={{ height: 20, background: '#eee', marginBottom: 10, width: '80%' }} />
                 <div style={{ height: 20, background: '#eee', marginBottom: 10, width: '90%' }} />
                 <div style={{ height: 150, background: '#f0f2f5', marginTop: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>
                    {t('security.businessContentArea')}
                 </div>
              </div>
           </Watermark>
        </div>
      </Modal>
    </Layout>
  );
};

export default BehaviorControl;
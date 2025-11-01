import React from 'react';
import { Modal, Form, Input, InputNumber, Select } from 'antd';

const { Option } = Select;

export default function AddProductModal({ visible, onCancel, onAdd }) {
  const [form] = Form.useForm();

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      onAdd(values);
      form.resetFields();
    } catch (err) {
      // validation failed
    }
  };

  return (
    <Modal
      title="Add Product (local only)"
      open={visible}
      onOk={handleOk}
      onCancel={() => { form.resetFields(); onCancel(); }}
      okText="Add"
    >
      <Form form={form} layout="vertical">
        <Form.Item name="title" label="Title" rules={[{ required: true }]}>
          <Input placeholder="Product title" />
        </Form.Item>
        <Form.Item name="price" label="Price (USD)" rules={[{ required: true }]}>
          <InputNumber style={{ width: '100%' }} min={0} />
        </Form.Item>
        <Form.Item name="category" label="Category" rules={[{ required: true }]}>
          <Select>
            <Option value="electronics">electronics</Option>
            <Option value="jewelery">jewelery</Option>
            <Option value="men clothing">men clothing</Option>
            <Option value="women clothing">women clothing</Option>
          </Select>
        </Form.Item>
        <Form.Item name="image" label="Image URL">
          <Input placeholder="https://..." />
        </Form.Item>
        <Form.Item name="description" label="Description">
          <Input.TextArea rows={4} />
        </Form.Item>
      </Form>
    </Modal>
  );
}

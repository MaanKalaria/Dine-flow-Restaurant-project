import React, { useState } from "react";
import { Form, Input, Button, Select, DatePicker, message } from "antd";
import { UserOutlined, MailOutlined, PhoneOutlined } from "@ant-design/icons";

const { Option } = Select;

interface UserFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  dateOfBirth?: any;
}

interface UserFormProps {
  onSubmit?: (values: UserFormData) => void;
  initialValues?: Partial<UserFormData>;
}

const UserForm: React.FC<UserFormProps> = ({ onSubmit, initialValues }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: UserFormData) => {
    setLoading(true);
    try {
      if (onSubmit) {
        await onSubmit(values);
        message.success("User form submitted successfully!");
        form.resetFields();
      } else {
        console.log("Form values:", values);
        message.success("Form submitted!");
      }
    } catch (error) {
      message.error("Failed to submit form");
    } finally {
      setLoading(false);
    }
  };

  return (
    <page style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "80vh",
        }}>
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      initialValues={initialValues}
      style={{ maxWidth: 600 }}
    >
      <Form.Item
        label="First Name"
        name="firstName"
        rules={[{ required: true, message: "Please enter first name" }]}
      >
        <Input prefix={<UserOutlined />} placeholder="Enter first name" />
      </Form.Item>

      <Form.Item
        label="Last Name"
        name="lastName"
        rules={[{ required: true, message: "Please enter last name" }]}
      >
        <Input prefix={<UserOutlined />} placeholder="Enter last name" />
      </Form.Item>

      <Form.Item
        label="Role"
        name="role"
        rules={[{ required: true, message: "Please select a role" }]}
      >
        <Select placeholder="Select a role">
          <Option value="admin">Admin</Option>
          <Option value="manager">Manager</Option>
          <Option value="waiter">Waiter</Option>
          <Option value="chef">Chef</Option>
          <Option value="cashier">Cashier</Option>
        </Select>
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading} block>
          Submit
        </Button>
      </Form.Item>
    </Form>
    </page>
  );
};

export default UserForm;
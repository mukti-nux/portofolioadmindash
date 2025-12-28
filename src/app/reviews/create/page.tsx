"use client";

import { Create, useForm } from "@refinedev/antd";
import { Form, Input, InputNumber, DatePicker } from "antd";

export default function ReviewCreate() {
    const { formProps, saveButtonProps } = useForm({});

    return (
        <Create saveButtonProps={saveButtonProps}>
            <Form {...formProps} layout="vertical">
                <Form.Item
                    label={"Product ID"}
                    name={["product_id"]}
                    rules={[
                        {
                            required: true,
                        },
                    ]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    label={"User Name"}
                    name={["user_name"]}
                    rules={[
                        {
                            required: true,
                        },
                    ]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    label={"Rating"}
                    name={["rating"]}
                    rules={[
                        {
                            required: true,
                        },
                    ]}
                >
                    <InputNumber min={0} max={5} step={0.1} />
                </Form.Item>
                <Form.Item
                    label={"Comment"}
                    name={["comment"]}
                    rules={[
                        {
                            required: true,
                        },
                    ]}
                >
                    <Input.TextArea rows={4} />
                </Form.Item>
                <Form.Item
                    label={"Date"}
                    name={["date"]}
                >
                    <DatePicker style={{ width: '100%' }} />
                </Form.Item>
                <Form.Item
                    label={"Avatar URL"}
                    name={["avatar"]}
                >
                    <Input />
                </Form.Item>
            </Form>
        </Create>
    );
}

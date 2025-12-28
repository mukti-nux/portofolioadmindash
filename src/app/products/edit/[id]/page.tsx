"use client";

import { Edit, useForm } from "@refinedev/antd";
import { Form, Input, InputNumber } from "antd";

export default function ProductEdit() {
    const { formProps, saveButtonProps, queryResult } = useForm({});

    const productsData = queryResult?.data?.data;

    return (
        <Edit saveButtonProps={saveButtonProps}>
            <Form {...formProps} layout="vertical">
                <Form.Item
                    label={"Title"}
                    name={["title"]}
                    rules={[
                        {
                            required: true,
                        },
                    ]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    label={"Description"}
                    name={["description"]}
                    rules={[
                        {
                            required: true,
                        },
                    ]}
                >
                    <Input.TextArea rows={2} />
                </Form.Item>
                <Form.Item
                    label={"Detailed Description"}
                    name={["detailed_description"]}
                >
                    <Input.TextArea rows={4} />
                </Form.Item>
                <Form.Item
                    label={"Image URL"}
                    name={["image_url"]}
                    rules={[
                        {
                            required: true,
                        },
                    ]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    label={"Category"}
                    name={["category"]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    label={"Price"}
                    name={["price"]}
                    rules={[
                        {
                            required: true,
                        },
                    ]}
                >
                    <InputNumber style={{ width: '100%' }} />
                </Form.Item>
                <Form.Item
                    label={"Stock"}
                    name={["stock"]}
                >
                    <InputNumber style={{ width: '100%' }} />
                </Form.Item>
                <Form.Item
                    label={"Rating"}
                    name={["rating"]}
                >
                    <InputNumber step={0.1} min={0} max={5} style={{ width: '100%' }} />
                </Form.Item>
                <Form.Item
                    label={"Link External"}
                    name={["link"]}
                >
                    <Input />
                </Form.Item>
            </Form>
        </Edit>
    );
}

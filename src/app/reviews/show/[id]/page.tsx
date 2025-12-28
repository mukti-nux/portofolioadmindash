"use client";

import {
    DateField,
    MarkdownField,
    Show,
    TextField,
} from "@refinedev/antd";
import { useShow } from "@refinedev/core";
import { Typography, Avatar, Tag } from "antd";

const { Title } = Typography;

export default function ReviewShow() {
    const { queryResult } = useShow({});
    const { data, isLoading } = queryResult;

    const record = data?.data;

    return (
        <Show isLoading={isLoading}>
            <Title level={5}>{"ID"}</Title>
            <TextField value={record?.id} />

            <Title level={5} style={{ marginTop: '16px' }}>{"User Name"}</Title>
            <TextField value={record?.user_name} />

            <Title level={5} style={{ marginTop: '16px' }}>{"Avatar"}</Title>
            <Avatar src={record?.avatar} size={64} />

            <Title level={5} style={{ marginTop: '16px' }}>{"Product ID"}</Title>
            <TextField value={record?.product_id} />

            <Title level={5} style={{ marginTop: '16px' }}>{"Rating"}</Title>
            <Tag color="gold">{record?.rating} ★</Tag>

            <Title level={5} style={{ marginTop: '16px' }}>{"Comment"}</Title>
            <MarkdownField value={record?.comment} />

            <Title level={5} style={{ marginTop: '16px' }}>{"Date"}</Title>
            <DateField value={record?.date} />
        </Show>
    );
}

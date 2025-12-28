"use client";

import {
    DateField,
    MarkdownField,
    NumberField,
    Show,
    TextField,
} from "@refinedev/antd";
import { useShow } from "@refinedev/core";
import { Typography, Image, Tag } from "antd";

const { Title } = Typography;

export default function ProductShow() {
    const { queryResult } = useShow({});
    const { data, isLoading } = queryResult;

    const record = data?.data;

    return (
        <Show isLoading={isLoading}>
            <Title level={5}>{"ID"}</Title>
            <TextField value={record?.id} />

            <Title level={5} style={{ marginTop: '16px' }}>{"Title"}</Title>
            <TextField value={record?.title} />

            <Title level={5} style={{ marginTop: '16px' }}>{"Image"}</Title>
            <Image src={record?.image_url} width={200} style={{ borderRadius: 8 }} alt={record?.title} />

            <Title level={5} style={{ marginTop: '16px' }}>{"Description"}</Title>
            <MarkdownField value={record?.description} />

            <Title level={5} style={{ marginTop: '16px' }}>{"Detailed Description"}</Title>
            <MarkdownField value={record?.detailed_description} />

            <Title level={5} style={{ marginTop: '16px' }}>{"Category"}</Title>
            <Tag color="blue">{record?.category}</Tag>

            <Title level={5} style={{ marginTop: '16px' }}>{"Price"}</Title>
            <TextField value={`Rp ${new Intl.NumberFormat('id-ID').format(record?.price)}`} />

            <Title level={5} style={{ marginTop: '16px' }}>{"Stock"}</Title>
            <NumberField value={record?.stock ?? 0} />

            <Title level={5} style={{ marginTop: '16px' }}>{"Rating"}</Title>
            <Tag color="gold">{record?.rating} ★</Tag>

            <Title level={5} style={{ marginTop: '16px' }}>{"External Link"}</Title>
            <TextField value={record?.link} />
        </Show>
    );
}

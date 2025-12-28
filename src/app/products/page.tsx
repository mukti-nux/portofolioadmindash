"use client";

import {
    DateField,
    DeleteButton,
    EditButton,
    List,
    MarkdownField,
    ShowButton,
    useTable,
} from "@refinedev/antd";
import { type BaseRecord } from "@refinedev/core";
import { Image, Space, Table, Tag } from "antd";

export default function ProductList() {
    const { tableProps } = useTable({
        syncWithLocation: true,
    });

    return (
        <List>
            <Table {...tableProps} rowKey="id">
                <Table.Column dataIndex="id" title={"ID"} />
                <Table.Column dataIndex="title" title={"Title"} />
                <Table.Column
                    dataIndex="image_url"
                    title={"Image"}
                    render={(value) => (
                        <Image src={value} alt="Product" width={64} height={64} style={{ borderRadius: 4, objectFit: 'cover' }} />
                    )}
                />
                <Table.Column dataIndex="category" title={"Category"} />
                <Table.Column
                    dataIndex="price"
                    title={"Price"}
                    render={(value) => (
                        <span>Rp {new Intl.NumberFormat('id-ID').format(value)}</span>
                    )}
                />
                <Table.Column dataIndex="stock" title={"Stock"} />
                <Table.Column
                    dataIndex="rating"
                    title={"Rating"}
                    render={(value) => (
                        <Tag color="gold">{value} ★</Tag>
                    )}
                />
                <Table.Column
                    title={"Actions"}
                    dataIndex="actions"
                    render={(_, record: BaseRecord) => (
                        <Space>
                            <EditButton hideText size="small" recordItemId={record.id} />
                            <ShowButton hideText size="small" recordItemId={record.id} />
                            <DeleteButton hideText size="small" recordItemId={record.id} />
                        </Space>
                    )}
                />
            </Table>
        </List>
    );
}

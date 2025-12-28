"use client";

import {
    DateField,
    DeleteButton,
    EditButton,
    List,
    ShowButton,
    useTable,
} from "@refinedev/antd";
import { type BaseRecord } from "@refinedev/core";
import { Avatar, Space, Table, Tag } from "antd";

export default function ReviewList() {
    const { tableProps } = useTable({
        syncWithLocation: true,
    });

    return (
        <List>
            <Table {...tableProps} rowKey="id">
                <Table.Column dataIndex="id" title={"ID"} />
                <Table.Column
                    dataIndex="avatar"
                    title={"Avatar"}
                    render={(value) => (
                        <Avatar src={value} />
                    )}
                />
                <Table.Column dataIndex="user_name" title={"User Name"} />
                <Table.Column dataIndex="product_id" title={"Product ID"} />
                <Table.Column
                    dataIndex="rating"
                    title={"Rating"}
                    render={(value) => (
                        <Tag color="gold">{value} ★</Tag>
                    )}
                />
                <Table.Column dataIndex="comment" title={"Comment"} ellipsis />
                <Table.Column
                    dataIndex="date"
                    title={"Date"}
                    render={(value) => (
                        <DateField value={value} />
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

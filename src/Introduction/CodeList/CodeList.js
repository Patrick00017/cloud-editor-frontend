import {LikeOutlined, MessageOutlined, PythonOutlined, QuestionCircleOutlined, StarOutlined} from '@ant-design/icons';
import React, {useEffect} from 'react';
import {Avatar, Divider, FloatButton, List, Skeleton, Space} from 'antd';
import InfiniteScroll from 'react-infinite-scroll-component';
import axios from "axios";
import {constants} from "../../utils/constant";
import {getCodeList} from "../../Requests";
import {Link, useNavigate} from "react-router-dom";
import { Typography } from 'antd';
import { Tree } from 'antd';
const { Title } = Typography;
const { DirectoryTree } = Tree;

const treeData = [
    {
        title: 'src',
        key: '0-0',
        children: [
            {
                title: 'hello3.py',
                key: '0-0-0',
                isLeaf: true,
            },
        ],
    },
];

const CodeList = ({onFileSelect}) => {
    const [tree, setTree] = React.useState([
        {
            title: 'src',
            key: '0-0',
            children: [
                {
                    title: 'hello3.py',
                    key: '0-0-0',
                    isLeaf: true,
                },
            ],
        },
    ]);
    const navigate = useNavigate();
    const [loading, setLoading] = React.useState(false);
    const [data, setData] = React.useState([]);

    const loadMoreData = () => {
        const params = {}
        if (loading) {
            return;
        }
        setLoading(false);
    }

    const onSelect = (keys, info) => {
        console.log('Trigger Select', keys, info);
        console.log(info.node)
        navigate(`/editor/${info.node.key}/${info.node.title}`)
    };
    const onExpand = (keys, info) => {
        console.log('Trigger Expand', keys, info);
    };

    useEffect(() => {
        console.log("codelist")
    }, []);

    return (
        <div
            id="scrollableDiv"
            className={"h-full w-full"}
        >
            <DirectoryTree
                multiple
                defaultExpandAll
                onSelect={onSelect}
                onExpand={onExpand}
                treeData={[tree]}
            />
        </div>
    )
}

export default CodeList;
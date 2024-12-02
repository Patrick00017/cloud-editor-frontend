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

// const treeData = [
//     {
//         title: 'parent 0',
//         key: '0-0',
//         children: [
//             {
//                 title: 'leaf 0-0',
//                 key: '0-0-0',
//                 isLeaf: true,
//             },
//             {
//                 title: 'leaf 0-1',
//                 key: '0-0-1',
//                 isLeaf: true,
//             },
//         ],
//     },
//     {
//         title: 'parent 1',
//         key: '0-1',
//         children: [
//             {
//                 title: 'leaf 1-0',
//                 key: '0-1-0',
//                 isLeaf: true,
//             },
//             {
//                 title: 'leaf 1-1',
//                 key: '0-1-1',
//                 isLeaf: true,
//             },
//         ],
//     },
// ];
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
        // console.log(keys.length)
        // console.log(keys[0].split("-").length)
        // if(keys.length === 1 && keys[0].split("-").length === 3) {
        //     onFileSelect(keys, info);
        // }
        console.log(info.node)
        navigate(`/editor/${info.node.key}/${info.node.title}`)
    };
    const onExpand = (keys, info) => {
        console.log('Trigger Expand', keys, info);
    };

    useEffect(() => {
        console.log("codelist")
        // loadMoreData();

        // getCodeList({userid: 1}, (response)=>{
        //     console.log(response)
        //     let l = []
        //     // setData(response.data.list)
        //     const resList = response.data.list.map((item)=>{
        //         l.push({
        //             title: item.filename + '.py',
        //             key: item.id,
        //             path: item.path,
        //             isLeaf: true,
        //         })
        //     })
        //     setTree({
        //         ...tree,
        //         children: l
        //     })
        // })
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
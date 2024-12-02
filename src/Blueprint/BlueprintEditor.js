import React, { useEffect, useState } from 'react'
import { NodeEditor } from "flume";
import FlumeConfig from "./FlumeConfig";
import { runID } from "./FlumeConfig";
import CodeEditorTabs from "../CodeEditor/CodeEditorTabs";
import OutputWindow from "../CodeEditor/OutputWindow";
import CustomInput from "../CodeEditor/CustomInput";
import { classnames } from "../utils/general";
import OutputDetails from "../CodeEditor/OutputDetails";
import { Modal, Select, FloatButton, Breadcrumb, Menu, Input, Button, Space, notification } from "antd";
import MnistClassificationResult from "./MnistClassificationResult";
import {
    AppstoreOutlined,
    CaretRightOutlined, FileOutlined,
    MailOutlined,
    PlayCircleOutlined, RedoOutlined,
    SettingOutlined,
    LineChartOutlined,
} from "@ant-design/icons";
import { useParams } from "react-router-dom";
import Result from "../Result/Result";
import ModelList from "../Introduction/Models/ModelList";
import { runBP } from "../Requests";
import Toolbar from "@mui/material/Toolbar";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";
import ListItemText from "@mui/material/ListItemText";
import CssBaseline from "@mui/material/CssBaseline";
import AppBar from "@mui/material/AppBar";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import RunBPEmptyContainer from "./RunBPEmptyContainer";
import ResultLanding from '../Result/ResultLanding';
import {request_model_predict, request_model_train} from "../Requests";
import {useRootEngine} from "flume";
import engine from "../Blueprint/FlumeEngine";

const drawerWidth = 240;

const buttonStyle = {
    color: 'white'
}

const default_nodes = [{
    type: "cls_model_train",
    x: -100,
    y: -100
}]

// 菜单项
const menuItems = [
    {
        label: '文件',
        key: 'file',
        icon: <FileOutlined />,
        children: [
            {
                label: '新建',
                key: 'create',
            },
            {
                label: '打开',
                key: 'open',
            },
            {
                label: '保存',
                key: 'save',
            },
            {
                label: '另存为',
                key: 'saveAs',
            },
        ]
    },
    {
        label: '编辑',
        key: 'edit',
        icon: <AppstoreOutlined />,
        disabled: true,
    },
    {
        label: '帮助',
        key: 'help'
    },
    {
        label: (
            <a href="https://ant.design" target="_blank" rel="noopener noreferrer">
                关于
            </a>
        ),
        key: 'about',
    },
];

const BlueprintEditor = (props) => {
    const { window } = props;
    let params = useParams();
    /**
     * 指向蓝图编辑器组件的指针
     * @type {React.MutableRefObject<undefined>}
     */
    const nodeEditor = React.useRef()
    /**
     * 从蓝图组件中获取的节点信息, 不带有root,也就是说不可直接运行
     * @type {React.ComponentState}
     */
    const [nodes, setNodes] = useState(default_nodes)
    /**
     * 在nodes状态之上，添加了root，可直接运行并且用于向服务器上传
     */
    const [logicNodes, setLogicNodes] = useState({})
    // 用于刷新蓝图组件
    const [key, setkey] = useState((new Date()).toISOString())
    // const [isResultModalOpen, setIsResultModalOpen] = useState(false);
    // 当前蓝图文件名
    const [filename, setfilename] = React.useState(params.filename);
    const [isFilenameEdit, setIsFilenameEdit] = React.useState(false);
    // 新建modal
    const [showCreate, setShowCreate] = React.useState(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isModelTemplateModalOpen, setIsModelTemplateModalOpen] = useState(false);
    const [drawerOpen, setDrawerOpen] = React.useState(false);
    const [resultDrawerOpen, setResultDrawerOpen] = useState(false);
    const [api, contextHolder] = notification.useNotification();
    // run node
    const {
        model_name,
        dataset,
        batch_size,
        optimizer,
        epoch,
        image_url,
        lr,
    } = useRootEngine(logicNodes, engine, {})
    const openNotification = (str) => {
        api.open({
            message: '通知',
            description: str,
            duration: 4.5,
        });
    };

    const showResultDrawer = () => {
        setResultDrawerOpen(true);
    };
    const onResultDrawerClose = () => {
        setResultDrawerOpen(false);
    };

    const handleDrawerClose = () => {
        setDrawerOpen(false);
    };

    const handleDrawerToggle = () => {
        setDrawerOpen(!drawerOpen);
    };


    useEffect(() => {
        // handleRootNodeChange(params.nodetype)
    }, [])

    const randomString = (e) => {
        e = e || 32;
        let t = "ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678",
            a = t.length,
            n = "";
        for (let i = 0; i < e; i++) n += t.charAt(Math.floor(Math.random() * a));
        return n
    }

    const addNode = (type) => {
        console.log('addnode')
        let presentNodes = nodeEditor.current.getNodes()
        let id = randomString(10)
        switch (type) {
            case 'Number':
                presentNodes[id] = {
                    "x": -Math.random() * 200,
                    "y": -Math.random() * 200,
                    "type": "number",
                    "width": 160,
                    "connections": {
                        "inputs": {},
                        "outputs": {}
                    },
                    "inputData": {
                        "number": {
                            "number": 0
                        }
                    },
                    "id": id
                }
                break
            case 'String':
                presentNodes[id] = {
                    "x": -Math.random() * 200,
                    "y": -Math.random() * 200,
                    "type": "string",
                    "width": 140,
                    "connections": {
                        "inputs": {},
                        "outputs": {}
                    },
                    "inputData": {
                        "string": {
                            "string": ""
                        }
                    },
                    "id": id
                }
                break
            case 'Boolean':
                presentNodes[id] = {
                    "x": -Math.random() * 200,
                    "y": -Math.random() * 200,
                    "type": "boolean",
                    "width": 140,
                    "connections": {
                        "inputs": {},
                        "outputs": {}
                    },
                    "inputData": {
                        "boolean": { // port type
                            "boolean": true // port -> controls name
                        }
                    },
                    "id": id
                }
                break
            case 'NumberAdd':
                presentNodes[id] = {
                    "x": -Math.random() * 200,
                    "y": -Math.random() * 200,
                    "type": "numberAdd",
                    "width": 140,
                    "connections": {
                        "inputs": {},
                        "outputs": {}
                    },
                    "inputData": {},
                    "id": id
                }
                break
            case 'CNN':
                presentNodes[id] = {
                    "x": -Math.random() * 200,
                    "y": -Math.random() * 200,
                    "type": "cnn2d",
                    "width": 200,
                    "connections": {
                        "inputs": {},
                        "outputs": {}
                    },
                    "inputData": {
                        // "boolean": {
                        //     "boolean": false
                        // }
                    },
                    "id": id
                }
                break
            default:
                break
        }
        setLogicNodes(presentNodes)
        setkey((new Date()).toISOString())
    }

    // 是否显示运行结果弹窗 result modal
    const showResultModal = () => {
        // setIsResultModalOpen(true);
    };
    const showModelTemplateModal = () => {
        setIsModelTemplateModalOpen(true);
    };
    const handleOk = () => {
        // setIsResultModalOpen(false);
        setIsCreateModalOpen(false);
        setIsModelTemplateModalOpen(false);
    };
    const handleCancel = () => {
        // setIsResultModalOpen(false);
        setIsCreateModalOpen(false);
        setIsModelTemplateModalOpen(false);
    };
    // 是否显示运行结果弹窗 result modal
    const showCreateModal = () => {
        // setIsResultModalOpen(true);
    };
    const handleCreateModalOk = () => {
        // setIsResultModalOpen(false);
        setIsCreateModalOpen(false);
    };


    // 用于模版切换
    const handleRootNodeChange = (value) => {
        switch (value) {
            case 'cnn':
                setNodes(default_nodes)
                break;
            default:
                setNodes(default_nodes)
        }
        setLogicNodes({})
        setkey((new Date()).toISOString())
    };
    // 当侧边菜单按钮被点击后快捷添加蓝图节点
    const onAddButtonClick = (type) => {
        console.log('onAddButtonClick')
        let tmp = nodes
        tmp.push({
            type: type,
            x: -Math.random() * 200,
            y: -Math.random() * 200
        })
        setNodes(tmp)
        setkey((new Date()).toISOString())
    }

    // 完成运行到此节点功能，用于设置root节点
    const setRootNode = (nodes) => {
        console.log('setRootNode');
        for (let i in nodes) {
            const inode = nodes[i]
            for (let j in nodes[i]) {
                const jnode = inode[j]
                if (j === 'inputData') {
                    if ('run' in jnode) {
                        if (jnode['run']['runID'] && jnode['run']['runID'] === runID) {
                            inode['root'] = true
                            return
                        }
                    }
                }
            }
        }
    }

    // 向服务器上传节点
    const saveNodes = (bpName) => {
        const nodes = nodeEditor.current.getNodes()
        // console.log(nodes)
        setRootNode(nodes)
        setLogicNodes(nodes)
        setkey((new Date()).toISOString())
        console.log(nodes)
        // upload to server
        // fetch("url", {
        //     method: 'POST',
        //     body: JSON.stringify({
        //         bpName,
        //         nodes
        //     }),
        //     headers: {
        //         "Content-Type": "application/json; charset=UTF-8"
        //     },
        // })
        //     .then(res => res.json())
        //     .then(data => {
        //         // todo: toast...
        //         console.log(data)
        //     })
    }
    // 从服务器下载节点
    const downloadNodes = (bpName) => {
        fetch("url?bpName=" + bpName, {
            method: 'GET',
        })
            .then(res => res.json())
            .then(data => {
                // todo: toast...
                console.log(data)
            })
    }

    const runNodes = () => {
        const nodes = nodeEditor.current.getNodes()
        // Do whatever you want with the nodes
        // console.log(nodes)
        // setNodes(nodes)
        console.log(nodes)
        setRootNode(nodes) // set logic nodes both time
        setLogicNodes(nodes)
        setkey((new Date()).toISOString())
        
    }

    const refreshNodes = () => {
        const nodes = nodeEditor.current.getNodes()
        setRootNode(nodes)
        setkey((new Date()).toISOString())
    }

    const onMenuClick = (e) => {
        console.log('click ', e);
        // setCurrent(e.key);
        const menuKey = e.key;
        switch (menuKey) {
            case "create":
                // todo: check is file exist
                console.log('create')
                setfilename("default");
                handleRootNodeChange('cnn');
                // todo: 切换rootselectui
                break;
            case "open":
                console.log('open')
                showModelTemplateModal()
                break;
            case "save":
                console.log('save')
                saveNodes(filename);
                break;
            case "saveAs":
                console.log('saveAs')
                // todo: modal input
                // saveNodes(newfilename)
                break;
            default:
                break;
        }
    };

    const editFilename = () => {
        const modal = Modal.confirm();
        modal.update({
            title: '编辑',
            okText: '保存',//默认为确认
            cancelText: '关闭',//默认为取消
            destroyOnClose: true,
            //默认false。默认关闭后状态不会自动清空, 如果希望每次打开都是新内容需要设置true
            content: (
                <div>
                    //Modal内其他组件
                </div>
            ),
            onOk() {
                //调用点击确定时回调的方法
            },
            onCancel() {
                //点击取消/遮罩层的时候回调的方法
                modal.destroy();//这是调用Modal.confirm()后返回的引用，可以通过该引用更新和关闭弹窗
            },
        });
    }

    const drawer = (
        <div>
            <Divider />
            <List>
                {['Number', 'String', 'Boolean'].map((text, index) => (
                    <ListItem key={text} disablePadding>
                        <ListItemButton onClick={(e) => addNode(text)}>
                            <ListItemIcon>
                                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                            </ListItemIcon>
                            <ListItemText primary={text} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
            <Divider />
            <List>
                {['NumberAdd'].map((text, index) => (
                    <ListItem key={text} disablePadding>
                        <ListItemButton onClick={(e) => addNode(text)}>
                            <ListItemIcon>
                                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                            </ListItemIcon>
                            <ListItemText primary={text} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
            <Divider />
            <List>
                {['CNN', 'SVM', 'ResNet', 'NeRF', 'RCNN', 'FasterRCNN'].map((text, index) => (
                    <ListItem key={text} disablePadding>
                        <ListItemButton onClick={(e) => addNode(text)}>
                            <ListItemIcon>
                                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                            </ListItemIcon>
                            <ListItemText primary={text} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </div>
    );
    const container = window !== undefined ? () => window().document.body : undefined;

    return (
        <div className="w-screen h-screen">
            {/*<Menu theme={"dark"} onClick={onMenuClick} mode="horizontal" items={menuItems}/>*/}
            <Box sx={{ display: 'flex' }}>
                <CssBaseline />
                <AppBar
                    position="fixed"
                >
                    <Toolbar>
                        <IconButton
                            color="inherit"
                            aria-label="open drawer"
                            edge="start"
                            onClick={handleDrawerToggle}
                        >
                            <MenuIcon />
                        </IconButton>
                        <Button type="primary" icon={<LineChartOutlined />} onClick={showResultDrawer}>
                            结果
                        </Button>
                        <div
                            className="flex flex-row justify-center items-center gap-4 w-screen text-white font-bold py-1">
                            <p>文件名:</p>
                            <Input style={{ width: '30%', textAlign: 'center' }} value={filename} onChange={(e) => {
                                setfilename(e.target.value)
                                console.log(e.target.value)
                            }} />
                        </div>
                    </Toolbar>
                </AppBar>
                <Box
                    component="nav"
                    aria-label="mailbox folders"
                >
                    {/* The implementation can be swapped with js to avoid SEO duplication of links. */}
                    <Drawer
                        container={container}
                        variant="temporary"
                        open={drawerOpen}
                        onClose={handleDrawerClose}
                    >
                        {drawer}
                    </Drawer>
                </Box>
                <Box
                    component="main"
                    sx={{ flexGrow: 1, p: 0, width: { sm: `calc(100% - ${drawerWidth}px)` }, height: '100vh' }}
                >
                    {/*<Toolbar/>*/}
                    <div className="flex flex-col justify-start items-end h-full w-full">
                        <style type="text/css">
                            {`
          [data-flume-node-type="cnn2d"] {
            background: linear-gradient(to top, #4e2020 0%, #20204e 100%);
            border: 1px solid rgba(255,255,255,.5);
            color: #fff;
          }
          [data-flume-node-type="cnn2d"] [data-flume-component="node-header"] {
            background: none;
          }
          [data-flume-node-type="numberAdd"] {
            background: linear-gradient(to bottom, #0FC2C0 0%, #023535 100%);
            border: 1px solid rgba(255,255,255,.5);
            color: #fff;
          }
          [data-flume-node-type="numberAdd"] [data-flume-component="node-header"] {
            background: none;
          }
          // [data-flume-node-type="number"],
          // [data-flume-node-type="boolean"],
          // [data-flume-node-type="string"]
          //  {
          //   background: linear-gradient(to bottom, #ffffff 0%, #111111 100%);
          //   border: 1px solid rgba(255,255,255,.5);
          //   color: #fff;
          // }
          // [data-flume-node-type="number"],
          // [data-flume-node-type="boolean"],
          // [data-flume-node-type="string"] [data-flume-component="node-header"] {
          //   background: none;
          // }
        `}
                        </style>
                        <NodeEditor
                            ref={nodeEditor}
                            key={key}
                            nodeTypes={FlumeConfig.nodeTypes}
                            portTypes={FlumeConfig.portTypes}
                            defaultNodes={nodes}
                            nodes={logicNodes}
                        />
                    </div>
                    <FloatButton icon={<CaretRightOutlined />} type="primary" onClick={runNodes} style={{ right: 24 }} />

                    <Modal
                        title="打开"
                        open={isModelTemplateModalOpen}
                        onOk={handleOk}
                        onCancel={handleCancel}
                        centered={true}
                        width={2000}
                        height={600}
                        footer={null}
                    >
                        <ModelList />
                    </Modal>
                </Box>
            </Box>
            <Box>
                {/* <Button type="primary" onClick={showResultDrawer}>
                    Open Result Drawer
                </Button> */}
                <Drawer title="ResultDrawer"
                    onClose={onResultDrawerClose}
                    open={resultDrawerOpen}
                    placement="right"
                    extra={
                        <Space>
                            <Button type="primary" onClick={onResultDrawerClose}>
                                OK
                            </Button>
                        </Space>
                    }
                >
                    <ResultLanding />
                </Drawer>
            </Box>

            {/* right drawer for results */}
            <RunBPEmptyContainer nodes={logicNodes} window={window} key={key} />
        </div>
    )
}

export default BlueprintEditor;
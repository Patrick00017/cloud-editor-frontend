import React, { useEffect, useState } from "react";
import { NodeEditor } from "flume";
import FlumeConfig from "./FlumeConfig";
import { runID } from "./FlumeConfig";
import CodeEditorTabs from "../CodeEditor/CodeEditorTabs";
import OutputWindow from "../CodeEditor/OutputWindow";
import CustomInput from "../CodeEditor/CustomInput";
import { classnames } from "../utils/general";
import OutputDetails from "../CodeEditor/OutputDetails";
import {
    Modal,
    Select,
    FloatButton,
    Breadcrumb,
    Menu,
    Input,
    Button,
    Space,
    notification,
    Flex,
} from "antd";
import MnistClassificationResult from "./MnistClassificationResult";
import {
    AppstoreOutlined,
    CaretRightOutlined,
    FileOutlined,
    MailOutlined,
    PlayCircleOutlined,
    RedoOutlined,
    SettingOutlined,
    LineChartOutlined,
} from "@ant-design/icons";
import { useParams } from "react-router-dom";
import Result from "../Result/Result";
import ModelList from "../Introduction/Models/ModelList";
import { getModelList, getModelStatusList, removeTrainedModel, renameTrainedModel, runBP } from "../Requests";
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
import ResultLanding from "../Result/ResultLanding";
import { request_model_predict, request_model_train } from "../Requests";
import { useRootEngine } from "flume";
import engine from "../Blueprint/FlumeEngine";

const drawerWidth = 240;

const buttonStyle = {
    color: "white",
};

const default_nodes = [
    {
        type: "model_predict",
        x: -100,
        y: -100,
    },
];

const BlueprintEditor = (props) => {
    const { window } = props;
    /**
     * 指向蓝图编辑器组件的指针
     * @type {React.MutableRefObject<undefined>}
     */
    const nodeEditor = React.useRef();
    /**
     * 从蓝图组件中获取的节点信息, 不带有root,也就是说不可直接运行
     * @type {React.ComponentState}
     */
    const [nodes, setNodes] = useState(default_nodes);
    /**
     * 在nodes状态之上，添加了root，可直接运行并且用于向服务器上传
     */
    const [logicNodes, setLogicNodes] = useState({});
    // 用于刷新蓝图组件
    const [key, setkey] = useState(new Date().toISOString());
    // 新建modal
    const [isModelStatusModalOpen, setIsModelStatusModalOpen] = useState(
        false
    );
    const [isTrainedModelModalOpen, setIsTrainedModelModalOpen] = useState(
        false
    );
    const [isInputModalOpen, setIsInputModalOpen] = useState(
        false
    );
    const [drawerOpen, setDrawerOpen] = React.useState(false);
    const [resultDrawerOpen, setResultDrawerOpen] = useState(false);
    const [api, contextHolder] = notification.useNotification();
    const [trainedWeightList, setTrainedWeightList] = useState([]);
    const [weightStatusList, setWeightStatusList] = useState([]);

    const [path, setPath] = useState("default");
    const [newname, setnewname] = useState("default");

    const showResultDrawer = () => {
        console.log(resultDrawerOpen);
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
        // fetch trained weights
        getModelList(null, (res) => {
            console.log(res.data);
            if (res.data["code"] === 200) {
                setTrainedWeightList(res.data["weights"]);
            } else {
                console.log("request error");
            }
        });
        getModelStatusList(null, (res) => {
            console.log(res.data);
            if (res.data["code"] === 200) {
                setWeightStatusList(res.data["weights"]);
            } else {
                console.log("request error");
            }
        })
    }, []);

    const randomString = (e) => {
        e = e || 32;
        let t = "ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678",
            a = t.length,
            n = "";
        for (let i = 0; i < e; i++) n += t.charAt(Math.floor(Math.random() * a));
        return n;
    };

    const addPredictNode = (weight) => {
        console.log("add predict node");
        let presentNodes = nodeEditor.current.getNodes();
        let id = randomString(10);
        presentNodes[id] = {
            x: -Math.random() * 200,
            y: -Math.random() * 200,
            type: "string",
            width: 300,
            connections: {
                inputs: {},
                outputs: {},
            },
            inputData: {
                string: {
                    string: weight,
                },
            },
            id: id,
        };
        setLogicNodes(presentNodes);
        console.log(presentNodes);

        setkey(new Date().toISOString());
    };

    const addNode = (type) => {
        console.log("addnode");
        let presentNodes = nodeEditor.current.getNodes();
        let id = randomString(10);
        switch (type) {
            case "Number":
                presentNodes[id] = {
                    x: -Math.random() * 200,
                    y: -Math.random() * 200,
                    type: "number",
                    width: 160,
                    connections: {
                        inputs: {},
                        outputs: {},
                    },
                    inputData: {
                        number: {
                            number: 0,
                        },
                    },
                    id: id,
                };
                break;
            case "String":
                presentNodes[id] = {
                    x: -Math.random() * 200,
                    y: -Math.random() * 200,
                    type: "string",
                    width: 140,
                    connections: {
                        inputs: {},
                        outputs: {},
                    },
                    inputData: {
                        string: {
                            string: "",
                        },
                    },
                    id: id,
                };
                break;
            case "Boolean":
                presentNodes[id] = {
                    x: -Math.random() * 200,
                    y: -Math.random() * 200,
                    type: "boolean",
                    width: 140,
                    connections: {
                        inputs: {},
                        outputs: {},
                    },
                    inputData: {
                        boolean: {
                            // port type
                            boolean: true, // port -> controls name
                        },
                    },
                    id: id,
                };
                break;
            case "NumberAdd":
                presentNodes[id] = {
                    x: -Math.random() * 200,
                    y: -Math.random() * 200,
                    type: "numberAdd",
                    width: 140,
                    connections: {
                        inputs: {},
                        outputs: {},
                    },
                    inputData: {},
                    id: id,
                };
                break;
            case "CNN":
                presentNodes[id] = {
                    x: -Math.random() * 200,
                    y: -Math.random() * 200,
                    type: "cnn2d",
                    width: 200,
                    connections: {
                        inputs: {},
                        outputs: {},
                    },
                    inputData: {
                        // "boolean": {
                        //     "boolean": false
                        // }
                    },
                    id: id,
                };
                break;
            default:
                break;
        }
        setLogicNodes(presentNodes);
        setkey(new Date().toISOString());
    };
    const handleOk = () => {
        setIsModelStatusModalOpen(false);
    };
    const handleCancel = () => {
        setIsModelStatusModalOpen(false);
    };
    const handleTrainedWeightModalOk = () => {
        setIsTrainedModelModalOpen(false);
    };
    const handleTrainedWeightModalCancel = () => {
        setIsTrainedModelModalOpen(false);
    };
    const handleInputModalOk = () => {
        setIsInputModalOpen(false);
    };
    const handleInputModalCancel = () => {
        setIsInputModalOpen(false);
    };


    // 用于模版切换
    const handleRootNodeChange = (value) => {
        switch (value) {
            case "cnn":
                setNodes(default_nodes);
                break;
            default:
                setNodes(default_nodes);
        }
        setLogicNodes({});
        setkey(new Date().toISOString());
    };
    // 当侧边菜单按钮被点击后快捷添加蓝图节点
    const onAddButtonClick = (type) => {
        console.log("onAddButtonClick");
        let tmp = nodes;
        tmp.push({
            type: type,
            x: -Math.random() * 200,
            y: -Math.random() * 200,
        });
        setNodes(tmp);
        setkey(new Date().toISOString());
    };

    // 完成运行到此节点功能，用于设置root节点
    const setRootNode = (nodes) => {
        console.log("setRootNode");
        for (let i in nodes) {
            const inode = nodes[i];
            for (let j in nodes[i]) {
                const jnode = inode[j];
                if (j === "inputData") {
                    if ("run" in jnode) {
                        if (jnode["run"]["runID"] && jnode["run"]["runID"] === runID) {
                            inode["root"] = true;
                            return;
                        }
                    }
                }
            }
        }
    };

    // use to trigger result component
    const runNodes = () => {
        const nodes = nodeEditor.current.getNodes();
        // Do whatever you want with the nodes
        // console.log(nodes)
        // setNodes(nodes)
        console.log(nodes);
        setRootNode(nodes); // set logic nodes both time
        setLogicNodes(nodes);
        setkey(new Date().toISOString());
    };

    const refreshNodes = () => {
        const nodes = nodeEditor.current.getNodes();
        setRootNode(nodes);
        setkey(new Date().toISOString());
    };

    const showWeightStatusModal = () => {
        console.log(isModelStatusModalOpen);
        setIsModelStatusModalOpen(true);
        getModelStatusList(null, (res) => {
            console.log(res.data);
            if (res.data["code"] === 200) {
                setWeightStatusList(res.data["weights"]);
                // setIsModelStatusModalOpen(true);
            } else {
                console.log("request error");
            }
        })
    }

    const showTrainedWeightModal = () => {
        console.log(isTrainedModelModalOpen);
        setIsTrainedModelModalOpen(true)
        getModelList(null, (res) => {
            console.log(res.data);
            if (res.data["code"] === 200) {
                setTrainedWeightList(res.data["weights"]);
                // setIsTrainedModelModalOpen(true)
            } else {
                console.log("request error");
            }
        })
    }

    const drawer = (
        <div>
            <Divider />
            <List>
                {["Number", "String", "Boolean"].map((text, index) => (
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
                {["NumberAdd"].map((text, index) => (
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
                {trainedWeightList.map((model, index) => (
                    <ListItem key={model["weight_path"]} disablePadding>
                        <ListItemButton
                            onClick={(e) => {
                                addPredictNode(model["weight_path"])
                            }}
                        >
                            <ListItemIcon>
                                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                            </ListItemIcon>
                            <Flex vertical>
                                <ListItemText primary={model["weight_path"]} />
                                <ListItemText secondary={model["task"]} />
                            </Flex>
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </div>
    );
    const container =
        window !== undefined ? () => window().document.body : undefined;

    return (
        <div className="w-screen h-screen">
            {/*<Menu theme={"dark"} onClick={onMenuClick} mode="horizontal" items={menuItems}/>*/}
            <Box sx={{ display: "flex" }}>
                <CssBaseline />
                <AppBar position="fixed">
                    <Toolbar>
                        <IconButton
                            color="inherit"
                            aria-label="open drawer"
                            edge="start"
                            onClick={handleDrawerToggle}
                        >
                            <MenuIcon />
                        </IconButton>
                        <Button
                            type="text"
                            icon={<LineChartOutlined />}
                            onClick={showResultDrawer}
                        >
                            结果
                        </Button>
                        <Button
                            type="text"
                            icon={<LineChartOutlined />}
                            onClick={showWeightStatusModal}
                        >
                            训练状态
                        </Button>
                        <Button
                            type="text"
                            icon={<LineChartOutlined />}
                            onClick={showTrainedWeightModal}
                        >
                            已训练模型
                        </Button>
                    </Toolbar>
                </AppBar>
                <Box component="nav" aria-label="mailbox folders">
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
                    sx={{
                        flexGrow: 1,
                        p: 0,
                        width: { sm: `calc(100% - ${drawerWidth}px)` },
                        height: "100vh",
                    }}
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
                    <FloatButton
                        icon={<CaretRightOutlined />}
                        type="primary"
                        onClick={runNodes}
                        style={{ right: 24 }}
                    />

                    <Modal
                        title="训练状态"
                        open={isModelStatusModalOpen}
                        onOk={handleOk}
                        onCancel={handleCancel}
                        centered={true}
                        width={2000}
                        height={600}
                        footer={null}
                    >
                        <List>
                            {weightStatusList.map((model, index) => (
                                <ListItem key={model["weight_path"]} disablePadding>
                                    <ListItemButton
                                        onClick={(e) => {
                                            // addPredictNode(model["weight_path"])
                                        }}
                                    >
                                        <ListItemIcon>
                                            {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                                        </ListItemIcon>
                                        <Flex gap="large" horizontal>
                                            <ListItemText primary={model["weight_path"]} />
                                            <ListItemText secondary={model["task"]} />
                                            <ListItemText secondary={model["status"]} />
                                            <Flex gap="middle" vertical>
                                                <Button
                                                    type="primary"
                                                    icon={<LineChartOutlined />}
                                                    onClick={(e) => {
                                                        console.log(model['weight_path']);
                                                        removeTrainedModel({
                                                            path: model['weight_path']
                                                        }, (res) => {
                                                            console.log('remove');
                                                            getModelStatusList(null, (res) => {
                                                                console.log(res.data);
                                                                if (res.data["code"] === 200) {
                                                                    setWeightStatusList(res.data["weights"]);
                                                                } else {
                                                                    console.log("request error");
                                                                }
                                                            })
                                                        })
                                                    }}
                                                >
                                                    取消
                                                </Button>
                                            </Flex>
                                        </Flex>
                                    </ListItemButton>
                                </ListItem>
                            ))}
                        </List>
                    </Modal>
                    <Modal
                        title="已训练模型"
                        open={isTrainedModelModalOpen}
                        onOk={handleTrainedWeightModalOk}
                        onCancel={handleTrainedWeightModalCancel}
                        centered={true}
                        width={2000}
                        height={600}
                        footer={null}
                    >
                        <List>
                            {trainedWeightList.map((model, index) => (
                                <ListItem key={model["weight_path"]} disablePadding>
                                    <ListItemButton
                                        onClick={(e) => {
                                            // addPredictNode(model["weight_path"])
                                        }}
                                    >
                                        <Flex gap="large" horizontal>
                                            <ListItemIcon>
                                                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                                            </ListItemIcon>
                                            <ListItemText primary={model["weight_path"]} />
                                            <ListItemText secondary={model["task"]} />
                                            <Button
                                                type="primary"
                                                icon={<LineChartOutlined />}
                                                onClick={(e) => {
                                                    console.log(model['weight_path']);
                                                    setPath(model['weight_path'])
                                                    setIsInputModalOpen(true)
                                                }}
                                            >
                                                修改名称
                                            </Button>
                                            <Button
                                                type="primary"
                                                icon={<LineChartOutlined />}
                                                onClick={(e) => {
                                                    console.log(model['weight_path']);
                                                    removeTrainedModel({
                                                        path: model['weight_path']
                                                    }, (res) => {
                                                        console.log('remove');
                                                        getModelList(null, (res) => {
                                                            console.log(res.data);
                                                            if (res.data["code"] === 200) {
                                                                setTrainedWeightList(res.data["weights"]);
                                                            } else {
                                                                console.log("request error");
                                                            }
                                                        })
                                                    })
                                                }}
                                            >
                                                删除
                                            </Button>
                                        </Flex>

                                    </ListItemButton>
                                </ListItem>
                            ))}
                        </List>
                    </Modal>
                </Box>
            </Box>
            <Box>
                {/* <Button type="primary" onClick={showResultDrawer}>
                    Open Result Drawer
                </Button> */}
                <Drawer
                    title="ResultDrawer"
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

            <Modal
                title="修改模型名称"
                open={isInputModalOpen}
                onOk={handleInputModalOk}
                onCancel={handleInputModalCancel}
                centered={true}
                width={1000}
                height={400}
                footer={null}
            >
                <Space direction="vertical" size="middle" style={{ display: 'flex' }}>
                <Input placeholder="模型名称" onChange={e => { setnewname(e.target.value) }} />
                <Button
                    type="primary"
                    icon={<LineChartOutlined />}
                    onClick={(e) => {
                        renameTrainedModel({
                            path: path,
                            newname: newname
                        }, (res) => {
                            console.log('rename');
                            getModelList(null, (res) => {
                                console.log(res.data);
                                if (res.data["code"] === 200) {
                                    setTrainedWeightList(res.data["weights"]);
                                    setIsInputModalOpen(false);
                                } else {
                                    console.log("request error");
                                    setIsInputModalOpen(false);
                                }
                            })
                        })
                    }}
                >
                    结果
                </Button>
                </Space>
                
            </Modal>
            {/* right drawer for results */}
            <RunBPEmptyContainer nodes={logicNodes} window={window} key={key} />
        </div>
    );
};

export default BlueprintEditor;

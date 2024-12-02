import React, {useEffect, useLayoutEffect, useRef, useState} from "react";
import CodeEditorTabs from "./CodeEditorTabs";
import axios from "axios";
import {classnames} from "../utils/general";
import {languageOptions} from "../constant/languageOptions";

// import {ToastContainer, toast} from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

import {defineTheme} from "../lib/defineTheme";
import useKeyPress from "../hooks/useKeyPress";
import Footer from "./Footer";
import OutputWindow from "./OutputWindow";
import CustomInput from "./CustomInput";
import OutputDetails from "./OutputDetails";
import ThemeDropdown from "./ThemeDropdown";
import LanguagesDropdown from "./LanguagesDropdown";
import {AppstoreOutlined, CaretRightOutlined, FileOutlined, QuestionOutlined, SaveOutlined} from "@ant-design/icons";
import {Button, FloatButton, Input, Menu, Modal} from "antd";
import {constants} from "../utils/constant";
import {useLoaderData, useNavigate, useParams} from "react-router-dom";
import {render} from "@testing-library/react";
import Editor from "@monaco-editor/react";
import MnistClassificationResult from "../Blueprint/MnistClassificationResult";
import CodeList from "../Introduction/CodeList/CodeList";
import {getCode, postCode} from "../Requests";
import Divider from "@mui/material/Divider";
import CodeEditorWindow from "./CodeEditorWindow";
import { Radio, Typography } from 'antd';
const { Paragraph } = Typography;

const javascriptDefault = `print('hello world')
`;

const menuItems = [
    {
        label: '文件',
        key: 'file',
        icon: <FileOutlined/>,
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
            // {
            //     label: '另存为',
            //     key: 'saveAs',
            // },
        ]
    },
    {
        label: '编辑',
        key: 'edit',
        icon: <AppstoreOutlined/>,
        disabled: true,
    },
    // {
    //     label: 'Navigation Three - Submenu',
    //     key: 'SubMenu',
    //     icon: <SettingOutlined />,
    //     children: [
    //         {
    //             type: 'group',
    //             label: 'Item 1',
    //             children: [
    //                 {
    //                     label: 'Option 1',
    //                     key: 'setting:1',
    //                 },
    //                 {
    //                     label: 'Option 2',
    //                     key: 'setting:2',
    //                 },
    //             ],
    //         },
    //         {
    //             type: 'group',
    //             label: 'Item 2',
    //             children: [
    //                 {
    //                     label: 'Option 3',
    //                     key: 'setting:3',
    //                 },
    //                 {
    //                     label: 'Option 4',
    //                     key: 'setting:4',
    //                 },
    //             ],
    //         },
    //     ],
    // },
    {
        label: '帮助',
        key: 'help'
    },
    {
        label: 'test',
        key: 'test'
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

const Landing = () => {
    let params = useParams();
    console.log(params)
    let loaderData = useLoaderData();
    console.log(loaderData);

    const navigate = useNavigate();
    const [code, setCode] = useState(javascriptDefault);
    const [isCodeChange, setIsCodeChange] = React.useState(false);
    const [customInput, setCustomInput] = useState("");
    const [outputDetails, setOutputDetails] = useState(null);
    const [processing, setProcessing] = useState(null);
    const [theme, setTheme] = useState({value: "oceanic-next", label: "Oceanic Next"});
    const [language, setLanguage] = useState(languageOptions[37]);
    const [filename, setfilename] = React.useState(params.filename);
    const [fileid, setFileid] = React.useState(Number(params.id));
    const [isOpenFileModalOpen, setIsOpenFileModalOpen] = useState(false);

    useEffect(() => {
        // todo:
        // downloadCode(loaderData.data.url);
        console.log('code change')
    }, [code])

    const uploadCode = (filename) => {
        const blob = new Blob([code], {type: "text/plain"});
        const file = new File([blob], filename + '.py', {type: blob.type});
        const form = new FormData();
        form.append("filename", filename);
        form.append("file", file);
        postCode(form, (response) => {
            console.log(response);
        });
    }

    const runCode = () => {
        // const params = {
        //     id: fileid
        // }
        // axios.post(constants.BASEURL + "/file/runfile", params, {
        //     headers: {
        //         "Authorization": constants.JWT_HEADER + localStorage.getItem('jwt'),
        //     }
        // })
        //     .then((response) => {
        //         console.log(response)
        //         // setProcessing(true)
        //         setOutputDetails(response.data)
        //     })
        if(code.indexOf("train") !==  -1){
            axios.get(constants.CNN1IP + '/train/mnist/32/adam/2').then(r => {
                console.log(r)
            })
            setOutputDetails("训练任务提交成功")
        }
        else if(code.indexOf("eval") !==  -1){
            let msg = ''
            let weight_list = []
            axios.get(constants.CNN1IP + '/list').then(r => {
                // console.log(r.data)
                weight_list = r.data
                msg += r.data + '\n'
                axios.get(constants.CNN1IP + '/predict/mnist/' + weight_list[0]).then(r => {
                    // console.log(r.data)
                    msg += JSON.stringify(r.data)
                    setOutputDetails(msg)
                })
            })
        }
    }

    const downloadCode = (url) => {
        getCode(url, {}, (response) => {
            console.log(response)
            const txt = response.data
            setCode(txt)
        })
    }

    const showOpenFileModal = () => {
        setIsOpenFileModalOpen(true);
    };
    const handleOk = () => {
        setIsOpenFileModalOpen(false);
    };
    const handleCancel = () => {
        setIsOpenFileModalOpen(false);
    };

    const onMenuClick = (e) => {
        console.log('click ', e);
        // setCurrent(e.key);
        const menuKey = e.key;
        switch (menuKey) {
            case "create":
                console.log('create')
                // navigate('/editor/' + constants.DEFAULT_FILE_ID + '/' + constants.DEFAULT_FILE_NAME)
                window.open('/editor/' + constants.DEFAULT_FILE_ID + '/' + constants.DEFAULT_FILE_NAME,
                    "_blank",
                    "noreferrer")
                break;
            case "open":
                console.log('open')
                showOpenFileModal();
                break;
            case "save":
                console.log('save')
                uploadCode(filename)
                break;
            case "saveAs":
                console.log('saveAs')
                // todo: modal input
                // saveNodes(newfilename)
                break;
            case "help":
                setCode("ggggggggggggg");
                break;
            case "test":
                console.log(code)
                break;
            default:
                break;
        }
    };

    return (
        <>
            <Menu theme={"dark"} onClick={onMenuClick} mode="horizontal" items={menuItems}/>
            {/*<div*/}
            {/*    className="flex flex-row justify-center items-center gap-4 w-screen bg-black text-white font-bold py-1">*/}
            {/*    <p>文件名:</p>*/}
            {/*    <Input style={{width: '20%', textAlign: 'center'}} value={filename} onChange={(e) => {*/}
            {/*        setfilename(e.target.value)*/}
            {/*        console.log(e.target.value)*/}
            {/*    }}/>*/}
            {/*    /!*<button onClick={editFilename}>修改</button>*!/*/}
            {/*</div>*/}
            <div className={"flex flex-row"}>
                {/*<div className={"w-1/4"}>*/}
                {/*    <CodeList*/}
                {/*        onFileSelect={(keys, info) => {*/}
                {/*            console.log(keys[0])*/}
                {/*            // todo: save code*/}
                {/*        }}/>*/}
                {/*</div>*/}
                {/*<Divider orientation={"vertical"} flexItem></Divider>*/}

                <div className="flex flex-row space-x-4 items-start px-4 py-4 w-screen">
                    <div className="flex flex-col w-full h-full justify-start items-end">
                        {/*<div className="overlay rounded-md overflow-hidden w-full h-full shadow-4xl">*/}
                        {/*    <Editor*/}
                        {/*        height="85vh"*/}
                        {/*        width={`100%`}*/}
                        {/*        language={language || "javascript"}*/}
                        {/*        value={code}*/}
                        {/*        theme={theme}*/}
                        {/*        defaultValue="// some comment"*/}
                        {/*        onChange={(text)=>{*/}
                        {/*            setCode(text)*/}
                        {/*        }}*/}
                        {/*    />*/}
                        {/*</div>*/}
                        <div className={'flex flex-row gap-2 w-full justify-between'}>
                            <Paragraph style={{ width: '100%'}} editable={{ onChange: setfilename }}>{filename}</Paragraph>
                            <div className={'flex flex-row gap-2'}>
                                <Button shape="circle" primary icon={<CaretRightOutlined />} onClick={runCode}></Button>
                                <Button shape="circle" primary icon={<SaveOutlined />} onClick={()=>uploadCode(filename)}></Button>
                                <Button shape="circle" primary icon={<QuestionOutlined />} onClick={null}></Button>

                            </div>
                        </div>
                        <Divider style={{ width: '100%', marginBottom: '10px'}} orientation={'horizontal'}/>
                        <CodeEditorWindow code={code} theme={theme} language={language}
                                          onChange={(text) => {
                                              setCode(text);
                                              setIsCodeChange(true)
                                          }
                                          }/>
                    </div>

                    <div className="right-container flex flex-shrink-0 w-[30%] flex-col h-full">
                        <OutputWindow outputDetails={outputDetails}/>
                        {/*<div className="flex flex-col items-end">*/}
                        {/*    <CustomInput*/}
                        {/*        customInput={customInput}*/}
                        {/*        setCustomInput={setCustomInput}*/}
                        {/*    />*/}
                        {/*    /!*<button onClick={runCode}*!/*/}
                        {/*    /!*        disabled={!code}*!/*/}
                        {/*    /!*        className={classnames(*!/*/}
                        {/*    /!*            "mt-4 border-2 border-black z-10 rounded-md shadow-[5px_5px_0px_0px_rgba(0,0,0)] px-4 py-2 hover:shadow transition duration-200 bg-white flex-shrink-0",*!/*/}
                        {/*    /!*            !code ? "opacity-50" : ""*!/*/}
                        {/*    /!*        )}*!/*/}
                        {/*    /!*>*!/*/}
                        {/*    /!*    {processing ? "运行中..." : "编译并运行"}*!/*/}
                        {/*    /!*</button>*!/*/}
                        {/*    /!*<FloatButton icon={<CaretRightOutlined/>} type="primary" onClick={runCode} style={{right: 24}}/>*!/*/}
                        {/*</div>*/}
                        {/*{outputDetails && <OutputDetails outputDetails={outputDetails}/>}*/}
                    </div>
                </div>
            </div>

            {/*<Footer />*/}
            {/*<Modal*/}
            {/*    title="打开文件"*/}
            {/*    open={isOpenFileModalOpen}*/}
            {/*    onOk={handleOk}*/}
            {/*    onCancel={handleCancel}*/}
            {/*    centered={true}*/}
            {/*    width={650}*/}
            {/*    footer={null}*/}
            {/*>*/}
            {/*    <CodeList/>*/}
            {/*</Modal>*/}
        </>
    );
};
export default Landing;

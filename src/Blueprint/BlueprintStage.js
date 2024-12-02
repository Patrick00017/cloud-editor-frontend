import React, {useState} from 'react'
import {NodeEditor} from "flume";
import FlumeConfig from "./FlumeConfig";
import Result from "./Result";
import CodeEditorTabs from "../CodeEditor/CodeEditorTabs";
import OutputWindow from "../CodeEditor/OutputWindow";
import CustomInput from "../CodeEditor/CustomInput";
import {classnames} from "../utils/general";
import OutputDetails from "../CodeEditor/OutputDetails";
import {Modal, Select, Button} from "antd";
import MnistClassificationResult from "./MnistClassificationResult";

const BlueprintEditor = ({nodes}) => {
    console.log(nodes)
    return (
        <div className="w-full h-full">
            <NodeEditor
                nodeTypes={FlumeConfig.nodeTypes}
                portTypes={FlumeConfig.portTypes}
                defaultNodes={nodes}
            />
        </div>
    )
}

export default BlueprintEditor;
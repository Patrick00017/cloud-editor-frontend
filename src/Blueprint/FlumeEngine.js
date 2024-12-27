import {RootEngine} from "flume";
import config from "./FlumeConfig";

// 如何确定nodetype 用type字段
// 如何确定port 用name字段

const resolvePorts = (portType, data) => {
    switch (portType) {
        case 'string':
            return data.string
        case 'boolean':
            return data.boolean
        case 'number':
            return data.number
        case 'clsdataset':
            return data.clsdataset
        case 'segdataset':
            return data.segdataset
        case 'backbone':
            return data.backbone
        case 'seg_backbone':
            return data.backbone
        case 'optimizer':
            return data.optimizer
        case 'task':
            return data.task
        default:
            return data
    }
}

const resolveNodes = (node, inputValues, nodeType, context) => {
    switch (node.type) {
        case 'string':
            return { string: inputValues.string }
        case 'boolean':
            return { boolean: inputValues.boolean }
        case 'number':
            return { number: inputValues.number }
        case 'joinText':
            return { joinedText: inputValues.string1 + inputValues.string2 }
        case "reverseBoolean":
            return { boolean: !inputValues.boolean }
        case "numberAdd":
            return { addedNumber: inputValues.num1 + inputValues.num2}
        default:
            return inputValues
    }
}
const engine = new RootEngine(config, resolvePorts, resolveNodes)
export default engine;
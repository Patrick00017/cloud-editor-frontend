import { Colors, Controls, FlumeConfig } from "flume";
import { Button } from "antd";
import React from "react";

const randomString = (e) => {
    e = e || 32;
    let t = "ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678",
        a = t.length,
        n = "";
    for (let i = 0; i < e; i++) n += t.charAt(Math.floor(Math.random() * a));
    return n;
};

const getRandomID = () => randomString(8);
const defaultID = "11111111";
export let runID = defaultID;

const RandomIDComponent = ({ id, onChange, context }) => {
    // context['id'] = nextID
    const [bg, setBg] = React.useState(false);
    const onButtonClick = () => {
        console.log("previd:" + id);
        const nextID = getRandomID();
        runID = nextID;
        console.log("id:" + runID);
        setBg(true);
        onChange(nextID);
    };
    return (
        <div>
            <Button
                style={{ marginBottom: 10, color: bg ? "red" : "black" }}
                onClick={onButtonClick}
            >
                运行到此节点
            </Button>
        </div>
    );
};

// config have port => 
// [string, boolean, number, dataset, optimizer, runThis]
// config have node => 
// [string, boolean, number, numberAdd, joinText, reverseBoolean, model_train, model_predict]
const config = new FlumeConfig();
config
    .addPortType({
        type: "string",
        name: "string",
        label: "Text",
        color: Colors.green,
        controls: [
            Controls.text({
                name: "string",
                label: "Text",
            }),
        ],
    })
    .addPortType({
        type: "boolean",
        name: "boolean",
        label: "True/False",
        color: Colors.blue,
        controls: [
            Controls.checkbox({
                name: "boolean",
                label: "True/False",
            }),
        ],
    })
    .addPortType({
        type: "number",
        name: "number",
        label: "Number",
        color: Colors.red,
        controls: [
            Controls.number({
                name: "number",
                label: "Number",
            }),
        ],
    })
    .addPortType({
        type: "segdataset",
        name: "segdataset",
        label: "segdataset",
        color: Colors.green,
        controls: [
            Controls.select({
                name: "segdataset",
                label: "segdataset",
                options: [
                    { value: "MNIST", label: "MNIST" },
                    { value: "PETS", label: "PETS" },
                    { value: "CIFAR-10", label: "CIFAR-10" },
                ],
            }),
        ],
    })
    .addPortType({
        type: "clsdataset",
        name: "clsdataset",
        label: "clsdataset",
        color: Colors.green,
        controls: [
            Controls.select({
                name: "clsdataset",
                label: "clsdataset",
                options: [
                    { value: "CAMVID", label: "CAMVID" },
                ],
            }),
        ],
    })
    .addPortType({
        type: "optimizer",
        name: "optimizer",
        label: "optimizer",
        color: Colors.green,
        controls: [
            Controls.select({
                name: "optimizer",
                label: "optimizer",
                options: [
                    { value: "rmsprop", label: "rmsprop" },
                    { value: "adam", label: "adam" },
                    { value: "sgd", label: "sgd" },
                    { value: "radam", label: "radam" },
                    { value: "qhadam", label: "qhadam" },
                    { value: "larc", label: "larc" },
                    { value: "lamb", label: "lamb" },
                ],
            }),
        ],
    })
    .addPortType({
        type: "task",
        name: "task",
        label: "task",
        color: Colors.green,
        controls: [
            Controls.select({
                name: "task",
                label: "task",
                options: [
                    { value: "classification", label: "classification" },
                    { value: "segmentation", label: "segmentation" },
                ],
            }),
        ],
    })
    .addPortType({
        type: "runThis",
        name: "runThis",
        label: "runThis",
        color: Colors.pink,
        controls: [
            Controls.custom({
                name: "runID",
                label: "runID",
                defaultValue: 11111111,
                render: (data, onChange) => (
                    <RandomIDComponent id={data} onChange={onChange} />
                ),
            }),
        ],
    })
    .addNodeType({
        type: "string",
        label: "Text",
        description: "Outputs a string of text",
        initialWidth: 140,
        inputs: (ports) => [ports.string()],
        outputs: (ports) => [ports.string()],
    })
    .addNodeType({
        type: "boolean",
        label: "True/False",
        description: "Outputs a true/false value",
        initialWidth: 140,
        inputs: (ports) => [ports.boolean()],
        outputs: (ports) => [ports.boolean()],
    })
    .addNodeType({
        type: "number",
        label: "Number",
        description: "Outputs a numeric value",
        initialWidth: 160,
        inputs: (ports) => [ports.number()],
        outputs: (ports) => [ports.number()],
    })
    .addNodeType({
        type: "numberAdd",
        label: "+",
        description: "Number ADD",
        initialWidth: 160,
        inputs: (ports) => [
            ports.number({
                name: "num1",
                label: "num1",
            }),
            ports.number({
                name: "num2",
                label: "num2",
            }),
        ],
        outputs: (ports) => [
            ports.number({
                name: "addedNumber",
                label: "addedNumber",
            }),
        ],
    })
    .addNodeType({
        type: "joinText",
        label: "Join Text",
        description: "Combines two strings of text into one string",
        initialWidth: 160,
        inputs: (ports) => [
            ports.string({
                name: "string1",
                label: "First text",
            }),
            ports.string({
                name: "string2",
                label: "Second text",
            }),
        ],
        outputs: (ports) => [
            ports.string({
                name: "joinedText",
                label: "Joined Text",
            }),
        ],
    })
    .addNodeType({
        type: "reverseBoolean",
        label: "Reverse True/False",
        description: "Reverses a true/false value",
        initialWidth: 140,
        inputs: (ports) => [ports.boolean()],
        outputs: (ports) => [ports.boolean()],
    })
    .addNodeType({
        type: "cls_model_train",
        label: "分类模型训练",
        description: "深度神经网络",
        initialWidth: 200,
        inputs: (ports) => [
            ports.string({
                name: "model_name",
                label: "模型名称",
            }),
            ports.clsdataset({
                name: "dataset",
                label: "数据集",
            }),
            ports.task({
                name: "task",
                label: "任务",
            }),
            ports.number({
                name: "batch_size",
                label: "batch大小",
            }),
            ports.optimizer({
                name: "optimizer",
                label: "优化器",
            }),
            ports.number({
                name: "lr",
                label: "学习率",
            }),
            ports.number({
                name: "epoch",
                label: "训练轮数",
            }),
            ports.runThis({
                name: "run",
                label: "是否运行",
            }),
        ],
    })
    .addNodeType({
        type: "seg_model_train",
        label: "分割模型训练",
        description: "深度神经网络",
        initialWidth: 200,
        inputs: (ports) => [
            ports.string({
                name: "model_name",
                label: "模型名称",
            }),
            ports.segdataset({
                name: "dataset",
                label: "数据集",
            }),
            ports.task({
                name: "task",
                label: "任务",
            }),
            ports.number({
                name: "batch_size",
                label: "batch大小",
            }),
            ports.optimizer({
                name: "optimizer",
                label: "优化器",
            }),
            ports.number({
                name: "lr",
                label: "学习率",
            }),
            ports.number({
                name: "epoch",
                label: "训练轮数",
            }),
            ports.runThis({
                name: "run",
                label: "是否运行",
            }),
        ],
    })
    .addNodeType({
        type: "cls_model_predict",
        label: "模型预测",
        description: "深度神经网络",
        initialWidth: 200,
        inputs: (ports) => [
            ports.string({
                name: "model_name",
                label: "模型名称",
            }),
            ports.string({
                name: "image_url",
                label: "图片链接",
            }),
            ports.task({
                name: "task",
                label: "任务",
            }),
            ports.runThis({
                name: "run",
                label: "run",
            }),
        ],
    })
    // .addNodeType({
    //     type: "seg_model_predict",
    //     label: "分割模型预测",
    //     description: "深度神经网络",
    //     initialWidth: 200,
    //     inputs: (ports) => [
    //         ports.string({
    //             name: "model_name",
    //             label: "模型名称",
    //         }),
    //         ports.string({
    //             name: "image_url",
    //             label: "图片链接",
    //         }),
    //         ports.task({
    //             name: "task",
    //             label: "任务",
    //         }),
    //         ports.runThis({
    //             name: "run",
    //             label: "run",
    //         }),
    //     ],
    // })
export default config;

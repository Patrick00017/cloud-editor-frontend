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
        type: "backbone",
        name: "backbone",
        label: "骨干网络",
        color: Colors.red,
        controls: [
            Controls.select({
                name: "backbone",
                label: "backbone",
                options: [
                    { value: "resnet18d.ra2_in1k", label: "resnet18d.ra2_in1k" },
                    { value: "resnet34.bt_in1k", label: "resnet34.bt_in1k" },
                    { value: "resnet152.tv2_in1k", label: "resnet152.tv2_in1k" },
                    { value: "wide_resnet101_2.tv2_in1k", label: "wide_resnet101_2.tv2_in1k" },
                    { value: "resnext101_32x8d.fb_wsl_ig1b_ft_in1k", label: "resnext101_32x8d.fb_wsl_ig1b_ft_in1k" },
                    { value: "mobilenetv3_large_100", label: "mobilenetv3_large_100" },
                    { value: "mobilenetv3_large_100.ra_in1k", label: "mobilenetv3_large_100.ra_in1k" },
                    { value: "mobilenetv2_140.ra_in1k", label: "mobilenetv2_140.ra_in1k" },
                    { value: "mobilenetv4_conv_medium.e250_r384_in12k", label: "mobilenetv4_conv_medium.e250_r384_in12k" },
                    { value: "mobilenetv3_small_100.lamb_in1k", label: "mobilenetv3_small_100.lamb_in1k" },
                    { value: "mobilenetv4_conv_large.e500_r256_in1k", label: "mobilenetv4_conv_large.e500_r256_in1k" },
                    { value: "vit_small_patch16_224.augreg_in1k", label: "vit_small_patch16_224.augreg_in1k" },
                    { value: "vit_base_patch32_224.augreg_in21k", label: "vit_base_patch32_224.augreg_in21k" },
                    { value: "vit_small_patch32_224.augreg_in21k_ft_in1k", label: "vit_small_patch32_224.augreg_in21k_ft_in1k" },
                    { value: "vit_small_patch16_224.dino", label: "vit_small_patch16_224.dino" },
                    { value: "vit_base_patch16_rope_reg1_gap_256.sbb_in1k", label: "vit_base_patch16_rope_reg1_gap_256.sbb_in1k" },
                    { value: "maxxvitv2_rmlp_base_rw_224.sw_in12k_ft_in1k", label: "maxxvitv2_rmlp_base_rw_224.sw_in12k_ft_in1k" },
                    { value: "efficientformerv2_s2.snap_dist_in1k", label: "efficientformerv2_s2.snap_dist_in1k" },
                    { value: "swin_s3_base_224.ms_in1k", label: "swin_s3_base_224.ms_in1k" },
                    { value: "densenet121.ra_in1k", label: "densenet121.ra_in1k" },
                    { value: "vgg19.tv_in1k", label: "vgg19.tv_in1k" },
                ],
            }),
        ],
    })
    .addPortType({
        type: "seg_backbone",
        name: "seg_backbone",
        label: "分割骨干网络",
        color: Colors.red,
        controls: [
            Controls.select({
                name: "backbone",
                label: "backbone",
                options: [
                    { value: "resnet18", label: "resnet18" },
                    { value: "resnet34", label: "resnet34" },
                    { value: "resnet50", label: "resnet50" },
                    { value: "vgg11", label: "vgg11" },
                    { value: "vgg16", label: "vgg16" },
                    // { value: "vit_b_16", label: "vit_b_16" },
                    // { value: "vit_b_32", label: "vit_b_32" },
                    { value: "shufflenet_v2_x0_5", label: "shufflenet_v2_x0_5" },
                    { value: "shufflenet_v2_x1_0", label: "shufflenet_v2_x1_0" },
                ],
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
                    { value: "CAMVID", label: "CAMVID" },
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
                    { value: "MNIST", label: "MNIST" },
                    { value: "PETS", label: "PETS" },
                    { value: "CIFAR-10", label: "CIFAR-10" },
                    { value: "FLOWERS", label: "FLOWERS" },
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
        type: "model_cls_train",
        label: "分类模型训练",
        description: "深度神经网络",
        initialWidth: 200,
        inputs: (ports) => [
            ports.backbone({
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
        type: "model_seg_train",
        label: "分割模型训练",
        description: "深度神经网络",
        initialWidth: 200,
        inputs: (ports) => [
            ports.seg_backbone({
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
                label: "批次大小",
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
        type: "model_predict",
        label: "模型预测",
        description: "深度神经网络",
        initialWidth: 200,
        inputs: (ports) => [
            ports.string({
                name: "model_name",
                label: "模型名称",
            }),
            ports.boolean({
                name: "predict",
                label: "是否预测",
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

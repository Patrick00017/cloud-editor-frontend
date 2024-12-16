import React, {useCallback, useEffect, useState} from "react";
import {useRootEngine} from "flume";
import engine from "../Blueprint/FlumeEngine";
import {request_model_predict, request_model_train, runBP} from "../Requests";
import {Modal, notification} from "antd";
import Result from "../Result/Result";
import ResultLanding from "../Result/ResultLanding";


const EmptyContainer = ({ nodes, window }) => {
    const [showResult, setShowResult] = useState(false)
    const [resultUrl, setResultUrl] = useState("")
    const {
        model_name,
        dataset,
        batch_size,
        optimizer,
        epoch,
        task,
        image_url,
        predict,
        lr,
    } = useRootEngine(nodes, engine, {})
    const [api, contextHolder] = notification.useNotification();
    const openNotification = (str) => {
        api.open({
            message: '通知',
            description: str,
            duration: 4.5,
        });
    };

    const run = useCallback(() => {
        console.log("run function called.")
        console.log(model_name, image_url, predict);
        if(model_name === undefined) {
            return;
        }
        if(predict === undefined){
            console.log('train');    
            request_model_train({
                model: model_name,
                dataset,
                batch_size,
                optimizer,
                epochs: epoch,
                lr,
                task
            }, (response)=>{
                console.log(response.data)
                if(response.data.code === 200){
                    openNotification('训练任务提交成功')
                }
                else{
                    openNotification('训练任务提交失败')
                }
            })        
        }
        else{
            console.log('predict');
            request_model_predict({
                model_name,
                predict,
                task
            }, (response)=>{
                console.log(response.data)
                if(response.data.code === 200){
                    openNotification('预测任务提交成功')
                    console.log(response.data.result_name);
                    setResultUrl(response.data.result_name);
                    setShowResult(true)
                }
                else{
                    openNotification('预测任务提交失败')
                }
            })  
        }
        if(!dataset){
            return
        }
        
    }, [dataset]);

    useEffect(() => {
        run()
    }, [run]);// eslint-disable-line react-hooks/exhaustive-deps

    const container = window !== undefined ? () => window().document.body : undefined;

    // return (<>
    //     {contextHolder}
    // </>);
    return (
        <>
            {contextHolder}
            <Modal
                title="预测结果"
                open={showResult}
                onOk={()=>{setShowResult(false)}}
                onCancel={()=>{setShowResult(false)}}
                centered={false}
                width={700}
                height={400}
                getContainer={container}
                footer={null}
            >
                {/*<Result url={"http://localhost:5001/tensorboard"} />*/}
                {/* <ResultLanding /> */}
                <img src={"http://localhost:5003/image/" + resultUrl} alt="预测结果"/>
            </Modal>
        </>
    );
}

export default EmptyContainer;
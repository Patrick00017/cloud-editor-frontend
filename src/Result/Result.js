import React, {useCallback, useEffect, useState} from "react";
import {useRootEngine} from "flume";
import engine from "../Blueprint/FlumeEngine";
import {runBP} from "../Requests";
import {Modal, notification} from "antd";

const Result = ({ url }) => {
    return (
        <iframe
            src={url}
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
            width={'100%'}
            height={680}>
        </iframe>
    );
}

export default Result;
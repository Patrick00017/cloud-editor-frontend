import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import CodeEditorTabs from "./CodeEditorTabs";
import axios from "axios";
import { classnames } from "../utils/general";
import { languageOptions } from "../constant/languageOptions";

// import {ToastContainer, toast} from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

import { defineTheme } from "../lib/defineTheme";
import useKeyPress from "../hooks/useKeyPress";
import Footer from "./Footer";
import OutputWindow from "./OutputWindow";
import CustomInput from "./CustomInput";
import OutputDetails from "./OutputDetails";
import ThemeDropdown from "./ThemeDropdown";
import LanguagesDropdown from "./LanguagesDropdown";
import {
  AppstoreOutlined,
  CaretRightOutlined,
  FileOutlined,
  QuestionOutlined,
  SaveOutlined,
} from "@ant-design/icons";
import { Button, FloatButton, Input, Menu, Modal } from "antd";
import { constants } from "../utils/constant";
import { useLoaderData, useNavigate, useParams } from "react-router-dom";
import { render } from "@testing-library/react";
import Editor from "@monaco-editor/react";
import MnistClassificationResult from "../Blueprint/MnistClassificationResult";
import CodeList from "../Introduction/CodeList/CodeList";
import { getCode, postCode } from "../Requests";
import Divider from "@mui/material/Divider";
import CodeEditorWindow from "./CodeEditorWindow";
import { Radio, Typography } from "antd";
const { Paragraph } = Typography;

const javascriptDefault = `# list_weights()
# list_training()
# list_classification_backbones()
# list_segmentation_backbones()
# predict("mobilenetv3_large_100_20241226_190940", "classification")
# train("resnet18", "CAMVID", 8, "adam", 0.1, 2, "segmentation")`;

const Landing = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState(javascriptDefault);
  const [isCodeChange, setIsCodeChange] = React.useState(false);
  const [customInput, setCustomInput] = useState("");
  const [outputDetails, setOutputDetails] = useState(null);
  const [theme, setTheme] = useState({
    value: "oceanic-next",
    label: "Oceanic Next",
  });
  const [language, setLanguage] = useState(languageOptions[37]);

  useEffect(() => {
    console.log("code change");
  }, [code]);

  const runCode = () => {
    postCode({code}, (res)=>{
        console.log(res.data.message);
        setOutputDetails(res.data.message)
    })
  };

  return (
    <>
      <div className={"flex flex-row"}>
        <div className="flex flex-row space-x-4 items-start px-4 py-4 w-screen">
          <div className="flex flex-col w-full h-full justify-start items-end">
            <div className={"flex flex-row gap-2 w-full justify-between"}>
              <div className={"flex flex-row gap-2"}>
                <Button
                  shape="circle"
                  primary
                  icon={<CaretRightOutlined />}
                  onClick={runCode}
                ></Button>
              </div>
            </div>
            <Divider
              style={{ width: "100%", marginBottom: "10px" }}
              orientation={"horizontal"}
            />
            <CodeEditorWindow
              code={code}
              theme={theme}
              language={language}
              onChange={(text) => {
                setCode(text);
                setIsCodeChange(true);
              }}
            />
          </div>

          <div className="right-container flex flex-shrink-0 w-[30%] flex-col h-full">
            <OutputWindow outputDetails={outputDetails} />
          </div>
        </div>
      </div>
    </>
  );
};
export default Landing;

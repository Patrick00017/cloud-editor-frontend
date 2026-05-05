import React, {useRef, useState} from "react";

import Editor from "@monaco-editor/react";
import {Tabs} from "antd";
import {customStyles} from "../constant/customStyles";

// onChange, language, code, theme
const CodeEditorTabs = ({tabs, onTabChange, activeKey, setActiveKey}) => {
    return (
        <div className={"w-full w-full"}>
            <Tabs
                hideAdd
                onChange={onTabChange}
                activeKey={activeKey}
                type="editable-card"
                // onEdit={onEdit}
                items={tabs}
            />
        </div>
    );
};
export default CodeEditorTabs;

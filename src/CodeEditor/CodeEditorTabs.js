import React, {useRef, useState} from "react";

import Editor from "@monaco-editor/react";
import {Tabs} from "antd";
import {customStyles} from "../constant/customStyles";

// onChange, language, code, theme
const CodeEditorTabs = ({tabs, onTabChange, activeKey, setActiveKey}) => {
    // const [items, setItems] = useState(tabs);

    // const add = () => {
    //     const newActiveKey = `newTab${newTabIndex.current++}`;
    //     setItems([
    //         ...items,
    //         {
    //             label: 'New Tab',
    //             children: 'New Tab Pane',
    //             key: newActiveKey,
    //         },
    //     ]);
    //     setActiveKey(newActiveKey);
    // };
    // const remove = (targetKey) => {
    //     const targetIndex = items.findIndex((pane) => pane.key === targetKey);
    //     const newPanes = items.filter((pane) => pane.key !== targetKey);
    //     if (newPanes.length && targetKey === activeKey) {
    //         const {key} = newPanes[targetIndex === newPanes.length ? targetIndex - 1 : targetIndex];
    //         setActiveKey(key);
    //     }
    //     setItems(newPanes);
    // };
    // const onEdit = (targetKey, action) => {
    //     if (action === 'add') {
    //         add();
    //     } else {
    //         remove(targetKey);
    //     }
    // };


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


        // <div className="overlay rounded-md overflow-hidden w-full h-full shadow-4xl">
        //     <Editor
        //         height="85vh"
        //         width={`100%`}
        //         language={language || "javascript"}
        //         value={code}
        //         theme={theme}
        //         defaultValue="// some comment"
        //         onChange={onChange}
        //     />
        // </div>
    );
};
export default CodeEditorTabs;

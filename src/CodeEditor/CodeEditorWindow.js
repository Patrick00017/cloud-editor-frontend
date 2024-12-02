import React, {useRef, useState} from "react";

import Editor from "@monaco-editor/react";

const CodeEditorWindow = ({onChange, language, code, theme}) => {
    console.log(theme)
    return (
        <div className="overlay rounded-md overflow-hidden w-full h-full shadow-4xl">
            <Editor
                height="85vh"
                width={`100%`}
                language={language || "javascript"}
                value={code}
                theme={theme}
                defaultValue="// some comment"
                onChange={onChange}
            />
        </div>
    );
};
export default CodeEditorWindow;

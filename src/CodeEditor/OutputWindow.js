import React, {useEffect} from "react";
import axios from "axios";
import {constants} from "../utils/constant";

const OutputWindow = ({ outputDetails }) => {
  const [log, setLog] = React.useState('');

  return (
    <div className={'w-full h-full'}>
      <h1 className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 mb-2">
        结果
      </h1>
      <div className="overflow-auto w-full h-screen bg-[#1e293b] rounded-md text-white font-normal text-sm overflow-y-auto p-3">
        {/*{log}*/}
        {outputDetails}
      </div>
    </div>
  );
};

export default OutputWindow;

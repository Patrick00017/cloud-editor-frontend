import React, {useEffect} from "react";
import axios from "axios";
import {constants} from "../utils/constant";

const OutputWindow = ({ outputDetails }) => {
  // const getOutput = () => {
  //   let statusId = outputDetails?.status?.id;
  //
  //   if (statusId === 6) {
  //     // compilation error
  //     return (
  //       <pre className="px-2 py-1 font-normal text-xs text-red-500">
  //         {atob(outputDetails?.compile_output)}
  //       </pre>
  //     );
  //   } else if (statusId === 3) {
  //     return (
  //       <pre className="px-2 py-1 font-normal text-xs text-green-500">
  //         {atob(outputDetails.stdout) !== null
  //           ? `${atob(outputDetails.stdout)}`
  //           : null}
  //       </pre>
  //     );
  //   } else if (statusId === 5) {
  //     return (
  //       <pre className="px-2 py-1 font-normal text-xs text-red-500">
  //         {`Time Limit Exceeded`}
  //       </pre>
  //     );
  //   } else {
  //     return (
  //       <pre className="px-2 py-1 font-normal text-xs text-red-500">
  //         {atob(outputDetails?.stderr)}
  //       </pre>
  //     );
  //   }
  // };
  const [log, setLog] = React.useState('');

  // useEffect(() => {
  //   if (outputDetails && outputDetails.url) {
  //     axios.get(outputDetails.url, {
  //       headers: {
  //         "Authorization": constants.JWT_HEADER + localStorage.getItem("jwt"),
  //       }
  //     }).then((response) => {
  //       console.log(response);
  //       setLog(response.data)
  //     })
  //   }
  // }, [outputDetails]);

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

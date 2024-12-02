import CanvasComponent from "./CanvasComponent";
import * as React from "react";

const GridCanvas = ({batchImages})=>{
    return (
        <div className={'grid grid-cols-4 gap-1'}>
            {
                batchImages.map((batchImage, i) => {
                    return <CanvasComponent key={i} data={batchImage} width={28} height={28}/>
                })
            }
        </div>
    )
}

export default GridCanvas;
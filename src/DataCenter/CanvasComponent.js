import * as React from 'react';
import {useEffect} from "react";

const CanvasComponent = ({key, data, width, height}) => {
    const ref = React.createRef();

    useEffect(() => {
        let image = data.flat()
        for(let i = 0; i < image.length; i++){
            image[i] = [image[i], image[i], image[i], 255]
        }
        image = image.flat()

        const canvas = ref.current;
        const ctx = canvas.getContext("2d");
        const imageData = ctx.createImageData(width, height);

        // Iterate through every pixel
        for (let i = 0; i < imageData.data.length; i += 4) {
            // Modify pixel data
            imageData.data[i + 0] = image[i+0]; // R value
            imageData.data[i + 1] = image[i+1]; // G value
            imageData.data[i + 2] = image[i+2]; // B value
            imageData.data[i + 3] = image[i+3]; // A value
        }
        // console.log(imageData)

        ctx.putImageData(imageData, 0, 0);
    }, [data]);

    return (
        <canvas ref={ref} width={width} height={width}></canvas>
    )
}

export default CanvasComponent
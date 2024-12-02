import React, {useState} from 'react'
import { useRootEngine } from 'flume'
import engine from './FlumeEngine'

const MnistClassificationResult = ({ nodes }) => {
    // const [user, setUser] = React.useState(fakeUser)
    const {
        training_dataset,
        batch_size,
        input_width,
        input_height,
        epoch,
    } = useRootEngine(nodes, engine, {})
    return (
        <div>
            <iframe
                src={"http://localhost:8181/?"
                    +"training_dataset="
                    +training_dataset
                    +"&batch_size="
                    +batch_size
                    +"&input_width="
                    +input_width
                    +"&input_height="
                    +input_height
                    +"&epoch="
                    +epoch
            }
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                width={600}
                height={400}
            >
            </iframe>
        </div>
    )
}

export default MnistClassificationResult
import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Result from "./Result";

function TabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`vertical-tabpanel-${index}`}
            aria-labelledby={`vertical-tab-${index}`}
            className={'w-full h-full'}
            {...other}
        >
            {value === index && (
                <Box sx={{ p: 3 }}>
                    <Typography>{children}</Typography>
                </Box>
            )}
        </div>
    );
}

TabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
};

function a11yProps(index) {
    return {
        id: `vertical-tab-${index}`,
        'aria-controls': `vertical-tabpanel-${index}`,
    };
}

export default function ResultLanding() {
    const [value, setValue] = React.useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <Box
            sx={{ flexGrow: 1, bgcolor: 'background.paper', display: 'flex', height: '100vh', width: '90vw' }}
        >
            <Tabs
                orientation="vertical"
                variant="scrollable"
                value={value}
                onChange={handleChange}
                aria-label="Vertical tabs example"
                sx={{ borderRight: 1, borderColor: 'divider' }}
            >
                <Tab label="model" {...a11yProps(0)} />
                <Tab label="SVM" {...a11yProps(1)} />
                <Tab label="ResNet" {...a11yProps(2)} />
                <Tab label="RCNN" {...a11yProps(3)} />
                <Tab label="Faster RCNN" {...a11yProps(4)} />
                <Tab label="YOLOv5" {...a11yProps(5)} />
                <Tab label="NeRF" {...a11yProps(6)} />
            </Tabs>
            <TabPanel value={value} index={0}>
                <Result url={"http://localhost:5003/tensorboard"}/>
            </TabPanel>
            <TabPanel value={value} index={1} >
                <Result url={"http://localhost:5003/tensorboard"}/>
            </TabPanel>
            <TabPanel value={value} index={2}>
                {/*<Result url={"http://localhost:5001/tensorboard"}/>*/}
            </TabPanel>
            <TabPanel value={value} index={3}>
                {/*<Result url={"http://localhost:5001/tensorboard"}/>*/}
            </TabPanel>
            <TabPanel value={value} index={4}>
                {/*<Result url={"http://localhost:5001/tensorboard"}/>*/}
            </TabPanel>
            <TabPanel value={value} index={5}>
                {/*<Result url={"http://localhost:5001/tensorboard"}/>*/}
            </TabPanel>
            <TabPanel value={value} index={6}>
                aaaaa
            </TabPanel>
        </Box>
    );
}
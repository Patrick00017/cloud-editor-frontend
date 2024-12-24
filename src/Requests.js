import axios from "axios";
import { constants } from "./utils/constant";

export const getCodeList = (variables, callback) => {
    console.log(localStorage.getItem("jwt"));
    // const params = {
    //     userid: 1
    // }
    axios
        .post(constants.BASEURL + "/file/filelist", variables, {
            headers: {
                Authorization: constants.JWT_HEADER + localStorage.getItem("jwt"),
                "Cache-Control": "no-cache",
            },
        })
        .then((response) => {
            // console.log(response)
            // setData(response.data.list)
            callback(response);
        });
};

export const getModelList = (variables, callback) => {
    axios
        .get(constants.TIMMIP + "/list", variables, {
            headers: {
                "Authorization": constants.JWT_HEADER + localStorage.getItem("jwt"),
                "Cache-Control": "no-cache",
            },
        })
        .then((response) => {
            callback(response);
        });
};
export const getModelStatusList = (variables, callback) => {
    axios
        .get(constants.TIMMIP + "/training", variables, {
            headers: {
                "Authorization": constants.JWT_HEADER + localStorage.getItem("jwt"),
                "Cache-Control": "no-cache",
            },
        })
        .then((response) => {
            callback(response);
        });
};

export const removeTrainedModel = (variables, callback) => {
    axios
        .post(constants.TIMMIP + "/remove", variables, {
            headers: {
                "Authorization": constants.JWT_HEADER + localStorage.getItem("jwt"),
                "Cache-Control": "no-cache",
                "Content-Type": "multipart/form-data"
            },
        })
        .then((response) => {
            callback(response);
        });
};
export const renameTrainedModel = (variables, callback) => {
    axios
        .post(constants.TIMMIP + "/rename", variables, {
            headers: {
                "Authorization": constants.JWT_HEADER + localStorage.getItem("jwt"),
                "Cache-Control": "no-cache",
                "Content-Type": "multipart/form-data"
            },
        })
        .then((response) => {
            callback(response);
        });
};

export const postCode = (variables, callback) => {
    axios
        .post(constants.TIMMIP + "/code_run", variables, {
            headers: {
                Authorization: constants.JWT_HEADER + localStorage.getItem("jwt"),
                "Content-Type": "multipart/form-data",
                "Cache-Control": "no-cache",
            },
        })
        .then((response) => {
            // console.log(response)
            callback(response);
        });
};

export const getCode = (url, variables, callback) => {
    console.log(url);
    axios
        .get(url, {
            headers: {
                Authorization: constants.JWT_HEADER + localStorage.getItem("jwt"),
                "Cache-Control": "no-cache",
            },
        })
        .then((textRes) => {
            callback(textRes);
        });
};

export const request_model_predict = (variables, callback) => {
    axios
        .post(constants.TIMMIP + "/predict", variables, {
            headers: {
                "Authorization": constants.JWT_HEADER + localStorage.getItem("jwt"),
                "Cache-Control": "no-cache",
                "Content-Type": "multipart/form-data",
            },
        })
        .then((response) => {
            callback(response);
        });
};
export const request_model_train = (variables, callback) => {
    axios
        .post(constants.TIMMIP + "/train", variables, {
            headers: {
                "Authorization": constants.JWT_HEADER + localStorage.getItem("jwt"),
                "Cache-Control": "no-cache",
                "Content-Type": "multipart/form-data",
            },
        })
        .then((response) => {
            callback(response);
        });
};

export const getDatasetBatch = (variables, callback) => {
    axios
        .get(
            `${constants.DATASERVICEURL}/${variables.dataset}/${variables.bs}/${variables.idx}`,
            {
                headers: {
                    Authorization: constants.JWT_HEADER + localStorage.getItem("jwt"),
                    "Cache-Control": "no-cache",
                },
            }
        )
        .then((response) => {
            callback(response);
        });
};

export const getTransformData = (variables, callback) => {
    axios
        .post(constants.DATASERVICEURL + "/transform", variables, {
            headers: {
                Authorization: constants.JWT_HEADER + localStorage.getItem("jwt"),
                "Cache-Control": "no-cache",
            },
        })
        .then((response) => {
            callback(response);
        });
};

export const login = (variables, callback) => {
    const params = {
        name: "root",
        password: "123456",
    };
    axios
        .post(constants.LOGINURL + "/user/login", params, {
            headers: {
                "Content-Type": "application/json",
            },
        })
        .then((r) => {
            console.log(r);
            localStorage.jwt = r.data.jwt;
        });
};

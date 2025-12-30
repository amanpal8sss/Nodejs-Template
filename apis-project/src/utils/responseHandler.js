
export default {
    successHandler : async(res, statusId, message, data) => {
        await res.status(200).json({
            statusId : statusId ?? 1,
            message : message ?? "Operation successful",
            resbody : data
        });
    },
    clientErrorHandler : async(res, statusId, message) => {
        await res.status(400).json({
            statusId : statusId ?? 0,
            message : message ?? "Operation failed",
            resbody : null
        });
    },
    serverErrorHandler : async(res, statusId, message) => {
        await res.status(500).json({
            statusId : statusId ?? 0,
            message : message ?? "Something went wrong..",
            resbody : null
        });
    },
    unauthorizedErrorHandler : async(res, statusId, message) => {
        await res.status(401).json({
            statusId : statusId ?? 0,
            message : message ?? "invalid token",
            resbody : null
        });
    },
    successHandlerV2 : async(res, count, statusId, message, data) => {
        await res.status(200).json({
            recordCount: count,
            statusId : statusId ?? 1,
            message : message ?? "Operation successful",
            resbody : data
        });
    },

};
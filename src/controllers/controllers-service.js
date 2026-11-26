import { Service } from "../models/model-service.js";
import { handleServerError } from "./controllers-common.js";

export const getServices = async (req, res) => {
    try {
        const queryService = await Service.find();
        res.status(200).json({
            ok: true,
            service: queryService
        });
    } catch (error) {
        handleServerError(error, res);
    }
};

export const getServiceById = async (req, res) => {
    try {
        const id = req.params.id;
        const queryService = await Service.findById(id);
        if (queryService) {
            res.status(200).json({
                ok: true,
                service: queryService
            });
        } else {
            res.status(404).json({
                ok: false,
                msg: `Nothing found with id: ${id}`
            });
        }
    } catch (error) {
        handleServerError(error, res);
    }
};

export const postService = async (req, res) => {
    try {
        const queryService = await Service.findOne({name: req.body.name});
        if (queryService) {
            res.status(409).json({
                ok: false,
                msg: "Service already exists."
            });
        } else {
            const newService = await Service.create(req.body);
            res.status(201).json({
                ok: true,
                service: newService
            });
        }
    } catch (error) {
        handleServerError(error, res);
    }
};

export const putService = async (req, res) => {
    try {
        const id = req.params.id;
        const queryService = await Service.findByIdAndUpdate(id, req.body, {new: true});
        if (queryService) {
            res.status(200).json({
                ok: true,
                service: queryService
            });
        } else {
            res.status(404).json({
                ok: false,
                msg: `Nothing found with id: ${id}`
            });
        }
    } catch (error) {
        handleServerError(error, res);
    }
};

export const deleteService = async (req, res) => {
    try {
        const id = req.params.id;
        const queryService = await Service.findByIdAndDelete(id);
        if (queryService) {
            res.status(200).json({
                ok: true,
                service: queryService
            });
        } else {
            res.status(404).json({
                ok: false,
                msg: `Nothing found with id: ${id}`
            });
        }
    } catch (error) {
        handleServerError(error, res);
    }
};
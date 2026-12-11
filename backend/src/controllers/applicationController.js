const Application = require('../models/Application');

const createApplication = async (req, res) => {
    try {
        const newApplication = new Application(req.body);

        const savedApplication = await newApplication.save();

        res.status(201).json({
            message: 'Application created scuccessfully',
            application: savedApplication
        });
    } catch (error) {
        res.status(500).json({
            message: 'Failed to create application',
            error: error.message
        });
    }
};

const getApplications = async (req, res) => {
    try {
        const applications = await Application.find();
        res.status(200).json({
            message: 'Applications fetched successfully',
            applications: applications
        });
    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch applications',
            error: error.message
        });
    }
};

const getApplicationById = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id);
        if (!application) {
            return res.status(404).json({
                message: 'Application not found'
            });
        }
        res.status(200).json({
            message: 'Application fetched successfully',
            application: application
        });
    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch application',
            error: error.message
        });
    }
};

const updateApplication = async (req, res) => {
    try {
        const updatedApplication = await Application.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );
        if (!updatedApplication) {
            return res.status(404).json({
                message: 'Application not found'
            });
        }

        res.status(200).json({
            message: 'Application updated successfully',
            application: updatedApplication
        });
    } catch (error) {
        res.status(500).json({
            message: 'Failed to update application',
            error: error.message
        });
    }
};

const deleteApplication = async (req, res) => {
    try {
        const deletedApplication = await Application.findByIdAndDelete(req.params.id);
        if (!deleteApplication) {
            return res.status(404).json({
                message: 'Application not found'
            });
        }
        res.status(200).json({
            message: 'Application deleted successfully',
            application: deletedApplication
        });
    } catch (error) {
        res.status(500).json({
            message: 'Failed to delete application',
            error: error.message
        });
    }
};

module.exports = { createApplication, getApplications, getApplicationById, updateApplication, deleteApplication };
const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    companyName: {
        type: String,
        required: true,
        trim: true
    },

    jobRole: {
        type: String,
        required: true,
        trim: true
    }, 

    location: {
        type: String,
        trim: true
    },

    jobType: {
        type: String,
        enum: ['Full-time', 'Internship', 'Part-time', 'Contract'],
        default: 'Full-time'
    },

    appliedDate: {
        type: Date,
        default: Date.now
    },

    jobLink: {
        type: String,
        trim: true
    },

    status: {
        type: String,
        enum: ['Applied', 'Assessment', 'Interview', 'Selected', 'Rejected', 'Withdrawn'],
        default: 'Applied'
    },

    notes: {
        type: String,
        trim: true
    }

},
{
    timestamps: true
});

const Application = mongoose.model('Application', applicationSchema);
module.exports = Application;
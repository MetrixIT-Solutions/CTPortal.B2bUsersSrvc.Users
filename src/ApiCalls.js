/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

var axios = require('axios');
var config = require('config');

const getSmtpDetails = (body, callback) => {
  axios.post(config.getSmtpDetailsApi, body, {}).then((res) => callback(null, res.data)).catch((err) => callback(err, null));
}

const submissionUpdate = (data, ctpb2batoken, callback) => {  
  const headers = { headers: {ctpb2batoken} };
  axios.put(config.putSubmsionUpdateApi, data, headers)
    .then((res) => callback(null, res.data)).catch((err) => callback(err, null));
}

const interviewUpdate = (data, ctpb2batoken, callback) => {  
  const headers = { headers: {ctpb2batoken} };
  axios.put(config.putInterviewUpdateApi, data, headers)
    .then((res) => callback(null, res.data)).catch((err) => callback(err, null));
}

const leadsUpdate = (data, ctpb2batoken, callback) => {  
  const headers = { headers: {ctpb2batoken} };
  axios.put(config.putLeadsUpdateApi, data, headers)
    .then((res) => callback(null, res.data)).catch((err) => callback(err, null));
}

module.exports = {
    getSmtpDetails, submissionUpdate, interviewUpdate, leadsUpdate
};

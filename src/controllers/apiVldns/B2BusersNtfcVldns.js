/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const sRes = require('../../SetRes');

const tokenVldn = (tData) => {
  if (!tData) {
    const result = sRes.tokenInvalid();
    return { flag: false, result };
  } else if (tData.isExpired) {
    const result = sRes.tokenExpired();
    return { flag: false, result };
  } else if (!tData.tokenData) {
    const result = sRes.tokenSsnErr();
    return { flag: false, result };
  } else {
    return { flag: true, result: tData.tokenData };
  }
}

const ntfcCtrVldn = (req) => {  
 const data = prfBodyValidation(req.body); 
  if (!data) {
    const rf = sRes.mandatory();
    return { flag: false, result: rf };
  } else {
    return { flag: true };
  }
}
const subNtfcCtrVldn = (req) => {
  const users = req.body?.ua;
  let ntfcUsrData = users?.length ? users.filter(item => item.role === 'Offshore Lead' || item.role === 'Offshore Manager' || item.role === 'Recruiter' ) : [];
  const data = bodyValidation(ntfcUsrData);  
  if(!data) {
    const rf = sRes.mandatory();
    return { flag: false, result: rf };
  } else {
    return { flag: true, result: ntfcUsrData };
  }
}

const getB2bNtfcListVldn = (req) => {
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else {
    return { flag: true };
  }
}

const PutB2bNtfcUpdtVldn = (req) => {
  const reqBody = req.body;  
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else {
    if (!reqBody.ntfc) {
      const rf = sRes.mandatory();
      return { flag: false, result: rf };
    } else {
      return { flag: true };
    }
  }
}

module.exports = {
  tokenVldn, ntfcCtrVldn, subNtfcCtrVldn, getB2bNtfcListVldn, PutB2bNtfcUpdtVldn
}

const prfBodyValidation = (reqBody) => {    
  if(reqBody._id && reqBody.name && reqBody.refUID && reqBody.myPrimary){
    return true
  } else {
    return false;
  }
}

const bodyValidation = (reqBody) => {  
  let vldn = false;
  if (reqBody.length > 0) {
    reqBody.forEach((item) => {
      if (item._id && item.name && item.refUID && item.primary) {
        vldn = true;
        return vldn;
      }
    });
    return vldn;
  } else {
    return vldn;
  }
}


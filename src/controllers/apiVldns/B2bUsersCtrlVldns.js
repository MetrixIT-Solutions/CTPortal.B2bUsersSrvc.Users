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

const userCreateVldn = (req) => {
  const reqBody = JSON.parse(req.body.userData);
  if (!req.headers.ctpb2batoken) {
    const tr = sRes.tokenRequired();
    return { flag: false, result: tr };
  } else {
    const bodyVldn = bodyValidation(reqBody);
    if (!bodyVldn) {
      const rf = sRes.mandatory();
      return { flag: false, result: rf };
    } else {
      return { flag: true };
    }
  }
}

const getB2bUsrsListVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else if (!reqBody.actPgNum || !reqBody.rLimit) {
    const ad = sRes.mandatory();
    return { flag: false, result: ad };
  } else {
    return { flag: true };
  }
}

const getUserViewVldn = (req) => {
  const id = req.params.recordid;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else if (!id) {
    const rf = sRes.mandatory();
    return { flag: false, result: rf };
  } else {
    return { flag: true };
  }
}

const userUpdateVldn = (req) => {
  const reqBody = JSON.parse(req.body.userData);
  if (!req.headers.ctpb2batoken) {
    const tr = sRes.tokenRequired();
    return { flag: false, result: tr };
  } else {
    const bodyVldn = bodyValidation(reqBody);
    if (!bodyVldn || !req.params.recordid) {
      const rf = sRes.mandatory();
      return { flag: false, result: rf };
    } else {
      return { flag: true };
    }
  }
}

const postB2BUserCtrValdn = (req) => {
  const reqBody = req.body;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else if (!req.headers.ctpb2bua) {
    const he = sRes.headersRequired();
    return { flag: false, result: he };
  } else {
    const data = inviteData(reqBody);
    if (!data) {
      const ad = sRes.mandatory();
      return { flag: false, result: ad };
    } else {
      return { flag: true };
    }
  }
}

const postB2BUserStatusValdn = (req) => {
  const reqBody = req.body;
  if(!req.headers.ctpb2batoken){
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else {
    if(!req.params.recordid || !reqBody.status){
      const ad = sRes.mandatory();
      return { flag: false, result: ad };
    } else {
      return { flag: true };
    }
  }
}

const putB2BUserDelete = (req) => {
  const reqBody = req.body;
  if(!req.headers.ctpb2batoken){
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else {
    if(!req.params.recordid || !reqBody.userId || !reqBody.myPrimary){
      const ad = sRes.mandatory();
      return { flag: false, result: ad };
    } else {
      return { flag: true };
    }
  }
}

const usrsReportListVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else if (!reqBody.userType || !reqBody.urSeq) {
    const ad = sRes.mandatory();
    return { flag: false, result: ad };
  } else {
    return { flag: true };
  }
}

const userRoleVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else if (!reqBody.userRole) {
    const ad = sRes.mandatory();
    return { flag: false, result: ad };
  } else {
    return { flag: true };
  }
}

const putB2BRegisterUserUpdate = (req) => {  
  const reqBody = req.body;
  const data = bodyValidation(reqBody);
  if (!req.params.recordId && !req.params.ssnId && !data) {
    const ad = sRes.mandatory();
    return { flag: false, result: ad };
  } else {
    return { flag: true };
  }
}

const userTeamVldn = (req) => {
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else if (!req.params.id) {
    const ad = sRes.mandatory();
    return { flag: false, result: ad };
  } else {
    return { flag: true };
  }
}

const userProfileUpdateVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else if (!reqBody._id && !reqBody.name) {
    const ad = sRes.mandatory();
    return { flag: false, result: ad };
  } else {
    return { flag: true };
  }
}

module.exports = {
  tokenVldn, userCreateVldn, getB2bUsrsListVldn, getUserViewVldn, userUpdateVldn, postB2BUserCtrValdn, postB2BUserStatusValdn, putB2BUserDelete, usrsReportListVldn,
  userRoleVldn, putB2BRegisterUserUpdate, userTeamVldn, userProfileUpdateVldn
};

const bodyValidation = (reqBody) => {
  if (reqBody.name && reqBody.fName && reqBody.lName && reqBody.emID && reqBody.refUID && reqBody.userRole) {
    return true;
  } else {
    return false;
  }
}

const inviteData = (reqBody) => {
  if (reqBody.emID && reqBody.userRole) {
    return true;
  } else {
    return false;
  }
}

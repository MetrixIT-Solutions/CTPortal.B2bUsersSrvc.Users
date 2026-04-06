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

const metLnkCtrVldn = (req) => {
  const reqBody = req.body;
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

const getB2bUsrsMetListVldn = (req) => {
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else {
    return { flag: true };
  }
}

const getB2bUsrsMetViewVldn = (req) => {
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else if (!req.params.recordid) {
    const rf = sRes.mandatory();
    return { flag: false, result: rf };
  } else {
    return { flag: true };
  }
}

const metLnkUpdateVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.ctpb2batoken) {
    const tr = sRes.tokenRequired();
    return { flag: false, result: tr };
  } else {
    const bodyVldn = bodyValidation(reqBody);
    if (!bodyVldn && !req.params.recordid) {
      const rf = sRes.mandatory();
      return { flag: false, result: rf };
    } else {
      return { flag: true };
    }
  }
}

module.exports = {
  tokenVldn, metLnkCtrVldn, getB2bUsrsMetListVldn, getB2bUsrsMetViewVldn, metLnkUpdateVldn
};

const bodyValidation = (reqBody) => {
  if (reqBody.mProvider && reqBody.mTitle && reqBody.mLink && reqBody.mSeq && reqBody.mStatus) {
    return true;
  } else {
    return false;
  }
}


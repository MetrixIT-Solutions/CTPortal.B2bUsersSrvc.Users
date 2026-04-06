/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

var { v4: uuidv4 } = require('uuid');
const moment = require('moment');

const cs = require('../../services/CommonSrvc');
const { eUser, user } = require('../../consts/B2bUsersConsts.json');
const notifications = require('../../schemas/B2BNotfications');

const crtNtfcObj = (reqBody) => {
  const curUtc = cs.currUTCObj();
  const data = {_id: reqBody.report, name: reqBody.rprtName, primary: reqBody.rprtPrimary};

  const setObj = setSubLoopNtfcObj(data, reqBody, curUtc);
  const setData = new notifications(setObj);
  return setData;
}

const getNtfcList = (tData) => {
  const date = moment.utc().subtract(8, 'days').format('YYYY-MM-DD') + ' 00:00:00';
  const query = {user: tData.iss, b2b: tData.b2b, delFlag: false, cDtStr: { $gte: date }};
  return query;
}

const ntfcUpdate = (reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  const query = { user: tData.iss, b2b: tData.b2b, delFlag: false };

  const updateObj = {
    nStatus: reqBody.ntfc,

    uuType: user,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  };

  return { query, updateObj };
}

const NtfcNlearMsgs = (tData) => {
  const curUtc = cs.currUTCObj();
  const query = { delFlag: false, b2b: tData.b2b, user: tData.iss };

  const updateObj = {
    delFlag: true,
    uuType: user,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  };

  return { query, updateObj };
}

const setSubLoopNtfc = (data, reqBody) => {
  const curUtc = cs.currUTCObj();  
  const d2 = setSubLoopNtfcObj(data, reqBody, curUtc);
  const setData = notifications(d2);   
  return setData; 
}

module.exports = {
  crtNtfcObj, getNtfcList, ntfcUpdate, NtfcNlearMsgs, setSubLoopNtfc
}

const setSubLoopNtfcObj = (data, reqBody, curUtc) => {   
  return {
    _id: uuidv4(),

    b2b: reqBody.b2b,
    b2bName: reqBody.b2bName,
    b2bCode: reqBody.b2bCode,
    org: reqBody.org,
    orgName: reqBody.orgName,
    orgCode: reqBody.orgCode,
    orgs: reqBody.orgs || [],

    user: data._id,
    uName: data.name,
    uRefID: data?.refUID || '',
    uPrimary: data.primary,

    nTitle: reqBody.nTitle,
    nMessage: reqBody.nMessage,
    nStatus: 'Unread',
    nFrom: reqBody.nFrom,
    recordId: reqBody._id,

    cuType: eUser,
    cUser: reqBody.cUser,
    cuName: reqBody.cuName,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr,
    uuType: eUser,
    uUser: reqBody.uUser,
    uuName: reqBody.uuName,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  };
}